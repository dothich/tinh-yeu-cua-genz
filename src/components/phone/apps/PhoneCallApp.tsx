import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Delete,
  Grid,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  PhoneOutgoing,
  Pin,
  Volume2,
} from 'lucide-react';
import { useGame } from '../../../store/useGameStore';
import { DialableNumber, PhoneOwner } from '../../../types/game';
import { soundEngine } from '../../../utils/soundEngine';

export const PhoneCallApp: React.FC<{ phone: PhoneOwner }> = ({ phone }) => {
  const { episode, state, pinClue, markFlag } = useGame();
  const [tab, setTab] = useState<'recents' | 'keypad'>('recents');
  const [dialInput, setDialInput] = useState('');
  const [dialError, setDialError] = useState<string | null>(null);

  // Trạng thái cuộc gọi đang diễn ra (chỉ trên máy Lai Bâng có SIM)
  const [activeCall, setActiveCall] = useState<DialableNumber | null>(null);
  const [activeTranscript, setActiveTranscript] = useState<DialableNumber['transcript']>([]);
  const [isDialing, setIsDialing] = useState(false);
  const [shownLines, setShownLines] = useState(0);
  const [callSec, setCallSec] = useState(0);

  const logs = episode.callLogs.filter((c) => c.phone === phone);

  // Hiệu ứng đổ chuông chờ kết nối 2 hồi trước khi đầu dây bên kia nhấc máy
  useEffect(() => {
    if (!activeCall || !isDialing) return;
    soundEngine.playDialingTone();
    const ring2 = window.setTimeout(() => {
      soundEngine.playDialingTone();
    }, 1150);
    const connectTimer = window.setTimeout(() => {
      soundEngine.playKeyTap();
      setIsDialing(false);
    }, 2200);
    return () => {
      window.clearTimeout(ring2);
      window.clearTimeout(connectTimer);
    };
  }, [activeCall, isDialing]);

  useEffect(() => {
    if (!activeCall || isDialing) return;
    const secTimer = window.setInterval(() => setCallSec((s) => s + 1), 1000);
    return () => window.clearInterval(secTimer);
  }, [activeCall, isDialing]);

  useEffect(() => {
    if (!activeCall || isDialing) return;
    if (shownLines >= activeTranscript.length) return;

    const line = activeTranscript[shownLines];
    const delay = shownLines === 0 ? 450 : 1450;
    const timer = window.setTimeout(() => {
      if (line.sfx && line.sfx !== 'voice') {
        soundEngine.playVoiceMemoCue(line.sfx);
      }
      setShownLines((c) => c + 1);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [activeCall, isDialing, shownLines, activeTranscript]);

  const startCall = (rawNum: string) => {
    const clean = rawNum.replace(/\D/g, '');
    if (!clean) return;
    if (phone === 'phuonganh') {
      soundEngine.playErrorBuzz();
      setDialError('Không có thẻ SIM — Không thể thực hiện cuộc gọi từ Máy Six. Hãy gọi số này bằng Máy Lai Bâng!');
      return;
    }

    const matched = episode.dialableNumbers.find((d) => d.number === clean);
    if (!matched) {
      soundEngine.playErrorBuzz();
      setDialError(`Số "${rawNum}" không tồn tại hoặc không liên lạc được.`);
      return;
    }

    const useEarly = Boolean(
      matched.fullTranscriptFlag &&
        matched.earlyTranscript &&
        !state.flags.includes(matched.fullTranscriptFlag)
    );

    setDialError(null);
    setActiveCall(matched);
    setActiveTranscript(useEarly && matched.earlyTranscript ? matched.earlyTranscript : matched.transcript);
    setIsDialing(true);
    setShownLines(0);
    setCallSec(0);
    if (matched.setFlagOnCall && !useEarly) {
      markFlag(matched.setFlagOnCall);
    }
  };

  const handleDigit = (d: string) => {
    soundEngine.playDtmfTone(d);
    setDialError(null);
    setDialInput((prev) => (prev.length < 14 ? prev + d : prev));
  };

  // Màn hình đang kết nối cuộc gọi
  if (activeCall) {
    const isPinned = activeCall.clueId ? state.pinnedClueIds.includes(activeCall.clueId) : false;
    const finished = !isDialing && shownLines >= activeTranscript.length;

    return (
      <div className="h-full flex flex-col justify-between bg-gradient-to-b from-[#0b1120] via-[#131f38] to-[#080d1a] text-slate-100 p-5">
        <div className="text-center pt-2">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#d9a85b]/20 border-2 border-[#e5be78]/60 flex items-center justify-center text-[#f3cc86] mb-3 shadow-lg">
            <Volume2 className="w-7 h-7 animate-pulse" />
          </div>
          <h3 className="text-lg font-extrabold text-white">{activeCall.callerLabel}</h3>
          <p className="text-xs font-mono-tech text-[#e5be78] mt-0.5">{activeCall.displayNumber}</p>
          <p className="text-xs text-slate-400 mt-1">
            {isDialing
              ? 'Đang đổ chuông...'
              : finished
              ? 'Cuộc gọi đã kết thúc'
              : `Đang kết nối • 00:${String(callSec).padStart(2, '0')}`}
          </p>
        </div>

        {/* Nội dung thoại trực tiếp */}
        <div className="flex-1 overflow-y-auto my-4 space-y-2.5 pr-1">
          {isDialing ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 text-slate-300">
              <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#e5be78] animate-pulse">
                TÚT... TÚT... ĐANG CHỜ ĐẦU DÂY BÊN KIA NHẤC MÁY
              </div>
            </div>
          ) : (
            <>
              {activeTranscript.slice(0, shownLines).map((line, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[#16223b]/90 border border-slate-700/80 p-3 text-sm leading-relaxed"
                >
                  <div className="text-xs font-bold text-sky-300 mb-0.5">{line.speaker}</div>
                  <p className="text-slate-100">{line.text}</p>
                </div>
              ))}
              {!finished && (
                <div className="text-center text-xs text-slate-400 animate-pulse py-2">
                  Đang truyền âm thanh đường dây...
                </div>
              )}
            </>
          )}
        </div>

        <div className="space-y-2.5">
          {finished && activeCall.clueId && (
            <button
              type="button"
              onClick={() => pinClue(activeCall.clueId!)}
              className={`w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
                isPinned
                  ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                  : 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950'
              }`}
            >
              {isPinned ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Đã ghim ghi chép cuộc gọi
                </>
              ) : (
                <>
                  <Pin className="w-4 h-4" /> Ghim manh mối cuộc gọi vào Bảng
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveCall(null)}
            className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg transition"
          >
            <PhoneOff className="w-4 h-4" /> {finished ? 'Đóng màn hình cuộc gọi' : 'Ngắt máy'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      {/* Header + Chuyển tab Gần đây / Bàn phím */}
      <div className="px-4 py-3 border-b border-slate-800 bg-[#131d33] flex items-center justify-between gap-2 shrink-0">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Phone className="w-4 h-4 text-emerald-400" /> Điện Thoại
        </h2>
        <div className="flex items-center gap-1 bg-[#0b1120] p-1 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => {
              setTab('recents');
              setDialError(null);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
              tab === 'recents' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" /> Gần đây
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('keypad');
              setDialError(null);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
              tab === 'keypad' ? 'bg-[#d9a85b] text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Grid className="w-3.5 h-3.5" /> Bàn phím
          </button>
        </div>
      </div>

      {dialError && (
        <div className="mx-3.5 mt-3 p-2.5 rounded-xl bg-amber-950/60 border border-amber-400/50 text-xs text-amber-100">
          {dialError}
        </div>
      )}

      {tab === 'recents' ? (
        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
          {logs.map((entry) => (
            <div
              key={entry.id}
              className="px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-[#16223b]/60 transition"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="mt-1 shrink-0">
                  {entry.direction === 'missed' ? (
                    <PhoneMissed className="w-4 h-4 text-rose-400" />
                  ) : entry.direction === 'incoming' ? (
                    <PhoneIncoming className="w-4 h-4 text-sky-400" />
                  ) : (
                    <PhoneOutgoing className="w-4 h-4 text-emerald-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-sm font-bold truncate ${
                      entry.direction === 'missed' ? 'text-rose-300' : 'text-white'
                    }`}
                  >
                    {entry.displayName}
                  </div>
                  <div className="text-xs font-mono-tech text-[#e5be78] mt-0.5">
                    {entry.phoneNumber}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {entry.time} • Thời lượng: {entry.duration}
                  </div>
                  {entry.note && (
                    <p className="text-xs text-slate-300 mt-1.5 bg-[#0b1120] border border-slate-800 rounded-lg px-2.5 py-1.5">
                      {entry.note}
                    </p>
                  )}
                </div>
              </div>

              {phone === 'minh' && (
                <button
                  type="button"
                  onClick={() => startCall(entry.phoneNumber)}
                  className="p-2.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-400/40 shrink-0 transition"
                  title={`Gọi ${entry.phoneNumber}`}
                >
                  <Phone className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between p-5">
          {/* Ô hiển thị số */}
          <div className="text-center py-3">
            <div className="min-h-[36px] text-2xl font-mono-tech font-bold tracking-widest text-white">
              {dialInput || <span className="text-slate-600 text-base">Nhập số điện thoại...</span>}
            </div>
          </div>

          {/* Bàn phím quay số DTMF */}
          <div className="grid grid-cols-3 gap-3 max-w-[270px] w-full mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleDigit(k)}
                className="h-14 rounded-full bg-[#16223b] hover:bg-[#1f2f52] active:scale-95 border border-slate-700 text-xl font-bold text-white transition"
              >
                {k}
              </button>
            ))}
          </div>

          {/* Nút gọi & Xóa */}
          <div className="flex items-center justify-center gap-6 pt-3">
            <div className="w-12" />
            <button
              type="button"
              onClick={() => startCall(dialInput)}
              className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.45)] transition"
              title="Thực hiện cuộc gọi"
            >
              <Phone className="w-7 h-7" />
            </button>
            <button
              type="button"
              onClick={() => setDialInput((p) => p.slice(0, -1))}
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
              title="Xóa số"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
