import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Ban,
  ChevronDown,
  ChevronUp,
  Clock,
  FastForward,
  Flashlight,
  Send,
  ShieldAlert,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { CHARACTERS } from '../../../data/characters';
import { isThreadAiSupported } from '../../../services/aiClient';
import { useGame } from '../../../store/useGameStore';
import { ChatMessageItem, PhoneOwner } from '../../../types/game';
import { soundEngine } from '../../../utils/soundEngine';

export const MessengerApp: React.FC<{ phone: PhoneOwner }> = ({ phone }) => {
  const {
    episode,
    state,
    activeThreadId,
    setActiveThreadId,
    selectChatChoice,
    triggerChatTimeout,
    submitChatChallenge,
    sendFreeformChatMessage,
    aiSettings,
    aiBusyThreadId,
    setAiSettingsOpen,
    activeCutscene,
    flashlightOpen,
    openFlashlightScene,
    markThreadRead,
    discoverClueSilently,
    openApp,
  } = useGame();

  const flagSet = new Set(state.flags);
  const threads = episode.threads.filter(
    (t) => t.phone === phone && (!t.unlockFlag || flagSet.has(t.unlockFlag))
  );

  const selectedId = activeThreadId[phone];
  const selectedThread = threads.find((t) => t.id === selectedId) ?? null;

  const endRef = useRef<HTMLDivElement | null>(null);
  const [challengeInput, setChallengeInput] = useState('');
  const [freeformInput, setFreeformInput] = useState('');
  const [aiError, setAiError] = useState<string | null>(null);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const messages: ChatMessageItem[] = selectedThread
    ? selectedThread.staticMessages
      ? selectedThread.staticMessages
      : state.threadStates[selectedThread.id]?.history ?? []
    : [];

  // Hiệu ứng "đang nhập..." từng tin nhắn giống An Elmwood Trail
  const [visibleCountByThread, setVisibleCountByThread] = useState<Record<string, number>>({});
  const currentThreadKey = selectedThread?.id ?? '';
  const isStaticThread = Boolean(selectedThread?.staticMessages);
  const shownCount = isStaticThread
    ? messages.length
    : visibleCountByThread[currentThreadKey] ?? messages.length;

  const isTypingNext = !isStaticThread && selectedThread !== null && shownCount < messages.length;
  const displayedMessages = messages.slice(0, Math.min(shownCount, messages.length));

  useEffect(() => {
    if (!selectedThread || selectedThread.staticMessages) return;
    setVisibleCountByThread((prev) => {
      if (prev[selectedThread.id] === undefined) {
        return { ...prev, [selectedThread.id]: messages.length };
      }
      return prev;
    });
  }, [selectedThread, messages.length]);

  useEffect(() => {
    if (!selectedThread || selectedThread.staticMessages) return;
    const curr = visibleCountByThread[selectedThread.id];
    if (curr === undefined || curr >= messages.length) return;

    const nextMsg = messages[curr];
    const delay =
      nextMsg.senderId === 'minh' || nextMsg.senderId === 'system'
        ? 90
        : Math.min(1050, Math.max(460, nextMsg.text.length * 10));

    const timer = window.setTimeout(() => {
      if (nextMsg.senderId !== 'minh' && nextMsg.senderId !== 'system') {
        soundEngine.playMessageIn();
      }
      setVisibleCountByThread((prev) => ({
        ...prev,
        [selectedThread.id]: (prev[selectedThread.id] ?? 0) + 1,
      }));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [selectedThread, messages, visibleCountByThread]);

  const threadProgress = selectedThread ? state.threadStates[selectedThread.id] : undefined;
  const currentNode =
    selectedThread?.nodes && threadProgress
      ? selectedThread.nodes[threadProgress.currentNodeId]
      : undefined;

  const availableChoices =
    !isTypingNext && currentNode?.choices
      ? currentNode.choices.filter(
          (c) =>
            (!c.requiredFlag || flagSet.has(c.requiredFlag)) &&
            (!c.requiredClueId || state.pinnedClueIds.includes(c.requiredClueId))
        )
      : [];

  const activeChallenge = !isTypingNext ? currentNode?.inputChallenge : undefined;
  const isAiTyping = Boolean(selectedThread && aiBusyThreadId === selectedThread.id);
  const threadAvailability: 'online' | 'offline' | 'blocked' =
    phone === 'phuonganh' || selectedThread?.staticMessages
      ? 'blocked'
      : currentNode?.availability ?? 'online';
  const threadUnavailableReason =
    currentNode?.unavailableReason ??
    (threadAvailability === 'offline'
      ? 'Người này hiện đang ngoại tuyến.'
      : threadAvailability === 'blocked'
      ? 'Bạn không thể trả lời cuộc trò chuyện này.'
      : '');
  const canUseFreeformAi = Boolean(
    phone === 'minh' &&
      selectedThread &&
      !selectedThread.staticMessages &&
      threadAvailability === 'online' &&
      !currentNode?.disableAiInput &&
      aiSettings.enabled &&
      isThreadAiSupported(selectedThread.id) &&
      !state.badEndingReason
  );

  // Đồng hồ đếm ngược sinh tử cho các tình huống áp lực cao (timeLimitSec)
  // Tạm dừng khi đang chiếu Cutscene, Đèn Pin, Bad Ending, đang đợi AI trả lời hoặc ở điện thoại khác
  const isTimerPaused = Boolean(
    !state.started ||
      activeCutscene ||
      flashlightOpen ||
      state.badEndingReason ||
      isAiTyping ||
      state.activePhone !== phone
  );

  const activeTimerKey =
    selectedThread && !isTypingNext && currentNode?.timeLimitSec && currentNode.timeoutNodeId && availableChoices.length > 0
      ? `${selectedThread.id}:${currentNode.id}`
      : null;

  useEffect(() => {
    if (!activeTimerKey || !currentNode?.timeLimitSec) {
      setTimeLeft(null);
      return;
    }
    setTimeLeft(currentNode.timeLimitSec);
  }, [activeTimerKey, currentNode?.timeLimitSec]);

  useEffect(() => {
    if (timeLeft === null || isTimerPaused || !selectedThread || !currentNode?.timeoutNodeId) return;
    if (timeLeft <= 0) {
      triggerChatTimeout(selectedThread.id, currentNode.timeoutNodeId);
      setTimeLeft(null);
      return;
    }
    const tick = window.setTimeout(() => {
      soundEngine.playCountdownTick(timeLeft <= 4);
      if (timeLeft <= 4) soundEngine.playHeartbeat(1.0);
      setTimeLeft((t) => (t !== null ? t - 1 : null));
    }, 1000);
    return () => window.clearTimeout(tick);
  }, [timeLeft, isTimerPaused, selectedThread, currentNode?.timeoutNodeId, triggerChatTimeout]);

  useEffect(() => {
    if (selectedThread && phone === 'minh') {
      markThreadRead(selectedThread.id);
    }
  }, [selectedThread, phone, markThreadRead, messages.length]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [displayedMessages.length, isTypingNext, isAiTyping, selectedThread?.id]);

  useEffect(() => {
    setAiError(null);
    setShowQuickReplies(false);
    if (selectedThread?.id === 'pa_nhan_chat') {
      discoverClueSilently('clue_nhan_typing');
    }
  }, [selectedThread?.id, discoverClueSilently]);

  const handleFreeformSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThread || !freeformInput.trim() || isAiTyping) return;
    const text = freeformInput.trim();
    setFreeformInput('');
    setAiError(null);
    setVisibleCountByThread((prev) => ({
      ...prev,
      [selectedThread.id]: messages.length + 10,
    }));
    const res = await sendFreeformChatMessage(selectedThread.id, text);
    if (!res.ok && res.error) {
      setAiError(res.error);
    }
  };

  const handleSelectChoice = (
    threadId: string,
    choice: NonNullable<typeof currentNode>['choices'] extends Array<infer U> | undefined ? U : never
  ) => {
    setVisibleCountByThread((prev) => ({
      ...prev,
      [threadId]: messages.length + 1,
    }));
    selectChatChoice(threadId, choice);
  };

  const handleChallengeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThread || !challengeInput.trim()) return;
    setVisibleCountByThread((prev) => ({
      ...prev,
      [selectedThread.id]: messages.length + 1,
    }));
    const ok = submitChatChallenge(selectedThread.id, challengeInput);
    if (ok) {
      setChallengeInput('');
    } else {
      setChallengeInput('');
    }
  };

  // Danh sách hội thoại
  if (!selectedThread) {
    return (
      <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
        <div className="px-4 py-3.5 border-b border-slate-800 bg-[#131d33] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold tracking-tight text-white">Messenger</h2>
            <p className="text-xs text-slate-400">
              {phone === 'minh' ? 'Hộp thư của Lai Bâng' : 'Lịch sử tin nhắn — Six'}
            </p>
          </div>
          <span className="text-xs font-mono-tech px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 font-semibold">
            {threads.length} cuộc chat
          </span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
          {threads.map((t) => {
            const char = CHARACTERS[t.avatarId];
            const progress = state.threadStates[t.id];
            const hist = t.staticMessages ?? progress?.history ?? [];
            const lastMsg = hist[hist.length - 1];
            const unread = progress?.unreadCount ?? 0;
            const nodeDef = t.nodes && progress ? t.nodes[progress.currentNodeId] : undefined;
            const itemAvail: 'online' | 'offline' | 'blocked' =
              phone === 'phuonganh' || t.staticMessages
                ? 'blocked'
                : nodeDef?.availability ?? 'online';

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveThreadId(phone, t.id)}
                className="w-full px-4 py-3.5 flex items-center gap-3.5 hover:bg-[#16223b] active:bg-[#1b2946] transition text-left"
              >
                <div className="relative shrink-0">
                  {char.avatarImage ? (
                    <img
                      src={char.avatarImage}
                      alt={char.name}
                      className={`w-12 h-12 rounded-full object-cover border border-white/20 shadow ${
                        itemAvail !== 'online' && phone === 'minh' ? 'opacity-70 grayscale-[35%]' : ''
                      }`}
                    />
                  ) : (
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white border border-white/15"
                      style={{ backgroundColor: char.avatarColor }}
                    >
                      {char.avatarText}
                    </div>
                  )}
                  {phone === 'minh' && itemAvail === 'online' && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0f172a]" />
                  )}
                  {phone === 'minh' && itemAvail === 'offline' && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-slate-500 border-2 border-[#0f172a]" />
                  )}
                  {unread > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-amber-400 text-[11px] font-extrabold text-slate-950 flex items-center justify-center ring-2 ring-[#0f172a]">
                      {unread}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm truncate ${
                        unread > 0 ? 'font-extrabold text-white' : 'font-bold text-slate-100'
                      }`}
                    >
                      {t.title}
                    </span>
                    <span className="text-[11px] font-mono-tech text-slate-400 shrink-0">
                      {lastMsg?.timestamp ?? ''}
                    </span>
                  </div>
                  <p
                    className={`text-xs truncate mt-1 ${
                      unread > 0 ? 'text-slate-100 font-medium' : 'text-slate-400'
                    }`}
                  >
                    {lastMsg?.text ?? t.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const headerChar = CHARACTERS[selectedThread.avatarId];
  const canReenterClub =
    selectedThread.id === 'minh_huy' &&
    flagSet.has('huy_lied_about_printer') &&
    !state.flashlightSceneCompleted;

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      {/* Header cuộc chat */}
      <div className="px-3.5 py-3 border-b border-slate-800 bg-[#131d33] flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setActiveThreadId(phone, null)}
          className="p-2 rounded-xl hover:bg-slate-800 text-slate-200 transition"
          title="Quay lại danh sách"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {headerChar.avatarImage ? (
          <img
            src={headerChar.avatarImage}
            alt={headerChar.name}
            className="w-10 h-10 rounded-full object-cover border border-white/20 shadow"
          />
        ) : (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ backgroundColor: headerChar.avatarColor }}
          >
            {headerChar.avatarText}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold text-white truncate">{selectedThread.title}</div>
          <div className="text-xs text-slate-400 truncate flex items-center gap-1">
            {isTypingNext || isAiTyping ? (
              <span className="text-emerald-400 font-semibold animate-pulse">
                đang nhập tin nhắn...
              </span>
            ) : threadAvailability === 'offline' ? (
              <span className="text-slate-400 flex items-center gap-1">
                <WifiOff className="w-3 h-3" /> Ngoại tuyến
              </span>
            ) : threadAvailability === 'blocked' && phone === 'minh' ? (
              <span className="text-rose-400/90 flex items-center gap-1">
                <Ban className="w-3 h-3" /> Không thể nhắn tin
              </span>
            ) : (
              selectedThread.subtitle
            )}
          </div>
        </div>

        {isTypingNext && (
          <button
            type="button"
            onClick={() =>
              setVisibleCountByThread((prev) => ({
                ...prev,
                [selectedThread.id]: messages.length,
              }))
            }
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1 shrink-0"
            title="Hiện nhanh toàn bộ tin nhắn"
          >
            <FastForward className="w-3.5 h-3.5" /> Nhanh
          </button>
        )}
      </div>

      {/* Tin nhắn tự nhiên 100% — KHÔNG gắn nút [Ghim] lộ liễu */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2.5">
        {displayedMessages.map((m) => {
          if (m.senderId === 'system') {
            return (
              <div
                key={m.id}
                className="text-center text-xs text-slate-300 bg-[#131d33] border border-slate-700/80 rounded-xl px-3 py-2 my-2"
              >
                {m.text}
              </div>
            );
          }

          const isSelf =
            (phone === 'minh' && m.senderId === 'minh') ||
            (phone === 'phuonganh' && m.senderId === 'phuonganh');

          const senderChar = CHARACTERS[m.senderId];

          return (
            <div
              key={m.id}
              className={`flex items-end gap-2 ${isSelf ? 'justify-end' : 'justify-start'}`}
            >
              {!isSelf && (
                <div className="shrink-0 mb-5">
                  {senderChar.avatarImage ? (
                    <img
                      src={senderChar.avatarImage}
                      alt={senderChar.shortName}
                      className="w-7 h-7 rounded-full object-cover border border-white/20"
                    />
                  ) : (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ backgroundColor: senderChar.avatarColor }}
                    >
                      {senderChar.avatarText}
                    </div>
                  )}
                </div>
              )}

              <div className={`flex flex-col max-w-[84%] ${isSelf ? 'items-end' : 'items-start'}`}>
                {/* Hiện tên người gửi khi ở trong Nhóm Chat */}
                {!isSelf && selectedThread.isGroup && (
                  <span className="text-[11px] font-bold text-[#e5be78] ml-1 mb-0.5">
                    {senderChar.name}
                  </span>
                )}

                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow ${
                    m.isGlitch
                      ? 'bg-[#2a1726] border border-amber-400/70 text-amber-100 font-mono-tech'
                      : m.isDeleted
                      ? 'bg-slate-900/70 border border-dashed border-slate-700 text-slate-400 italic'
                      : isSelf
                      ? 'bg-sky-600 text-white rounded-br-sm'
                      : m.senderId === 'unknown443'
                      ? 'bg-[#17233d] border border-[#d9a85b]/45 text-slate-100 rounded-bl-sm'
                      : 'bg-[#1a2642] border border-slate-700/60 text-slate-100 rounded-bl-sm'
                  }`}
                >
                  {m.image && (
                    <button
                      type="button"
                      onClick={() => openApp(phone, 'gallery')}
                      className="block mb-2 rounded-xl overflow-hidden border border-white/20 hover:opacity-95 transition text-left"
                    >
                      <img
                        src={m.image}
                        alt={m.imageCaption ?? 'Ảnh đính kèm'}
                        className="w-full max-h-52 object-cover"
                      />
                      <div className="px-2.5 py-1.5 bg-[#0b1120]/90 text-xs text-sky-300 flex items-center justify-between font-semibold">
                        <span className="truncate">{m.imageCaption ?? 'Mở trong Thư viện Ảnh'}</span>
                        <span className="shrink-0 ml-1 underline">Mở ảnh →</span>
                      </div>
                    </button>
                  )}

                  <p className="whitespace-pre-line">{m.text}</p>
                </div>
                <span className="text-[10.5px] text-slate-400 mt-0.5 px-1 font-mono-tech">
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {(isTypingNext || isAiTyping) && (
          <div className="flex items-end gap-2">
            {headerChar.avatarImage && (
              <img
                src={headerChar.avatarImage}
                alt={headerChar.shortName}
                className="w-7 h-7 rounded-full object-cover border border-white/20"
              />
            )}
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#1a2642] border border-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#e5be78] animate-bounce [animation-delay:-0.25s]" />
              <span className="w-2 h-2 rounded-full bg-[#e5be78] animate-bounce [animation-delay:-0.12s]" />
              <span className="w-2 h-2 rounded-full bg-[#e5be78] animate-bounce" />
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Nút quay lại Phòng CLB (Đèn Pin) nếu đang ở giữa bước điều tra phòng CLB */}
      {canReenterClub && (
        <div className="p-3 border-t border-slate-800 bg-[#131d33] shrink-0">
          <button
            type="button"
            onClick={openFlashlightScene}
            className="w-full py-2.5 px-4 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center justify-center gap-2 shadow transition"
          >
            <Flashlight className="w-4 h-4" /> Lẻn vào Phòng CLB Tầng 3 (Đèn Pin)
          </button>
        </div>
      )}

      {/* Cơ chế TỰ GÕ BẰNG CHỨNG trực tiếp trong khung chat (18:55, 72C-419.83...) */}
      {activeChallenge && (
        <form
          onSubmit={handleChallengeSubmit}
          className="p-3 border-t border-slate-800 bg-[#131d33] space-y-2 shrink-0"
        >
          <div className="text-xs font-semibold text-[#e5be78] leading-snug">
            {activeChallenge.prompt}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={challengeInput}
              onChange={(e) => setChallengeInput(e.target.value)}
              placeholder={activeChallenge.placeholder}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0b1120] border border-slate-600 focus:border-[#e5be78] focus:outline-none text-sm font-mono-tech text-white placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center gap-1.5 shrink-0 transition"
            >
              <Send className="w-4 h-4" /> Gửi
            </button>
          </div>
        </form>
      )}

      {/* Lựa chọn hội thoại + Thanh Đếm Ngược Sinh Tử nếu có */}
      {!activeChallenge && availableChoices.length > 0 && (
        <div className="px-3 py-2.5 border-t border-slate-800 bg-[#131d33] space-y-2 shrink-0">
          {timeLeft !== null && currentNode?.timeLimitSec ? (
            <div className="space-y-1.5 mb-1">
              <div className="flex items-center justify-between text-xs font-mono-tech font-extrabold">
                <span className={timeLeft <= 4 ? 'text-rose-400 animate-pulse flex items-center gap-1' : 'text-[#e5be78] flex items-center gap-1'}>
                  <Clock className="w-3.5 h-3.5" /> PHẢN ỨNG NHANH!
                </span>
                <span className={timeLeft <= 4 ? 'text-rose-400 text-sm' : 'text-[#e5be78]'}>
                  00:{String(timeLeft).padStart(2, '0')}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ease-linear ${
                    timeLeft <= 4 ? 'bg-rose-500' : 'bg-[#e5be78]'
                  }`}
                  style={{ width: `${(timeLeft / currentNode.timeLimitSec) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 font-bold">
                {canUseFreeformAi ? `Gợi ý trả lời nhanh (${availableChoices.length})` : 'Phản hồi của Lai Bâng:'}
              </span>
              {canUseFreeformAi && (
                <button
                  type="button"
                  onClick={() => setShowQuickReplies((v) => !v)}
                  className="text-[11px] text-[#e5be78] hover:text-amber-200 flex items-center gap-0.5 font-bold"
                >
                  {showQuickReplies ? (
                    <>
                      Thu gọn <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      Mở gợi ý <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {(showQuickReplies || timeLeft !== null || !canUseFreeformAi) &&
            availableChoices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChoice(selectedThread.id, ch)}
                className="w-full text-left px-3.5 py-2 rounded-xl text-[13px] leading-snug transition border active:scale-[0.99] bg-[#1a2642] hover:bg-[#223154] border-slate-700 text-slate-100"
              >
                {ch.label}
              </button>
            ))}
        </div>
      )}

      {/* Thanh nhắn tin TỰ DO với Gemini AI (Chế độ Lai — gõ bất cứ câu hỏi / chất vấn nào) */}
      {canUseFreeformAi && !activeChallenge && (
        <form
          onSubmit={handleFreeformSubmit}
          className="px-3 py-2.5 border-t border-slate-800/90 bg-[#0d1527] space-y-1.5 shrink-0"
        >
          {aiError && (
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-amber-950/70 border border-amber-500/40 text-[11px] text-amber-200">
              <span className="truncate">{aiError}</span>
              <button
                type="button"
                onClick={() => setAiSettingsOpen(true)}
                className="shrink-0 underline font-bold text-[#f3cc86]"
              >
                Cài đặt AI
              </button>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={freeformInput}
                onChange={(e) => setFreeformInput(e.target.value)}
                disabled={isAiTyping}
                maxLength={500}
                placeholder={`Nhắn tự do cho ${
                  selectedThread.isGroup ? 'Nhóm Khối 12' : headerChar.shortName
                }...`}
                className="w-full pl-3.5 pr-9 py-2.5 rounded-2xl bg-[#131d33] border border-slate-700 focus:border-[#e5be78] focus:outline-none text-sm text-white placeholder:text-slate-500 disabled:opacity-60"
              />
              <Sparkles
                className={`w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 ${
                  isAiTyping ? 'text-emerald-400 animate-spin' : 'text-[#e5be78]/70'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={isAiTyping || !freeformInput.trim()}
              className="p-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 disabled:text-slate-500 text-white transition shrink-0"
              title="Gửi tin nhắn tự do tới Gemini AI"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Thanh báo khóa nhắn tin khi nhân vật đã NGOẠI TUYẾN hoặc ĐÃ CHẶN */}
      {phone === 'minh' && threadAvailability !== 'online' && !activeChallenge && (
        <div className="px-3.5 py-2.5 border-t border-slate-800 bg-[#0d1527] text-xs text-slate-400 flex items-center justify-center gap-2 shrink-0 text-center">
          {threadAvailability === 'offline' ? (
            <WifiOff className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <Ban className="w-4 h-4 text-rose-400/80 shrink-0" />
          )}
          <span>{threadUnavailableReason}</span>
        </div>
      )}

      {phone === 'phuonganh' && (
        <div className="px-3 py-2 border-t border-slate-800 bg-[#131d33] text-xs text-slate-400 flex items-center justify-center gap-1.5 shrink-0">
          <ShieldAlert className="w-4 h-4 text-slate-400" />
          Lịch sử tin nhắn cũ (Chỉ đọc — không có SIM)
        </div>
      )}
    </div>
  );
};
