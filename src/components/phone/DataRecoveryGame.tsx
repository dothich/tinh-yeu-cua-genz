import React, { useState } from 'react';
import { CheckCircle2, Cpu, ShieldAlert, Sparkles } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface RecoveryStage {
  label: string;
  targetSum: number;
  hintCode: string;
  cells: number[];
}

const STAGES: RecoveryStage[] = [
  {
    label: 'SECTOR 1/3 — Khớp tổng tín hiệu 18',
    targetSum: 18,
    hintCode: 'Chọn ĐÚNG 2 mảnh dữ liệu có tổng bằng 18',
    cells: [4, 7, 12, 9, 11, 5, 14, 3, 6], // 11 + 7 = 18, 12 + 6 = 18, 14 + 4 = 18... nhiều cặp hợp lệ để tự suy luận!
  },
  {
    label: 'SECTOR 2/3 — Khớp mã khung hình 43',
    targetSum: 43,
    hintCode: 'Chọn ĐÚNG 2 mảnh dữ liệu có tổng bằng 43',
    cells: [15, 22, 19, 28, 11, 24, 31, 14, 21], // 15+28=43, 19+24=43, 22+21=43
  },
  {
    label: 'SECTOR 3/3 — Tái tạo lớp ảnh gốc 83',
    targetSum: 83,
    hintCode: 'Chọn ĐÚNG 2 mảnh dữ liệu có tổng bằng 83',
    cells: [37, 41, 29, 46, 52, 34, 42, 31, 49], // 37+46=83, 41+42=83, 52+31=83, 34+49=83
  },
];

/**
 * Mini-game khôi phục tệp ảnh bị phân mảnh phong cách giải mã của An Elmwood Trail.
 */
export const DataRecoveryGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [errorFlash, setErrorFlash] = useState(false);

  const stage = STAGES[stageIdx];
  const pct = Math.round((stageIdx / STAGES.length) * 100);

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
        }, 280);
      } else {
        soundEngine.playErrorBuzz();
        setErrorFlash(true);
        window.setTimeout(() => {
          setErrorFlash(false);
          setSelected([]);
        }, 420);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#0b1120] text-slate-100">
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/45 text-xs font-mono-tech font-bold text-[#f3cc86]">
          <ShieldAlert className="w-3.5 h-3.5" /> TỆP ẢNH BỊ PHÂN MẢNH DO NỨT BO MẠCH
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
      <div className="my-auto py-4 space-y-3">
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
                className={`h-16 rounded-xl font-mono-tech text-xl font-extrabold border-2 transition active:scale-95 flex flex-col items-center justify-center ${
                  isPicked
                    ? errorFlash
                      ? 'bg-rose-900/70 border-rose-400 text-white'
                      : 'bg-[#d9a85b] border-amber-200 text-slate-950 shadow-[0_0_16px_rgba(229,190,120,0.6)]'
                    : 'bg-[#16223b] hover:bg-[#1e2e52] border-slate-700 text-sky-200'
                }`}
              >
                <span>{val}</span>
                <span className="text-[9px] opacity-60 font-normal">0x{val.toString(16).toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-[#131d33] border border-slate-800 px-3.5 py-2.5 text-xs text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#e5be78]" />
          {stageIdx === 2 ? 'Bước cuối giải mã ảnh gốc!' : 'Ghép đúng 2 sector để sửa lớp ảnh'}
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-400 font-mono-tech">
          <CheckCircle2 className="w-3.5 h-3.5" /> {stageIdx}/3
        </span>
      </div>
    </div>
  );
};
