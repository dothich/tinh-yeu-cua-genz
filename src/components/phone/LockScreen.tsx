import React, { useState } from 'react';
import { Delete, HelpCircle, Lock, ShieldAlert } from 'lucide-react';
import { useGame } from '../../store/useGameStore';
import { soundEngine } from '../../utils/soundEngine';

export const LockScreen: React.FC = () => {
  const { episode, tryUnlockPhuongAnhPhone, switchPhone, setBoardTab } = useGame();
  const [digits, setDigits] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);

  const handleDigit = (d: string) => {
    if (digits.length >= 6) return;
    soundEngine.playKeyTap();
    const next = digits + d;
    setDigits(next);
    setErrorMsg(null);

    if (next.length === 6) {
      window.setTimeout(() => {
        const ok = tryUnlockPhuongAnhPhone(next);
        if (!ok) {
          setShaking(true);
          if (next === '211026') {
            setErrorMsg('SAI MẬT KHẨU! 21/10 là ngày gửi tin chia tay — không phải ngày chuyện xảy ra!');
          } else {
            setErrorMsg('Mật khẩu 6 số không đúng. Hãy đọc lại tin nhắn cũ trên Máy Lai Bâng!');
          }
          window.setTimeout(() => {
            setShaking(false);
            setDigits('');
          }, 500);
        }
      }, 120);
    }
  };

  const handleBackspace = () => {
    soundEngine.playKeyTap();
    setDigits((prev) => prev.slice(0, -1));
  };

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#0b1120] via-[#131d33] to-[#0b1120] text-slate-100 select-none overflow-y-auto">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 blur-[2px] scale-105 pointer-events-none"
        style={{ backgroundImage: `url('./assets/clues/phuonganh_portrait.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/70 via-[#0f172a]/80 to-[#0b1120]/95 pointer-events-none" />

      {/* Header đồng hồ */}
      <div className="relative z-10 text-center pt-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-xs font-mono-tech text-amber-200 mb-2">
          <ShieldAlert className="w-3.5 h-3.5" />
          KHÔNG CÓ SIM • KÍNH NỨT
        </div>
        <div className="text-4xl font-light tracking-tight text-white">20:16</div>
        <div className="text-sm text-slate-300 mt-0.5">Thứ Hai, 21/12 • Máy Six</div>
      </div>

      {/* Khu vực nhập Passcode */}
      <div className="relative z-10 flex flex-col items-center my-2">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-200 mb-2">
          <Lock className="w-4 h-4 text-[#e5be78]" />
          Nhập mật mã 6 chữ số (DDMMYY)
        </div>

        {/* 6 chấm tròn */}
        <div className={`flex items-center gap-3.5 my-2.5 ${shaking ? 'animate-shake' : ''}`}>
          {Array.from({ length: 6 }).map((_, idx) => {
            const filled = idx < digits.length;
            return (
              <div
                key={idx}
                className={`w-4 h-4 rounded-full border-2 transition-all duration-150 ${
                  filled
                    ? 'bg-[#e5be78] border-amber-200 scale-110 shadow-[0_0_12px_rgba(229,190,120,0.75)]'
                    : 'bg-slate-900/80 border-slate-500'
                }`}
              />
            );
          })}
        </div>

        {/* Gợi ý ngay trên màn hình khóa */}
        <div className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/85 border border-slate-700/80 text-center mb-2.5">
          <p className="text-xs leading-relaxed text-slate-200 italic">
            “{episode.phoneLockHint}”
          </p>
        </div>

        {errorMsg && (
          <div className="w-full px-3 py-2 rounded-xl bg-rose-950/90 border border-rose-400/50 text-xs text-rose-100 text-center mb-2.5 font-medium">
            {errorMsg}
          </div>
        )}

        {/* Bàn phím số to rõ */}
        <div className="grid grid-cols-3 gap-3 mt-1 w-full max-w-[260px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => handleDigit(n)}
              className="h-13 rounded-full bg-slate-800/85 hover:bg-slate-700 active:scale-95 border border-slate-600/50 text-xl font-semibold text-white transition"
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setBoardTab('hints')}
            title="Mở Gợi ý 3 tầng"
            className="h-13 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-amber-300 transition"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="h-13 rounded-full bg-slate-800/85 hover:bg-slate-700 active:scale-95 border border-slate-600/50 text-xl font-semibold text-white transition"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            title="Xóa số"
            className="h-13 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 transition"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Nút quay nhanh về máy Lai Bâng */}
      <div className="relative z-10 text-center pb-1">
        <button
          type="button"
          onClick={() => switchPhone('minh')}
          className="text-xs font-semibold text-sky-300 hover:text-sky-200 underline underline-offset-4"
        >
          ← Quay lại Máy Lai Bâng để đọc tin nhắn cũ
        </button>
      </div>
    </div>
  );
};
