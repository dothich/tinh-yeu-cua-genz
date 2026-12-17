import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Link2,
  MousePointerClick,
  Pin,
  Sparkles,
  X,
} from 'lucide-react';
import { useGame } from '../../store/useGameStore';

const CARD_W = 248;

const CATEGORY_COLORS: Record<string, string> = {
  chat: 'bg-sky-500/15 text-sky-300 border-sky-400/40',
  photo: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/40',
  confession: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
  finance: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  audio: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40',
  map: 'bg-blue-500/15 text-blue-300 border-blue-400/40',
  note: 'bg-yellow-500/15 text-yellow-300 border-yellow-400/40',
  web: 'bg-teal-500/15 text-teal-300 border-teal-400/40',
  call: 'bg-lime-500/15 text-lime-300 border-lime-400/40',
};

export const ClueBoard: React.FC = () => {
  const { episode, state, moveClueCard, tryConnectClues } = useGame();
  const boardRef = useRef<HTMLDivElement | null>(null);

  const [selectedForLink, setSelectedForLink] = useState<string | null>(null);
  const [deductionBanner, setDeductionBanner] = useState<{
    ok: boolean;
    title?: string;
    message: string;
  } | null>(null);
  const [dragging, setDragging] = useState<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const pinnedClues = episode.clues.filter((c) => state.pinnedClueIds.includes(c.id));
  const solvedRules = episode.deductions.filter((d) => state.solvedDeductionIds.includes(d.id));

  const getPos = (id: string) =>
    state.cluePositions[id] ??
    episode.clues.find((c) => c.id === id)?.defaultPos ?? { x: 24, y: 24 };

  const handleCardPointerDown = (e: React.PointerEvent, clueId: string) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pos = getPos(clueId);
    const scrollLeft = boardRef.current?.scrollLeft ?? 0;
    const scrollTop = boardRef.current?.scrollTop ?? 0;
    setDragging({
      id: clueId,
      offsetX: e.clientX - rect.left + scrollLeft - pos.x,
      offsetY: e.clientY - rect.top + scrollTop - pos.y,
    });
  };

  const handleBoardPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const scrollLeft = boardRef.current.scrollLeft;
    const scrollTop = boardRef.current.scrollTop;
    const x = Math.max(12, Math.min(800, e.clientX - rect.left + scrollLeft - dragging.offsetX));
    const y = Math.max(12, Math.min(780, e.clientY - rect.top + scrollTop - dragging.offsetY));
    moveClueCard(dragging.id, { x, y });
  };

  const handleBoardPointerUp = () => {
    if (dragging) setDragging(null);
  };

  const handleLinkClick = (clueId: string) => {
    if (!selectedForLink) {
      setSelectedForLink(clueId);
      setDeductionBanner(null);
      return;
    }
    if (selectedForLink === clueId) {
      setSelectedForLink(null);
      return;
    }
    const result = tryConnectClues(selectedForLink, clueId);
    setDeductionBanner(result);
    setSelectedForLink(null);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Thanh hướng dẫn thao tác */}
      <div className="px-5 py-3 border-b border-slate-800 bg-[#0d1526] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 text-sm">
          <Pin className="w-4 h-4 text-[#e5be78]" />
          <span className="font-bold text-white">
            Bảng Manh Mối ({pinnedClues.length}/{episode.clues.length})
          </span>
          <span className="text-slate-400 hidden sm:inline">
            • Kéo thẻ để sắp xếp — bấm <span className="text-[#e5be78] font-semibold">Nối dây</span> ở 2 thẻ mâu thuẫn để suy luận
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono-tech">
          <span className="px-2.5 py-1 rounded-lg bg-[#d9a85b]/15 border border-[#d9a85b]/40 text-[#f3cc86] font-bold">
            Suy luận: {solvedRules.length}/{episode.deductions.length}
          </span>
          {selectedForLink && (
            <button
              type="button"
              onClick={() => setSelectedForLink(null)}
              className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold flex items-center gap-1"
            >
              Đang kéo dây... (Hủy) <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Thông báo kết quả suy luận */}
      {deductionBanner && (
        <div
          className={`mx-5 mt-3 p-3.5 rounded-xl border text-sm flex items-start justify-between gap-3 shrink-0 ${
            deductionBanner.ok
              ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-100'
              : 'bg-amber-950/70 border-amber-500/50 text-amber-100'
          }`}
        >
          <div>
            {deductionBanner.title && (
              <div className="font-bold text-base flex items-center gap-1.5 mb-1 text-emerald-300">
                <Sparkles className="w-4 h-4" /> {deductionBanner.title}
              </div>
            )}
            <p className="leading-relaxed">{deductionBanner.message}</p>
          </div>
          <button
            type="button"
            onClick={() => setDeductionBanner(null)}
            className="text-slate-400 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bề mặt bảng kéo thả & SVG dây nối */}
      <div
        ref={boardRef}
        onPointerMove={handleBoardPointerMove}
        onPointerUp={handleBoardPointerUp}
        onPointerLeave={handleBoardPointerUp}
        className="relative flex-1 overflow-auto cork-grid m-4 rounded-2xl border border-slate-700/70 shadow-inner"
      >
        <div className="relative min-w-[860px] min-h-[880px]">
          {/* Dây nối suy luận màu vàng đồng / san hô thanh lịch */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            {solvedRules.map((rule) => {
              const pA = getPos(rule.clueA);
              const pB = getPos(rule.clueB);
              const x1 = pA.x + CARD_W / 2;
              const y1 = pA.y + 12;
              const x2 = pB.x + CARD_W / 2;
              const y2 = pB.y + 12;
              return (
                <g key={rule.id}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#e5be78"
                    strokeWidth="2.8"
                    strokeDasharray="7 4"
                    opacity="0.92"
                  />
                  <circle cx={x1} cy={y1} r="5" fill="#f3cc86" />
                  <circle cx={x2} cy={y2} r="5" fill="#f3cc86" />
                </g>
              );
            })}
          </svg>

          {/* Nhãn kết luận trên lớp z-30 không bao giờ bị che */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-30">
            {solvedRules.map((rule) => {
              const pA = getPos(rule.clueA);
              const pB = getPos(rule.clueB);
              const mx = (pA.x + pB.x) / 2 + CARD_W / 2;
              const my = (pA.y + pB.y) / 2 + 12;
              return (
                <g key={`lbl_${rule.id}`}>
                  <rect
                    x={mx - 104}
                    y={my - 13}
                    width="208"
                    height="26"
                    rx="8"
                    fill="#0b1120"
                    stroke="#d9a85b"
                    strokeWidth="1.4"
                  />
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    fill="#f3cc86"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    ✓ {rule.title.slice(0, 29)}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Thẻ Manh Mối */}
          {pinnedClues.map((clue) => {
            const pos = getPos(clue.id);
            const isSelected = selectedForLink === clue.id;
            const isInSolved = solvedRules.some(
              (r) => r.clueA === clue.id || r.clueB === clue.id
            );

            return (
              <div
                key={clue.id}
                onPointerDown={(e) => handleCardPointerDown(e, clue.id)}
                style={{
                  left: pos.x,
                  top: pos.y,
                  width: CARD_W,
                }}
                className={`absolute z-20 rounded-2xl bg-[#16223b]/95 backdrop-blur border p-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.5)] cursor-grab active:cursor-grabbing select-none transition-shadow ${
                  isSelected
                    ? 'border-sky-400 ring-2 ring-sky-400/60 shadow-[0_0_24px_rgba(56,189,248,0.35)]'
                    : isInSolved
                    ? 'border-[#d9a85b]/80'
                    : 'border-slate-700 hover:border-slate-500'
                }`}
              >
                {/* Đinh ghim vàng đồng */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#e5be78] border-2 border-[#0b1120] shadow" />

                <div className="flex items-start justify-between gap-2 mt-0.5">
                  <span
                    className={`px-2 py-0.5 rounded-md border text-[10px] font-mono-tech uppercase font-bold ${
                      CATEGORY_COLORS[clue.category] ?? 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {clue.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleLinkClick(clue.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
                      isSelected
                        ? 'bg-sky-400 text-slate-950'
                        : selectedForLink
                        ? 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 animate-pulse'
                        : 'bg-slate-800 hover:bg-[#d9a85b] text-slate-200 hover:text-slate-950'
                    }`}
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    {isSelected ? 'Đang chọn' : selectedForLink ? 'Nối vào đây' : 'Nối dây'}
                  </button>
                </div>

                <div className="flex gap-2.5 mt-2.5">
                  {clue.imageThumb && (
                    <img
                      src={clue.imageThumb}
                      alt={clue.title}
                      className="w-12 h-12 rounded-lg object-cover border border-white/15 shrink-0 pointer-events-none"
                    />
                  )}
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white leading-snug line-clamp-2">
                      {clue.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mt-2 line-clamp-3">
                  {clue.summary}
                </p>
              </div>
            );
          })}

          {pinnedClues.length <= 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-lg px-5 py-3.5 rounded-2xl bg-[#16223b]/95 border border-slate-700 text-center text-sm text-slate-200 flex items-center gap-2.5 shadow-lg">
              <MousePointerClick className="w-5 h-5 text-[#e5be78] shrink-0" />
              <span>
                Các bằng chứng bạn phát hiện trong quá trình điều tra sẽ tự động lưu lên đây. Kéo thả tự do và bấm <b>“Nối dây”</b> giữa 2 thẻ mâu thuẫn để xâu chuỗi sự thật!
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Thanh tổng kết các suy luận đã mở khóa */}
      {solvedRules.length > 0 && (
        <div className="px-5 pb-3.5 flex gap-2 overflow-x-auto shrink-0">
          {solvedRules.map((r) => (
            <div
              key={r.id}
              className="px-3.5 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2 shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-bold">{r.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
