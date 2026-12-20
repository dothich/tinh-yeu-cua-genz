import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CHARACTERS } from '../data/characters';
import { EPISODE_1, EPISODE_2 } from '../data/episodes';
import { EP2_VN_SCENES } from '../data/episodes/episode2';
import { VnChoice } from '../types/vn';
import {
  AiSettings,
  loadAiSettings,
  saveAiSettings,
  sendFreeformAiChat,
} from '../services/aiClient';
import {
  BoardTabId,
  CharacterId,
  ChatChoice,
  ChatNode,
  CutsceneScript,
  EpisodeDefinition,
  FlashlightItem,
  GameSaveState,
  IncomingCallScript,
  NotificationToast,
  PhoneAppId,
  PhoneOwner,
  ThreadProgress,
} from '../types/game';
import { getNextThreadTimestamp } from '../utils/gameClock';
import { soundEngine } from '../utils/soundEngine';

const SAVE_STORAGE_KEY = 'tinh_yeu_cua_genz_save_v7';

function clampStat(v: number): number {
  return Math.max(0, Math.min(100, v));
}

function addUnique<T>(arr: T[], items?: T[]): T[] {
  if (!items || items.length === 0) return arr;
  const set = new Set(arr);
  for (const item of items) set.add(item);
  return Array.from(set);
}

function applyStatDeltas(
  base: Record<CharacterId, number>,
  deltas?: Partial<Record<CharacterId, number>>
): Record<CharacterId, number> {
  if (!deltas) return base;
  const next = { ...base };
  (Object.keys(deltas) as CharacterId[]).forEach((cid) => {
    const d = deltas[cid];
    if (typeof d === 'number') {
      next[cid] = clampStat((next[cid] ?? 0) + d);
    }
  });
  return next;
}

/**
 * Thực thi 1 ChatNode trên threadId, tự động nối tiếp nếu có nextNodeId không cần choice.
 */
