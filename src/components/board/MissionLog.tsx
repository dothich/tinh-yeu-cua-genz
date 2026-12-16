import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Circle, Layers, Lock, PlayCircle } from 'lucide-react';
import { EPISODE_CATALOG } from '../../data/episodes';
import { useGame } from '../../store/useGameStore';

export const MissionLog: React.FC = () => {
  const { episode, state } = useGame();
  const flagSet = new Set(state.flags);
  const [showRoadmap, setShowRoadmap] = useState(false);

  const totalObjectives = episode.chapters.reduce((s, ch) => s + ch.objectives.length, 0);
  const doneObjectives = episode.chapters.reduce(
    (s, ch) => s + ch.objectives.filter((o) => flagSet.has(o.doneFlag)).length,
    0
  );
  const progressPct = Math.round((doneObjectives / totalObjectives) * 100);

  // Tách chương đang mở & chương đã khóa cho giao diện gọn thoáng
  const activeOrDoneChapters = episode.chapters.filter(
    (ch) => !ch.unlockFlag || flagSet.has(ch.unlockFlag)
  );
  const lockedChapters = episode.chapters.filter(
    (ch) => ch.unlockFlag && !flagSet.has(ch.unlockFlag)
  );

  return (
    <div className="h-full overflow-y-auto p-5 space-y-5">
      {/* Thẻ tiến độ tổng Tập 1 */}
      <div className="rounded-2xl bg-gradient-to-br from-[#17233d] via-[#131e36] to-[#0f172a] border border-[#d9a85b]/35 p-5 shadow-md">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-xs font-mono-tech uppercase tracking-widest text-[#e5be78] font-bold">
              Tập {episode.number} • Đang điều tra
            </span>
            <h3 className="text-xl font-extrabold text-white mt-0.5">{episode.title}</h3>
            <p className="text-sm text-slate-300 mt-0.5">{episode.subtitle}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-3xl font-extrabold font-mono-tech text-[#e5be78]">
              {progressPct}%
            </div>
            <div className="text-xs text-slate-400">
              {doneObjectives}/{totalObjectives} mục tiêu
            </div>
          </div>
        </div>
        <div className="mt-4 h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-[#e5be78] to-emerald-400 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Các chương đã mở (chữ to rõ, dễ đọc) */}
      <div className="space-y-3">
        <h4 className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 font-bold">
          Hồ sơ đang thực hiện
        </h4>

        {activeOrDoneChapters.map((ch) => {
          const isCompleted = flagSet.has(ch.completeFlag);

          return (
            <div
              key={ch.id}
              className={`rounded-2xl border p-4 transition ${
                isCompleted
                  ? 'bg-emerald-950/25 border-emerald-500/40'
                  : 'bg-[#16223b] border-[#d9a85b]/55 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-1 rounded-lg font-mono-tech text-xs font-bold ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-[#d9a85b] text-slate-950'
                    }`}
                  >
                    CHƯƠNG {ch.number}
                  </span>
                  <h5 className="text-base font-bold text-white">{ch.title}</h5>
                </div>
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <PlayCircle className="w-5 h-5 text-[#e5be78] shrink-0" />
                )}
              </div>

              <p className="text-sm text-slate-300 mt-1.5">{ch.subtitle}</p>

              <ul className="mt-3 space-y-2">
                {ch.objectives.map((obj) => {
                  const done = flagSet.has(obj.doneFlag);
                  return (
                    <li
                      key={obj.id}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        done ? 'text-emerald-300/90 line-through' : 'text-slate-100'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#e5be78] shrink-0 mt-1" />
                      )}
                      <span>{obj.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Các chương sắp mở (xếp gọn thành dạng danh sách thanh lịch không chiếm chỗ) */}
      {lockedChapters.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 font-bold">
            Các chương tiếp theo ({lockedChapters.length} chương chưa mở khóa)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {lockedChapters.map((ch) => (
              <div
                key={ch.id}
                className="rounded-xl bg-[#0e1628] border border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-mono-tech text-slate-400">CHƯƠNG {ch.number}</div>
                  <div className="text-sm font-semibold text-slate-300 truncate">{ch.title}</div>
                </div>
                <Lock className="w-4 h-4 text-slate-500 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lộ trình Series 4 Tập (thu gọn mặc định để không rối mắt) */}
      <div className="pt-2 border-t border-slate-800">
        <button
          type="button"
          onClick={() => setShowRoadmap((v) => !v)}
          className="w-full px-4 py-3 rounded-xl bg-[#0e1628] hover:bg-[#142038] border border-slate-700/70 flex items-center justify-between text-sm font-bold text-slate-200 transition"
        >
          <span className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#e5be78]" /> Lộ trình Series — Tình yêu của GenZ (4 Tập)
          </span>
          {showRoadmap ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showRoadmap && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            {EPISODE_CATALOG.map((ep) => (
              <div
                key={ep.id}
                className={`rounded-xl p-4 border ${
                  ep.status === 'playable'
                    ? 'bg-[#16223b] border-[#d9a85b]/45'
                    : 'bg-[#0e1628] border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono-tech font-bold text-[#e5be78]">
                    TẬP {ep.number}
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                      ep.status === 'playable'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {ep.status === 'playable' ? 'Đang chơi' : 'Mở rộng sau'}
                  </span>
                </div>
                <div className="text-base font-bold text-white mt-1">{ep.title}</div>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">{ep.synopsis}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
