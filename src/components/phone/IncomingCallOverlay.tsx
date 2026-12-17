import React, { useEffect, useRef, useState } from 'react';
import { Phone, PhoneOff, Radio, ShieldAlert, Volume2 } from 'lucide-react';
import { useGame } from '../../store/useGameStore';
import { IncomingCallScript } from '../../types/game';
import { soundEngine } from '../../utils/soundEngine';

/**
 * Màn hình Cuộc Gọi Đến Khẩn Cấp phủ trực tiếp trên điện thoại (giống An Elmwood Trail!).
 */
export const IncomingCallOverlay: React.FC = () => {
  const { episode, state, completeIncomingCall } = useGame();
  const [phase, setPhase] = useState<'ringing' | 'answered' | 'closing'>('ringing');
  const [shownLines, setShownLines] = useState(0);
  const [audioSynced, setAudioSynced] = useState(false);
  const [choicesReady, setChoicesReady] = useState(false);
  const [replyLine, setReplyLine] = useState<string | null>(null);
  const [callSec, setCallSec] = useState(0);
  const [snoozedCallId, setSnoozedCallId] = useState<string | null>(null);
  const callAudioRef = useRef<HTMLAudioElement | null>(null);
  const playedLineSfxRef = useRef<Set<string>>(new Set());

  const flagSet = new Set(state.flags);
  const pendingCall: IncomingCallScript | undefined = episode.incomingCalls.find(
    (c) =>
      flagSet.has(c.triggerFlag) &&
      !state.completedCallIds.includes(c.id) &&
      c.id !== snoozedCallId
  );

  // Phát chuông reo theo nhịp khi đang đổ chuông
  useEffect(() => {
    if (!pendingCall || phase !== 'ringing') return;
    soundEngine.playRingtonePulse();
    const t = window.setInterval(() => {
      soundEngine.playRingtonePulse();
    }, 1750);
    return () => window.clearInterval(t);
  }, [pendingCall, phase]);

  // Đếm giây khi đã nghe máy
  useEffect(() => {
    if (!pendingCall || phase === 'ringing') return;
    const t = window.setInterval(() => setCallSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [pendingCall, phase]);

  // Fallback hiện từng dòng thoại nếu audio thật không phát được
  useEffect(() => {
    if (!pendingCall || phase !== 'answered' || audioSynced) return;
    if (shownLines >= pendingCall.lines.length) {
      setChoicesReady(true);
      return;
    }
    const line = pendingCall.lines[shownLines];
    const timer = window.setTimeout(() => {
      if (line.sfx && line.sfx !== 'voice' && !playedLineSfxRef.current.has(line.id)) {
        soundEngine.playVoiceMemoCue(line.sfx);
        playedLineSfxRef.current.add(line.id);
      }
      setShownLines((n) => n + 1);
    }, shownLines === 0 ? 500 : 2400);
    return () => window.clearTimeout(timer);
  }, [pendingCall, phase, shownLines, audioSynced]);

  if (!pendingCall) return null;

  const handleAudioTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    if (phase !== 'answered' || !pendingCall) return;
    const t = e.currentTarget.currentTime;
    let count = 0;
    for (const line of pendingCall.lines) {
      const targetSec = line.atSec ?? count * 4;
      if (t >= targetSec) {
        count++;
        if (line.sfx && line.sfx !== 'voice' && !playedLineSfxRef.current.has(line.id)) {
          soundEngine.playVoiceMemoCue(line.sfx);
          playedLineSfxRef.current.add(line.id);
        }
      }
    }
    if (count > shownLines) setShownLines(count);
    if (t >= 20.5 && !choicesReady) {
      setChoicesReady(true);
    }
  };

  const handleAnswer = () => {
    soundEngine.playKeyTap();
    setPhase('answered');
    setShownLines(1);
    setChoicesReady(false);
    setCallSec(0);
    playedLineSfxRef.current.clear();
    if (callAudioRef.current && pendingCall.audioSrc) {
      callAudioRef.current.muted = !state.soundEnabled;
      callAudioRef.current.currentTime = 0;
      callAudioRef.current
        .play()
        .then(() => {
          setAudioSynced(true);
        })
        .catch(() => {
          setAudioSynced(false);
        });
    } else {
      setAudioSynced(false);
    }
  };

  const handlePickChoice = (choice: IncomingCallScript['choices'][number]) => {
    soundEngine.playKeyTap();
    // Không cắt ngang audio giữa câu nếu thoại sắp xong — chỉ dừng hẳn khi bấm đóng cuộc gọi
    setReplyLine(choice.replyText);
    setPhase('closing');
    completeIncomingCall(pendingCall, choice.trustDelta, choice.suspicionDelta, false);
  };

  const handleEndCall = () => {
    soundEngine.playKeyTap();
    callAudioRef.current?.pause();
    completeIncomingCall(pendingCall, undefined, undefined, true);
    setPhase('ringing');
    setShownLines(0);
    setAudioSynced(false);
    setChoicesReady(false);
    setReplyLine(null);
  };

  return (
    <div className="absolute inset-0 z-40 bg-gradient-to-b from-[#090f1e] via-[#131c33] to-[#060913] text-slate-100 flex flex-col justify-between p-5">
      {pendingCall.audioSrc && (
        <audio
          ref={callAudioRef}
          src={pendingCall.audioSrc}
          preload="auto"
          onTimeUpdate={handleAudioTimeUpdate}
          onEnded={() => {
            setShownLines(pendingCall.lines.length);
            setChoicesReady(true);
          }}
        />
      )}
      {/* Header người gọi */}
      <div className="text-center pt-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-xs font-mono-tech font-bold text-amber-200 mb-3 animate-pulse">
          {phase === 'answered' ? <Volume2 className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
          {phase === 'ringing' ? 'CUỘC GỌI ĐẾN KHẨN CẤP' : `ĐANG NGHE MÁY • 00:${String(callSec).padStart(2, '0')}`}
        </div>

        <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-[#e5be78] shadow-[0_0_30px_rgba(229,190,120,0.4)] mb-3">
          <img
            src="./assets/avatars/unknown443_avatar.jpg"
            alt="#443"
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className="text-xl font-extrabold text-white">{pendingCall.callerName}</h3>
        <p className="text-xs font-mono-tech text-[#e5be78] mt-0.5">{pendingCall.callerNumber}</p>
        <p className="text-xs text-slate-400 mt-1">{pendingCall.subtitle}</p>
      </div>

      {/* Nội dung thoại hoặc hiệu ứng sóng đổ chuông */}
      {phase === 'ringing' ? (
        <div className="my-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-1.5 h-10">
            {Array.from({ length: 16 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  height: `${35 + ((idx * 17) % 60)}%`,
                  animation: `waveBar ${0.4 + (idx % 4) * 0.14}s ease-in-out infinite`,
                }}
                className="w-1.5 rounded-full bg-[#e5be78]/80"
              />
            ))}
          </div>
          <p className="text-sm text-slate-300 text-center max-w-xs">
            Số ẩn danh đang gọi trực tiếp vào máy Lai Bâng...
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto my-3 space-y-2.5 pr-1">
          {pendingCall.lines.slice(0, shownLines).map((line) => (
            <div
              key={line.id}
              className="rounded-xl bg-[#16223b]/95 border border-slate-700/80 p-3 text-sm leading-relaxed"
            >
              <div className="text-xs font-bold text-[#e5be78] mb-0.5 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5" /> {line.speaker}
              </div>
              <p className="text-slate-100">{line.text}</p>
            </div>
          ))}

          {replyLine && (
            <div className="rounded-xl bg-[#1d2c4a] border border-[#e5be78]/60 p-3 text-sm leading-relaxed text-amber-100">
              <div className="text-xs font-bold text-[#f3cc86] mb-0.5">KHÔNG_TÊN // #443</div>
              <p>{replyLine}</p>
              <p className="text-xs font-mono-tech text-rose-300 mt-2">{pendingCall.closingLine}</p>
            </div>
          )}
        </div>
      )}

      {/* Nút hành động dưới cùng */}
      <div className="shrink-0 space-y-2">
        {phase === 'ringing' && (
          <div className="flex items-center justify-around pt-2 pb-4">
            <button
              type="button"
              onClick={() => setSnoozedCallId(pendingCall.id)}
              className="flex flex-col items-center gap-1.5 text-xs font-bold text-slate-300"
            >
              <div className="w-15 h-15 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 flex items-center justify-center text-rose-400">
                <PhoneOff className="w-6 h-6" />
              </div>
              Để sau
            </button>

            <button
              type="button"
              onClick={handleAnswer}
              className="flex flex-col items-center gap-1.5 text-xs font-bold text-emerald-300"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.6)] animate-bounce">
                <Phone className="w-7 h-7" />
              </div>
              Nghe máy
            </button>
          </div>
        )}

        {phase === 'answered' && !choicesReady && shownLines >= pendingCall.lines.length && (
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#131d33] border border-slate-700/80 text-xs text-slate-300">
            <span className="animate-pulse text-[#e5be78] font-mono-tech">
              Đang lắng nghe tín hiệu cuối từ #443...
            </span>
            <button
              type="button"
              onClick={() => setChoicesReady(true)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white shrink-0"
            >
              Trả lời ngay
            </button>
          </div>
        )}

        {phase === 'answered' && choicesReady && (
          <div className="space-y-2">
            {pendingCall.choices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handlePickChoice(ch)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[#1a2845] hover:bg-[#23365c] border border-[#d9a85b]/50 text-xs text-white leading-snug transition"
              >
                {ch.label}
              </button>
            ))}
          </div>
        )}

        {phase === 'closing' && (
          <button
            type="button"
            onClick={handleEndCall}
            className="w-full py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold transition"
          >
            Quay lại điều tra
          </button>
        )}
      </div>
    </div>
  );
};
