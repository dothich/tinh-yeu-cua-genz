import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Flashlight,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { useGame } from '../store/useGameStore';
import { FlashlightItem } from '../types/game';
import { soundEngine } from '../utils/soundEngine';

type PatrolPhase = 'safe' | 'approaching' | 'passing';

/**
 * Màn Khám Phá Hiện Trường Sinh Tử bằng Đèn Pin (v3.0):
 * - Rê chuột quét đèn pin tìm 4 vật chứng trong phòng CLB tầng 3 tối om.
 * - Có KẺ ĐI TUẦN ngoài hành lang dãy B: khi nghe tiếng bước chân tiến gần & ánh đèn lạ
 *   quét qua cửa sổ, BẮT BUỘC TẮT ĐÈN PIN (nhấn SPACE hoặc bấm nút Nấp) để không bị phát hiện!
 */
export const FlashlightScene: React.FC = () => {
  const {
    episode,
    state,
    flashlightOpen,
    closeFlashlightScene,
    discoverFlashlightItem,
    addExposure,
  } = useGame();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [beamPos, setBeamPos] = useState({ xPct: 50, yPct: 50 });
  const [lightOn, setLightOn] = useState(true);
  const [patrolPhase, setPatrolPhase] = useState<PatrolPhase>('safe');
  const [caught, setCaught] = useState(false);
  const [activeNote, setActiveNote] = useState<FlashlightItem | null>(null);

  const items = episode.flashlightItems;
  const foundIds = state.foundFlashlightItemIds;
  const allFound = items.every((i) => foundIds.includes(i.id));

  // Cho phép nhấn phím SPACE để bật/tắt đèn pin nhanh trong lúc căng thẳng!
  useEffect(() => {
    if (!flashlightOpen || caught) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        soundEngine.playKeyTap();
        setLightOn((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flashlightOpen, caught]);

  // Chu kỳ Kẻ đi tuần ngoài hành lang (chỉ chạy khi chưa tìm xong hết 4 vật chứng & chưa bị bắt)
  useEffect(() => {
    if (!flashlightOpen || allFound || caught) {
      setPatrolPhase('safe');
      return;
    }

    let stepTimer: number | null = null;
    let phaseTimer: number | null = null;
    const extraTimers: number[] = [];

    if (patrolPhase === 'safe') {
      phaseTimer = window.setTimeout(() => {
        setPatrolPhase('approaching');
      }, 7200);
    } else if (patrolPhase === 'approaching') {
      let step = 0;
      soundEngine.playFootstep(0.45);
      soundEngine.playHeartbeat(0.95);
      stepTimer = window.setInterval(() => {
        step++;
        soundEngine.playFootstep(0.55 + step * 0.15);
        if (step % 2 === 0) soundEngine.playHeartbeat(1.15);
      }, 850);

      phaseTimer = window.setTimeout(() => {
        setPatrolPhase('passing');
      }, 3400);
    } else if (patrolPhase === 'passing') {
      // Kẻ đi tuần dừng sát cửa sổ tầng 3: bước chân nặng + vặn thử tay nắm cửa + tim đập dồn!
      soundEngine.playFootstep(1.0);
      soundEngine.playHeartbeat(1.3);
      extraTimers.push(
        window.setTimeout(() => {
          soundEngine.playDoorHandleRattle();
        }, 950),
        window.setTimeout(() => {
          soundEngine.playHeartbeat(1.35);
        }, 1650),
        window.setTimeout(() => {
          soundEngine.playFootstep(0.7);
        }, 2450),
        window.setTimeout(() => {
          soundEngine.playFootstep(0.4);
        }, 3100)
      );
      phaseTimer = window.setTimeout(() => {
        setPatrolPhase('safe');
      }, 3600);
    }

    return () => {
      if (stepTimer) window.clearInterval(stepTimer);
      if (phaseTimer) window.clearTimeout(phaseTimer);
      extraTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [flashlightOpen, patrolPhase, allFound, caught]);

  // Nếu để đèn pin SÁNG khi kẻ lạ đang đi ngang cửa sổ ('passing') -> BỊ PHÁT HIỆN (+15% Lộ Diện)!
  useEffect(() => {
    if (!flashlightOpen || allFound || caught) return;
    if (patrolPhase === 'passing' && lightOn) {
      const grace = window.setTimeout(() => {
        soundEngine.playCaughtStinger();
        addExposure(
          15,
          'BẠN BỊ PHÁT HIỆN TRONG PHÒNG CLB TẦNG 3! Ánh đèn pin hắt qua cửa sổ khiến kẻ đi tuần lập tức báo động cho Vũ Mạnh Cường — máy Six bị gửi lệnh xóa sạch dữ liệu từ xa...'
        );
        setCaught(true);
      }, 450);
      return () => window.clearTimeout(grace);
    }
  }, [flashlightOpen, patrolPhase, lightOn, allFound, caught, addExposure]);

  if (!flashlightOpen) return null;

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
    if (!lightOn || caught) return;
    soundEngine.playSuccessChime();
    discoverFlashlightItem(item);
    setActiveNote(item);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#040711]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-6 select-none">
      <div
        className={`w-full max-w-5xl rounded-3xl bg-[#0b1120] border shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92vh] transition-colors ${
          patrolPhase === 'passing'
            ? 'border-rose-500 ring-2 ring-rose-500/40'
            : patrolPhase === 'approaching'
            ? 'border-amber-400/80'
            : 'border-slate-700/80'
        }`}
      >
        {/* Header màn đèn pin */}
        <div className="px-5 py-3.5 border-b border-slate-800 bg-[#0d1526] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition ${
                lightOn
                  ? 'bg-[#d9a85b]/20 border-[#d9a85b]/50 text-[#e5be78]'
                  : 'bg-slate-900 border-slate-700 text-slate-500'
              }`}
            >
              <Flashlight className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">
                Phòng CLB Truyền Thông (Tầng 3 — Dãy B)
              </h2>
              <p className="text-xs text-slate-400">
                Rê đèn pin tìm 4 vật chứng • Khi nghe tiếng bước chân lại gần, nhấn{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[#e5be78] font-mono-tech">SPACE</kbd>{' '}
                hoặc nút Tắt đèn để nấp!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {patrolPhase !== 'safe' && !caught && !allFound && (
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5 animate-pulse ${
                  patrolPhase === 'passing'
                    ? 'bg-rose-600 text-white'
                    : 'bg-amber-500/20 border border-amber-400 text-amber-200'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                {patrolPhase === 'passing'
                  ? 'CÓ NGƯỜI NGANG CỬA! TẮT ĐÈN!'
                  : 'TIẾNG BƯỚC CHÂN ĐANG TỚI GẦN...'}
              </span>
            )}

            <span className="px-3 py-1 rounded-full bg-[#16223b] border border-[#d9a85b]/45 font-mono-tech text-xs font-bold text-[#f3cc86]">
              Vật chứng: {foundIds.length}/{items.length}
            </span>

            <button
              type="button"
              onClick={closeFlashlightScene}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
              title="Rời phòng CLB"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Khung cảnh phòng CLB tối om */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className={`relative w-full aspect-[16/9] max-h-[58vh] bg-[#070b14] overflow-hidden ${
            lightOn && !caught ? 'cursor-none' : 'cursor-default'
          }`}
        >
          {/* Minh họa 2D căn phòng CLB trống vắng */}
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

            <rect x="0" y="0" width="1000" height="390" fill="url(#wallGrad)" />
            <rect x="0" y="390" width="1000" height="172" fill="url(#floorGrad)" />
            <line x1="0" y1="390" x2="1000" y2="390" stroke="#334155" strokeWidth="3" />

            {/* Cửa sổ hành lang — SÁNG RỰC VỆT ĐÈN LẠ KHI KẺ ĐI TUẦN ĐI NGANG */}
            <rect
              x="650"
              y="45"
              width="230"
              height="145"
              rx="4"
              fill={patrolPhase === 'passing' ? '#451a1a' : '#0b1529'}
              stroke="#475569"
              strokeWidth="6"
            />
            {patrolPhase === 'passing' && (
              <polygon points="650,45 880,190 650,190" fill="#fde68a" opacity="0.28" />
            )}
            <line x1="765" y1="45" x2="765" y2="190" stroke="#475569" strokeWidth="5" />
            <line x1="650" y1="118" x2="880" y2="118" stroke="#475569" strokeWidth="5" />

            {/* BẢNG GHIM LỊCH QUAY 18/10 */}
            <rect x="275" y="75" width="185" height="130" rx="6" fill="#2c241d" stroke="#78716c" strokeWidth="5" />
            <rect x="292" y="92" width="66" height="84" fill="#e2e8f0" opacity="0.9" />
            <circle cx="325" cy="96" r="4" fill="#e11d48" />
            <rect x="372" y="96" width="72" height="92" fill="#f1f5f9" opacity="0.92" />
            <circle cx="408" cy="100" r="4" fill="#e11d48" />
            <ellipse cx="408" cy="148" rx="22" ry="14" fill="none" stroke="#e11d48" strokeWidth="3" />
            <text x="380" y="122" fill="#0f172a" fontSize="11" fontFamily="monospace" fontWeight="bold">
              18/10
            </text>
            <text x="380" y="152" fill="#9f1239" fontSize="9" fontFamily="monospace" fontWeight="bold">
              SONG DINH
            </text>

            {/* TỦ SẮT */}
            <rect x="135" y="165" width="140" height="245" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
            <line x1="135" y1="245" x2="275" y2="245" stroke="#475569" strokeWidth="3" />
            <line x1="135" y1="325" x2="275" y2="325" stroke="#475569" strokeWidth="3" />
            <rect x="242" y="255" width="18" height="32" rx="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <path d="M250 272 Q264 278 272 268" stroke="#38bdf8" strokeWidth="2.5" fill="none" />

            {/* BÀN & MÁY IN LED 21:06 */}
            <rect x="525" y="335" width="380" height="22" rx="3" fill="#3b2f26" stroke="#1c1917" strokeWidth="3" />
            <rect x="550" y="357" width="18" height="125" fill="#29211b" />
            <rect x="862" y="357" width="18" height="125" fill="#29211b" />
            <rect x="565" y="232" width="128" height="82" rx="5" fill="#090d16" stroke="#475569" strokeWidth="4" />
            <rect x="615" y="314" width="28" height="21" fill="#334155" />
            <rect x="708" y="264" width="132" height="71" rx="7" fill="#334155" stroke="#64748b" strokeWidth="3" />
            <rect x="728" y="279" width="70" height="26" rx="4" fill="#052e16" stroke="#34d399" strokeWidth="2" />
            <text x="763" y="297" textAnchor="middle" fill="#6ee7b7" fontSize="15" fontFamily="monospace" fontWeight="bold">
              21:06
            </text>

            {/* GHẾ & GIẤY NỢ DƯỚI GẦM BÀN */}
            <rect x="385" y="330" width="88" height="16" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="3" />
            <line x1="429" y1="346" x2="429" y2="445" stroke="#475569" strokeWidth="7" />
            <line x1="395" y1="445" x2="465" y2="445" stroke="#475569" strokeWidth="6" />
            <polygon points="460,420 512,412 522,448 468,456" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <line x1="472" y1="428" x2="504" y2="423" stroke="#9f1239" strokeWidth="2.5" />
          </svg>

          {/* Lớp phủ bóng tối: TẮT ĐÈN -> tối đặc để nấp; BẬT ĐÈN -> chùm spotlight theo chuột */}
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-150"
            style={{
              background: !lightOn
                ? patrolPhase === 'passing'
                  ? 'radial-gradient(circle 220px at 78% 22%, rgba(254,240,138,0.16) 0%, rgba(2,4,10,0.97) 60%)'
                  : 'rgba(2, 4, 10, 0.96)'
                : `radial-gradient(circle 150px at ${beamPos.xPct}% ${beamPos.yPct}%, rgba(255,244,214,0.06) 0%, rgba(7,11,22,0.6) 54%, rgba(3,5,12,0.98) 100%)`,
            }}
          />

          {/* Trạng thái đang nấp trong bóng tối */}
          {!lightOn && !caught && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="px-4 py-2 rounded-2xl bg-black/75 border border-slate-700 text-xs font-mono-tech text-slate-300">
                {patrolPhase === 'passing'
                  ? 'NÍN THỞ... ÁNH ĐÈN NGOÀI HÀNH LANG ĐANG QUÉT NGANG CỬA SỔ...'
                  : 'ĐÈN PIN ĐANG TẮT (Nhấn SPACE hoặc nút bên dưới để bật lại)'}
              </div>
            </div>
          )}

          {/* Tâm đèn pin */}
          {lightOn && !caught && (
            <div
              style={{
                left: `${beamPos.xPct}%`,
                top: `${beamPos.yPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute w-7 h-7 rounded-full border border-[#e5be78]/65 pointer-events-none z-20"
            />
          )}

          {/* 4 Vật chứng chỉ hiện khi đèn pin ĐANG BẬT và rọi tới gần */}
          {!caught &&
            items.map((item) => {
              const isFound = foundIds.includes(item.id);
              const dist = distancePct(beamPos.xPct, beamPos.yPct, item.xPercent, item.yPercent);
              const isLit = lightOn && (dist < 16 || isFound);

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
                    pointerEvents: isLit ? 'auto' : 'none',
                  }}
                  className={`absolute z-30 transition-opacity duration-150 cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 font-bold text-xs shadow-xl ${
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

          {/* Màn hình BỊ PHÁT HIỆN nếu quên tắt đèn pin! */}
          {caught && (
            <div className="absolute inset-0 z-40 bg-rose-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4 animate-shake">
              <div className="text-xs font-mono-tech uppercase tracking-[0.25em] text-rose-300 font-bold">
                [RẦM!! TAY NẮM CỬA PHÒNG BỊ VẶN MẠNH! • +15% LỘ DIỆN]
              </div>
              <h3 className="text-2xl font-black text-white">
                ÁNH ĐÈN PIN ĐÃ LÀM LỘ VỊ TRÍ CỦA BẠN!
              </h3>
              <p className="text-sm text-rose-100 max-w-md leading-relaxed">
                Kẻ đi tuần ngoài hành lang nhìn thấy tia sáng hắt qua khe cửa sổ tầng 3! Độ lộ diện vừa tăng <b className="text-amber-300">+15%</b> (hiện tại: <b>{state.exposure}%</b>). Khi nghe tiếng bước chân lại gần, bạn phải <b>TẮT ĐÈN PIN NGAY (nhấn SPACE)</b> và nín thở chờ hắn đi qua!
              </p>
              <button
                type="button"
                onClick={() => {
                  setCaught(false);
                  setPatrolPhase('safe');
                  setLightOn(true);
                }}
                className="px-5 py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-lg transition"
              >
                <RotateCcw className="w-4 h-4" /> Nấp lại — Thử tiếp tục lục phòng
              </button>
            </div>
          )}
        </div>

        {/* Footer mô tả + Nút Tắt/Bật đèn pin nhanh */}
        <div className="p-4 bg-[#0f172a] border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex-1 min-w-[240px]">
            {activeNote ? (
              <div className="space-y-0.5">
                <div className="text-sm font-extrabold text-[#e5be78] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> {activeNote.title}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{activeNote.description}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed">
                Căn phòng CLB tầng 3 im ắng đến rợn người... Lắng nghe tiếng bước chân ngoài hành lang dãy B!
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {!allFound && !caught && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playKeyTap();
                  setLightOn((v) => !v);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 border transition ${
                  lightOn
                    ? patrolPhase !== 'safe'
                      ? 'bg-rose-600 hover:bg-rose-500 border-rose-400 text-white animate-pulse'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-100'
                    : 'bg-[#d9a85b] hover:bg-[#e5be78] border-amber-300 text-slate-950'
                }`}
              >
                {lightOn ? (
                  <>
                    <EyeOff className="w-4 h-4" /> Tắt đèn & Nấp (SPACE)
                  </>
                ) : (
                  <>
                    <Flashlight className="w-4 h-4" /> Bật lại Đèn pin (SPACE)
                  </>
                )}
              </button>
            )}

            {allFound && (
              <button
                type="button"
                onClick={closeFlashlightScene}
                className="px-5 py-2.5 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold shadow-lg transition"
              >
                Rời phòng CLB — Đối chất Đặng Gia Huy →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
