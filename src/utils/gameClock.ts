import { GameSaveState } from '../types/game';

/**
 * Tính giờ trong game nhất quán cho đêm mưa 21/12/2026 (20:12 → 21:47),
 * thay vì lấy giờ đồng hồ máy tính ngoài đời của người chơi.
 */
export function getInGameBaseMinutes(flags: string[]): number {
  const f = new Set(flags);
  if (f.has('ending_triggered') || f.has('deleted_folder_unlocked')) return 21 * 60 + 46; // 21:46
  if (f.has('gps_kho4_confirmed')) return 21 * 60 + 35; // 21:35
  if (f.has('note_secret_unlocked')) return 21 * 60 + 22; // 21:22
  if (f.has('cuong_threatened') || f.has('huy_confessed')) return 21 * 60 + 16; // 21:16
  if (f.has('flashlight_scene_completed')) return 21 * 60 + 11; // 21:11
  if (f.has('huy_lied_about_printer')) return 20 * 60 + 57; // 20:57
  if (f.has('cctv_received') || f.has('huy_sent_alibi')) return 20 * 60 + 49; // 20:49
  if (f.has('nhan_confessed')) return 20 * 60 + 44; // 20:44
  if (f.has('phone_unlocked')) return 20 * 60 + 28; // 20:28
  return 20 * 60 + 13; // 20:13
}

function formatClock(totalMinutes: number): string {
  const clamped = Math.max(20 * 60 + 12, Math.min(21 * 60 + 58, totalMinutes));
  const hh = Math.floor(clamped / 60);
  const mm = clamped % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function getInGameClock(state: Pick<GameSaveState, 'flags' | 'threadStates'>): string {
  const base = getInGameBaseMinutes(state.flags);
  // Tăng nhẹ theo số tin nhắn đã tương tác để đồng hồ có cảm giác trôi tự nhiên
  const extraMsgs = Object.values(state.threadStates).reduce(
    (sum, ts) => sum + Math.max(0, ts.history.length - 4),
    0
  );
  const bump = Math.min(8, Math.floor(extraMsgs / 5));
  return formatClock(base + bump);
}

/**
 * Sinh timestamp cho tin nhắn mới trong 1 luồng chat:
 * luôn >= timestamp của tin nhắn cuối cùng trong luồng (nếu là giờ 20:xx–21:xx).
 */
export function getNextThreadTimestamp(
  state: Pick<GameSaveState, 'flags' | 'threadStates'>,
  threadId: string,
  offsetMin = 0
): string {
  let mins = getInGameBaseMinutes(state.flags);
  const hist = state.threadStates[threadId]?.history;
  if (hist && hist.length > 0) {
    for (let i = hist.length - 1; i >= 0; i--) {
      const m = /^(\d{2}):(\d{2})$/.exec(hist[i].timestamp.trim());
      if (m) {
        const lastMin = Number(m[1]) * 60 + Number(m[2]);
        if (lastMin >= 20 * 60 && lastMin <= 22 * 60) {
          mins = Math.max(mins, lastMin);
          break;
        }
      }
    }
  }
  return formatClock(mins + offsetMin);
}
