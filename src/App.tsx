import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Download,
  Flashlight,
  HelpCircle,
  Music,
  Network,
  RotateCcw,
  Sparkles,
  Type,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AiSettingsModal } from './components/AiSettingsModal';
import { BadEndingModal } from './components/BadEndingModal';
import { CinematicInterlude } from './components/CinematicInterlude';
import { FlashlightScene } from './components/FlashlightScene';
import { IntroScreen } from './components/IntroScreen';
import { PsychologicalScareOverlay } from './components/PsychologicalScareOverlay';
import { EpisodeEndModal } from './components/board/EpisodeEndModal';
import { InvestigationDesk } from './components/board/InvestigationDesk';
import { PhoneShell } from './components/phone/PhoneShell';
import { VisualNovelStage } from './components/vn/VisualNovelStage';
import { EP2_VN_SCENES } from './data/episodes/episode2';
import { GameProvider, useGame } from './store/useGameStore';
import { BoardTabId } from './types/game';

const FONT_SCALES = [
  { label: 'Vừa', value: 1 },
  { label: 'Lớn', value: 1.1 },
  { label: 'Rất lớn', value: 1.2 },
];

const GameWorkspace: React.FC = () => {
  const {
    state,
    episode,
    toasts,
    dismissToast,
    openApp,
    openBoardDrawer,
    openFlashlightScene,
    toggleSound,
    toggleAmbient,
    resetGame,
    exportSaveJson,
    importSaveJson,
    isGlitching,
    aiSettings,
    aiSettingsOpen,
    setAiSettingsOpen,
    vnMode,
    setVnMode,
    vnSceneId,
    selectVnChoice,
    triggerVnTimeout,
    advanceVnScene,
    completeEp2Ending,
  } = useGame();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [scaleIdx, setScaleIdx] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('tygz_font_scale_idx'));
      return saved >= 0 && saved < FONT_SCALES.length ? saved : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    const scale = FONT_SCALES[scaleIdx]?.value ?? 1;
    document.documentElement.style.setProperty('--ui-scale', String(scale));
    try {
      localStorage.setItem('tygz_font_scale_idx', String(scaleIdx));
    } catch {
      // ignore
    }
  }, [scaleIdx]);

  if (!state.started) {
    return <IntroScreen />;
  }

  const handleExport = () => {
    const json = exportSaveJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tinh-yeu-cua-genz-ep1-save.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importSaveJson(String(reader.result ?? ''));
      if (!ok) {
        window.alert('File lưu tiến độ không hợp lệ hoặc không đúng phiên bản Tập 1.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const sideTools: Array<{
    id: BoardTabId;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    badge?: string;
  }> = [
    {
      id: 'clues',
      title: 'Bảng Manh Mối',
      subtitle: `${state.solvedDeductionIds.length}/${episode.deductions.length} dây suy luận`,
      icon: <Network className="w-5 h-5 text-[#e5be78]" />,
      badge: `${state.pinnedClueIds.length}/${episode.clues.length}`,
    },
  ];

  return (
    <div
      className={`relative h-screen w-screen overflow-hidden bg-[#0b1120] text-slate-100 flex flex-col ${
        isGlitching ? 'ring-4 ring-inset ring-amber-400/70' : ''
      }`}
    >
      {/* Phông nền Midnight Spotlight */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-[0.09] blur-[3px] pointer-events-none"
        style={{ backgroundImage: `url('./assets/clues/school_corridor_night.jpg')` }}
      />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(30, 58, 110, 0.34) 0%, rgba(11, 17, 32, 0.92) 55%, rgba(7, 11, 22, 0.98) 100%)',
        }}
      />
      {/* Vignette viền đỏ bồn chồn theo nhịp tim khi Lộ Diện >= 50% */}
      {state.exposure >= 50 && (
        <div
          className="fixed inset-0 pointer-events-none z-30 animate-pulse"
          style={{
            boxShadow:
              state.exposure >= 75
                ? 'inset 0 0 130px rgba(225, 29, 72, 0.45)'
                : 'inset 0 0 90px rgba(225, 29, 72, 0.25)',
          }}
        />
      )}

      {/* Thanh Top Bar siêu gọn 1 dòng */}
      <header className="relative z-20 px-5 py-2.5 border-b border-slate-800/80 bg-[#0b1120]/85 backdrop-blur-md flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e5be78] shadow-[0_0_10px_rgba(229,190,120,0.8)] shrink-0" />
          <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
            TÌNH YÊU CỦA GENZ
          </h1>
          <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full bg-[#d9a85b]/15 border border-[#d9a85b]/40 font-mono-tech text-xs font-bold text-[#f3cc86] shrink-0">
            TẬP 1: {episode.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {state.exposure > 0 && (
            <div
              className={`px-2.5 py-1 rounded-xl border font-mono-tech text-xs font-extrabold flex items-center gap-1.5 ${
                state.exposure >= 60
                  ? 'bg-rose-950/90 border-rose-500/80 text-rose-300 animate-pulse'
                  : 'bg-amber-950/70 border-amber-500/50 text-amber-300'
              }`}
              title="Độ lộ diện với kẻ đứng sau vụ mất tích — chạm 100% sẽ kích hoạt Bad Ending"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>LỘ DIỆN: {state.exposure}%</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setAiSettingsOpen(true)}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
              aiSettings.enabled
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200 hover:border-emerald-400'
                : 'bg-[#131d33] border-slate-700 text-slate-400 hover:text-white'
            }`}
            title="Cài đặt Gemini AI (Chat tự do với nhân vật)"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#e5be78]" />
            <span className="hidden sm:inline">Gemini AI</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                aiSettings.enabled ? 'bg-emerald-400' : 'bg-slate-600'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => openBoardDrawer('hints')}
            className="p-2 rounded-xl bg-[#131d33] border border-slate-700 text-slate-400 hover:text-amber-300 hover:border-amber-400/50 transition"
            title="Gợi ý (chỉ mở khi thật sự bí)"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setScaleIdx((i) => (i + 1) % FONT_SCALES.length)}
            className="px-2.5 py-1.5 rounded-xl bg-[#131d33] border border-slate-700 hover:border-[#d9a85b]/60 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
            title="Chỉnh kích thước chữ toàn giao diện"
          >
            <Type className="w-3.5 h-3.5 text-[#e5be78]" />
            <span>Cỡ chữ: {FONT_SCALES[scaleIdx].label}</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className={`p-2 rounded-xl border text-xs transition ${
              state.soundEnabled
                ? 'bg-[#131d33] border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-slate-950 border-slate-800 text-slate-500'
            }`}
            title={state.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {state.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={toggleAmbient}
            disabled={!state.soundEnabled}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
              state.ambientEnabled && state.soundEnabled
                ? 'bg-[#d9a85b]/20 border-[#d9a85b]/50 text-[#f3cc86]'
                : 'bg-[#131d33] border-slate-700 text-slate-300 hover:text-white'
            }`}
            title="Nhạc nền Dark Ambient"
          >
            <Music className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Nhạc nền</span>
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="p-2 rounded-xl bg-[#131d33] border border-slate-700 text-slate-300 hover:text-white transition"
            title="Lưu file tiến độ (.json)"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-xl bg-[#131d33] border border-slate-700 text-slate-300 hover:text-white transition"
            title="Nạp file tiến độ (.json)"
          >
            <Upload className="w-4 h-4" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImport}
          />

          {confirmReset ? (
            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
                resetGame();
              }}
              onMouseLeave={() => setConfirmReset(false)}
              className="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold"
            >
              Xác nhận?
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="p-2 rounded-xl bg-[#131d33] border border-slate-700 text-slate-400 hover:text-amber-300 transition"
              title="Chơi lại từ đầu Tập 1"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Sân khấu trung tâm: Visual Novel Lai (Tập 2) hoặc Điện Thoại Điều Tra */}
      {state.episodeId === 'ep2' && vnMode && EP2_VN_SCENES[vnSceneId] ? (
        <div className="relative z-10 flex-1 min-h-0 overflow-hidden">
          <VisualNovelStage
            scene={EP2_VN_SCENES[vnSceneId]}
            flags={state.flags}
            exposure={state.exposure}
            onSelectChoice={selectVnChoice}
            onTimeout={triggerVnTimeout}
            onAdvanceScene={advanceVnScene}
            onOpenPhone={() => setVnMode(false)}
            onCompleteEnding={completeEp2Ending}
          />
        </div>
      ) : (
      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,560px)_1fr] items-center gap-6 px-6 py-2 overflow-hidden">
        {/* Cột Trái: Trống sạch để mắt tập trung 100% vào chiếc điện thoại */}
        <div className="hidden lg:block" />

        {/* TRUNG TÂM TUYỆT ĐỐI: CHIẾC ĐIỆN THOẠI LỚN SẮC NÉT */}
        <main className="h-full w-full max-w-[560px] mx-auto flex items-center justify-center min-h-0">
          <PhoneShell />
        </main>

        {/* Cột Phải: 4 Nút Hồ sơ Điều tra gọn thanh lịch */}
        <aside className="hidden lg:flex flex-col w-[250px] justify-self-start gap-2.5">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 font-bold px-1 mb-0.5">
            Hồ sơ Điều tra
          </div>

          {sideTools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => openBoardDrawer(tool.id)}
              className="group w-full text-left rounded-2xl p-3.5 bg-[#131d33]/80 hover:bg-[#192642] backdrop-blur-md border border-slate-700/75 hover:border-[#d9a85b]/60 transition shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0b1120] border border-slate-700/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                {tool.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white truncate">{tool.title}</span>
                  {tool.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-600 text-[11px] font-mono-tech font-bold text-[#f3cc86] shrink-0">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-400 truncate mt-0.5">{tool.subtitle}</div>
              </div>
            </button>
          ))}

          {state.episodeId === 'ep2' && (
            <button
              type="button"
              onClick={() => setVnMode(true)}
              className="group w-full text-left rounded-2xl p-3.5 bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 transition shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-950/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-slate-950" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold truncate">Quay lại Cảnh Visual Novel</div>
                <div className="text-xs text-slate-900/80 truncate mt-0.5">
                  Tiếp tục cốt truyện Tập 2
                </div>
              </div>
            </button>
          )}

          {state.flags.includes('huy_lied_about_printer') && !state.flashlightSceneCompleted && (
            <button
              type="button"
              onClick={openFlashlightScene}
              className="group w-full text-left rounded-2xl p-3.5 bg-[#d9a85b]/15 hover:bg-[#d9a85b]/25 backdrop-blur-md border border-[#d9a85b]/60 transition shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0b1120] border border-[#d9a85b]/60 flex items-center justify-center shrink-0">
                <Flashlight className="w-5 h-5 text-[#e5be78]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-[#f3cc86] truncate">Phòng CLB (Đèn Pin)</div>
                <div className="text-xs text-slate-300 truncate mt-0.5">
                  Đã tìm {state.foundFlashlightItemIds.length}/4 vật chứng
                </div>
              </div>
            </button>
          )}
        </aside>
      </div>
      )}

      {/* Thanh công cụ thu gọn cho màn nhỏ */}
      <nav className="lg:hidden relative z-20 px-3 py-2 border-t border-slate-800 bg-[#0b1120] flex items-center gap-2 shrink-0">
        {sideTools.map((tool) => (
          <button
            key={tool.id}
            type="button"
            onClick={() => openBoardDrawer(tool.id)}
            className="flex-1 py-2 px-3 rounded-xl bg-[#131d33] border border-slate-700 flex items-center justify-center gap-2 text-xs font-bold text-slate-200"
          >
            {tool.icon}
            <span className="truncate">{tool.title}</span>
            {tool.badge && (
              <span className="px-1.5 py-0.5 rounded-full bg-slate-800 text-[10px] font-mono-tech text-[#f3cc86]">
                {tool.badge}
              </span>
            )}
          </button>
        ))}
        {state.flags.includes('huy_lied_about_printer') && !state.flashlightSceneCompleted && (
          <button
            type="button"
            onClick={openFlashlightScene}
            className="py-2 px-3 rounded-xl bg-[#d9a85b]/20 border border-[#d9a85b]/60 flex items-center justify-center gap-1.5 text-xs font-bold text-[#f3cc86]"
          >
            <Flashlight className="w-4 h-4" /> Phòng CLB
          </button>
        )}
      </nav>

      {/* Ngăn kéo Bàn Điều Tra */}
      <InvestigationDesk />

      {/* Thông báo đẩy gọn gàng */}
      <div className="fixed top-16 right-4 z-50 space-y-2.5 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto rounded-2xl bg-[#16223b]/95 backdrop-blur-md border border-[#d9a85b]/60 shadow-[0_14px_38px_rgba(0,0,0,0.65)] p-3.5 flex items-start gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-[#d9a85b]/20 border border-[#d9a85b]/45 flex items-center justify-center text-[#e5be78] shrink-0 mt-0.5">
              <Bell className="w-4 h-4" />
            </div>
            <button
              type="button"
              onClick={() => {
                openApp(t.phone, t.app);
                dismissToast(t.id);
              }}
              className="flex-1 min-w-0 text-left"
            >
              <div className="text-sm font-bold text-white truncate">{t.title}</div>
              <div className="text-xs text-slate-200 leading-relaxed mt-0.5">{t.body}</div>
              <div className="text-xs font-mono-tech text-[#e5be78] mt-1 font-semibold">
                Nhấn để mở {t.phone === 'minh' ? 'Máy Lai Bâng' : 'Máy Six'} →
              </div>
            </button>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Cảnh điện ảnh, Sự kiện Tâm Lý, Phòng CLB Đèn Pin, Cài đặt AI & Màn hình Bad Ending */}
      <CinematicInterlude />
      <PsychologicalScareOverlay />
      <FlashlightScene />
      <AiSettingsModal open={aiSettingsOpen} onClose={() => setAiSettingsOpen(false)} />
      <BadEndingModal />

      {/* Modal kết thúc Tập 1 */}
      <EpisodeEndModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <GameWorkspace />
    </GameProvider>
  );
};

export default App;
