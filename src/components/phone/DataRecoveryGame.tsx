import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Cpu, RotateCcw, ShieldAlert, Skull } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface RecoveryStage {
  label: string;
  targetSum: number;
  hintCode: string;
  cells: number[];
}

const TOTAL_SECONDS = 35;

const STAGES: RecoveryStage[] = [
  {
    label: 'SECTOR 1/4 — Khớp tổng tín hiệu 18',
    targetSum: 18,
    hintCode: 'Tìm cặp duy nhất có tổng bằng 18',
    cells: [3, 7, 13, 8, 11, 4, 16, 6, 9],
  },
  {
    label: 'SECTOR 2/4 — Khớp mã khung hình 43',
    targetSum: 43,
    hintCode: 'Tìm cặp duy nhất có tổng bằng 43',
    cells: [14, 21, 19, 27, 12, 24, 33, 17, 25],
  },
  {
    label: 'SECTOR 3/4 — Giải nén siêu dữ liệu 83',
    targetSum: 83,
    hintCode: 'Tìm cặp duy nhất có tổng bằng 83',
    cells: [36, 41, 29, 45, 53, 34, 42, 31, 48],
  },
  {
    label: 'SECTOR 4/4 — Tái tạo lớp ảnh gốc 121',
    targetSum: 121,
    hintCode: 'Tìm cặp duy nhất có tổng bằng 121',
    cells: [49, 64, 53, 71, 44, 67, 57, 39, 62],
  },
];

/**
 * Mini-game khôi phục tệp ảnh bị phân mảnh dưới áp lực đếm ngược 45 giây chống Remote Wipe.
 * Sai 1 cặp bị trừ thẳng 5 giây — hết giờ bị xóa phân vùng tạm phải thử lại từ đầu!
 */
