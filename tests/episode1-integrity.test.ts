import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHARACTERS } from '../src/data/characters';
import { EPISODE_1 } from '../src/data/episodes';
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

  let next: GameSaveState = {
    ...state,
    trust: nextTrust,
    flags: Array.from(new Set([...state.flags, ...(choice.setFlags ?? [])])),
    pinnedClueIds: Array.from(new Set([...state.pinnedClueIds, ...(choice.unlockClueIds ?? [])])),
  };
  next = applyChatNode(next, EPISODE_1, threadId, choice.nextNodeId, toasts, glitch);
  return syncThreadsWithFlags(next, EPISODE_1, toasts, glitch);
}

function solveChallenge(state: GameSaveState, threadId: string, answer: string): GameSaveState {
  const toasts: NotificationToast[] = [];
  const glitch = { triggered: false };
  const thread = EPISODE_1.threads.find((t) => t.id === threadId)!;
  const ts = state.threadStates[threadId]!;
  const ch = thread.nodes![ts.currentNodeId]!.inputChallenge!;
  expect(ch, `Thiếu inputChallenge ở ${threadId}:${ts.currentNodeId}`).toBeDefined();
  const norm = (s: string) => s.trim().toLowerCase().replace(/[\s\-._]/g, '');
  expect(ch.acceptedAnswers.some((a) => norm(a) === norm(answer))).toBe(true);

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

describe('Tính toàn vẹn dữ liệu & Kịch bản Đại Tu Tập 1 v2.0 — Tình yêu của GenZ', () => {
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

  it('toàn bộ cây hội thoại (kể cả 2 Nhóm Chat & inputChallenge) không đứt gãy', () => {
    const clueIds = new Set(EPISODE_1.clues.map((c) => c.id));
    expect(EPISODE_1.threads.filter((t) => t.isGroup).length).toBeGreaterThanOrEqual(2);

    for (const thread of EPISODE_1.threads) {
      if (thread.initialNodeId) {
        expect(thread.nodes?.[thread.initialNodeId]).toBeDefined();
      }
      if (thread.nodes) {
        for (const node of Object.values(thread.nodes)) {
          if (node.nextNodeId) expect(thread.nodes[node.nextNodeId]).toBeDefined();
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

  it('giả lập Full Playthrough v2.0 (Đấu trí đa vòng + Tự gõ 18:55 & 72C-419.83 + Đèn Pin phòng CLB + 2 nhánh kết)', () => {
    let s = createInitialGameState(EPISODE_1);
    expect(s.flags).toContain('game_started_intro');
    expect(s.threadStates['minh_group_12']).toBeDefined();

    // Chương 1.1: #443, Nhóm khối 12, Trung, Mở khóa 181026
    s = pickChoice(s, 'minh_unknown443', 'u443_c1_b');
    s = pickChoice(s, 'minh_group_12', 'grp_c2');
    s = pickChoice(s, 'minh_trung', 'tr_c1_a');
    s = addFlags(s, ['phone_unlocked'], ['clue_1810_shift']);

    // Chương 1.2: Đấu trí 3 vòng với Hương Nhàn (thử cả chọn bẫy rồi chọn đúng!)
    s = pickChoice(s, 'minh_nhan', 'nh_c1_b');
    s = pickChoice(s, 'minh_nhan', 'nh_trap_1'); // bẫy sai -> bắt phản biện lại
    s = pickChoice(s, 'minh_nhan', 'nh_c2_deduct_retry'); // đúng lỗi "Trạm Gío" + "... !"
    s = pickChoice(s, 'minh_nhan', 'nh_c3_soft'); // đòn chốt 4 tin thu hồi
    s = pickChoice(s, 'minh_nhan', 'nh_c4_a');
    expect(s.flags).toContain('nhan_confessed');

    // Chương 1.3: Đặng Gia Huy (tự gõ 18:55 -> màn Đèn pin phòng CLB -> hạ gục!) + Đại Úy Bốp Bốp (tự gõ 72C-419.83)
    s = pickChoice(s, 'minh_huy', 'hy_c1_a');
    s = solveChallenge(s, 'minh_huy', '18:55');
    expect(s.flags).toContain('huy_lied_about_printer');

    s = pickChoice(s, 'minh_bopbop', 'bb_c1_a');
    s = solveChallenge(s, 'minh_bopbop', '72C-419.83');
    expect(s.flags).toContain('hotspot_cctv_plate');

    // Hoàn thành màn Đèn Pin phòng CLB
    s = addFlags(s, ['flashlight_scene_completed'], ['clue_club_debt']);
    s = pickChoice(s, 'minh_huy', 'hy_c2_deduct');
    s = pickChoice(s, 'minh_huy', 'hy_c3_b');
    expect(s.flags).toContain('huy_confessed');

    // Chương 1.4 – 1.6: Giáp Phương Em, Vũ Mạnh Cường, Ghi chú mật, GPS Kho 4, Khôi phục ảnh 18/10
    s = pickChoice(s, 'minh_phuongem', 'pe_c1_a');
    s = pickChoice(s, 'minh_cuong', 'cg_c1_b');
    s = addFlags(s, ['note_secret_unlocked', 'voicememo_analyzed', 'gps_kho4_confirmed'], ['clue_secret_note', 'clue_gps_kho4']);
    s = pickChoice(s, 'minh_bopbop', 'bb_c2_a');
    s = addFlags(s, ['deleted_folder_unlocked'], ['clue_warehouse_1810']);
    expect(s.flags).toContain('ending_triggered');
    s = pickChoice(s, 'minh_unknown443', 'u443_end_c1');
    expect(s.endingReached).toBe('secret');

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

  it('kiểm tra đầy đủ 4 Cutscenes, 4 Vật chứng Đèn Pin, Web, Cuộc gọi và 15 Manh mối', () => {
    expect(EPISODE_1.cutscenes).toHaveLength(4);
    expect(EPISODE_1.flashlightItems).toHaveLength(4);
    expect(EPISODE_1.clues).toHaveLength(15);
    expect(EPISODE_1.deductions).toHaveLength(4);
    expect(EPISODE_1.webArticles.length).toBeGreaterThanOrEqual(5);
    expect(EPISODE_1.dialableNumbers.length).toBeGreaterThanOrEqual(4);
  });
});
