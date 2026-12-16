import React from 'react';
import { AlertCircle, HeartHandshake, ShieldAlert, UserCheck } from 'lucide-react';
import { CHARACTERS, SUSPECT_IDS } from '../../data/characters';
import { useGame } from '../../store/useGameStore';
import { CharacterId } from '../../types/game';

export const SuspectDossier: React.FC = () => {
  const { state } = useGame();
  const flagSet = new Set(state.flags);
  const ids: CharacterId[] = ['phuonganh', ...SUSPECT_IDS, 'trung'];

  return (
    <div className="h-full overflow-y-auto p-5 space-y-4">
      <div className="rounded-xl bg-[#16223b] border border-slate-700/80 px-4 py-3 text-sm text-slate-200 flex items-center gap-2.5">
        <UserCheck className="w-5 h-5 text-sky-400 shrink-0" />
        <span>
          Lựa chọn hội thoại của <b>Lai Bâng</b> ảnh hưởng trực tiếp tới chỉ số <b>Niềm tin</b> & <b>Nghi ngờ</b> — quyết định nhánh kết thúc bí mật cuối Tập 1!
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {ids.map((cid) => {
          const c = CHARACTERS[cid];
          const trust = state.trust[cid] ?? c.initialTrust;
          const suspicion = state.suspicion[cid] ?? c.initialSuspicion;
          const visibleFacts = c.knownFacts.filter(
            (f) => !f.requiredFlag || flagSet.has(f.requiredFlag)
          );

          return (
            <div
              key={c.id}
              className={`rounded-2xl border p-4 space-y-3 shadow-md ${
                c.id === 'phuonganh'
                  ? 'bg-[#1a243e] border-[#d9a85b]/55'
                  : c.id === 'unknown443'
                  ? 'bg-[#11192d] border-slate-600/80'
                  : 'bg-[#16223b] border-slate-700/80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {c.avatarImage ? (
                  <img
                    src={c.avatarImage}
                    alt={c.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-white/20 shrink-0 shadow"
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-base font-extrabold text-white border border-white/15 shrink-0"
                    style={{ backgroundColor: c.avatarColor }}
                  >
                    {c.avatarText}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-white truncate">{c.name}</h4>
                    {c.id === 'phuonganh' && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-400 text-xs font-extrabold text-slate-950 shrink-0">
                        MẤT TÍCH
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-[#e5be78] font-medium mt-0.5">{c.role}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{c.schoolOrArea}</div>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">{c.bio}</p>

              {/* Thanh chỉ số Niềm tin & Nghi ngờ */}
              {c.id !== 'phuonganh' && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-emerald-300 flex items-center gap-1 font-semibold">
                        <HeartHandshake className="w-3.5 h-3.5" /> Niềm tin
                      </span>
                      <span className="font-mono-tech text-slate-200 font-bold">{trust}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 transition-all duration-300"
                        style={{ width: `${trust}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-amber-300 flex items-center gap-1 font-semibold">
                        <ShieldAlert className="w-3.5 h-3.5" /> Nghi ngờ
                      </span>
                      <span className="font-mono-tech text-slate-200 font-bold">{suspicion}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-amber-400 transition-all duration-300"
                        style={{ width: `${suspicion}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Dữ kiện đã xác minh */}
              {visibleFacts.length > 0 && (
                <div className="pt-2.5 border-t border-slate-700/80 space-y-1.5">
                  <div className="text-xs font-mono-tech uppercase text-slate-400 font-bold">
                    Dữ kiện thu thập được ({visibleFacts.length}/{c.knownFacts.length})
                  </div>
                  {visibleFacts.map((f) => (
                    <div
                      key={f.id}
                      className="text-sm text-slate-200 flex items-start gap-2 leading-snug"
                    >
                      <AlertCircle className="w-4 h-4 text-[#e5be78] shrink-0 mt-0.5" />
                      <span>{f.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
