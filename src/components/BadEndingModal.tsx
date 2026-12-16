import React from 'react';
import { RotateCcw, Skull } from 'lucide-react';
import { useGame } from '../store/useGameStore';

/**
 * Màn hình Bad Ending khi Lai Bâng lỡ miệng sập bẫy hoặc đẩy mức Nguy Hiểm lên 100%.
 * Cho phép quay lại ngay trước quyết định sai lầm để suy nghĩ lại!
 */
export const BadEndingModal: React.FC = () => {
  const { state, recoverFromBadEnding, resetGame } = useGame();

  if (!state.badEndingReason) return null;

  return (
    <div className="fixed inset-0 z-[75] bg-[#080308]/95 backdrop-blur-md flex items-center justify-center p-5">
      <div className="w-full max-w-xl rounded-3xl bg-[#110a14] border border-rose-500/60 shadow-[0_0_90px_rgba(225,29,72,0.35)] p-7 space-y-5 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-950/80 border border-rose-500/50 flex items-center justify-center text-rose-400 animate-pulse">
          <Skull className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono-tech uppercase tracking-[0.25em] text-rose-400 font-bold">
            BAD ENDING • LỘ DIỆN & MẤT DẤU
          </div>
          <h2 className="text-2xl font-black text-white">Cuộc điều tra đã kết thúc</h2>
        </div>

        <p className="text-sm text-slate-200 leading-relaxed bg-black/40 border border-rose-900/50 rounded-2xl p-4 text-left">
          {state.badEndingReason}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={recoverFromBadEnding}
            className="px-5 py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-lg transition"
          >
            <RotateCcw className="w-4 h-4" /> Quay lại trước khi lộ diện
          </button>

          <button
            type="button"
            onClick={resetGame}
            className="px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold transition"
          >
            Chơi lại từ đầu Tập 1
          </button>
        </div>
      </div>
    </div>
  );
};
