import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Crosshair,
  Lock,
  MapPin as MapPinIcon,
  Radio,
} from 'lucide-react';
import { useGame } from '../../../store/useGameStore';
import { MapPin } from '../../../types/game';

export const MapApp: React.FC = () => {
  const { episode, state, confirmGpsTarget } = useGame();
  const [selectedPin, setSelectedPin] = useState<MapPin>(episode.mapPins[0]);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const isUnlocked =
    state.flags.includes('map_unlocked') || state.flags.includes('note_secret_unlocked');
  const isConfirmed = state.flags.includes('gps_kho4_confirmed');

  if (!isUnlocked) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-[#0f172a] text-slate-200">
        <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-400/40 flex items-center justify-center text-sky-400 mb-3.5">
          <Lock className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-white">Bộ nhớ đệm GPS ngoại tuyến đang bị khóa</h3>
        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          Thiết bị của Six không có SIM. Hãy hoàn tất giải mã Ghi chú mật
          <span className="text-[#e5be78] font-bold"> "[KHÓA] NẾU TÔI BIẾN MẤT" </span>
          để <span className="text-emerald-300 font-bold">Hà Văn Trung</span> chạy script khôi phục dữ liệu định vị Vũng Tàu!
        </p>
      </div>
    );
  }

  const pingPins = episode.mapPins.filter((p) => p.type === 'ping');

  const handleConfirm = () => {
    const res = confirmGpsTarget(selectedPin.id);
    setFeedback(res);
  };

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      <div className="px-4 py-3 border-b border-slate-800 bg-[#131d33] flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-sm font-extrabold text-sky-300 flex items-center gap-1.5">
            <Compass className="w-4 h-4" /> GPS CACHE — VŨNG TÀU (12/12)
          </h2>
          <p className="text-xs text-slate-400 font-mono-tech">
            P. Rạch Dừa • KCN Đông Xuyên • Sông Dinh
          </p>
        </div>
        {isConfirmed && (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-xs font-bold text-emerald-300">
            ĐÃ KHOANH VÙNG
          </span>
        )}
      </div>

      {/* Bản đồ SVG Vector Khu vực THPT Nguyễn Huệ - Vũng Tàu */}
      <div className="relative h-[255px] bg-[#071122] border-b border-slate-800 overflow-hidden shrink-0 select-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <pattern id="mapGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(56,189,248,0.11)" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#mapGrid)" />

          <path
            d="M 55 0 Q 72 12 85 18 T 100 12 L 100 0 Z"
            fill="rgba(56, 189, 248, 0.25)"
            stroke="rgba(56, 189, 248, 0.55)"
            strokeWidth="0.6"
          />
          <text x="72" y="8" fill="#bae6fd" fontSize="3.4" fontFamily="monospace" fontWeight="bold">
            SÔNG DINH
          </text>

          <path
            d="M 88 55 Q 92 78 100 92 L 100 55 Z"
            fill="rgba(56, 189, 248, 0.2)"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeWidth="0.5"
          />
          <text x="83" y="96" fill="#bae6fd" fontSize="2.8" fontFamily="monospace">
            BIỂN ĐÔNG
          </text>

          <path d="M 8 82 L 47 48 L 62 36" fill="none" stroke="#475569" strokeWidth="1.9" />
          <path d="M 15 24 L 47 48 L 78 44" fill="none" stroke="#64748b" strokeWidth="2.2" />
          <path d="M 28 96 L 58 80 L 84 72" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="2 1" />
          <path d="M 47 48 L 64 34 L 79 20" fill="none" stroke="#475569" strokeWidth="1.7" />

          <text x="12" y="77" fill="#cbd5e1" fontSize="2.6" fontFamily="monospace">
            Đ. BÌNH GIÃ / BÙI THIỆN NGỘ
          </text>
          <text x="15" y="31" fill="#cbd5e1" fontSize="2.6" fontFamily="monospace">
            ĐƯỜNG 30 THÁNG 4
          </text>
          <text x="47" y="27" fill="#cbd5e1" fontSize="2.5" fontFamily="monospace">
            KCN ĐÔNG XUYÊN
          </text>

          <circle
            cx="64"
            cy="34"
            r="20"
            fill="rgba(229, 190, 120, 0.1)"
            stroke="rgba(229, 190, 120, 0.55)"
            strokeWidth="0.6"
            strokeDasharray="2 1.5"
          />

          <polyline
            points={pingPins.map((p) => `${p.xPercent},${p.yPercent}`).join(' ')}
            fill="none"
            stroke="#e5be78"
            strokeWidth="1.4"
            strokeDasharray="2.2 1.4"
          />
        </svg>

        {episode.mapPins.map((pin) => {
          const active = selectedPin.id === pin.id;
          const isCandidate = pin.type === 'candidate';
          const isFoundTarget = isConfirmed && pin.isCorrectTarget;

          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => {
                setSelectedPin(pin);
                setFeedback(null);
              }}
              style={{
                left: `${pin.xPercent}%`,
                top: `${pin.yPercent}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute group focus:outline-none"
              title={pin.name}
            >
              <div
                className={`relative flex items-center justify-center rounded-full border-2 transition-all ${
                  isFoundTarget
                    ? 'w-7 h-7 bg-emerald-400 border-white text-slate-950 shadow-[0_0_14px_rgba(52,211,153,0.9)]'
                    : active
                    ? 'w-7 h-7 bg-sky-400 border-white text-slate-950 scale-110 shadow-[0_0_14px_rgba(56,189,248,0.9)]'
                    : isCandidate
                    ? 'w-6 h-6 bg-[#e5be78] border-amber-100 text-slate-950 animate-pulse'
                    : 'w-5 h-5 bg-sky-500 border-white text-slate-950'
                }`}
              >
                {isCandidate ? (
                  <Crosshair className="w-3.5 h-3.5" />
                ) : (
                  <MapPinIcon className="w-3 h-3" />
                )}
              </div>
              <span
                className={`absolute left-1/2 -translate-x-1/2 top-full mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-mono-tech font-bold whitespace-nowrap ${
                  active
                    ? 'bg-sky-500 text-slate-950'
                    : isCandidate
                    ? 'bg-[#0b1120]/95 text-[#f3cc86] border border-[#d9a85b]/50'
                    : 'bg-[#0b1120]/90 text-sky-200'
                }`}
              >
                {pin.time ?? pin.code}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div>
          <span
            className={`inline-block text-[11px] font-mono-tech font-bold px-2 py-0.5 rounded-md mb-1.5 ${
              selectedPin.type === 'candidate'
                ? 'bg-[#d9a85b]/20 text-[#f3cc86] border border-[#d9a85b]/45'
                : 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
            }`}
          >
            {selectedPin.code} {selectedPin.time ? `• ${selectedPin.time}` : '• KHU VỰC NGHI VẤN'}
          </span>
          <h3 className="text-sm font-bold text-white leading-snug">{selectedPin.name}</h3>
          <p className="text-xs text-slate-400 font-mono-tech mt-0.5">
            {selectedPin.address} ({selectedPin.lat.toFixed(4)}° N, {selectedPin.lng.toFixed(4)}° E)
          </p>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed bg-[#16223b] border border-slate-700/80 rounded-xl p-3">
          {selectedPin.description}
        </p>

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs leading-relaxed border ${
              feedback.ok
                ? 'bg-emerald-950/70 border-emerald-400/50 text-emerald-100'
                : 'bg-amber-950/70 border-amber-400/50 text-amber-100'
            }`}
          >
            {feedback.message}
          </div>
        )}

        {selectedPin.type === 'candidate' && (
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isConfirmed && selectedPin.isCorrectTarget}
            className={`w-full py-2.5 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 transition ${
              isConfirmed && selectedPin.isCorrectTarget
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                : 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 shadow-lg'
            }`}
          >
            {isConfirmed && selectedPin.isCorrectTarget ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Đã xác nhận hiện trường & Ghim lên Bảng
              </>
            ) : (
              <>
                <Radio className="w-4 h-4" /> Xác nhận Khoanh Vùng địa điểm này
              </>
            )}
          </button>
        )}

      </div>
    </div>
  );
};
