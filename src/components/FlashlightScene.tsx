import React, { useRef, useState } from 'react';
import { CheckCircle2, Eye, Flashlight, Sparkles, X } from 'lucide-react';
import { useGame } from '../store/useGameStore';
import { FlashlightItem } from '../types/game';
import { soundEngine } from '../utils/soundEngine';

/**
 * Màn Khám Phá Hiện Trường Tương Tác bằng Đèn Pin (Point-and-Click):
 * Lai Bâng lẻn vào phòng CLB Truyền thông THPT Nguyễn Huệ lúc tối muộn,
 * rê chuột điều khiển chùm đèn pin tìm đủ 4 vật chứng giấu trong bóng tối!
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
                Rê chuột để rọi chùm đèn pin vào bóng tối và bấm kiểm tra các vật chứng bất thường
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

        {/* Khung cảnh phòng CLB tối om có chùm đèn pin theo chuột */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="relative w-full aspect-[16/9] max-h-[58vh] bg-black overflow-hidden cursor-none"
        >
          {/* Ảnh phòng CLB tối */}
          <img
            src="./assets/clues/huy_alibi_selfie.jpg"
            alt="Phòng CLB Truyền thông tối đèn"
            className="w-full h-full object-cover brightness-95 contrast-110 pointer-events-none"
          />

          {/* Lớp đồng hồ LED thật 21:06 trên máy in (chỉ thấy khi rọi đèn pin vào!) */}
          <div
            style={{ left: '76%', top: '52%', transform: 'translate(-50%, -50%)' }}
            className="absolute px-2 py-0.5 rounded bg-emerald-950/95 border border-emerald-400 font-mono-tech text-xs font-bold text-emerald-300 shadow pointer-events-none"
          >
            21:06
          </div>

          {/* Lớp phủ bóng tối với lỗ tròn chùm đèn pin đi theo con trỏ */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity"
            style={{
              background: `radial-gradient(circle 145px at ${beamPos.xPct}% ${beamPos.yPct}%, rgba(255,244,214,0.06) 0%, rgba(7,11,22,0.55) 55%, rgba(3,5,12,0.97) 100%)`,
            }}
          />

          {/* Con trỏ tâm đèn pin tinh tế */}
          <div
            style={{
              left: `${beamPos.xPct}%`,
              top: `${beamPos.yPct}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute w-7 h-7 rounded-full border border-[#e5be78]/60 pointer-events-none z-20"
          />

          {/* 4 Vật chứng — CHỈ HIỆN ÁNH LÓE KHI ĐÈN PIN RỌI TỚI GẦN (không lộ sẵn!) */}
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

        {/* Khu vực hiển thị mô tả vật chứng vừa tìm được */}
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
                Ánh đèn pin yếu ớt quét qua căn phòng CLB ngập mùi giấy cũ và hơi mưa lạnh... Hãy kiểm tra <b>máy in, tủ sắt, gầm bàn và bảng ghim</b>!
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
