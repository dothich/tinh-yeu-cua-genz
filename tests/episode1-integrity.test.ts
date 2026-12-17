import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALLOWED_THREAD_IDS,
  buildCharacterSystemInstruction,
  getLockedNodeReason,
  sanitizeAiResponse,
} from '../shared/aiChatEngine.mjs';
import { CHARACTERS } from '../src/data/characters';
import { EPISODE_1 } from '../src/data/episodes';
import { getInGameClock, getNextThreadTimestamp } from '../src/utils/gameClock';
import {
  applyChatNode,
  createInitialGameState,
  syncThreadsWithFlags,
} from '../src/store/useGameStore';
import { GameSaveState, NotificationToast } from '../src/types/game';

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

function pickChoice(state: GameSaveState, threadId: string, choiceId: string): GameSaveState {
  const toasts: NotificationToast[] = [];
  const glitch = { triggered: false };
  const thread = EPISODE_1.threads.find((t) => t.id === threadId)!;
  const ts = state.threadStates[threadId]!;
  expect(ts, `Thread ${threadId} chưa được mở`).toBeDefined();
  const node = thread.nodes![ts.currentNodeId]!;
  const choice = node.choices!.find((c) => c.id === choiceId)!;
  expect(choice, `Không tìm thấy choice ${choiceId} ở ${threadId}:${ts.currentNodeId}`).toBeDefined();

  const nextTrust = { ...state.trust };
  if (choice.trustDelta) {
    Object.entries(choice.trustDelta).forEach(([k, v]) => {
      const key = k as keyof typeof nextTrust;
      nextTrust[key] = Math.max(0, Math.min(100, (nextTrust[key] ?? 0) + (v ?? 0)));
    });
  }

  const nextExposure = Math.max(0, Math.min(100, (state.exposure ?? 0) + (choice.exposureDelta ?? 0)));

  let next: GameSaveState = {
    ...state,
    trust: nextTrust,
    exposure: nextExposure,
    flags: Array.from(new Set([...state.flags, ...(choice.setFlags ?? [])])),
    pinnedClueIds: Array.from(new Set([...state.pinnedClueIds, ...(choice.unlockClueIds ?? [])])),
  };
  next = applyChatNode(next, EPISODE_1, threadId, choice.nextNodeId, toasts, glitch);
  return syncThreadsWithFlags(next, EPISODE_1, toasts, glitch);
}

function triggerTimeout(state: GameSaveState, threadId: string): GameSaveState {
  const toasts: NotificationToast[] = [];
  const glitch = { triggered: false };
  const thread = EPISODE_1.threads.find((t) => t.id === threadId)!;
  const ts = state.threadStates[threadId]!;
  const node = thread.nodes![ts.currentNodeId]!;
  expect(node.timeoutNodeId, `Node ${threadId}:${ts.currentNodeId} không có timeoutNodeId`).toBeDefined();
  let next = applyChatNode(state, EPISODE_1, threadId, node.timeoutNodeId!, toasts, glitch);
  return syncThreadsWithFlags(next, EPISODE_1, toasts, glitch);
}

function solveChallenge(state: GameSaveState, threadId: string, answer: string): GameSaveState {
  const toasts: NotificationToast[] = [];
  const glitch = { triggered: false };
  const thread = EPISODE_1.threads.find((t) => t.id === threadId)!;
  const ts = state.threadStates[threadId]!;
  const ch = thread.nodes![ts.currentNodeId]!.inputChallenge!;
  expect(ch, `Thiếu inputChallenge ở ${threadId}:${ts.currentNodeId}`).toBeDefined();
  const norm = (s: string) => s.trim().toLowerCase().replace(/[\s\-_]/g, '');
  const rawLower = answer.trim().toLowerCase();
  expect(
    ch.acceptedAnswers.some((a) => {
      const na = norm(a);
      return na === norm(answer) || rawLower.includes(a.toLowerCase()) || (na.length >= 3 && norm(answer).includes(na));
    })
  ).toBe(true);

  const nextTrust = { ...state.trust };
  if (ch.trustDelta) {
    Object.entries(ch.trustDelta).forEach(([k, v]) => {
      const key = k as keyof typeof nextTrust;
      nextTrust[key] = Math.max(0, Math.min(100, (nextTrust[key] ?? 0) + (v ?? 0)));
    });
  }

  let next: GameSaveState = {
    ...state,
    trust: nextTrust,
    flags: Array.from(new Set([...state.flags, ...(ch.setFlags ?? [])])),
    pinnedClueIds: Array.from(new Set([...state.pinnedClueIds, ...(ch.unlockClueIds ?? [])])),
  };
  next = applyChatNode(next, EPISODE_1, threadId, ch.nextNodeId, toasts, glitch);
  return syncThreadsWithFlags(next, EPISODE_1, toasts, glitch);
}

