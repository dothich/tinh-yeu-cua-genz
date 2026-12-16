import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mic, Pause, Play, Radio, Sparkles } from 'lucide-react';
import { useGame } from '../../../store/useGameStore';
import { VoiceMemoItem } from '../../../types/game';
import { soundEngine } from '../../../utils/soundEngine';

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VoiceMemoApp: React.FC = () => {
  const { episode, state, analyzeVoiceMemo, setBoardTab } = useGame();
  const [selectedMemo, setSelectedMemo] = useState<VoiceMemoItem>(
    episode.voiceMemos[1] ?? episode.voiceMemos[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [lastPlayedCueId, setLastPlayedCueId] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev + 1 >= selectedMemo.durationSec) {
          setIsPlaying(false);
          return selectedMemo.durationSec;
        }
        return prev + 1;
      });
    }, 550);
    return () => window.clearInterval(timer);
  }, [isPlaying, selectedMemo.durationSec]);

  useEffect(() => {
    if (!isPlaying) return;
    const activeSeg = selectedMemo.segments.find(
      (seg) => currentSec >= seg.startSec && currentSec < seg.endSec
    );
    if (
      activeSeg &&
      activeSeg.id !== lastPlayedCueId &&
      activeSeg.sfxTag &&
      activeSeg.sfxTag !== 'voice'
    ) {
      soundEngine.playVoiceMemoCue(activeSeg.sfxTag);
      setLastPlayedCueId(activeSeg.id);
    }
  }, [currentSec, isPlaying, lastPlayedCueId, selectedMemo.segments]);

  const isAnalyzed = state.analyzedVoiceMemoIds.includes(selectedMemo.id);

  const handleTogglePlay = () => {
    if (currentSec >= selectedMemo.durationSec) {
      setCurrentSec(0);
      setLastPlayedCueId(null);
    }
    setIsPlaying((p) => !p);
  };

  const handleSelectMemo = (memo: VoiceMemoItem) => {
    setIsPlaying(false);
    setCurrentSec(0);
    setLastPlayedCueId(null);
    setSelectedMemo(memo);
  };

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      <div className="px-4 py-3.5 border-b border-slate-800 bg-[#131d33]">
        <h2 className="text-base font-bold text-sky-300 flex items-center gap-2">
          <Mic className="w-5 h-5" /> Ghi Âm — Six
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          {episode.voiceMemos.length} bản ghi âm lưu cục bộ
        </p>
      </div>

      <div className="p-3 border-b border-slate-800 flex gap-2 overflow-x-auto shrink-0">
        {episode.voiceMemos.map((memo) => {
          const active = memo.id === selectedMemo.id;
          return (
            <button
              key={memo.id}
              type="button"
              onClick={() => handleSelectMemo(memo)}
              className={`px-3 py-2 rounded-xl text-left border shrink-0 transition ${
                active
                  ? 'bg-[#1a2845] border-sky-400 text-white'
                  : 'bg-[#131d33] border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="text-xs font-mono-tech font-bold">{memo.filename}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {memo.recordedAt} • {formatSec(memo.durationSec)}
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-4 bg-[#131d33] border-b border-slate-800 space-y-3 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-sm font-bold font-mono-tech text-white truncate">
              {selectedMemo.filename}
            </div>
            <div className="text-xs text-slate-400 truncate">{selectedMemo.locationNote}</div>
          </div>
          <button
            type="button"
            onClick={handleTogglePlay}
            className="w-11 h-11 rounded-full bg-[#d9a85b] hover:bg-[#e5be78] active:scale-95 flex items-center justify-center text-slate-950 shadow-lg shrink-0 transition"
            title={isPlaying ? 'Tạm dừng' : 'Phát bản ghi âm'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
        </div>

        <div className="h-11 flex items-center justify-between gap-0.5 px-2 bg-[#0b1120] rounded-xl border border-slate-800">
          {Array.from({ length: 36 }).map((_, idx) => {
            const pct = (idx / 36) * 100;
            const prog = (currentSec / selectedMemo.durationSec) * 100;
            const passed = pct <= prog;
            const baseHeight = 25 + ((idx * 19 + 7) % 65);
            return (
              <div
                key={idx}
                style={{
                  height: `${baseHeight}%`,
                  animation: isPlaying
                    ? `waveBar ${0.45 + (idx % 5) * 0.12}s ease-in-out infinite`
                    : 'none',
                }}
                className={`w-1 rounded-full transition-colors ${
                  passed ? 'bg-[#e5be78]' : 'bg-slate-700'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono-tech text-slate-300">
          <span>{formatSec(currentSec)}</span>
          <input
            type="range"
            min={0}
            max={selectedMemo.durationSec}
            value={currentSec}
            onChange={(e) => {
              setCurrentSec(Number(e.target.value));
              setLastPlayedCueId(null);
            }}
            className="flex-1 accent-[#d9a85b] h-1.5 cursor-pointer"
          />
          <span>{formatSec(selectedMemo.durationSec)}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {currentSec === 0 && !isPlaying ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-6 py-8 text-slate-400 space-y-2">
            <Radio className="w-8 h-8 text-slate-600" />
            <p className="text-xs leading-relaxed">
              Nhấn nút <b className="text-slate-200">Phát</b> (hoặc kéo thanh thời gian) để nghe trực tiếp và gỡ băng âm thanh của bản ghi âm này.
            </p>
          </div>
        ) : (
          selectedMemo.segments
            .filter((seg) => currentSec >= seg.startSec)
            .map((seg) => {
              const isActive = currentSec >= seg.startSec && currentSec <= seg.endSec;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => {
                    setCurrentSec(seg.startSec);
                    if (seg.sfxTag && seg.sfxTag !== 'voice') {
                      soundEngine.playVoiceMemoCue(seg.sfxTag);
                    }
                  }}
                  className={`w-full text-left rounded-xl p-3 border transition ${
                    isActive
                      ? 'bg-[#1d2c4a] border-sky-400'
                      : 'bg-[#131d33] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-sky-300">{seg.speaker}</span>
                    <span className="text-[11px] font-mono-tech text-slate-400">
                      {formatSec(seg.startSec)} – {formatSec(seg.endSec)}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-100">{seg.text}</p>
                </button>
              );
            })
        )}
      </div>

      {selectedMemo.setFlagOnAnalyze && currentSec >= 30 && (
        <div className="p-3.5 border-t border-slate-800 bg-[#131d33] shrink-0">
          <button
            type="button"
            onClick={() => {
              analyzeVoiceMemo(
                selectedMemo.id,
                selectedMemo.clueId,
                selectedMemo.setFlagOnAnalyze
              );
              setBoardTab('clues');
            }}
            className={`w-full py-2.5 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 transition ${
              isAnalyzed
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                : 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 shadow-lg'
            }`}
          >
            {isAnalyzed ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Đã lưu bản ghi âm vào Bảng Manh Mối
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Lưu bản ghi âm này vào Bảng Manh Mối
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
