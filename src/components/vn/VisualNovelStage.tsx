import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  History,
  MapPin,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { CHARACTERS } from '../../data/characters';
import { VnChoice, VnEmotion, VnScene } from '../../types/vn';
import { soundEngine } from '../../utils/soundEngine';

interface VisualNovelStageProps {
  scene: VnScene;
  flags: string[];
  exposure: number;
  onSelectChoice: (choice: VnChoice) => void;
  onTimeout: (timeoutSceneId: string) => void;
  onAdvanceScene: (nextSceneId: string) => void;
  onOpenPhone: () => void;
  onCompleteEnding?: () => void;
}

const EMOTION_STYLE: Record<VnEmotion, { label: string; ring: string; badge: string }> = {
  neutral: {
    label: 'Bình tĩnh',
    ring: 'border-slate-500/60',
    badge: 'bg-slate-800/90 text-slate-200 border-slate-600',
  },
  scared: {
    label: 'Hoảng loạn',
    ring: 'border-sky-400/80 shadow-[0_0_30px_rgba(56,189,248,0.25)]',
    badge: 'bg-sky-950/90 text-sky-200 border-sky-400/50',
  },
  angry: {
    label: 'Căng thẳng',
    ring: 'border-rose-500/80 shadow-[0_0_30px_rgba(244,63,94,0.3)]',
    badge: 'bg-rose-950/90 text-rose-200 border-rose-500/50',
  },
  suspicious: {
    label: 'Đáng ngờ',
    ring: 'border-amber-400/80 shadow-[0_0_30px_rgba(245,158,11,0.28)]',
    badge: 'bg-amber-950/90 text-amber-200 border-amber-400/50',
  },
  shock: {
    label: 'Bàng hoàng',
    ring: 'border-rose-400 shadow-[0_0_35px_rgba(225,29,72,0.4)]',
    badge: 'bg-rose-950/95 text-rose-100 border-rose-400/70',
  },
  sad: {
    label: 'Đau lòng',
    ring: 'border-indigo-400/70',
    badge: 'bg-indigo-950/90 text-indigo-200 border-indigo-400/50',
  },
};