export const DataRecoveryGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [errorFlash, setErrorFlash] = useState(false);
  const [penaltyBadge, setPenaltyBadge] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [wiped, setWiped] = useState(false);

  useEffect(() => {
    if (wiped) return;
    if (timeLeft <= 0) {
      soundEngine.playCaughtStinger();
      setWiped(true);
      return;
    }
    const t = window.setTimeout(() => {
      if (timeLeft <= 12) {
        soundEngine.playCountdownTick(true);
        soundEngine.playHeartbeat(1.15);
      } else if (timeLeft % 2 === 0) {
        soundEngine.playCountdownTick(false);
      }
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, wiped]);

  const handleRetry = () => {
    soundEngine.playKeyTap();
    setStageIdx(0);
    setSelected([]);
    setTimeLeft(TOTAL_SECONDS);
    setWiped(false);
    setErrorFlash(false);
    setPenaltyBadge(false);
  };

  if (wiped) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#10060b] text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-950/90 border border-rose-500/70 flex items-center justify-center text-rose-400 animate-pulse">
          <Skull className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-rose-400 font-extrabold">
            REMOTE WIPE THÀNH CÔNG!
          </div>
          <h3 className="text-lg font-black text-white">Phân vùng ảnh đã bị cắt ngang</h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-xs">
          Hết 35 giây trước khi hoàn tất ghép 4 sector. Tín hiệu xóa từ xa vừa làm gián đoạn quá trình trích xuất từ bộ nhớ đệm!
        </p>
        <button
          type="button"
          onClick={handleRetry}
          className="px-5 py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-lg transition"
        >
          <RotateCcw className="w-4 h-4" /> Thử khôi phục lại từ bộ nhớ đệm (35s)
        </button>
      </div>
    );
  }

  const stage = STAGES[stageIdx];
  const pct = Math.round((stageIdx / STAGES.length) * 100);
  const wipePct = Math.min(100, Math.round(((TOTAL_SECONDS - timeLeft) / TOTAL_SECONDS) * 100));
  const urgent = timeLeft <= 12;

  const handleCellClick = (idx: number) => {
    if (selected.includes(idx)) {
      setSelected((prev) => prev.filter((i) => i !== idx));
      return;
    }
    soundEngine.playKeyTap();
    const next = [...selected, idx];
    setSelected(next);

    if (next.length === 2) {
      const sum = stage.cells[next[0]] + stage.cells[next[1]];
      if (sum === stage.targetSum) {
        soundEngine.playSuccessChime();
        window.setTimeout(() => {
          setSelected([]);
          if (stageIdx + 1 >= STAGES.length) {
            onComplete();
          } else {
            setStageIdx((s) => s + 1);
          }
        }, 260);
      } else {
        soundEngine.playErrorBuzz();
        setErrorFlash(true);
        setPenaltyBadge(true);
        setTimeLeft((prev) => Math.max(0, prev - 5));
        window.setTimeout(() => {
          setErrorFlash(false);
          setSelected([]);
        }, 420);
        window.setTimeout(() => {
          setPenaltyBadge(false);
        }, 900);
      }
    }
  };

  return (
    <div
      className={`flex-1 flex flex-col justify-between p-5 bg-[#0b1120] text-slate-100 transition-colors ${
        urgent ? 'ring-2 ring-inset ring-rose-500/60' : ''
      }`}
    >
      <div className="space-y-2.5">
        {/* Cảnh báo Remote Wipe đếm ngược 45s */}
        <div
          className={`rounded-xl px-3 py-2 border flex items-center justify-between gap-2 ${
            urgent
              ? 'bg-rose-950/90 border-rose-500/80 text-rose-200 animate-pulse'
              : 'bg-amber-950/50 border-amber-500/50 text-amber-200'
          }`}
        >
          <span className="text-[11px] font-mono-tech font-extrabold flex items-center gap-1.5 truncate">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            REMOTE WIPE ĐANG XÓA Ổ ({wipePct}%)
          </span>
          <span className="font-mono-tech font-black text-sm flex items-center gap-1 shrink-0">
            <Clock className="w-3.5 h-3.5" />
            00:{String(timeLeft).padStart(2, '0')}
            {penaltyBadge && <span className="text-rose-400 text-xs ml-0.5">-5s</span>}
          </span>
        </div>

        <h3 className="text-base font-extrabold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-sky-400" />
          Khôi phục EVIDENCE_1810_KHO4.jpg
        </h3>

        {/* Thanh tiến trình khôi phục */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono-tech">
            <span className="text-sky-300">{stage.label}</span>
            <span className="text-[#e5be78] font-bold">{pct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-[#e5be78] transition-all duration-300"
              style={{ width: `${Math.max(8, pct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Lưới Sector 3x3 */}
      <div className="my-auto py-3 space-y-3">
        <div className="rounded-xl bg-[#131d33] border border-slate-700 p-3 text-center">
          <div className="text-xs font-mono-tech text-slate-400 uppercase">MÃ ĐỒNG BỘ MỤC TIÊU</div>
          <div className="text-2xl font-mono-tech font-black text-[#e5be78] mt-0.5">
            {stage.targetSum}
          </div>
          <p className="text-xs text-slate-300 mt-0.5">{stage.hintCode}</p>
        </div>

        <div
          className={`grid grid-cols-3 gap-2.5 max-w-[280px] mx-auto ${
            errorFlash ? 'animate-shake' : ''
          }`}
        >
          {stage.cells.map((val, idx) => {
            const isPicked = selected.includes(idx);
            return (
              <button
                key={`${stageIdx}_${idx}`}
                type="button"
                onClick={() => handleCellClick(idx)}
                className={`h-15 rounded-xl font-mono-tech text-xl font-extrabold border-2 transition active:scale-95 flex flex-col items-center justify-center ${
                  isPicked
                    ? errorFlash
                      ? 'bg-rose-900/70 border-rose-400 text-white'
                      : 'bg-[#d9a85b] border-amber-200 text-slate-950 shadow-[0_0_16px_rgba(229,190,120,0.6)]'
                    : 'bg-[#16223b] hover:bg-[#1e2e52] border-slate-700 text-sky-200'
                }`}
              >
                <span>{val}</span>
                <span className="text-[9px] opacity-60 font-normal">
                  0x{val.toString(16).toUpperCase()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-[#131d33] border border-slate-800 px-3.5 py-2 text-xs text-slate-400 flex items-center justify-between">
        <span>Chọn sai trừ 5 giây • Chạy đua trước khi bị xóa</span>
        <span className="inline-flex items-center gap-1 text-emerald-400 font-mono-tech font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" /> {stageIdx}/{STAGES.length}
        </span>
      </div>
    </div>
  );
};
