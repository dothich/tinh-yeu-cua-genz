import React, { useEffect, useState } from 'react';
import { ArrowRight, FastForward } from 'lucide-react';
import { useGame } from '../store/useGameStore';
import { soundEngine } from '../utils/soundEngine';

/**
 * Cảnh điện ảnh chuyển chương & Độc thoại nội tâm (Cinematic Interlude)
 * tạo nhịp lắng - căng - nổ giống An Elmwood Trail.
 */
export const CinematicInterlude: React.FC = () => {
  const { activeCutscene, finishCutscene } = useGame();
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (!activeCutscene) return;
    setVisibleLines(1);

    if (activeCutscene.mood === 'tension' || activeCutscene.mood === 'shock') {
      soundEngine.playHeartbeat();
    } else if (activeCutscene.mood === 'rain') {
      soundEngine.playVoiceMemoCue('rain');
    }
  }, [activeCutscene]);

  useEffect(() => {
    if (!activeCutscene) return;
    if (visibleLines >= activeCutscene.lines.length) return;
    const timer = window.setTimeout(() => {
      if (activeCutscene.mood === 'tension' || activeCutscene.mood === 'shock') {
        soundEngine.playHeartbeat();
      }
      setVisibleLines((n) => n + 1);
    }, 1750);
    return () => window.clearTimeout(timer);
  }, [activeCutscene, visibleLines]);

  if (!activeCutscene) return null;

  const allShown = visibleLines >= activeCutscene.lines.length;

  return (
    <div
      onClick={() => {
        if (!allShown) setVisibleLines((n) => Math.min(activeCutscene.lines.length, n + 1));
      }}
      className="fixed inset-0 z-50 bg-[#050814] text-slate-100 flex items-center justify-center p-6 select-none cursor-pointer"
    >
      {/* Ảnh nền điện ảnh mờ trầm */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 scale-105 transition-transform duration-[8000ms]"
        style={{ backgroundImage: `url('${activeCutscene.backgroundImg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#070d1d]/85 to-[#050814]/80" />

      <div className="relative z-10 w-full max-w-2xl space-y-6">
        <div className="space-y-2 border-l-2 border-[#e5be78] pl-4">
          <div className="text-xs font-mono-tech uppercase tracking-[0.22em] text-[#e5be78] font-bold">
            {activeCutscene.chapterTag}
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
            {activeCutscene.title}
          </h2>
        </div>

        {/* Các dòng độc thoại hiện dần đầy cảm xúc */}
        <div className="space-y-4 min-h-[240px]">
          {activeCutscene.lines.slice(0, visibleLines).map((line, idx) => (
            <p
              key={idx}
              className={`text-base md:text-lg leading-relaxed transition-opacity duration-700 ${
                idx === visibleLines - 1 ? 'text-white font-medium' : 'text-slate-300/85'
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
          {!allShown ? (
            <>
              <span className="text-xs text-slate-400 font-mono-tech animate-pulse">
                Chạm màn hình để đọc dòng tiếp theo...
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setVisibleLines(activeCutscene.lines.length);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
              >
                <FastForward className="w-3.5 h-3.5" /> Hiện tất cả
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                finishCutscene(activeCutscene);
              }}
              className="ml-auto px-6 py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-[0_0_28px_rgba(217,168,91,0.45)] transition active:scale-95"
            >
              <span>{activeCutscene.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