function addFlags(state: GameSaveState, flags: string[], clues: string[] = []): GameSaveState {
  const toasts: NotificationToast[] = [];
  const glitch = { triggered: false };
  const next: GameSaveState = {
    ...state,
    flags: Array.from(new Set([...state.flags, ...flags])),
    pinnedClueIds: Array.from(new Set([...state.pinnedClueIds, ...clues])),
  };
  return syncThreadsWithFlags(next, EPISODE_1, toasts, glitch);
}

describe('Tính toàn vẹn dữ liệu & Kịch bản Hardcore v3.0 — Tình yêu của GenZ', () => {
  it('chứa chính xác danh sách tên nhân vật đã chốt (Lai Bâng, Six & 6 nhân vật phụ)', () => {
    expect(CHARACTERS.minh.name).toBe('Lai Bâng');
    expect(CHARACTERS.phuonganh.name).toBe('Six');
    expect(CHARACTERS.nhan.name).toBe('Nguyễn Lê Hương Nhàn');
    expect(CHARACTERS.huy.name).toBe('Đặng Gia Huy');
    expect(CHARACTERS.trung.name).toBe('Hà Văn Trung');
    expect(CHARACTERS.cuong.name).toBe('Vũ Mạnh Cường');
    expect(CHARACTERS.phuongem.name).toBe('Giáp Phương Em');
    expect(CHARACTERS.bopbop.name).toBe('Đại Úy Bốp Bốp');
  });

  it('mọi đường dẫn ảnh đều tồn tại file thật trên đĩa', () => {
    const assetRefs = new Set<string>();
    Object.values(CHARACTERS).forEach((c) => {
      if (c.avatarImage) assetRefs.add(c.avatarImage);
    });
    EPISODE_1.photos.forEach((p) => assetRefs.add(p.imageSrc));
    EPISODE_1.clues.forEach((c) => {
      if (c.imageThumb) assetRefs.add(c.imageThumb);
    });
    EPISODE_1.cutscenes.forEach((cs) => assetRefs.add(cs.backgroundImg));

    expect(assetRefs.size).toBeGreaterThanOrEqual(15);
    for (const rel of assetRefs) {
      const cleanRel = rel.replace(/^\.\//, '');
      const fullPath = path.join(PUBLIC_DIR, cleanRel);
      expect(fs.existsSync(fullPath), `Thiếu tệp ảnh: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      const minBytes = fullPath.endsWith('.svg') ? 1_000 : 10_000;
      expect(stat.size).toBeGreaterThan(minBytes);
    }
  });

  it('toàn bộ cây hội thoại (kể cả timeoutNodeId, 2 Nhóm Chat & inputChallenge) không đứt gãy', () => {
    const clueIds = new Set(EPISODE_1.clues.map((c) => c.id));
    expect(EPISODE_1.threads.filter((t) => t.isGroup).length).toBeGreaterThanOrEqual(2);

    for (const thread of EPISODE_1.threads) {
      if (thread.initialNodeId) {
        expect(thread.nodes?.[thread.initialNodeId]).toBeDefined();
      }
      if (thread.nodes) {
        for (const node of Object.values(thread.nodes)) {
          if (node.nextNodeId) expect(thread.nodes[node.nextNodeId]).toBeDefined();
          if (node.timeoutNodeId) expect(thread.nodes[node.timeoutNodeId]).toBeDefined();
          if (node.waitForFlag) expect(thread.nodes[node.waitForFlag.resumeNodeId]).toBeDefined();
          if (node.inputChallenge) {
            expect(thread.nodes[node.inputChallenge.nextNodeId]).toBeDefined();
            node.inputChallenge.unlockClueIds?.forEach((cid) => expect(clueIds.has(cid)).toBe(true));
          }
          node.choices?.forEach((ch) => {
            expect(thread.nodes![ch.nextNodeId]).toBeDefined();
            ch.unlockClueIds?.forEach((cid) => expect(clueIds.has(cid)).toBe(true));
          });
          node.unlockClueIds?.forEach((cid) => expect(clueIds.has(cid)).toBe(true));
        }
      }
    }
  });

  it('mở từng nhân vật theo đúng tiến trình khai thác (mở đầu chỉ 3 luồng tương tác + lịch sử Six)', () => {
    let s = createInitialGameState(EPISODE_1);
    expect(s.flags).toContain('game_started_intro');
    // Mở đầu chỉ có #443, Nhóm Khối 12, Hà Văn Trung (và lịch sử tĩnh với Six)
    expect(s.threadStates['minh_unknown443']).toBeDefined();
    expect(s.threadStates['minh_group_12']).toBeDefined();
    expect(s.threadStates['minh_trung']).toBeDefined();
    expect(s.threadStates['minh_nhan']).toBeUndefined();
    expect(s.threadStates['minh_phuongem']).toBeUndefined();
    expect(s.threadStates['minh_huy']).toBeUndefined();
    expect(s.threadStates['minh_bopbop']).toBeUndefined();
    expect(s.threadStates['minh_cuong']).toBeUndefined();

    // Lớp 2: Mở khóa máy Six -> mở Hương Nhàn & Giáp Phương Em
    s = addFlags(s, ['phone_unlocked']);
    expect(s.threadStates['minh_nhan']).toBeDefined();
    expect(s.threadStates['minh_phuongem']).toBeDefined();
    expect(s.threadStates['minh_huy']).toBeUndefined();
    expect(s.threadStates['minh_bopbop']).toBeUndefined();

    // Lớp 3: Khai thác xong Hương Nhàn -> mở Đặng Gia Huy & Đại Úy Bốp Bốp
    s = addFlags(s, ['nhan_confessed']);
    expect(s.threadStates['minh_huy']).toBeDefined();
    expect(s.threadStates['minh_bopbop']).toBeDefined();
    expect(s.threadStates['minh_cuong']).toBeUndefined();

    // Lớp 4: Đánh sập Đặng Gia Huy -> mở Vũ Mạnh Cường
    s = addFlags(s, ['huy_confessed']);
    expect(s.threadStates['minh_cuong']).toBeDefined();
  });

  it('cơ chế Hậu quả thật: sập bẫy Đặng Gia Huy kích hoạt Bad Ending & hết giờ đếm ngược tăng Lộ Diện', () => {
    // 1. Sập bẫy khai thật đang giữ máy Six với Đặng Gia Huy (sau khi mở lớp 3)
    let trapped = createInitialGameState(EPISODE_1);
    trapped = addFlags(trapped, ['phone_unlocked', 'nhan_confessed']);
    trapped = pickChoice(trapped, 'minh_huy', 'hy_trap_confess_phone');
    expect(trapped.exposure).toBe(100);
    expect(trapped.badEndingReason).toContain('ĐẶNG GIA HUY');
    expect(trapped.threadStates['minh_huy']?.currentNodeId).toBe('huy_bad_ending_wipe');

    // 2. Hết giờ đếm ngược 14 giây ở #443 -> +10% Lộ Diện và #443 tắt sóng
    let timedOut = createInitialGameState(EPISODE_1);
    timedOut = triggerTimeout(timedOut, 'minh_unknown443');
    expect(timedOut.exposure).toBe(10);
    expect(timedOut.threadStates['minh_unknown443']?.currentNodeId).toBe('u443_go_dark');

    // 3. Lỡ mồm cộng dồn Exposure >= 100% -> kích hoạt Bad Ending
    let exposed = createInitialGameState(EPISODE_1);
    exposed = pickChoice(exposed, 'minh_group_12', 'grp_c1'); // +30
    exposed = addFlags(exposed, ['phone_unlocked']);
    exposed = pickChoice(exposed, 'minh_nhan', 'nh_c0_accuse_early');
    exposed = solveChallenge(exposed, 'minh_nhan', 'Trạm Gío');
    exposed = pickChoice(exposed, 'minh_nhan', 'nh_c3_leak'); // +25 -> 55
    exposed = addFlags(exposed, ['huy_confessed']);
    exposed = pickChoice(exposed, 'minh_cuong', 'cg_c1_trap'); // +45 -> 100!
    expect(exposed.exposure).toBe(100);
    expect(exposed.badEndingReason).toContain('100%');
  });

  it('giả lập Full Playthrough v3.5 (Phi tuyến + 3 lần tự gõ Trạm Gío, 18:55, 72C-419.83 + Đèn Pin + 2 nhánh kết)', () => {
    let s = createInitialGameState(EPISODE_1);

    // #443, Nhóm khối 12 (giữ bình tĩnh không lộ diện), Hà Văn Trung, Mở khóa 181026
    s = pickChoice(s, 'minh_unknown443', 'u443_c1_b');
    s = pickChoice(s, 'minh_group_12', 'grp_c2');
    s = pickChoice(s, 'minh_trung', 'tr_c1_a');
    s = addFlags(s, ['phone_unlocked'], ['clue_1810_shift']);
    expect(s.exposure).toBe(0);

    // Đấu trí với Hương Nhàn: tự gõ bằng chứng "Trạm Gío" -> giữ kín máy Six ở vòng 2
    s = pickChoice(s, 'minh_nhan', 'nh_c0_ask');
    s = pickChoice(s, 'minh_nhan', 'nh_c1_a');
    s = solveChallenge(s, 'minh_nhan', 'Trạm Gío');
    s = pickChoice(s, 'minh_nhan', 'nh_c3_soft');
    s = pickChoice(s, 'minh_nhan', 'nh_c4_a');
    expect(s.flags).toContain('nhan_confessed');

    // Đặng Gia Huy (từ chối bẫy, gài ngược -> tự gõ 18:55 -> màn Đèn Pin phòng CLB -> hạ gục)
    s = pickChoice(s, 'minh_huy', 'hy_c1_deny_phone');
    s = solveChallenge(s, 'minh_huy', '18:55');
    expect(s.flags).toContain('huy_lied_about_printer');

    // Đại Úy Bốp Bốp (tự gõ biển số 72C-419.83)
    s = pickChoice(s, 'minh_bopbop', 'bb_c1_a');
    s = solveChallenge(s, 'minh_bopbop', '72C-419.83');
    expect(s.flags).toContain('hotspot_cctv_plate');

    // Hoàn thành màn Đèn Pin phòng CLB (vượt qua kẻ đi tuần ngoài hành lang)
    s = addFlags(s, ['flashlight_scene_completed'], ['clue_club_debt']);
    s = pickChoice(s, 'minh_huy', 'hy_c2_deduct');
    s = pickChoice(s, 'minh_huy', 'hy_c3_b');
    expect(s.flags).toContain('huy_confessed');

    // Giáp Phương Em, Vũ Mạnh Cường (đánh lạc hướng không khai máy!), Ghi chú mật, GPS Kho 4, Khôi phục ảnh 18/10
    s = pickChoice(s, 'minh_phuongem', 'pe_c1_a');
    s = pickChoice(s, 'minh_cuong', 'cg_c1_bluff');
    s = addFlags(
      s,
      ['note_secret_unlocked', 'voicememo_analyzed', 'gps_kho4_confirmed'],
      ['clue_secret_note', 'clue_gps_kho4']
    );
    s = pickChoice(s, 'minh_bopbop', 'bb_c2_a');
    s = addFlags(s, ['deleted_folder_unlocked'], ['clue_warehouse_1810']);
    expect(s.flags).toContain('ending_triggered');
    s = pickChoice(s, 'minh_unknown443', 'u443_end_c1');
    expect(s.endingReached).toBe('secret');
    expect(s.badEndingReason).toBeNull();

    // Nhánh Standard Ending
    let std = createInitialGameState(EPISODE_1);
    std = pickChoice(std, 'minh_unknown443', 'u443_c1_a');
    std = addFlags(std, ['phone_unlocked', 'nhan_confessed', 'huy_confessed']);
    std = pickChoice(std, 'minh_phuongem', 'pe_c1_b');
    std = pickChoice(std, 'minh_bopbop', 'bb_c1_b');
    std = addFlags(std, ['note_secret_unlocked', 'gps_kho4_confirmed', 'deleted_folder_unlocked']);
    std = pickChoice(std, 'minh_unknown443', 'u443_end_c2');
    expect(std.endingReached).toBe('standard');
  });

  it('kiểm tra đầy đủ 6 Cutscenes (gồm 2 nhánh kết), 3 file Audio thoại thật, 4 Vật chứng Đèn Pin, Web, Cuộc gọi và 15 Manh mối', () => {
    expect(EPISODE_1.cutscenes).toHaveLength(6);
    expect(EPISODE_1.flashlightItems).toHaveLength(4);
    expect(EPISODE_1.clues).toHaveLength(15);
    expect(EPISODE_1.deductions).toHaveLength(4);
    expect(EPISODE_1.webArticles.length).toBeGreaterThanOrEqual(5);
    expect(EPISODE_1.dialableNumbers.length).toBeGreaterThanOrEqual(5);

    const audioRefs = [
      ...EPISODE_1.voiceMemos.map((v) => v.audioSrc).filter(Boolean),
      ...EPISODE_1.incomingCalls.map((c) => c.audioSrc).filter(Boolean),
    ] as string[];
    expect(audioRefs).toHaveLength(3);
    for (const rel of audioRefs) {
      const fullPath = path.join(PUBLIC_DIR, rel.replace(/^\.\//, ''));
      expect(fs.existsSync(fullPath), `Thiếu tệp audio: ${fullPath}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(100_000);
    }
  });

  it('kiểm tra AI Persona Engine & Sanitizer cho toàn bộ 8 luồng chat Gemini AI', () => {
    expect(ALLOWED_THREAD_IDS.size).toBe(8);
    for (const threadId of ALLOWED_THREAD_IDS) {
      const prompt = buildCharacterSystemInstruction(threadId, { flags: [], pinnedClueIds: [], exposure: 0 });
      expect(prompt.length).toBeGreaterThan(200);
    }

    const sanitized = sanitizeAiResponse(
      JSON.stringify({
        replies: [{ senderId: 'hacker_invalid', text: 'Xin chào' }],
        exposureDelta: 999,
        trustDelta: -99,
        suspicionDelta: 50,
        triggeredAction: 'invalid_action',
        systemWarning: 'Cảnh báo test',
      }),
      'minh_huy'
    );
    expect(sanitized.replies[0].senderId).toBe('huy');
    expect(sanitized.exposureDelta).toBe(100);
    expect(sanitized.trustDelta).toBe(-15);
    expect(sanitized.suspicionDelta).toBe(15);
    expect(sanitized.triggeredAction).toBe('none');

    // Kiểm tra khóa 2 tầng cho các node ngoại tuyến / đã chặn
    expect(getLockedNodeReason('u443_go_dark')).toBeTruthy();
    expect(getLockedNodeReason('u443_finale_police')).toBeTruthy();
    expect(getLockedNodeReason('u443_finale_solo')).toBeTruthy();
    expect(getLockedNodeReason('cuong_threat')).toBeTruthy();
    expect(getLockedNodeReason('huy_excuse_printer')).toBeTruthy();
    expect(getLockedNodeReason('nhan_start')).toBeNull();

    const u443 = EPISODE_1.threads.find((t) => t.id === 'minh_unknown443')!;
    const cuong = EPISODE_1.threads.find((t) => t.id === 'minh_cuong')!;
    const huy = EPISODE_1.threads.find((t) => t.id === 'minh_huy')!;
    expect(u443.nodes?.u443_go_dark.availability).toBe('offline');
    expect(u443.nodes?.u443_finale_police.availability).toBe('offline');
    expect(u443.nodes?.u443_finale_solo.availability).toBe('offline');
    expect(cuong.nodes?.cuong_threat.availability).toBe('blocked');
    expect(huy.nodes?.huy_excuse_printer.availability).toBe('offline');

    // Kiểm tra đồng hồ trong game luôn nằm trong khung đêm 20:xx–21:xx
    const init = createInitialGameState(EPISODE_1);
    expect(getInGameClock(init)).toMatch(/^2[01]:\d{2}$/);
    expect(getNextThreadTimestamp(init, 'minh_nhan', 1)).toMatch(/^2[01]:\d{2}$/);
  });

  it('kiểm định toàn diện v4.1 Final Polish (không lộ đáp án, logic số điện thoại, 1 cặp duy nhất & đồng bộ audio)', () => {
    // 1. Bảng Manh Mối & Suy luận không được giải hộ đáp án
    const clueById = Object.fromEntries(EPISODE_1.clues.map((c) => [c.id, c]));
    const dedById = Object.fromEntries(EPISODE_1.deductions.map((d) => [d.id, d]));
    expect(clueById.clue_confession_4439.summary).not.toContain('Trạm Gío');
    expect(clueById.clue_confession_4439.summary).not.toContain('... !');
    expect(clueById.clue_nhan_typing.summary).not.toContain('Trạm Gío');
    expect(clueById.clue_wallet_cuong.summary).not.toContain('K - H - O - 4');
    expect(clueById.clue_voicememo_0047.summary).not.toContain('còi tàu');
    expect(dedById.deduction_confession.conclusion).not.toContain('Trạm Gío');
    expect(dedById.deduction_final_pin.conclusion).not.toContain('4434');

    // 2. Số điện thoại Lai Bâng và Six tách biệt, không dính nghịch lý 181-026
    const lbLogOnSix = EPISODE_1.callLogs.find((c) => c.id === 'cl_pa_4')!;
    const sixLogOnLb = EPISODE_1.callLogs.find((c) => c.id === 'cl_lb_2')!;
    expect(lbLogOnSix.phoneNumber).not.toBe(sixLogOnLb.phoneNumber);
    expect(lbLogOnSix.phoneNumber).not.toContain('181-026');
    expect(sixLogOnLb.phoneNumber).not.toContain('181-026');

    // 3. Cuộc gọi Vũ Mạnh Cường có nhánh gọi sớm chống spoil
    const cuongDial = EPISODE_1.dialableNumbers.find((d) => d.number === '0987124432')!;
    expect(cuongDial.fullTranscriptFlag).toBe('cuong_threatened');
    expect(cuongDial.earlyTranscript?.length).toBeGreaterThanOrEqual(2);
    const earlyJoined = cuongDial.earlyTranscript!.map((l) => l.text).join(' ');
    expect(earlyJoined).not.toContain('18/10');
    expect(earlyJoined).not.toContain('chặn tin nhắn');

    // 4. Cuộc gọi khẩn #443 có atSec đồng bộ và không phá nhập vai "Bảng Manh Mối"
    const call443 = EPISODE_1.incomingCalls[0];
    expect(call443.lines.every((l) => typeof l.atSec === 'number')).toBe(true);
    expect(call443.lines.map((l) => l.text).join(' ')).not.toContain('Bảng Manh Mối');

    // 5. Khóa thanh chat AI ở các phán quyết đếm ngược sinh tử
    const u443 = EPISODE_1.threads.find((t) => t.id === 'minh_unknown443')!;
    const nhan = EPISODE_1.threads.find((t) => t.id === 'minh_nhan')!;
    expect(u443.nodes?.u443_finale_shock.disableAiInput).toBe(true);
    expect(nhan.nodes?.nhan_round2_deny.disableAiInput).toBe(true);

    // 6. Avatar 2D .jpg đồng bộ cho Giáp Phương Em
    expect(CHARACTERS.phuongem.avatarImage).toBe('./assets/avatars/phuongem_avatar.jpg');

    // 7. Mọi sector trong DataRecoveryGame có đúng 1 cặp duy nhất đạt tổng mục tiêu
    const stages: Array<{ target: number; cells: number[] }> = [
      { target: 18, cells: [3, 7, 13, 8, 11, 4, 16, 6, 9] },
      { target: 43, cells: [14, 21, 19, 27, 12, 24, 33, 17, 25] },
      { target: 83, cells: [36, 41, 29, 45, 53, 34, 42, 31, 48] },
      { target: 121, cells: [49, 64, 53, 71, 44, 67, 57, 39, 62] },
    ];
    for (const st of stages) {
      let pairs = 0;
      for (let i = 0; i < st.cells.length; i++) {
        for (let j = i + 1; j < st.cells.length; j++) {
          if (st.cells[i] + st.cells[j] === st.target) pairs++;
        }
      }
      expect(pairs, `Sector tổng ${st.target} phải có đúng 1 cặp duy nhất`).toBe(1);
    }
  });
});
