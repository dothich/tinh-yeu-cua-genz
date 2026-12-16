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

describe('Tính toàn vẹn dữ liệu & Kịch bản Tập 1 — Tình yêu của GenZ', () => {
  it('chứa chính xác danh sách tên nhân vật đã chốt của HenryTheNormie', () => {
    expect(CHARACTERS.minh.name).toBe('Lai Bâng');
    expect(CHARACTERS.phuonganh.name).toBe('Six');
    expect(CHARACTERS.nhan.name).toBe('Nguyễn Lê Hương Nhàn');
    expect(CHARACTERS.huy.name).toBe('Đặng Gia Huy');
    expect(CHARACTERS.trung.name).toBe('Hà Văn Trung');
    expect(CHARACTERS.cuong.name).toBe('Vũ Mạnh Cường');
    expect(CHARACTERS.phuongem.name).toBe('Giáp Phương Em');
    expect(CHARACTERS.bopbop.name).toBe('Đại Úy Bốp Bốp');
  });

  it('mọi đường dẫn ảnh manh mối & chân dung đều tồn tại file thật trên đĩa', () => {
    const assetRefs = new Set<string>();
    Object.values(CHARACTERS).forEach((c) => {
      if (c.avatarImage) assetRefs.add(c.avatarImage);
    });
    EPISODE_1.photos.forEach((p) => assetRefs.add(p.imageSrc));
    EPISODE_1.clues.forEach((c) => {
      if (c.imageThumb) assetRefs.add(c.imageThumb);
    });
    EPISODE_1.threads.forEach((t) => {
      t.staticMessages?.forEach((m) => {
        if (m.image) assetRefs.add(m.image);
      });
      if (t.nodes) {
        Object.values(t.nodes).forEach((n) => {
          n.messages.forEach((m) => {
            if (m.image) assetRefs.add(m.image);
          });
        });
      }
    });

    expect(assetRefs.size).toBeGreaterThanOrEqual(8);
    for (const rel of assetRefs) {
      const cleanRel = rel.replace(/^\.\//, '');
      const fullPath = path.join(PUBLIC_DIR, cleanRel);
      expect(fs.existsSync(fullPath), `Thiếu tệp ảnh: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      const minBytes = fullPath.endsWith('.svg') ? 1_000 : 10_000;
      expect(stat.size, `Ảnh rỗng hoặc quá nhỏ: ${fullPath}`).toBeGreaterThan(minBytes);
    }
  });

  it('toàn bộ cây hội thoại không có node đứt gãy hoặc clueId không tồn tại', () => {
    const clueIds = new Set(EPISODE_1.clues.map((c) => c.id));

    for (const thread of EPISODE_1.threads) {
      if (thread.initialNodeId) {
        expect(thread.nodes?.[thread.initialNodeId], `Thiếu initialNodeId cho ${thread.id}`).toBeDefined();
      }
      thread.staticMessages?.forEach((m) => {
        if (m.clueId) expect(clueIds.has(m.clueId), `Sai clueId ${m.clueId}`).toBe(true);
      });
      if (thread.nodes) {
        for (const node of Object.values(thread.nodes)) {
          if (node.nextNodeId) {
            expect(thread.nodes[node.nextNodeId], `nextNodeId lỗi ở ${thread.id}:${node.id}`).toBeDefined();
          }
          if (node.waitForFlag) {
            expect(
              thread.nodes[node.waitForFlag.resumeNodeId],
              `resumeNodeId lỗi ở ${thread.id}:${node.id}`
            ).toBeDefined();
          }
          node.choices?.forEach((ch) => {
            expect(
              thread.nodes![ch.nextNodeId],
              `choice.nextNodeId lỗi ở ${thread.id}:${node.id}:${ch.id}`
            ).toBeDefined();
            ch.unlockClueIds?.forEach((cid) => expect(clueIds.has(cid)).toBe(true));
          });
          node.unlockClueIds?.forEach((cid) => expect(clueIds.has(cid)).toBe(true));
          node.messages.forEach((m) => {
            if (m.clueId) expect(clueIds.has(m.clueId)).toBe(true);
          });
        }
      }
    }

    EPISODE_1.deductions.forEach((d) => {
      expect(clueIds.has(d.clueA)).toBe(true);
      expect(clueIds.has(d.clueB)).toBe(true);
    });
  });

  it('đủ 6 câu đố với đủ 3 tầng gợi ý và mật khẩu giải mã khớp tuyệt đối', () => {
    expect(EPISODE_1.puzzles).toHaveLength(6);
    EPISODE_1.puzzles.forEach((p) => {
      expect(p.hints).toHaveLength(3);
      p.hints.forEach((h) => expect(h.length).toBeGreaterThan(20));
    });

    const cuongTxsOldToNew = EPISODE_1.transactions
      .filter((t) => t.category === 'suspicious')
      .slice()
      .reverse();
    const derivedPrefix = cuongTxsOldToNew.map((t) => t.memo[0].toUpperCase()).join('');
    expect(derivedPrefix).toBe('KHO4');
    const secretNote = EPISODE_1.notes.find((n) => n.id === 'note_secret_locked');
    expect(secretNote?.password).toBe(`${derivedPrefix}83`);

    const nhPin = EPISODE_1.mapPins.find((p) => p.id === 'pin_nh');
    expect(nhPin?.lat).toBeCloseTo(10.39594, 4);
    expect(nhPin?.lng).toBeCloseTo(107.1164, 4);
    const correctCandidates = EPISODE_1.mapPins.filter((p) => p.isCorrectTarget);
    expect(correctCandidates).toHaveLength(1);
    expect(correctCandidates[0].id).toBe('cand_kho4');
  });

  it('giả lập Full Playthrough xuyên suốt Chương 1.1 → 1.6 đạt cả Secret Ending và Standard Ending', () => {
    // 1. Nhánh Secret Ending (chọn đồng cảm với Giáp Phương Em + bình tĩnh hợp tác Đại Úy Bốp Bốp)
    let s = createInitialGameState(EPISODE_1);
    s = pickChoice(s, 'minh_unknown443', 'u443_c1_b');
    s = pickChoice(s, 'minh_trung', 'tr_c1_a');
    s = addFlags(s, ['phone_unlocked'], ['clue_1810_shift']);

    // Chương 1.2: Chất vấn Nguyễn Lê Hương Nhàn
    s = pickChoice(s, 'minh_nhan', 'nh_c1_a');
    s = addFlags(
      s,
      ['deduction_confession_solved'],
      ['clue_confession_4439', 'clue_nhan_typing']
    );
    s = pickChoice(s, 'minh_nhan', 'nh_c2_deduct');
    s = pickChoice(s, 'minh_nhan', 'nh_c3_a');
    expect(s.flags).toContain('nhan_confessed');

    // Chương 1.3: Đặng Gia Huy + Đại Úy Bốp Bốp + CCTV
    s = pickChoice(s, 'minh_huy', 'hy_c1_a');
    s = pickChoice(s, 'minh_bopbop', 'bb_c1_a');
    expect(s.flags).toContain('huy_sent_alibi');
    expect(s.flags).toContain('cctv_received');
    s = addFlags(
      s,
      ['hotspot_huy_clock', 'hotspot_cctv_plate', 'deduction_huy_solved'],
      ['clue_huy_clock', 'clue_cctv_plate']
    );
    s = pickChoice(s, 'minh_huy', 'hy_c2_deduct');
    s = pickChoice(s, 'minh_huy', 'hy_c3_b');
    expect(s.flags).toContain('huy_confessed');

    // Chương 1.4: Giáp Phương Em, Vũ Mạnh Cường, Sao kê & Ghi chú mật
    s = pickChoice(s, 'minh_phuongem', 'pe_c1_a');
    s = pickChoice(s, 'minh_cuong', 'cg_c1_b');
    s = addFlags(s, ['clue_wallet_found', 'note_secret_unlocked'], ['clue_wallet_cuong', 'clue_secret_note']);
    expect(s.flags).toContain('map_unlocked');

    // Chương 1.5: Ghi âm 00:47 + GPS Kho 4 Sông Dinh
    s = addFlags(s, ['voicememo_analyzed', 'gps_kho4_confirmed'], ['clue_voicememo_0047', 'clue_gps_kho4']);
    s = pickChoice(s, 'minh_bopbop', 'bb_c2_a');

    // Chương 1.6: Suy luận cuối + Mở Thư mục Đã xóa + Cú Shock cuối
    s = addFlags(s, ['deduction_final_solved', 'deleted_folder_unlocked'], ['clue_warehouse_1810']);
    expect(s.flags).toContain('ending_triggered');
    s = pickChoice(s, 'minh_unknown443', 'u443_end_c1');
    expect(s.endingReached).toBe('secret');
    expect(s.flags).toContain('secret_ending_unlocked');

    // 2. Nhánh Standard Ending (chọn gắt gỏng với Phương Em & Đại Úy Bốp Bốp)
    let std = createInitialGameState(EPISODE_1);
    std = pickChoice(std, 'minh_unknown443', 'u443_c1_a');
    std = addFlags(std, [
      'phone_unlocked',
      'deduction_confession_solved',
      'nhan_confessed',
      'deduction_huy_solved',
      'huy_confessed',
    ]);
    std = pickChoice(std, 'minh_phuongem', 'pe_c1_b');
    std = pickChoice(std, 'minh_bopbop', 'bb_c1_b');
    std = addFlags(std, ['note_secret_unlocked', 'gps_kho4_confirmed', 'deleted_folder_unlocked']);
    std = pickChoice(std, 'minh_unknown443', 'u443_end_c2');
    expect(std.endingReached).toBe('standard');
  });

  it('toàn bộ dữ liệu mở rộng Tập 1 (Trình duyệt Web, Cuộc gọi DTMF, Cuộc gọi đến #443, 4 dây suy luận) đều hợp lệ', () => {
    const clueIds = new Set(EPISODE_1.clues.map((c) => c.id));
    expect(EPISODE_1.clues.length).toBe(14);
    expect(EPISODE_1.deductions.length).toBe(4);
    expect(EPISODE_1.webArticles.length).toBeGreaterThanOrEqual(5);
    expect(EPISODE_1.callLogs.length).toBeGreaterThanOrEqual(7);
    expect(EPISODE_1.dialableNumbers.length).toBeGreaterThanOrEqual(4);
    expect(EPISODE_1.incomingCalls.length).toBeGreaterThanOrEqual(1);

    EPISODE_1.webArticles.forEach((a) => {
      if (a.clueId) expect(clueIds.has(a.clueId)).toBe(true);
    });
    EPISODE_1.dialableNumbers.forEach((d) => {
      if (d.clueId) expect(clueIds.has(d.clueId)).toBe(true);
    });
    expect(EPISODE_1.dialableNumbers.some((d) => d.number === '02543854430')).toBe(true);
    expect(EPISODE_1.incomingCalls[0].triggerFlag).toBe('gps_kho4_confirmed');
  });
});
