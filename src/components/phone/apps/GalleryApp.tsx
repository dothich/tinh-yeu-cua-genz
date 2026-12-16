import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Lock,
  Pin,
  Search,
  Sparkles,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useGame } from '../../../store/useGameStore';
import { GalleryPhoto, PhoneOwner } from '../../../types/game';
import { DataRecoveryGame } from '../DataRecoveryGame';

export const GalleryApp: React.FC<{ phone: PhoneOwner }> = ({ phone }) => {
  const {
    episode,
    state,
    inspectPhotoHotspot,
    pinClue,
    tryUnlockDeletedFolder,
    completeDataRecovery,
    setBoardTab,
  } = useGame();

  const flagSet = new Set(state.flags);
  const [tab, setTab] = useState<'all' | 'deleted'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const [hotspotToast, setHotspotToast] = useState<string | null>(null);

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  const visiblePhotos = episode.photos.filter((p) => {
    if (p.phone !== phone) return false;
    if (p.requiredFlag && !flagSet.has(p.requiredFlag)) return false;
    if (tab === 'deleted') return Boolean(p.isDeletedFolder);
    return !p.isDeletedFolder;
  });

  const handleOpenPhoto = (p: GalleryPhoto) => {
    setSelectedPhoto(p);
    setZoomed(false);
    setEnhanced(false);
    setHotspotToast(null);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = tryUnlockDeletedFolder(pinInput);
    if (!ok) {
      setPinError('Mã PIN 4 chữ số không đúng! Hãy nối dây cuối trên Bảng Manh Mối và đọc tái bút Ghi chú mật.');
    } else {
      setPinError(null);
      setPinInput('');
    }
  };

  if (selectedPhoto) {
    const isPinned = selectedPhoto.clueId ? state.pinnedClueIds.includes(selectedPhoto.clueId) : false;

    return (
      <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
        <div className="px-3.5 py-2.5 border-b border-slate-800 bg-[#131d33] flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold truncate">{selectedPhoto.title}</div>
            <div className="text-xs text-slate-400 truncate font-mono-tech">{selectedPhoto.date}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border transition ${
                zoomed
                  ? 'bg-sky-500 border-sky-300 text-slate-950'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              }`}
              title="Phóng to ảnh"
            >
              {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
              {zoomed ? '1x' : '2x'}
            </button>
            <button
              type="button"
              onClick={() => setEnhanced((e) => !e)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border transition ${
                enhanced
                  ? 'bg-[#e5be78] border-amber-200 text-slate-950 shadow-[0_0_12px_rgba(229,190,120,0.6)]'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              }`}
              title="Đảo sáng & tăng tương phản để lộ chi tiết ẩn"
            >
              <Eye className="w-3.5 h-3.5" />
              Đảo Sáng
            </button>
          </div>
        </div>

        <div className="relative bg-[#070b14] overflow-auto flex-1 flex items-center justify-center p-2.5">
          <div
            className={`relative transition-transform duration-300 origin-center ${
              zoomed ? 'scale-[1.75] cursor-move' : 'scale-100 w-full'
            }`}
          >
            <img
              src={selectedPhoto.imageSrc}
              alt={selectedPhoto.title}
              className={`w-full rounded-xl border border-slate-700 transition-all duration-300 ${
                enhanced ? 'brightness-135 contrast-150 saturate-125' : ''
              }`}
            />

            {selectedPhoto.overlays?.map((ov, idx) => {
              if (ov.onlyWhenEnhanced && !enhanced) return null;
              return (
                <div
                  key={idx}
                  style={{
                    left: `${ov.xPercent}%`,
                    top: `${ov.yPercent}%`,
                    transform: `translate(-50%, -50%) rotate(${ov.rotationDeg ?? 0}deg)`,
                  }}
                  className="absolute pointer-events-none select-none"
                >
                  {ov.type === 'timestamp' && (
                    <div className="px-2 py-0.5 rounded bg-slate-950/85 border border-emerald-400/50 font-mono-tech text-[10px] text-emerald-300 leading-tight whitespace-nowrap shadow">
                      <div>{ov.text}</div>
                      {ov.subtext && <div className="text-[8px] text-emerald-400/80">{ov.subtext}</div>}
                    </div>
                  )}
                  {ov.type === 'clock' && (
                    <div
                      className={`px-2 py-0.5 rounded font-mono-tech leading-none border transition-all ${
                        enhanced
                          ? 'bg-emerald-950/95 border-emerald-400 text-emerald-300 text-xs font-bold shadow-[0_0_12px_rgba(16,185,129,0.9)]'
                          : 'bg-slate-950/80 border-slate-700/60 text-emerald-500/45 text-[9px] blur-[0.5px]'
                      }`}
                    >
                      <div>{ov.text}</div>
                      {enhanced && ov.subtext && (
                        <div className="text-[7px] text-emerald-200/80 mt-0.5">{ov.subtext}</div>
                      )}
                    </div>
                  )}
                  {ov.type === 'plate' && (
                    <div className="px-2 py-0.5 rounded-sm bg-slate-100/95 border-2 border-slate-900 font-mono-tech text-xs font-extrabold text-slate-950 tracking-wider shadow-[0_0_14px_rgba(229,190,120,0.95)]">
                      {ov.text}
                    </div>
                  )}
                  {ov.type === 'note' && (
                    <div className="px-2.5 py-1.5 rounded-sm bg-slate-100/95 text-slate-950 font-mono-tech text-[9px] font-extrabold leading-tight whitespace-pre-line shadow-md border border-slate-400">
                      {ov.text}
                    </div>
                  )}
                </div>
              );
            })}

            {selectedPhoto.hotspots?.map((hs) => {
              const found = state.inspectedHotspotIds.includes(hs.id);
              const canInspect = !hs.requiresEnhance || enhanced;
              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => {
                    if (!canInspect) {
                      setHotspotToast(
                        'Khu vực này đang tối! Hãy bấm nút "Đảo Sáng" ở góc trên bên phải để lọc rõ chi tiết ẩn.'
                      );
                      return;
                    }
                    inspectPhotoHotspot(hs.id, hs.unlockClueId, hs.setFlag);
                    setHotspotToast(hs.detailText);
                  }}
                  style={{
                    left: `${hs.xPercent}%`,
                    top: `${hs.yPercent}%`,
                    width: `${hs.radiusPercent * 2}%`,
                    height: `${hs.radiusPercent * 2.4}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute rounded-full border-2 transition-all flex items-center justify-center ${
                    found
                      ? 'border-emerald-400 bg-emerald-500/20'
                      : canInspect
                      ? 'border-amber-300 bg-amber-400/25 animate-pulse cursor-crosshair'
                      : 'border-white/25 hover:border-amber-300/70 bg-transparent cursor-zoom-in'
                  }`}
                  title={canInspect ? `Nhấn soi: ${hs.label}` : 'Bật Đảo Sáng để soi rõ vùng này'}
                >
                  {canInspect && !found && (
                    <Search className="w-4 h-4 text-amber-200 drop-shadow" />
                  )}
                  {found && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-3.5 border-t border-slate-800 bg-[#131d33] space-y-2.5 shrink-0 max-h-[225px] overflow-y-auto">
          {hotspotToast && (
            <div className="p-3 rounded-xl bg-amber-950/55 border border-[#d9a85b]/60 text-xs text-amber-100 leading-relaxed">
              <div className="font-bold text-[#f3cc86] mb-1 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> KẾT QUẢ PHÂN TÍCH ẢNH:
              </div>
              {hotspotToast}
            </div>
          )}

          <p className="text-xs text-slate-200 leading-relaxed">{selectedPhoto.description}</p>
          <div className="text-xs font-mono-tech text-slate-400 space-y-0.5">
            <div>📍 {selectedPhoto.location}</div>
            <div>📷 {selectedPhoto.cameraMeta}</div>
          </div>

          {selectedPhoto.clueId && (
            <button
              type="button"
              onClick={() => {
                pinClue(selectedPhoto.clueId!);
                setBoardTab('clues');
              }}
              className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                isPinned
                  ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                  : 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950'
              }`}
            >
              {isPinned ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Đã ghim lên Bảng Manh Mối
                </>
              ) : (
                <>
                  <Pin className="w-4 h-4" /> Ghim bức ảnh này lên Bảng Manh Mối
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      <div className="px-4 py-3 border-b border-slate-800 bg-[#131d33]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold">Thư viện Ảnh</h2>
          {phone === 'phuonganh' && (
            <div className="flex items-center gap-1 bg-[#0b1120] p-1 rounded-xl border border-slate-700">
              <button
                type="button"
                onClick={() => setTab('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  tab === 'all' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tất cả
              </button>
              <button
                type="button"
                onClick={() => setTab('deleted')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
                  tab === 'deleted'
                    ? 'bg-[#d9a85b] text-slate-950'
                    : 'text-[#e5be78] hover:text-amber-200'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Đã xóa gần đây
              </button>
            </div>
          )}
        </div>
      </div>

      {phone === 'phuonganh' && tab === 'deleted' && !state.deletedFolderUnlocked ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#d9a85b]/15 border border-[#d9a85b]/45 flex items-center justify-center text-[#e5be78] mb-3.5">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-white">Thư mục "Đã xóa gần đây" bị khóa</h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-xs">
            {episode.deletedFolderHint}
          </p>

          <form onSubmit={handlePinSubmit} className="w-full max-w-[250px] mt-5 space-y-3">
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value.replace(/\D/g, ''));
                setPinError(null);
              }}
              placeholder="Mã PIN 4 số..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#131d33] border border-slate-600 focus:border-[#e5be78] focus:outline-none text-center font-mono-tech text-lg tracking-[0.4em] text-white"
            />
            {pinError && <p className="text-xs text-amber-300 leading-snug">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-sm font-extrabold text-slate-950 transition"
            >
              Mở khóa thư mục
            </button>
          </form>
        </div>
      ) : phone === 'phuonganh' && tab === 'deleted' && !state.dataRecoveryCompleted ? (
        <DataRecoveryGame onComplete={completeDataRecovery} />
      ) : (
        <div className="flex-1 overflow-y-auto p-3.5 grid grid-cols-2 gap-3 content-start">
          {visiblePhotos.map((p) => {
            const hasUninspectedHotspot = Boolean(
              p.hotspots?.some((h) => !state.inspectedHotspotIds.includes(h.id))
            );
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleOpenPhoto(p)}
                className="group relative rounded-2xl overflow-hidden bg-[#16223b] border border-slate-700/80 hover:border-[#d9a85b] transition text-left flex flex-col shadow"
              >
                <div className="relative h-32 w-full overflow-hidden bg-[#0b1120]">
                  <img
                    src={p.imageSrc}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  {hasUninspectedHotspot && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#e5be78] text-slate-950 text-[10px] font-extrabold animate-pulse shadow">
                      CẦN SOI
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="text-xs font-bold text-white line-clamp-1">{p.title}</div>
                  <div className="text-[11px] text-slate-400 font-mono-tech truncate mt-0.5">
                    {p.date}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