export function applyChatNode(
  state: GameSaveState,
  episode: EpisodeDefinition,
  threadId: string,
  nodeId: string,
  toasts: NotificationToast[],
  glitchRef: { triggered: boolean }
): GameSaveState {
  const threadDef = episode.threads.find((t) => t.id === threadId);
  if (!threadDef?.nodes) return state;
  const node: ChatNode | undefined = threadDef.nodes[nodeId];
  if (!node) return state;

  let next = state;
  const prevThread: ThreadProgress = next.threadStates[threadId] ?? {
    currentNodeId: nodeId,
    history: [],
    unreadCount: 0,
  };

  // Tránh thêm trùng message ID nếu node đã từng chạy
  const existingIds = new Set(prevThread.history.map((m) => m.id));
  const freshMessages = node.messages.filter((m) => !existingIds.has(m.id));
  const newHistory = [...prevThread.history, ...freshMessages];

  const isViewingThisThread =
    next.activePhone === threadDef.phone && next.activeApps[threadDef.phone] === 'messenger';

  const updatedThread: ThreadProgress = {
    currentNodeId: nodeId,
    history: newHistory,
    unreadCount: isViewingThisThread
      ? prevThread.unreadCount
      : prevThread.unreadCount + freshMessages.filter((m) => m.senderId !== 'minh').length,
    waitingForFlag: node.waitForFlag?.flag,
    resumeNodeId: node.waitForFlag?.resumeNodeId,
    hintBanner: node.waitForFlag?.hintBanner,
  };

  const nextExposure = clampStat((next.exposure ?? 0) + (node.exposureDelta ?? 0));
  const hitExposureLimit = nextExposure >= 100 && !node.badEndingReason;

  next = {
    ...next,
    flags: addUnique(next.flags, node.setFlags),
    pinnedClueIds: addUnique(next.pinnedClueIds, node.unlockClueIds),
    trust: applyStatDeltas(next.trust, node.trustDelta),
    suspicion: applyStatDeltas(next.suspicion, node.suspicionDelta),
    exposure: nextExposure,
    badEndingReason:
      node.badEndingReason ??
      (hitExposureLimit
        ? 'MỨC LỘ DIỆN ĐẠT 100%! Bạn đã nói hớ quá nhiều thông tin nhạy cảm cho tai mắt của đường dây Đông Xuyên. Chiếc điện thoại của Six đột ngột bị xóa sạch dữ liệu từ xa và đèn pha một chiếc bán tải đen rọi thẳng vào hẻm nhà bạn...'
        : next.badEndingReason),
    threadStates: {
      ...next.threadStates,
      [threadId]: updatedThread,
    },
  };

  if (node.triggerGlitch) {
    glitchRef.triggered = true;
  }

  if (node.triggerNotification) {
    toasts.push({
      id: `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      ...node.triggerNotification,
      createdAt: Date.now(),
    });
  }

  if (node.isEndingTrigger) {
    const peTrust = next.trust.phuongem ?? 0;
    const bbTrust = next.trust.bopbop ?? 0;
    const isSecret = peTrust >= 55 && bbTrust >= 50 && next.pinnedClueIds.length >= 6;
    next = {
      ...next,
      flags: isSecret ? addUnique(next.flags, ['secret_ending_unlocked']) : next.flags,
      endingReached: isSecret ? 'secret' : 'standard',
    };
  }

  // Nếu node tự động nhảy sang nextNodeId (không có choice & không wait)
  if (!node.choices?.length && !node.waitForFlag && node.nextNodeId) {
    return applyChatNode(next, episode, threadId, node.nextNodeId, toasts, glitchRef);
  }

  return next;
}

/**
 * Đồng bộ toàn bộ thread được mở khóa bởi flag mới hoặc đang đợi flag (waitForFlag).
 */
export function syncThreadsWithFlags(
  state: GameSaveState,
  episode: EpisodeDefinition,
  toasts: NotificationToast[],
  glitchRef: { triggered: boolean }
): GameSaveState {
  let next = state;
  let changed = true;
  let safety = 0;

  while (changed && safety < 10) {
    changed = false;
    safety++;
    const flagSet = new Set(next.flags);

    for (const thread of episode.threads) {
      if (!thread.nodes || !thread.initialNodeId) continue;

      const isUnlocked = !thread.unlockFlag || flagSet.has(thread.unlockFlag);
      const existing = next.threadStates[thread.id];

      // 1. Thread vừa mới mở khóa lần đầu -> khởi chạy initialNodeId + báo tin nhắn đến tự nhiên
      if (isUnlocked && !existing) {
        next = applyChatNode(next, episode, thread.id, thread.initialNodeId, toasts, glitchRef);
        if (thread.unlockFlag && next.started) {
          const firstMsg = thread.nodes[thread.initialNodeId]?.messages?.[0]?.text ?? 'Bạn có tin nhắn mới.';
          toasts.push({
            id: `unlock_${thread.id}_${Date.now()}`,
            phone: thread.phone,
            app: 'messenger',
            title: `Tin nhắn mới từ ${thread.title}`,
            body: firstMsg.length > 90 ? `${firstMsg.slice(0, 87)}...` : firstMsg,
            createdAt: Date.now(),
          });
        }
        changed = true;
        continue;
      }

      // 2. Thread đang chờ flag đã được bật -> tiếp tục resumeNodeId
      if (existing?.waitingForFlag && existing.resumeNodeId && flagSet.has(existing.waitingForFlag)) {
        const targetNode = existing.resumeNodeId;
        // Xóa trạng thái wait trước khi apply
        next = {
          ...next,
          threadStates: {
            ...next.threadStates,
            [thread.id]: {
              ...existing,
              waitingForFlag: undefined,
              resumeNodeId: undefined,
              hintBanner: undefined,
            },
          },
        };
        next = applyChatNode(next, episode, thread.id, targetNode, toasts, glitchRef);
        toasts.push({
          id: `resume_${thread.id}_${Date.now()}`,
          phone: thread.phone,
          app: 'messenger',
          title: `Tin nhắn mới từ ${thread.title}`,
          body: 'Có diễn biến quan trọng vừa cập nhật trong cuộc trò chuyện.',
          createdAt: Date.now(),
        });
        changed = true;
      }
    }
  }

  return next;
}

export function createInitialGameState(episode: EpisodeDefinition = EPISODE_1): GameSaveState {
  const trust = {} as Record<CharacterId, number>;
  const suspicion = {} as Record<CharacterId, number>;
  (Object.keys(CHARACTERS) as CharacterId[]).forEach((cid) => {
    trust[cid] = CHARACTERS[cid].initialTrust;
    suspicion[cid] = CHARACTERS[cid].initialSuspicion;
  });

  const cluePositions: Record<string, { x: number; y: number }> = {};
  episode.clues.forEach((c) => {
    cluePositions[c.id] = { ...c.defaultPos };
  });

  const base: GameSaveState = {
    version: 1,
    episodeId: episode.id,
    started: false,
    activePhone: 'minh',
    activeApps: {
      minh: 'messenger',
      phuonganh: 'home',
    },
    activeBoardTab: 'clues',
    phuongAnhPhoneUnlocked: false,
    deletedFolderUnlocked: false,
    dataRecoveryCompleted: false,
    flashlightSceneCompleted: false,
    foundFlashlightItemIds: [],
    seenCutsceneIds: [],
    triggeredScareIds: [],
    completedCallIds: [],
    unlockedNoteIds: [],
    inspectedHotspotIds: [],
    analyzedVoiceMemoIds: [],
    solvedDeductionIds: [],
    pinnedClueIds: ['clue_package_note'],
    cluePositions,
    revealedHints: {},
    flags: [],
    exposure: 0,
    badEndingReason: null,
    trust,
    suspicion,
    threadStates: {},
    soundEnabled: true,
    ambientEnabled: false,
    endingReached: null,
    lastSavedAt: Date.now(),
  };

  const dummyToasts: NotificationToast[] = [];
  const dummyGlitch = { triggered: false };
  return syncThreadsWithFlags(base, episode, dummyToasts, dummyGlitch);
}

interface GameContextValue {
  episode: EpisodeDefinition;
  state: GameSaveState;
  toasts: NotificationToast[];
  isGlitching: boolean;
  activeThreadId: Record<PhoneOwner, string | null>;
  setActiveThreadId: (phone: PhoneOwner, threadId: string | null) => void;
  startGame: (enableAmbient?: boolean) => void;
  startEpisode2: (enableAmbient?: boolean) => void;
  vnMode: boolean;
  setVnMode: (active: boolean) => void;
  vnSceneId: string;
  selectVnChoice: (choice: VnChoice) => void;
  triggerVnTimeout: (timeoutSceneId: string) => void;
  advanceVnScene: (nextSceneId: string) => void;
  completeEp2Ending: () => void;
  switchPhone: (phone: PhoneOwner) => void;
  openApp: (phone: PhoneOwner, app: PhoneAppId) => void;
  drawerOpen: boolean;
  openBoardDrawer: (tab: BoardTabId) => void;
  closeBoardDrawer: () => void;
  setBoardTab: (tab: BoardTabId) => void;
  selectChatChoice: (threadId: string, choice: ChatChoice) => void;
  triggerChatTimeout: (threadId: string, timeoutNodeId: string) => void;
  submitChatChallenge: (threadId: string, rawInput: string) => boolean;
  sendFreeformChatMessage: (
    threadId: string,
    userText: string
  ) => Promise<{ ok: boolean; error?: string }>;
  aiSettings: AiSettings;
  updateAiSettings: (patch: Partial<AiSettings>) => void;
  aiBusyThreadId: string | null;
  aiSettingsOpen: boolean;
  setAiSettingsOpen: (open: boolean) => void;
  markScareTriggered: (scareId: string) => void;
  addExposure: (delta: number, badEndingText?: string) => void;
  recoverFromBadEnding: () => void;
  activeCutscene: CutsceneScript | null;
  finishCutscene: (cs: CutsceneScript) => void;
  flashlightOpen: boolean;
  openFlashlightScene: () => void;
  closeFlashlightScene: () => void;
  discoverFlashlightItem: (item: FlashlightItem) => void;
  markThreadRead: (threadId: string) => void;
  tryUnlockPhuongAnhPhone: (code: string) => boolean;
  tryUnlockDeletedFolder: (code: string) => boolean;
  completeDataRecovery: () => void;
  markFlag: (flag: string) => void;
  completeIncomingCall: (
    call: IncomingCallScript,
    trustDelta?: Partial<Record<CharacterId, number>>,
    suspicionDelta?: Partial<Record<CharacterId, number>>,
    markDone?: boolean
  ) => void;
  tryUnlockNote: (noteId: string, password: string) => boolean;
  inspectPhotoHotspot: (hotspotId: string, unlockClueId: string, setFlag?: string) => void;
  analyzeVoiceMemo: (memoId: string, clueId: string, setFlag?: string) => void;
  confirmGpsTarget: (pinId: string) => { ok: boolean; message: string };
  pinClue: (clueId: string, extraFlag?: string) => void;
  discoverClueSilently: (clueId: string) => void;
  moveClueCard: (clueId: string, pos: { x: number; y: number }) => void;
  tryConnectClues: (clueA: string, clueB: string) => { ok: boolean; title?: string; message: string };
  revealNextHint: (puzzleId: string) => void;
  toggleSound: () => void;
  toggleAmbient: () => void;
  dismissToast: (id: string) => void;
  resetGame: () => void;
  exportSaveJson: () => string;
  importSaveJson: (raw: string) => boolean;
  hasSaveInStorage: boolean;
  continueSavedGame: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasSaveInStorage, setHasSaveInStorage] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as GameSaveState;
      return Boolean(parsed && parsed.started && (parsed.episodeId === 'ep1' || parsed.episodeId === 'ep2'));
    } catch {
      return false;
    }
  });

  const [state, setState] = useState<GameSaveState>(() => {
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GameSaveState;
        if (parsed && parsed.version === 1 && (parsed.episodeId === 'ep1' || parsed.episodeId === 'ep2')) {
          return { ...parsed, started: false };
        }
      }
    } catch {
      // ignore corrupted storage
    }
    return createInitialGameState(EPISODE_1);
  });

  const episode = state.episodeId === 'ep2' ? EPISODE_2 : EPISODE_1;
  const [vnMode, setVnMode] = useState<boolean>(false);
  const [vnSceneId, setVnSceneId] = useState<string>('ep2_intro_room');

  const [toasts, setToasts] = useState<NotificationToast[]>([]);
  const [isGlitching, setIsGlitching] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [flashlightOpen, setFlashlightOpen] = useState(false);
  const [aiSettings, setAiSettings] = useState<AiSettings>(() => loadAiSettings());
  const [aiBusyThreadId, setAiBusyThreadId] = useState<string | null>(null);
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);
  const [activeThreadId, setActiveThreadIdState] = useState<Record<PhoneOwner, string | null>>({
    minh: 'minh_unknown443',
    phuonganh: null,
  });

  const updateAiSettings = useCallback((patch: Partial<AiSettings>) => {
    setAiSettings((prev) => {
      const next = { ...prev, ...patch };
      saveAiSettings(next);
      return next;
    });
  }, []);

  // Đồng bộ lưu tự động vào localStorage
  useEffect(() => {
    if (!state.started) return;
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify({ ...state, lastSavedAt: Date.now() }));
      setHasSaveInStorage(true);
    } catch {
      // ignore quota error
    }
  }, [state]);

  // Đồng bộ audio engine
  useEffect(() => {
    soundEngine.setEnabled(state.soundEnabled);
    soundEngine.setAmbient(state.started && state.soundEnabled && state.ambientEnabled);
  }, [state.soundEnabled, state.ambientEnabled, state.started]);

  const pushToasts = useCallback((newToasts: NotificationToast[]) => {
    if (newToasts.length === 0) return;
    setToasts((prev) => [...prev, ...newToasts].slice(-4));
    soundEngine.playMessageIn();
    newToasts.forEach((t) => {
      window.setTimeout(() => {
        setToasts((curr) => curr.filter((x) => x.id !== t.id));
      }, 6500);
    });
  }, []);

  const triggerGlitchEffect = useCallback(() => {
    setIsGlitching(true);
    soundEngine.playGlitchShock();
    window.setTimeout(() => setIsGlitching(false), 1150);
  }, []);

  const applyStateUpdate = useCallback(
    (updater: (prev: GameSaveState) => GameSaveState) => {
      const pendingToasts: NotificationToast[] = [];
      const glitchRef = { triggered: false };
      setState((prev) => {
        const updated = updater(prev);
        const synced = syncThreadsWithFlags(updated, episode, pendingToasts, glitchRef);
        return { ...synced, lastSavedAt: Date.now() };
      });
      window.setTimeout(() => {
        if (glitchRef.triggered) triggerGlitchEffect();
        if (pendingToasts.length > 0) pushToasts(pendingToasts);
      }, 40);
    },
    [episode, pushToasts, triggerGlitchEffect]
  );

  const setActiveThreadId = useCallback((phone: PhoneOwner, threadId: string | null) => {
    setActiveThreadIdState((prev) => ({ ...prev, [phone]: threadId }));
  }, []);

  const startGame = useCallback((enableAmbient = true) => {
    const fresh = createInitialGameState(EPISODE_1);
    fresh.started = true;
    fresh.ambientEnabled = enableAmbient;
    setState(fresh);
    setVnMode(false);
    setActiveThreadIdState({ minh: 'minh_unknown443', phuonganh: null });
    soundEngine.playSuccessChime();
  }, []);

  const startEpisode2 = useCallback((enableAmbient = true) => {
    const fresh = createInitialGameState(EPISODE_2);
    fresh.started = true;
    fresh.ambientEnabled = enableAmbient;
    fresh.phuongAnhPhoneUnlocked = true;
    fresh.pinnedClueIds = [];
    fresh.activeApps = { minh: 'browser', phuonganh: 'notes' };
    setState(fresh);
    setVnSceneId('ep2_intro_room');
    setVnMode(true);
    setActiveThreadIdState({ minh: 'minh_bopbop', phuonganh: null });
    soundEngine.playSuccessChime();
  }, []);

  const applyVnSceneEffects = useCallback((targetSceneId: string) => {
    const sc = EP2_VN_SCENES[targetSceneId];
    setVnSceneId(targetSceneId);
    if (!sc) return;
    setState((prev) => {
      const nextExp = clampStat((prev.exposure ?? 0) + (sc.exposureDelta ?? 0));
      return {
        ...prev,
        flags: addUnique(prev.flags, sc.setFlags),
        pinnedClueIds: addUnique(prev.pinnedClueIds, sc.unlockClueIds),
        exposure: nextExp,
        badEndingReason: sc.badEndingReason ?? prev.badEndingReason,
      };
    });
  }, []);

  const selectVnChoice = useCallback(
    (choice: VnChoice) => {
      setState((prev) => ({
        ...prev,
        flags: addUnique(prev.flags, choice.setFlags),
        trust: applyStatDeltas(prev.trust, choice.trustDelta),
        exposure: clampStat((prev.exposure ?? 0) + (choice.exposureDelta ?? 0)),
      }));
      applyVnSceneEffects(choice.nextSceneId);
    },
    [applyVnSceneEffects]
  );

  const triggerVnTimeout = useCallback(
    (timeoutSceneId: string) => {
      applyVnSceneEffects(timeoutSceneId);
    },
    [applyVnSceneEffects]
  );

  const advanceVnScene = useCallback(
    (nextSceneId: string) => {
      applyVnSceneEffects(nextSceneId);
    },
    [applyVnSceneEffects]
  );

  const completeEp2Ending = useCallback(() => {
    setState((prev) => ({
      ...prev,
      flags: addUnique(prev.flags, ['ep2_completed']),
      endingReached: prev.flags.includes('ep2_ending_bargain') ? 'secret' : 'standard',
    }));
  }, []);

  const continueSavedGame = useCallback(() => {
    setState((prev) => {
      if (prev.episodeId === 'ep2') {
        setVnMode(true);
      }
      return { ...prev, started: true };
    });
    soundEngine.playKeyTap();
  }, []);

  const switchPhone = useCallback((phone: PhoneOwner) => {
    soundEngine.playKeyTap();
    setState((prev) => ({ ...prev, activePhone: phone }));
  }, []);

  const openApp = useCallback((phone: PhoneOwner, app: PhoneAppId) => {
    soundEngine.playKeyTap();
    setState((prev) => ({
      ...prev,
      activePhone: phone,
      activeApps: { ...prev.activeApps, [phone]: app },
    }));
  }, []);

  const openBoardDrawer = useCallback((tab: BoardTabId) => {
    soundEngine.playKeyTap();
    setState((prev) => ({ ...prev, activeBoardTab: tab }));
    setDrawerOpen(true);
  }, []);

  const closeBoardDrawer = useCallback(() => {
    soundEngine.playKeyTap();
    setDrawerOpen(false);
  }, []);

  const setBoardTab = useCallback((tab: BoardTabId) => {
    soundEngine.playKeyTap();
    setState((prev) => ({ ...prev, activeBoardTab: tab }));
    setDrawerOpen(true);
  }, []);

  const triggerChatTimeout = useCallback(
    (threadId: string, timeoutNodeId: string) => {
      soundEngine.playErrorBuzz();
      const pendingToasts: NotificationToast[] = [];
      const glitchRef = { triggered: false };
      setState((prev) => {
        let next = applyChatNode(prev, episode, threadId, timeoutNodeId, pendingToasts, glitchRef);
        next = syncThreadsWithFlags(next, episode, pendingToasts, glitchRef);
        return { ...next, lastSavedAt: Date.now() };
      });
    },
    [episode]
  );

  const markScareTriggered = useCallback((scareId: string) => {
    setState((prev) => ({
      ...prev,
      triggeredScareIds: addUnique(prev.triggeredScareIds, [scareId]),
    }));
  }, []);

  const addExposure = useCallback((delta: number, badEndingText?: string) => {
    setState((prev) => {
      const nextExposure = clampStat((prev.exposure ?? 0) + delta);
      const hitLimit = nextExposure >= 100;
      if (hitLimit) soundEngine.playCaughtStinger();
      return {
        ...prev,
        exposure: nextExposure,
        badEndingReason: hitLimit
          ? badEndingText ||
            'MỨC LỘ DIỆN ĐẠT 100%! Kẻ đứng sau đường dây Đông Xuyên đã lần ra tung tích của bạn. Thiết bị của Six bị xóa sạch từ xa và đèn pha chiếc bán tải đen dừng ngay đầu hẻm...'
          : prev.badEndingReason,
      };
    });
  }, []);

  const recoverFromBadEnding = useCallback(() => {
    soundEngine.playKeyTap();
    if (state.episodeId === 'ep2') {
      setVnSceneId('ep2_house_blackout_1');
      setVnMode(true);
      setState((prev) => ({
        ...prev,
        badEndingReason: null,
        exposure: Math.min(prev.exposure, 40),
      }));
      return;
    }
    setState((prev) => {
      const nextThreads = { ...prev.threadStates };
      // Nếu chết do sập bẫy ở Đặng Gia Huy -> tua lại đầu luồng Đặng Gia Huy và xóa lượng lộ diện của cái bẫy đó
      const huyState = nextThreads['minh_huy'];
      const wasHuyTrap = huyState?.currentNodeId === 'huy_bad_ending_wipe';
      if (wasHuyTrap) {
        const huyDef = episode.threads.find((t) => t.id === 'minh_huy');
        if (huyDef?.nodes?.huy_start) {
          nextThreads['minh_huy'] = {
            currentNodeId: 'huy_start',
            history: [...huyDef.nodes.huy_start.messages],
            unreadCount: 0,
          };
        }
      }

      // Tính lại mức lộ diện an toàn trước quyết định chí mạng
      let safeExposure = 35;
      if (wasHuyTrap) {
        let prior = 0;
        if (nextThreads['minh_group_12']?.currentNodeId === 'grp_exposed_leak') prior += 30;
        if (nextThreads['minh_nhan']?.history.some((m) => m.id === 'nh_lk1')) prior += 25;
        if (nextThreads['minh_unknown443']?.history.some((m) => m.id === 'u443_to1')) prior += 10;
        safeExposure = Math.min(prior, 65);
      } else {
        safeExposure = Math.min(prev.exposure, 45);
      }

      return {
        ...prev,
        badEndingReason: null,
        exposure: safeExposure,
        threadStates: nextThreads,
      };
    });
  }, [episode.threads]);

  const submitChatChallenge = useCallback(
    (threadId: string, rawInput: string): boolean => {
      const threadDef = episode.threads.find((t) => t.id === threadId);
      const ts = state.threadStates[threadId];
      if (!threadDef?.nodes || !ts) return false;
      const node = threadDef.nodes[ts.currentNodeId];
      const ch = node?.inputChallenge;
      if (!ch) return false;

      const normalize = (s: string) =>
        s.trim().toLowerCase().replace(/[\s\-_]/g, '');
      const clean = normalize(rawInput);
      const rawLower = rawInput.trim().toLowerCase();
      const ok = ch.acceptedAnswers.some((ans) => {
        const normAns = normalize(ans);
        return (
          normAns === clean ||
          rawLower.includes(ans.toLowerCase()) ||
          (normAns.length >= 3 && clean.includes(normAns))
        );
      });

      if (!ok) {
        soundEngine.playErrorBuzz();
        const tsStr = getNextThreadTimestamp(state, threadId, 1);
        const wrongMsg = {
          id: `wrong_${Date.now()}`,
          senderId: threadDef.avatarId,
          text: ch.wrongReplyText,
          timestamp: tsStr,
        };
        const playerTry = {
          id: `try_${Date.now()}`,
          senderId: 'minh' as const,
          text: rawInput.trim(),
          timestamp: tsStr,
        };
        setState((prev) => {
          const curTs = prev.threadStates[threadId];
          if (!curTs) return prev;
          const nextExposure = clampStat((prev.exposure ?? 0) + 10);
          const hitLimit = nextExposure >= 100;
          if (hitLimit) soundEngine.playCaughtStinger();
          return {
            ...prev,
            exposure: nextExposure,
            badEndingReason: hitLimit
              ? 'MỨC LỘ DIỆN ĐẠT 100%! Việc liên tục kết tội không có bằng chứng đã đánh động tai mắt của đường dây Đông Xuyên. Chiếc điện thoại của Six bị xóa sạch từ xa...'
              : prev.badEndingReason,
            threadStates: {
              ...prev.threadStates,
              [threadId]: {
                ...curTs,
                history: [...curTs.history, playerTry, wrongMsg],
              },
            },
          };
        });
        return false;
      }

      soundEngine.playSuccessChime();
      const pendingToasts: NotificationToast[] = [];
      const glitchRef = { triggered: false };

      setState((prev) => {
        const curTs = prev.threadStates[threadId];
        if (!curTs) return prev;
        const playerMsg = {
          id: `chal_ok_${Date.now()}`,
          senderId: 'minh' as const,
          text: ch.successPlayerText,
          timestamp: getNextThreadTimestamp(prev, threadId, 1),
        };
        let next: GameSaveState = {
          ...prev,
          flags: addUnique(prev.flags, ch.setFlags),
          pinnedClueIds: addUnique(prev.pinnedClueIds, ch.unlockClueIds),
          trust: applyStatDeltas(prev.trust, ch.trustDelta),
          suspicion: applyStatDeltas(prev.suspicion, ch.suspicionDelta),
          threadStates: {
            ...prev.threadStates,
            [threadId]: {
              ...curTs,
              history: [...curTs.history, playerMsg],
              unreadCount: 0,
            },
          },
        };
        next = applyChatNode(next, episode, threadId, ch.nextNodeId, pendingToasts, glitchRef);
        next = syncThreadsWithFlags(next, episode, pendingToasts, glitchRef);
        return { ...next, lastSavedAt: Date.now() };
      });

      window.setTimeout(() => {
        if (glitchRef.triggered) triggerGlitchEffect();
        if (pendingToasts.length > 0) pushToasts(pendingToasts);
      }, 100);

      return true;
    },
    [episode, pushToasts, state.threadStates, triggerGlitchEffect]
  );

  const sendFreeformChatMessage = useCallback(
    async (threadId: string, rawUserText: string): Promise<{ ok: boolean; error?: string }> => {
      const cleanText = rawUserText.trim();
      if (!cleanText || aiBusyThreadId) return { ok: false };

      const threadDef = episode.threads.find((t) => t.id === threadId);
      const currentTs = state.threadStates[threadId];
      if (!threadDef || !currentTs) return { ok: false, error: 'Cuộc trò chuyện chưa sẵn sàng.' };

      const curNode = threadDef.nodes?.[currentTs.currentNodeId];
      if (curNode?.availability === 'offline' || curNode?.availability === 'blocked') {
        return {
          ok: false,
          error: curNode.unavailableReason || 'Người này hiện không thể nhận tin nhắn.',
        };
      }

      const nowTime = getNextThreadTimestamp(state, threadId, 1);
      const playerMsg = {
        id: `ai_user_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        senderId: 'minh' as const,
        text: cleanText,
        timestamp: nowTime,
      };

      const historySnapshot = [...currentTs.history, playerMsg].map((m) => ({
        senderId: m.senderId,
        text: m.text,
      }));
      const gameStateSnapshot = {
        currentNodeId: currentTs.currentNodeId,
        flags: state.flags,
        pinnedClueIds: state.pinnedClueIds,
        exposure: state.exposure,
        trust: state.trust,
      };

      soundEngine.playMessageOut();
      setAiBusyThreadId(threadId);
      setState((prev) => {
        const ts = prev.threadStates[threadId];
        if (!ts) return prev;
        return {
          ...prev,
          threadStates: {
            ...prev.threadStates,
            [threadId]: {
              ...ts,
              history: [...ts.history, playerMsg],
              unreadCount: 0,
            },
          },
        };
      });

      const res = await sendFreeformAiChat({
        settings: aiSettings,
        threadId,
        userMessage: cleanText,
        history: historySnapshot,
        gameState: gameStateSnapshot,
      });

      setAiBusyThreadId(null);

      if (!res.ok || !res.data) {
        soundEngine.playErrorBuzz();
        return { ok: false, error: res.error || 'Không thể kết nối Gemini AI.' };
      }

      const aiData = res.data;
      const pendingToasts: NotificationToast[] = [];
      const glitchRef = { triggered: false };
      const replyTime = nowTime;

      setState((prev) => {
        const ts = prev.threadStates[threadId];
        if (!ts) return prev;

        const aiMessages = aiData.replies.map((r, idx) => ({
          id: `ai_rep_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
          senderId: r.senderId as CharacterId,
          text: r.text,
          timestamp: replyTime,
        }));

        if (aiData.systemWarning) {
          aiMessages.push({
            id: `ai_warn_${Date.now()}`,
            senderId: 'system' as CharacterId,
            text: `CẢNH BÁO: ${aiData.systemWarning}`,
            timestamp: replyTime,
          });
          glitchRef.triggered = true;
        }

        const primaryChar = threadDef.avatarId;
        const nextTrust =
          aiData.trustDelta !== 0
            ? applyStatDeltas(prev.trust, { [primaryChar]: aiData.trustDelta })
            : prev.trust;
        const nextSuspicion =
          aiData.suspicionDelta !== 0
            ? applyStatDeltas(prev.suspicion, { [primaryChar]: aiData.suspicionDelta })
            : prev.suspicion;
        const nextExposure = clampStat((prev.exposure ?? 0) + aiData.exposureDelta);
        const hitExposureLimit =
          nextExposure >= 100 && aiData.triggeredAction !== 'trigger_huy_wipe_trap';

        let next: GameSaveState = {
          ...prev,
          trust: nextTrust,
          suspicion: nextSuspicion,
          exposure: nextExposure,
          badEndingReason: hitExposureLimit
            ? 'MỨC LỘ DIỆN ĐẠT 100%! Bạn đã nói hớ quá nhiều thông tin nhạy cảm cho tai mắt của đường dây Đông Xuyên. Chiếc điện thoại của Six đột ngột bị xóa sạch dữ liệu từ xa và đèn pha một chiếc bán tải đen rọi thẳng vào hẻm nhà bạn...'
            : prev.badEndingReason,
          threadStates: {
            ...prev.threadStates,
            [threadId]: {
              ...ts,
              history: [...ts.history, ...aiMessages],
              unreadCount: 0,
            },
          },
        };

        // Áp dụng các hành động cốt truyện có kiểm chứng điều kiện chặt (Guard)
        const flagSet = new Set(next.flags);
        switch (aiData.triggeredAction) {
          case 'trigger_huy_wipe_trap':
            if (threadId === 'minh_huy' && !flagSet.has('huy_confessed')) {
              next = { ...next, exposure: 100 };
              next = applyChatNode(next, episode, 'minh_huy', 'huy_bad_ending_wipe', pendingToasts, glitchRef);
            }
            break;
          case 'huy_send_alibi':
            if (threadId === 'minh_huy' && !flagSet.has('huy_sent_alibi')) {
              next = applyChatNode(next, episode, 'minh_huy', 'huy_send_alibi', pendingToasts, glitchRef);
            }
            break;
          case 'solve_nhan_confession':
            if (threadId === 'minh_nhan' && !flagSet.has('deduction_confession_solved')) {
              next = {
                ...next,
                flags: addUnique(next.flags, ['deduction_confession_solved']),
                pinnedClueIds: addUnique(next.pinnedClueIds, ['clue_confession_4439', 'clue_nhan_typing']),
              };
              next = applyChatNode(next, episode, 'minh_nhan', 'nhan_round2_deny', pendingToasts, glitchRef);
            }
            break;
          case 'solve_huy_clock':
            if (
              threadId === 'minh_huy' &&
              flagSet.has('huy_sent_alibi') &&
              !flagSet.has('huy_lied_about_printer')
            ) {
              next = {
                ...next,
                flags: addUnique(next.flags, ['hotspot_huy_clock']),
                pinnedClueIds: addUnique(next.pinnedClueIds, ['clue_huy_clock']),
              };
              next = applyChatNode(next, episode, 'minh_huy', 'huy_excuse_printer', pendingToasts, glitchRef);
            }
            break;
          case 'unlock_cctv':
            if (
              threadId === 'minh_bopbop' &&
              flagSet.has('nhan_confessed') &&
              !flagSet.has('cctv_received')
            ) {
              next = applyChatNode(next, episode, 'minh_bopbop', 'bb_send_cctv', pendingToasts, glitchRef);
            }
            break;
          case 'solve_cctv_plate':
            if (
              threadId === 'minh_bopbop' &&
              flagSet.has('cctv_received') &&
              !flagSet.has('hotspot_cctv_plate')
            ) {
              next = {
                ...next,
                flags: addUnique(next.flags, ['hotspot_cctv_plate']),
                pinnedClueIds: addUnique(next.pinnedClueIds, ['clue_cctv_plate']),
              };
              next = applyChatNode(next, episode, 'minh_bopbop', 'bb_plate_confirmed', pendingToasts, glitchRef);
            }
            break;
          case 'u443_finish_intro':
            if (threadId === 'minh_unknown443' && ts.currentNodeId === 'u443_start') {
              next = applyChatNode(next, episode, 'minh_unknown443', 'u443_go_dark', pendingToasts, glitchRef);
            }
            break;
          case 'cuong_block_player':
            if (threadId === 'minh_cuong' && ts.currentNodeId === 'cuong_start') {
              next = applyChatNode(next, episode, 'minh_cuong', 'cuong_threat', pendingToasts, glitchRef);
            }
            break;
          default:
            break;
        }

        next = syncThreadsWithFlags(next, episode, pendingToasts, glitchRef);
        if (next.badEndingReason) {
          soundEngine.playCaughtStinger();
        }
        return { ...next, lastSavedAt: Date.now() };
      });

      window.setTimeout(() => {
        if (glitchRef.triggered) {
          triggerGlitchEffect();
        } else {
          soundEngine.playMessageIn();
        }
        if (pendingToasts.length > 0) pushToasts(pendingToasts);
      }, 80);

      return { ok: true };
    },
    [
      aiBusyThreadId,
      aiSettings,
      episode,
      pushToasts,
      state.exposure,
      state.flags,
      state.pinnedClueIds,
      state.threadStates,
      state.trust,
      triggerGlitchEffect,
    ]
  );

  const activeCutscene: CutsceneScript | null = state.started
    ? episode.cutscenes.find(
        (cs) =>
          (!cs.triggerFlag || state.flags.includes(cs.triggerFlag)) &&
          !state.seenCutsceneIds.includes(cs.id)
      ) ?? null
    : null;

  const finishCutscene = useCallback((cs: CutsceneScript) => {
    soundEngine.playKeyTap();
    setState((prev) => ({
      ...prev,
      seenCutsceneIds: addUnique(prev.seenCutsceneIds, [cs.id]),
    }));
    if (cs.openFlashlightAfter) {
      setFlashlightOpen(true);
    }
  }, []);

  const openFlashlightScene = useCallback(() => {
    soundEngine.playKeyTap();
    setFlashlightOpen(true);
  }, []);

  const closeFlashlightScene = useCallback(() => {
    soundEngine.playKeyTap();
    setFlashlightOpen(false);
  }, []);

  const discoverFlashlightItem = useCallback(
    (item: FlashlightItem) => {
      applyStateUpdate((prev) => {
        const nextFound = addUnique(prev.foundFlashlightItemIds, [item.id]);
        const allDone = episode.flashlightItems.every((fi) => nextFound.includes(fi.id));
        return {
          ...prev,
          foundFlashlightItemIds: nextFound,
          flashlightSceneCompleted: prev.flashlightSceneCompleted || allDone,
          pinnedClueIds: addUnique(prev.pinnedClueIds, item.clueId ? [item.clueId] : []),
          flags: addUnique(prev.flags, [
            ...(item.setFlag ? [item.setFlag] : []),
            ...(allDone ? ['flashlight_scene_completed'] : []),
          ]),
        };
      });
    },
    [applyStateUpdate, episode.flashlightItems]
  );

  const markThreadRead = useCallback((threadId: string) => {
    setState((prev) => {
      const ts = prev.threadStates[threadId];
      if (!ts || ts.unreadCount === 0) return prev;
      return {
        ...prev,
        threadStates: {
          ...prev.threadStates,
          [threadId]: { ...ts, unreadCount: 0 },
        },
      };
    });
  }, []);

  const selectChatChoice = useCallback(
    (threadId: string, choice: ChatChoice) => {
      soundEngine.playMessageOut();
      const pendingToasts: NotificationToast[] = [];
      const glitchRef = { triggered: false };

      setState((prev) => {
        const ts = prev.threadStates[threadId];
        if (!ts) return prev;
        const playerMsg = {
          id: `choice_${choice.id}_${Date.now()}`,
          senderId: 'minh' as const,
          text: choice.label,
          timestamp: getNextThreadTimestamp(prev, threadId, 1),
        };

        const nextExposure = clampStat((prev.exposure ?? 0) + (choice.exposureDelta ?? 0));
        let next: GameSaveState = {
          ...prev,
          flags: addUnique(prev.flags, choice.setFlags),
          pinnedClueIds: addUnique(prev.pinnedClueIds, choice.unlockClueIds),
          trust: applyStatDeltas(prev.trust, choice.trustDelta),
          suspicion: applyStatDeltas(prev.suspicion, choice.suspicionDelta),
          exposure: nextExposure,
          threadStates: {
            ...prev.threadStates,
            [threadId]: {
              ...ts,
              history: [...ts.history, playerMsg],
              unreadCount: 0,
            },
          },
        };

        next = applyChatNode(next, episode, threadId, choice.nextNodeId, pendingToasts, glitchRef);
        next = syncThreadsWithFlags(next, episode, pendingToasts, glitchRef);
        if (next.badEndingReason) {
          soundEngine.playCaughtStinger();
        }
        return { ...next, lastSavedAt: Date.now() };
      });

      window.setTimeout(() => {
        if (glitchRef.triggered) {
          triggerGlitchEffect();
        } else {
          soundEngine.playMessageIn();
        }
        if (pendingToasts.length > 0) pushToasts(pendingToasts);
      }, 120);
    },
    [episode, pushToasts, triggerGlitchEffect]
  );

  const tryUnlockPhuongAnhPhone = useCallback(
    (code: string): boolean => {
      if (code.trim() === episode.phoneLockPasscode) {
        soundEngine.playSuccessChime();
        applyStateUpdate((prev) => ({
          ...prev,
          phuongAnhPhoneUnlocked: true,
          flags: addUnique(prev.flags, ['phone_unlocked']),
          pinnedClueIds: addUnique(prev.pinnedClueIds, ['clue_1810_shift']),
          activeApps: { ...prev.activeApps, phuonganh: 'home' },
        }));
        pushToasts([
          {
            id: `unlock_pa_${Date.now()}`,
            phone: 'phuonganh',
            app: 'home',
            title: 'Đã mở khóa máy Six',
            body: 'Thiết bị đang hoạt động ở chế độ ngoại tuyến (không có SIM).',
            createdAt: Date.now(),
          },
        ]);
        return true;
      }
      soundEngine.playErrorBuzz();
      return false;
    },
    [applyStateUpdate, episode.phoneLockPasscode, pushToasts]
  );

  const tryUnlockDeletedFolder = useCallback(
    (code: string): boolean => {
      if (code.trim() === episode.deletedFolderPasscode) {
        soundEngine.playSuccessChime();
        applyStateUpdate((prev) => ({
          ...prev,
          deletedFolderUnlocked: true,
        }));
        return true;
      }
      soundEngine.playErrorBuzz();
      return false;
    },
    [applyStateUpdate, episode.deletedFolderPasscode]
  );

  const completeDataRecovery = useCallback(() => {
    soundEngine.playSuccessChime();
    applyStateUpdate((prev) => ({
      ...prev,
      dataRecoveryCompleted: true,
      flags: addUnique(prev.flags, ['deleted_folder_unlocked']),
      pinnedClueIds: addUnique(prev.pinnedClueIds, ['clue_warehouse_1810']),
    }));
  }, [applyStateUpdate]);

  const markFlag = useCallback(
    (flag: string) => {
      applyStateUpdate((prev) => ({
        ...prev,
        flags: addUnique(prev.flags, [flag]),
      }));
    },
    [applyStateUpdate]
  );

  const completeIncomingCall = useCallback(
    (
      call: IncomingCallScript,
      trustDelta?: Partial<Record<CharacterId, number>>,
      suspicionDelta?: Partial<Record<CharacterId, number>>,
      markDone = true
    ) => {
      applyStateUpdate((prev) => ({
        ...prev,
        trust: applyStatDeltas(prev.trust, trustDelta),
        suspicion: applyStatDeltas(prev.suspicion, suspicionDelta),
        flags: markDone ? addUnique(prev.flags, [call.setFlagOnFinish]) : prev.flags,
        completedCallIds: markDone ? addUnique(prev.completedCallIds, [call.id]) : prev.completedCallIds,
      }));
    },
    [applyStateUpdate]
  );

  const tryUnlockNote = useCallback(
    (noteId: string, password: string): boolean => {
      const note = episode.notes.find((n) => n.id === noteId);
      if (!note?.password) return false;
      const normalized = password.trim().toUpperCase().replace(/\s+/g, '');
      if (normalized === note.password.toUpperCase()) {
        soundEngine.playSuccessChime();
        applyStateUpdate((prev) => ({
          ...prev,
          unlockedNoteIds: addUnique(prev.unlockedNoteIds, [noteId]),
          flags: addUnique(prev.flags, note.setFlagOnUnlock ? [note.setFlagOnUnlock] : []),
          pinnedClueIds: addUnique(prev.pinnedClueIds, note.clueId ? [note.clueId] : []),
        }));
        return true;
      }
      soundEngine.playErrorBuzz();
      return false;
    },
    [applyStateUpdate, episode.notes]
  );

  const inspectPhotoHotspot = useCallback(
    (hotspotId: string, unlockClueId: string, setFlag?: string) => {
      soundEngine.playSuccessChime();
      applyStateUpdate((prev) => ({
        ...prev,
        inspectedHotspotIds: addUnique(prev.inspectedHotspotIds, [hotspotId]),
        pinnedClueIds: addUnique(prev.pinnedClueIds, [unlockClueId]),
        flags: addUnique(prev.flags, setFlag ? [setFlag] : []),
      }));
    },
    [applyStateUpdate]
  );

  const analyzeVoiceMemo = useCallback(
    (memoId: string, clueId: string, setFlag?: string) => {
      soundEngine.playSuccessChime();
      applyStateUpdate((prev) => ({
        ...prev,
        analyzedVoiceMemoIds: addUnique(prev.analyzedVoiceMemoIds, [memoId]),
        pinnedClueIds: addUnique(prev.pinnedClueIds, [clueId]),
        flags: addUnique(prev.flags, setFlag ? [setFlag] : []),
      }));
    },
    [applyStateUpdate]
  );

  const confirmGpsTarget = useCallback(
    (pinId: string): { ok: boolean; message: string } => {
      const pin = episode.mapPins.find((p) => p.id === pinId);
      if (!pin) return { ok: false, message: 'Địa điểm không tồn tại.' };
      if (pin.isCorrectTarget) {
        soundEngine.playSuccessChime();
        applyStateUpdate((prev) => ({
          ...prev,
          flags: addUnique(prev.flags, ['gps_kho4_confirmed']),
          pinnedClueIds: addUnique(prev.pinnedClueIds, ['clue_gps_kho4']),
        }));
        return {
          ok: true,
          message:
            'KHOANH VÙNG CHÍNH XÁC! Cụm Kho Lạnh Số 4 ven Sông Dinh khớp 100% hướng mất sóng GPS, tiếng còi tàu cảng, mái tôn cửa sắt và mật mã KHO4!',
        };
      }
      soundEngine.playErrorBuzz();
      applyStateUpdate((prev) => {
        const nextExposure = clampStat((prev.exposure ?? 0) + 15);
        const hitLimit = nextExposure >= 100;
        if (hitLimit) soundEngine.playCaughtStinger();
        return {
          ...prev,
          exposure: nextExposure,
          badEndingReason: hitLimit
            ? 'MỨC LỘ DIỆN ĐẠT 100%! Bạn đã khoanh vùng sai vị trí quá nhiều lần, lãng phí thời gian vàng khiến bọn chúng kịp chuyển Six đi nơi khác và xóa sạch dấu vết.'
            : prev.badEndingReason,
        };
      });
      return {
        ok: false,
        message: `Sai khu vực (+15% Lộ Diện)! Địa hình nơi này không khớp với âm thanh trong bản ghi âm đêm 12/12.`,
      };
    },
    [applyStateUpdate, episode.mapPins]
  );

  const pinClue = useCallback(
    (clueId: string, extraFlag?: string) => {
      soundEngine.playKeyTap();
      applyStateUpdate((prev) => ({
        ...prev,
        pinnedClueIds: addUnique(prev.pinnedClueIds, [clueId]),
        flags: addUnique(prev.flags, [`${clueId}_pinned`, ...(extraFlag ? [extraFlag] : [])]),
      }));
    },
    [applyStateUpdate]
  );

  const discoverClueSilently = useCallback((clueId: string) => {
    setState((prev) => {
      if (prev.pinnedClueIds.includes(clueId)) return prev;
      return {
        ...prev,
        pinnedClueIds: addUnique(prev.pinnedClueIds, [clueId]),
      };
    });
  }, []);

  const moveClueCard = useCallback((clueId: string, pos: { x: number; y: number }) => {
    setState((prev) => ({
      ...prev,
      cluePositions: { ...prev.cluePositions, [clueId]: pos },
    }));
  }, []);

  const tryConnectClues = useCallback(
    (clueA: string, clueB: string): { ok: boolean; title?: string; message: string } => {
      const rule = episode.deductions.find(
        (d) =>
          (d.clueA === clueA && d.clueB === clueB) || (d.clueA === clueB && d.clueB === clueA)
      );
      if (!rule) {
        soundEngine.playErrorBuzz();
        return {
          ok: false,
          message: 'Hai manh mối này chưa tạo thành mâu thuẫn hoặc mắt xích trực tiếp. Hãy thử ghép cặp khác!',
        };
      }
      if (state.solvedDeductionIds.includes(rule.id)) {
        return { ok: true, title: rule.title, message: 'Bạn đã suy luận xong cặp manh mối này rồi!' };
      }

      soundEngine.playSuccessChime();
      applyStateUpdate((prev) => ({
        ...prev,
        solvedDeductionIds: addUnique(prev.solvedDeductionIds, [rule.id]),
        flags: addUnique(prev.flags, rule.setFlags),
        pinnedClueIds: addUnique(prev.pinnedClueIds, rule.unlockClueId ? [rule.unlockClueId] : []),
        trust: applyStatDeltas(prev.trust, rule.trustDelta),
        suspicion: applyStatDeltas(prev.suspicion, rule.suspicionDelta),
      }));

      if (rule.notification) {
        pushToasts([
          {
            id: `deduct_${rule.id}_${Date.now()}`,
            ...rule.notification,
            createdAt: Date.now(),
          },
        ]);
      }

      return { ok: true, title: rule.title, message: rule.conclusion };
    },
    [applyStateUpdate, episode.deductions, pushToasts, state.solvedDeductionIds]
  );

  const revealNextHint = useCallback((puzzleId: string) => {
    soundEngine.playKeyTap();
    setState((prev) => {
      const current = prev.revealedHints[puzzleId] ?? 0;
      if (current >= 3) return prev;
      return {
        ...prev,
        revealedHints: { ...prev.revealedHints, [puzzleId]: current + 1 },
      };
    });
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const toggleAmbient = useCallback(() => {
    setState((prev) => ({ ...prev, ambientEnabled: !prev.ambientEnabled }));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const resetGame = useCallback(() => {
    localStorage.removeItem(SAVE_STORAGE_KEY);
    setHasSaveInStorage(false);
    const fresh = createInitialGameState(episode);
    fresh.started = true;
    setState(fresh);
    setActiveThreadIdState({ minh: 'minh_unknown443', phuonganh: null });
    setToasts([]);
  }, [episode]);

  const exportSaveJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importSaveJson = useCallback(
    (raw: string): boolean => {
      try {
        const parsed = JSON.parse(raw) as GameSaveState;
        if (!parsed || parsed.version !== 1 || parsed.episodeId !== episode.id) return false;
        setState({ ...parsed, started: true });
        return true;
      } catch {
        return false;
      }
    },
    [episode.id]
  );

  return (
    <GameContext.Provider
      value={{
        episode,
        state,
        toasts,
        isGlitching,
        activeThreadId,
        setActiveThreadId,
        startGame,
        startEpisode2,
        vnMode,
        setVnMode,
        vnSceneId,
        selectVnChoice,
        triggerVnTimeout,
        advanceVnScene,
        completeEp2Ending,
        continueSavedGame,
        switchPhone,
        openApp,
        drawerOpen,
        openBoardDrawer,
        closeBoardDrawer,
        setBoardTab,
        selectChatChoice,
        triggerChatTimeout,
        submitChatChallenge,
        sendFreeformChatMessage,
        aiSettings,
        updateAiSettings,
        aiBusyThreadId,
        aiSettingsOpen,
        setAiSettingsOpen,
        markScareTriggered,
        addExposure,
        recoverFromBadEnding,
        activeCutscene,
        finishCutscene,
        flashlightOpen,
        openFlashlightScene,
        closeFlashlightScene,
        discoverFlashlightItem,
        markThreadRead,
        tryUnlockPhuongAnhPhone,
        tryUnlockDeletedFolder,
        completeDataRecovery,
        markFlag,
        completeIncomingCall,
        tryUnlockNote,
        inspectPhotoHotspot,
        analyzeVoiceMemo,
        confirmGpsTarget,
        pinClue,
        discoverClueSilently,
        moveClueCard,
        tryConnectClues,
        revealNextHint,
        toggleSound,
        toggleAmbient,
        dismissToast,
        resetGame,
        exportSaveJson,
        importSaveJson,
        hasSaveInStorage,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame phải được dùng bên trong GameProvider');
  return ctx;
}
