import React from 'react';
import { CheckCircle2, HelpCircle, Lightbulb, LockOpen } from 'lucide-react';
import { useGame } from '../../store/useGameStore';

export const HintsPanel: React.FC = () => {
  const { episode, state, revealNextHint } = useGame();
  const flagSet = new Set(state.flags);

  return (
    <div className="h-full overflow-y-auto p-5 space-y-4">
      <div className="rounded-xl bg-[#16223b] border border-[#d9a85b]/40 p-4 text-sm text-slate-200 flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-[#e5be78] shrink-0 mt-0.5" />
        <div>
          <b>Hệ thống Gợi ý 3 Tầng (Chống kẹt):</b> Mỗi câu đố trong Tập 1 đều có 3 mức gợi ý từ nhẹ đến đáp án trực tiếp. Chỉ mở khi bạn thực sự cần để giữ trọn cảm giác phá án nhé!
        </div>
      </div>

      {episode.puzzles.map((pz, idx) => {
        const solved = flagSet.has(pz.completedFlag);
        const revealed = state.revealedHints[pz.id] ?? 0;

        return (
          <div
            key={pz.id}
            className={`rounded-2xl border p-4 space-y-3 ${
              solved
                ? 'bg-emerald-950/25 border-emerald-500/40'
                : 'bg-[#16223b] border-slate-700/80'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-slate-800 font-mono-tech text-xs font-bold text-[#e5be78]">
                    CÂU ĐỐ #{idx + 1}
                  </span>
                  <h4 className="text-base font-bold text-white">{pz.title}</h4>
                </div>
                <p className="text-sm text-slate-300 mt-1">{pz.objective}</p>
              </div>

              {solved ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-bold text-emerald-300 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đã giải
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-xs text-slate-300 shrink-0">
                  <HelpCircle className="w-3.5 h-3.5" /> Đang mở
                </span>
              )}
            </div>

            {revealed > 0 && (
              <div className="space-y-2.5 pt-1">
                {pz.hints.slice(0, revealed).map((hintText, hIdx) => (
                  <div
                    key={hIdx}
                    className={`rounded-xl p-3.5 text-sm leading-relaxed border ${
                      hIdx === 2
                        ? 'bg-[#d9a85b]/15 border-[#d9a85b]/55 text-amber-100 font-medium'
                        : 'bg-[#0e1628] border-slate-700/80 text-slate-200'
                    }`}
                  >
                    {hintText}
                  </div>
                ))}
              </div>
            )}

            {!solved && revealed < 3 && (
              <button
                type="button"
                onClick={() => revealNextHint(pz.id)}
                className="px-4 py-2 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 transition"
              >
                <LockOpen className="w-4 h-4" />
                {revealed === 0
                  ? 'Mở Gợi ý Tầng 1 (Hướng đi)'
                  : revealed === 1
                  ? 'Mở Gợi ý Tầng 2 (Chỉ rõ vị trí)'
                  : 'Mở Gợi ý Tầng 3 (Đáp án chi tiết)'}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
