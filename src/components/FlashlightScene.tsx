import React, { useRef, useState } from 'react';
import { CheckCircle2, Eye, Flashlight, Sparkles, X } from 'lucide-react';
import { useGame } from '../store/useGameStore';
import { FlashlightItem } from '../types/game';
import { soundEngine } from '../utils/soundEngine';

/**
 * Màn Khám Phá Hiện Trường Tương Tác bằng Đèn Pin (Point-and-Click):
 * Lai Bâng một mình lẻn vào phòng CLB Truyền thông THPT Nguyễn Huệ lúc tối muộn,
 * rê chuột điều khiển chùm đèn pin quét qua căn phòng trống tối om để tìm 4 vật chứng!
 */
export const FlashlightScene: React.FC = () => {
  const {
    episode,
    state,
    flashlightOpen,
    closeFlashlightScene,
    discoverFlashlightItem,
  } = useGame();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [beamPos, setBeamPos] = useState({ xPct: 50, yPct: 50 });
  const [activeNote, setActiveNote] = useState<FlashlightItem | null>(null);

  if (!flashlightOpen) return null;

  const items = episode.flashlightItems;
  const foundIds = state.foundFlashlightItemIds;
  const allFound = items.every((i) => foundIds.includes(i.id));

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setBeamPos({ xPct, yPct });
  };

  const distancePct = (x1: number, y1: number, x2: number, y2: number) =>
    Math.hypot(x1 - x2, y1 - y2);

  const handleInspect = (item: FlashlightItem) => {
    soundEngine.playSuccessChime();
    discoverFlashlightItem(item);
    setActiveNote(item);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#040711]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-6 select-none">
      <div className="w-full max-w-5xl rounded-3xl bg-[#0b1120] border border-slate-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header màn đèn pin */}
        <div className="px-5 py-3.5 border-b border-slate-800 bg-[#0d1526] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#d9a85b]/20 border border-[#d9a85b]/50 flex items-center justify-center text-[#e5be78]">
              <Flashlight className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">
                Khám phá hiện trường: Phòng CLB Truyền Thông (Tầng 3 — Dãy B)
              </h2>
              <p className="text-xs text-slate-400">
                Rê chuột để rọi chùm đèn pin quét quanh căn phòng trống tối om và kiểm tra 4 vật chứng
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#16223b] border border-[#d9a85b]/45 font-mono-tech text-xs font-bold text-[#f3cc86]">
              Vật chứng: {foundIds.length}/{items.length}
            </span>
            <button
              type="button"
              onClick={closeFlashlightScene}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
              title="Tạm rời phòng CLB"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Khung cảnh phòng CLB trống phong cách 2D graphic novel có chùm đèn pin */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="relative w-full aspect-[16/9] max-h-[58vh] bg-[#070b14] overflow-hidden cursor-none"
        >
          {/* Minh họa 2D căn phòng CLB Truyền Thông trống vắng khớp chính xác tọa độ 4 vật chứng */}
          <svg
            viewBox="0 0 1000 562"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#172033" />
                <stop offset="100%" stopColor="#0b1120" />
              </linearGradient>
            </defs>

            {/* Tường & Sàn gạch hoa trường THPT */}
            <rect x="0" y="0" width="1000" height="390" fill="url(#wallGrad)" />
            <rect x="0" y="390" width="1000" height="172" fill="url(#floorGrad)" />
            <line x1="0" y1="390" x2="1000" y2="390" stroke="#334155" strokeWidth="3" />

            {/* Cửa sổ mưa bên phải trên cao */}
            <rect x="650" y="45" width="230" height="145" rx="4" fill="#0b1529" stroke="#475569" strokeWidth="6" />
            <line x1="765" y1="45" x2="765" y2="190" stroke="#475569" strokeWidth="5" />
            <line x1="650" y1="118" x2="880" y2="118" stroke="#475569" strokeWidth="5" />
            <g stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="2">
              <line x1="680" y1="60" x2="665" y2="105" />
              <line x1="725" y1="70" x2="710" y2="120" />
              <line x1="815" y1="65" x2="800" y2="115" />
              <line x1="850" y1="125" x2="835" y2="175" />
            </g>

            {/* BẢNG GHIM LỊCH QUAY 18/10 (x=36%, y=25% => 360, 140) */}
            <rect x="275" y="75" width="185" height="130" rx="6" fill="#2c241d" stroke="#78716c" strokeWidth="5" />
            <rect x="292" y="92" width="66" height="84" fill="#e2e8f0" opacity="0.9" />
            <circle cx="325" cy="96" r="4" fill="#e11d48" />
            <line x1="300" y1="112" x2="348" y2="112" stroke="#334155" strokeWidth="3" />
            <line x1="300" y1="126" x2="344" y2="126" stroke="#475569" strokeWidth="2.5" />
            <rect x="372" y="96" width="72" height="92" fill="#f1f5f9" opacity="0.92" />
            <circle cx="408" cy="100" r="4" fill="#e11d48" />
            <ellipse cx="408" cy="148" rx="22" ry="14" fill="none" stroke="#e11d48" strokeWidth="3" />
            <text x="380" y="122" fill="#0f172a" fontSize="11" fontFamily="monospace" fontWeight="bold">
              18/10
            </text>
            <text x="380" y="152" fill="#9f1239" fontSize="9" fontFamily="monospace" fontWeight="bold">
              SONG DINH
            </text>

            {/* TỦ SẮT ĐỰNG THẺ NHỚ BÊN TRÁI (x=22%, y=45% => 220, 253) */}
            <rect x="135" y="165" width="140" height="245" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
            <line x1="135" y1="245" x2="275" y2="245" stroke="#475569" strokeWidth="3" />
            <line x1="135" y1="325" x2="275" y2="325" stroke="#475569" strokeWidth="3" />
            {/* Khe tủ bị cạy hở + mẩu chỉ xanh đậm */}
            <rect x="242" y="255" width="18" height="32" rx="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <path d="M250 272 Q264 278 272 268" stroke="#38bdf8" strokeWidth="2.5" fill="none" />
            <line x1="236" y1="262" x2="246" y2="270" stroke="#e5be78" strokeWidth="2" />

            {/* BÀN LÀM VIỆC & MÁY IN ĐIỆN TỬ BÊN PHẢI (x=76%, y=52% => 760, 292) */}
            <rect x="525" y="335" width="380" height="22" rx="3" fill="#3b2f26" stroke="#1c1917" strokeWidth="3" />
            <rect x="550" y="357" width="18" height="125" fill="#29211b" />
            <rect x="862" y="357" width="18" height="125" fill="#29211b" />
            {/* Màn hình máy tính tối trên bàn */}
            <rect x="565" y="232" width="128" height="82" rx="5" fill="#090d16" stroke="#475569" strokeWidth="4" />
            <rect x="615" y="314" width="28" height="21" fill="#334155" />
            {/* Máy in văn phòng có màn hình LED xanh hiện 21:06 */}
            <rect x="708" y="264" width="132" height="71" rx="7" fill="#334155" stroke="#64748b" strokeWidth="3" />
            <rect x="726" y="252" width="96" height="14" rx="2" fill="#cbd5e1" opacity="0.85" />
            <rect x="728" y="279" width="70" height="26" rx="4" fill="#052e16" stroke="#34d399" strokeWidth="2" />
            <text x="763" y="297" textAnchor="middle" fill="#6ee7b7" fontSize="15" fontFamily="monospace" fontWeight="bold">
              21:06
            </text>

            {/* GHẾ & MẨU GIẤY NỢ NHÀU NÁT DƯỚI GẦM BÀN (x=48%, y=77% => 480, 433) */}
            <rect x="385" y="330" width="88" height="16" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="3" />
            <line x1="429" y1="346" x2="429" y2="445" stroke="#475569" strokeWidth="7" />
            <line x1="395" y1="445" x2="465" y2="445" stroke="#475569" strokeWidth="6" />
            {/* Mẩu giấy nợ rơi dưới sàn gần chân ghế */}
            <polygon
              points="460,420 512,412 522,448 468,456"
              fill="#f8fafc"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line x1="472" y1="428" x2="504" y2="423" stroke="#9f1239" strokeWidth="2.5" />
            <line x1="474" y1="438" x2="508" y2="433" stroke="#334155" strokeWidth="2" />
            <line x1="476" y1="447" x2="498" y2="444" stroke="#334155" strokeWidth="2" />
          </svg>

          {/* Lớp phủ bóng tối với lỗ tròn chùm đèn pin đi theo chuột */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle 155px at ${beamPos.xPct}% ${beamPos.yPct}%, rgba(255,244,214,0.06) 0%, rgba(7,11,22,0.58) 54%, rgba(3,5,12,0.97) 100%)`,
            }}
          />

          {/* Tâm đèn pin */}
          <div
            style={{
              left: `${beamPos.xPct}%`,
              top: `${beamPos.yPct}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute w-7 h-7 rounded-full border border-[#e5be78]/65 pointer-events-none z-20"
          />

          {/* 4 Vật chứng — CHỈ HIỆN KHI ĐÈN PIN RỌI TỚI GẦN */}
          {items.map((item) => {
            const isFound = foundIds.includes(item.id);
            const dist = distancePct(beamPos.xPct, beamPos.yPct, item.xPercent, item.yPercent);
            const isLit = dist < 17 || isFound;

            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isLit) return;
                  handleInspect(item);
                }}
                style={{
                  left: `${item.xPercent}%`,
                  top: `${item.yPercent}%`,
                  transform: 'translate(-50%, -50%)',
                  opacity: isLit ? 1 : 0,
                }}
                className={`absolute z-30 transition-opacity duration-200 cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 font-bold text-xs shadow-xl ${
                  isFound
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                    : 'bg-[#0b1120]/90 border-[#e5be78] text-[#f3cc86] animate-pulse'
                }`}
              >
                {isFound ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{item.title}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    <span>Kiểm tra</span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Mô tả vật chứng tìm được */}
        <div className="p-5 bg-[#0f172a] border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
          <div className="flex-1 min-w-0">
            {activeNote ? (
              <div className="space-y-1">
                <div className="text-sm font-extrabold text-[#e5be78] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> {activeNote.title}
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">{activeNote.description}</p>
              </div>
            ) : (
              <p className="text-sm text-slate-300">
                Căn phòng CLB tầng 3 tối om, chỉ nghe tiếng mưa rơi ngoài ô cửa sổ... Hãy rê chùm đèn pin lục tìm dấu vết còn sót lại quanh phòng.
              </p>
            )}
          </div>

          {allFound && (
            <button
              type="button"
              onClick={closeFlashlightScene}
              className="px-5 py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold shrink-0 shadow-lg transition"
            >
              Rời phòng CLB — Đối chất Đặng Gia Huy →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