export const VisualNovelStage: React.FC<VisualNovelStageProps> = ({
  scene,
  flags,
  exposure,
  onSelectChoice,
  onTimeout,
  onAdvanceScene,
  onOpenPhone,
  onCompleteEnding,
}) => {
  const [lineIdx, setLineIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [showLog, setShowLog] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [blackoutFlash, setBlackoutFlash] = useState(false);

  const flagSet = new Set(flags);
  const currentLine = scene.lines[Math.min(lineIdx, scene.lines.length - 1)];
  const fullText = currentLine?.text ?? '';
  const isTyping = charCount < fullText.length;
  const isLastLine = lineIdx >= scene.lines.length - 1;

  // Reset khi chuyển sang scene mới
  useEffect(() => {
    setLineIdx(0);
    setCharCount(0);
    setTimeLeft(null);
    setBlackoutFlash(false);
  }, [scene.id]);

  // Hiệu ứng typewriter chữ chạy mượt
  useEffect(() => {
    if (!currentLine) return;
    if (charCount >= fullText.length) return;
    const t = window.setTimeout(() => {
      setCharCount((c) => Math.min(fullText.length, c + 2));
    }, 18);
    return () => window.clearTimeout(t);
  }, [charCount, fullText, currentLine]);

  // Kích hoạt SFX & hiệu ứng màn hình đúng lúc vào dòng thoại
  useEffect(() => {
    if (!currentLine) return;
    if (currentLine.sfx === 'heartbeat') soundEngine.playHeartbeat(1.15);
    else if (currentLine.sfx === 'knock') soundEngine.playDoorKnock();
    else if (currentLine.sfx === 'glitch') soundEngine.playGlitchShock();
    else if (currentLine.sfx === 'rain') soundEngine.playVoiceMemoCue('rain');
    else if (currentLine.sfx === 'horn') soundEngine.playVoiceMemoCue('horn');
    else if (currentLine.sfx === 'shutter') soundEngine.playVoiceMemoCue('shutter');
    else if (currentLine.sfx === 'rattle') soundEngine.playDoorHandleRattle();
    else if (currentLine.sfx === 'caught') soundEngine.playCaughtStinger();

    if (currentLine.screenFx === 'blackout') {
      setBlackoutFlash(true);
      const t = window.setTimeout(() => setBlackoutFlash(false), 620);
      return () => window.clearTimeout(t);
    }
  }, [scene.id, lineIdx, currentLine]);

  const availableChoices =
    isLastLine && !isTyping && scene.choices
      ? scene.choices.filter((c) => !c.requiredFlag || flagSet.has(c.requiredFlag))
      : [];

  const goalReady = Boolean(
    scene.investigateGoal && flagSet.has(scene.investigateGoal.requiredFlag)
  );

  // Đếm ngược sinh tử khi có lựa chọn giới hạn thời gian
  useEffect(() => {
    if (!isLastLine || isTyping || !scene.timeLimitSec || !scene.timeoutSceneId || availableChoices.length === 0) {
      setTimeLeft(null);
      return;
    }
    setTimeLeft(scene.timeLimitSec);
  }, [scene.id, isLastLine, isTyping, scene.timeLimitSec, scene.timeoutSceneId, availableChoices.length]);

  useEffect(() => {
    if (timeLeft === null || !scene.timeoutSceneId) return;
    if (timeLeft <= 0) {
      soundEngine.playCaughtStinger();
      onTimeout(scene.timeoutSceneId);
      setTimeLeft(null);
      return;
    }
    const t = window.setTimeout(() => {
      soundEngine.playCountdownTick(timeLeft <= 4);
      if (timeLeft <= 4) soundEngine.playHeartbeat(1.15);
      setTimeLeft((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, scene.timeoutSceneId, onTimeout]);

  const handleStageClick = () => {
    if (showLog) return;
    if (isTyping) {
      setCharCount(fullText.length);
      return;
    }
    if (!isLastLine) {
      soundEngine.playKeyTap();
      setLineIdx((i) => i + 1);
      setCharCount(0);
      return;
    }
    // Cuối cảnh: nếu không có choice và không có investigateGoal -> chuyển cảnh kế tiếp
    if (availableChoices.length === 0 && !scene.investigateGoal) {
      if (scene.nextSceneId) {
        soundEngine.playKeyTap();
        onAdvanceScene(scene.nextSceneId);
      } else if (scene.isEpisodeEnding && onCompleteEnding) {
        soundEngine.playSuccessChime();
        onCompleteEnding();
      }
    }
  };

  const activeSpeakerId = currentLine?.speakerId ?? scene.featuredCharacterId;
  const activeSpeaker = activeSpeakerId ? CHARACTERS[activeSpeakerId] : null;
  const emotion: VnEmotion = currentLine?.emotion ?? scene.featuredEmotion ?? 'neutral';
  const emoStyle = EMOTION_STYLE[emotion];
  const displaySpeakerName =
    currentLine?.speakerNameOverride ??
    (currentLine?.speakerId ? CHARACTERS[currentLine.speakerId]?.name : null);

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden select-none bg-[#050814] ${
        currentLine?.screenFx === 'shake' ? 'animate-shake' : ''
      }`}
    >
      {/* Phông nền 2D Visual Novel */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.02] transition-all duration-700"
        style={{ backgroundImage: `url('${scene.backgroundImg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#091022]/55 to-[#050814]/70" />

      {currentLine?.screenFx === 'red_flash' && (
        <div
          className="absolute inset-0 pointer-events-none animate-pulse z-10"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(190, 18, 60, 0.14) 0%, rgba(136, 19, 55, 0.55) 75%, rgba(69, 10, 26, 0.85) 100%)',
          }}
        />
      )}

      {/* Vignette tối & đỏ thẫm rợn gáy khi độ Lộ Diện cao hoặc ở cảnh máu me */}
      {(exposure >= 25 || scene.id.includes('house') || scene.id.includes('container') || scene.id.includes('finale')) && (
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            boxShadow: 'inset 0 0 140px rgba(136, 19, 55, 0.45)',
          }}
        />
      )}

      {blackoutFlash && <div className="fixed inset-0 z-[80] bg-black pointer-events-none" />}

      {/* Thanh thông tin cảnh phía trên */}
      <div className="relative z-20 px-5 pt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="px-4 py-2 rounded-2xl bg-[#0b1120]/85 backdrop-blur-md border border-slate-700/80 shadow-lg">
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#e5be78] font-bold">
            {scene.chapterTag} • {scene.timeLabel}
          </div>
          <div className="text-sm font-extrabold text-white flex items-center gap-1.5 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>{scene.title}</span>
            <span className="text-slate-400 font-normal hidden sm:inline">— {scene.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {exposure > 0 && (
            <span
              className={`px-3 py-1.5 rounded-xl border font-mono-tech text-xs font-extrabold flex items-center gap-1.5 ${
                exposure >= 60
                  ? 'bg-rose-950/90 border-rose-500/80 text-rose-300 animate-pulse'
                  : 'bg-amber-950/80 border-amber-500/50 text-amber-200'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" /> LỘ DIỆN {exposure}%
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowLog(true);
            }}
            className="px-3 py-2 rounded-xl bg-[#0b1120]/85 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 backdrop-blur-md transition"
          >
            <History className="w-3.5 h-3.5 text-sky-400" /> Lịch sử
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playKeyTap();
              onOpenPhone();
            }}
            className="px-3.5 py-2 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-xs font-extrabold flex items-center gap-1.5 shadow-lg transition"
          >
            <Smartphone className="w-4 h-4" /> Mở Điện Thoại
          </button>
        </div>
      </div>

      {/* Khu vực nhân vật đứng (Visual Novel Character Stage) */}
      <div
        onClick={handleStageClick}
        className="relative z-10 flex-1 flex items-end justify-center px-6 pb-4 cursor-pointer min-h-0"
      >
        {activeSpeaker && activeSpeaker.id !== 'minh' && (
          <div className="flex flex-col items-center animate-fade-in">
            <div
              className={`relative w-52 h-52 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-2 bg-[#0b1120] shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-all duration-300 ${emoStyle.ring}`}
            >
              {activeSpeaker.avatarImage ? (
                <img
                  src={activeSpeaker.avatarImage}
                  alt={activeSpeaker.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center text-4xl font-black text-white"
                  style={{ backgroundColor: activeSpeaker.avatarColor }}
                >
                  {activeSpeaker.avatarText}
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050814] to-transparent" />
              <div
                className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono-tech font-bold uppercase ${emoStyle.badge}`}
              >
                {emoStyle.label}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hộp thoại Visual Novel đáy màn hình */}
      <div className="relative z-20 px-4 sm:px-8 pb-5 max-w-4xl w-full mx-auto space-y-3">
        {/* Khung lựa chọn phân nhánh (nếu có) */}
        {availableChoices.length > 0 && (
          <div className="rounded-2xl bg-[#0b1120]/95 backdrop-blur-xl border border-[#d9a85b]/50 p-4 shadow-2xl space-y-2.5">
            {timeLeft !== null && scene.timeLimitSec && (
              <div className="space-y-1.5 mb-2">
                <div className="flex items-center justify-between text-xs font-mono-tech font-extrabold">
                  <span
                    className={
                      timeLeft <= 4
                        ? 'text-rose-400 animate-pulse flex items-center gap-1'
                        : 'text-[#e5be78] flex items-center gap-1'
                    }
                  >
                    <Clock className="w-3.5 h-3.5" /> QUYẾT ĐỊNH SINH TỬ!
                  </span>
                  <span className={timeLeft <= 4 ? 'text-rose-400 text-sm' : 'text-[#e5be78]'}>
                    00:{String(timeLeft).padStart(2, '0')}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ease-linear ${
                      timeLeft <= 4 ? 'bg-rose-500' : 'bg-[#e5be78]'
                    }`}
                    style={{ width: `${(timeLeft / scene.timeLimitSec) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {availableChoices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playMessageOut();
                  onSelectChoice(ch);
                }}
                className="w-full text-left px-4 py-3 rounded-xl bg-[#16223b] hover:bg-[#1f2f54] border border-slate-600 hover:border-[#e5be78] text-sm font-medium text-white transition active:scale-[0.99]"
              >
                {ch.label}
              </button>
            ))}
          </div>
        )}

        {/* Thanh nhiệm vụ chuyển sang Điện Thoại để điều tra */}
        {isLastLine && !isTyping && scene.investigateGoal && (
          <div className="rounded-2xl bg-[#131d33]/95 backdrop-blur-xl border border-[#d9a85b]/60 p-4 shadow-2xl flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#e5be78] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {goalReady ? 'ĐÃ CÓ ĐỦ BẰNG CHỨNG!' : 'PHA ĐIỀU TRA TRÊN ĐIỆN THOẠI'}
              </div>
              <p className="text-sm text-slate-100 mt-0.5 leading-snug">
                {scene.investigateGoal.promptText}
              </p>
            </div>
            {goalReady ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playSuccessChime();
                  onAdvanceScene(scene.investigateGoal!.resumeSceneId);
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-extrabold flex items-center gap-1.5 shadow-lg shrink-0 transition"
              >
                Tiếp tục cốt truyện <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playKeyTap();
                  onOpenPhone();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center gap-1.5 shadow-lg shrink-0 transition"
              >
                <Smartphone className="w-4 h-4" /> Lôi Điện Thoại ra điều tra
              </button>
            )}
          </div>
        )}

        {/* Hộp thoại chính */}
        <div
          onClick={handleStageClick}
          className="rounded-3xl bg-[#0b1120]/92 backdrop-blur-xl border border-slate-700/90 shadow-[0_20px_60px_rgba(0,0,0,0.85)] p-5 sm:p-6 cursor-pointer hover:border-slate-500/80 transition"
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            {displaySpeakerName ? (
              <span className="px-3 py-1 rounded-lg bg-[#d9a85b]/20 border border-[#d9a85b]/50 text-xs font-extrabold text-[#f3cc86] tracking-wide">
                {displaySpeakerName}
              </span>
            ) : (
              <span className="text-[11px] font-mono-tech uppercase tracking-widest text-slate-400">
                Độc thoại / Dẫn truyện
              </span>
            )}
            <span className="text-[11px] font-mono-tech text-slate-500">
              {lineIdx + 1} / {scene.lines.length}
            </span>
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-slate-100 min-h-[68px] whitespace-pre-line">
            {fullText.slice(0, charCount)}
            {isTyping && <span className="inline-block w-2 h-4 bg-[#e5be78] ml-1 animate-pulse" />}
          </p>

          <div className="mt-2 flex items-center justify-end text-xs font-mono-tech text-slate-400">
            {isTyping ? (
              <span>Nhấn để hiện nhanh...</span>
            ) : !isLastLine ? (
              <span className="text-[#e5be78] flex items-center gap-1 animate-pulse">
                Tiếp theo <ArrowRight className="w-3.5 h-3.5" />
              </span>
            ) : availableChoices.length > 0 ? (
              <span className="text-amber-300">Chọn phản ứng phía trên</span>
            ) : scene.investigateGoal ? (
              <span className="text-sky-300">Chuyển sang Điện Thoại để tìm manh mối</span>
            ) : (
              <span className="text-[#e5be78] flex items-center gap-1 animate-pulse">
                {scene.isEpisodeEnding ? 'Xem tổng kết Tập 2' : 'Sang cảnh tiếp theo'}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Modal Lịch sử thoại (Backlog) */}
      {showLog && (
        <div
          onClick={() => setShowLog(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[80vh] rounded-3xl bg-[#0f172a] border border-slate-700 flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 bg-[#131d33] border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <History className="w-4 h-4 text-sky-400" /> Lịch sử lời thoại — {scene.title}
              </h3>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {scene.lines.slice(0, lineIdx + 1).map((ln) => {
                const spName =
                  ln.speakerNameOverride ?? (ln.speakerId ? CHARACTERS[ln.speakerId]?.name : 'Dẫn truyện');
                return (
                  <div
                    key={ln.id}
                    className="rounded-xl bg-[#16223b] border border-slate-700/70 p-3.5 space-y-1"
                  >
                    <div className="text-xs font-bold text-[#e5be78]">{spName}</div>
                    <p className="text-sm text-slate-200 leading-relaxed">{ln.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
