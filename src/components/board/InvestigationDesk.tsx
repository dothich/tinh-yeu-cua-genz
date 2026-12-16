import React, { useEffect } from 'react';
import {
  ClipboardList,
  HelpCircle,
  Network,
  Users,
  X,
} from 'lucide-react';
import { useGame } from '../../store/useGameStore';
import { BoardTabId } from '../../types/game';
import { ClueBoard } from './ClueBoard';
import { HintsPanel } from './HintsPanel';
import { MissionLog } from './MissionLog';
import { SuspectDossier } from './SuspectDossier';

/**
 * Ngăn kéo Điều Tra (Slide-Over Drawer) chỉ mở khi người chơi bấm vào công cụ bên phải,
 * giúp màn hình chính luôn tập trung tuyệt đối vào chiếc Điện thoại ở chính giữa!
 */
export const InvestigationDesk: React.FC = () => {
  const { state, drawerOpen, openBoardDrawer, closeBoardDrawer } = useGame();

  // Bấm ESC để đóng nhanh ngăn kéo quay lại tập trung vào điện thoại
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBoardDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, closeBoardDrawer]);

  if (!drawerOpen) return null;

  const tabs: Array<{
    id: BoardTabId;
    label: string;
    icon: React.ReactNode;
    badge?: string | number;
  }> = [
    {
      id: 'clues',
      label: 'Bảng Manh Mối',
      icon: <Network className="w-4 h-4" />,
      badge: `${state.pinnedClueIds.length}`,
    },
    {
      id: 'missions',
      label: 'Nhiệm vụ',
      icon: <ClipboardList className="w-4 h-4" />,
    },
    {
      id: 'suspects',
      label: 'Hồ sơ Nhân vật',
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: 'hints',
      label: 'Gợi ý 3 Tầng',
      icon: <HelpCircle className="w-4 h-4" />,
    },
  ];

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* Lớp phủ mờ bấm ra ngoài để đóng */}
      <div
        onClick={closeBoardDrawer}
        className="absolute inset-0 bg-[#050a16]/65 backdrop-blur-[3px] transition-opacity"
      />

      {/* Ngăn kéo rộng rãi sang trọng trượt từ bên phải */}
      <section className="relative z-10 w-full max-w-[940px] h-full bg-[#0f172a] border-l border-slate-700/80 shadow-[-20px_0_60px_rgba(0,0,0,0.75)] flex flex-col">
        {/* Thanh Tabs + Nút Đóng */}
        <div className="px-5 py-3 border-b border-slate-800 bg-[#0b1120] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {tabs.map((t) => {
              const active = state.activeBoardTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => openBoardDrawer(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 border transition whitespace-nowrap ${
                    active
                      ? 'bg-[#16223b] border-[#d9a85b]/60 text-white shadow'
                      : 'bg-transparent border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  <span className={active ? 'text-[#e5be78]' : 'text-slate-500'}>{t.icon}</span>
                  <span>{t.label}</span>
                  {t.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-xs font-mono-tech font-bold text-sky-200">
                      {t.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={closeBoardDrawer}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-100 flex items-center gap-1.5 shrink-0 transition"
            title="Đóng bảng (Phím ESC)"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Đóng (ESC)</span>
          </button>
        </div>

        {/* Nội dung Tab */}
        <div className="flex-1 min-h-0 overflow-hidden bg-[#111a2e]">
          {state.activeBoardTab === 'clues' && <ClueBoard />}
          {state.activeBoardTab === 'missions' && <MissionLog />}
          {state.activeBoardTab === 'suspects' && <SuspectDossier />}
          {state.activeBoardTab === 'hints' && <HintsPanel />}
        </div>
      </section>
    </div>
  );
};
