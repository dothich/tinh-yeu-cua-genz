import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, FileText, KeyRound, Lock, Pin, Unlock } from 'lucide-react';
import { useGame } from '../../../store/useGameStore';
import { NoteItem } from '../../../types/game';

export const NotesApp: React.FC = () => {
  const { episode, state, tryUnlockNote, pinClue, setBoardTab } = useGame();
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);
  const [pwInput, setPwInput] = useState('');
  const [pwError, setPwError] = useState<string | null>(null);

  const isUnlocked = (n: NoteItem) => !n.isLocked || state.unlockedNoteIds.includes(n.id);

  if (selectedNote) {
    const unlocked = isUnlocked(selectedNote);
    const isPinned = selectedNote.clueId ? state.pinnedClueIds.includes(selectedNote.clueId) : false;

    const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      const ok = tryUnlockNote(selectedNote.id, pwInput);
      if (!ok) {
        setPwError('Sai mật khẩu! Hãy kiểm tra 4 giao dịch chuyển tiền cho Vũ Mạnh Cường (từ cũ → mới) + 2 số cuối biển số bán tải đen.');
      } else {
        setPwError(null);
        setPwInput('');
      }
    };

    return (
      <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
        <div className="px-3.5 py-3 border-b border-slate-800 bg-[#131d33] flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSelectedNote(null);
              setPwInput('');
              setPwError(null);
            }}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold truncate">{selectedNote.title}</div>
            <div className="text-xs text-slate-400 font-mono-tech">{selectedNote.updatedAt}</div>
          </div>
        </div>

        {!unlocked ? (
          <div className="flex-1 flex flex-col items-center justify-center p-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#d9a85b]/15 border border-[#d9a85b]/45 flex items-center justify-center text-[#e5be78] mb-3.5">
              <KeyRound className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-white">Ghi chú được bảo vệ bằng mật khẩu</h3>
            <div className="mt-3 p-3.5 rounded-xl bg-[#16223b] border border-slate-700 text-xs text-slate-200 leading-relaxed">
              <span className="text-[#e5be78] font-bold block mb-1">Gợi ý của Six:</span>
              {selectedNote.lockHint}
            </div>

            <form onSubmit={handleUnlock} className="w-full max-w-[260px] mt-4 space-y-3">
              <input
                type="text"
                value={pwInput}
                onChange={(e) => {
                  setPwInput(e.target.value.toUpperCase());
                  setPwError(null);
                }}
                placeholder="Nhập mật khẩu (VD: ABC123)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#131d33] border border-slate-600 focus:border-[#e5be78] focus:outline-none text-center font-mono-tech text-base tracking-widest text-white uppercase"
              />
              {pwError && <p className="text-xs text-amber-300 leading-snug">{pwError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-sm font-extrabold transition"
              >
                Mở khóa Ghi chú
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {selectedNote.isLocked && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-bold text-emerald-300">
                <Unlock className="w-3.5 h-3.5" /> Đã giải mã thành công!
              </div>
            )}
            <div className="rounded-2xl bg-[#16223b] border border-slate-700/80 p-4 text-sm leading-relaxed text-slate-100 whitespace-pre-line">
              {selectedNote.content}
            </div>

            {selectedNote.clueId && (
              <button
                type="button"
                onClick={() => {
                  pinClue(selectedNote.clueId!);
                  setBoardTab('clues');
                }}
                className={`w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition ${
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
                    <Pin className="w-4 h-4" /> Ghim Ghi chú mật lên Bảng Manh Mối
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      <div className="px-4 py-3.5 border-b border-slate-800 bg-[#131d33]">
        <h2 className="text-base font-bold text-[#e5be78] flex items-center gap-2">
          <FileText className="w-5 h-5" /> Ghi chú — Six
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">{episode.notes.length} tệp ghi chú cục bộ</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        {episode.notes.map((n) => {
          const unlocked = isUnlocked(n);
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelectedNote(n)}
              className={`w-full text-left rounded-2xl p-4 border transition shadow ${
                n.isLocked && !unlocked
                  ? 'bg-[#1a243e] border-[#d9a85b]/55 hover:border-[#e5be78]'
                  : 'bg-[#16223b] border-slate-700/80 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  {n.isLocked && !unlocked ? (
                    <Lock className="w-4 h-4 text-[#e5be78] shrink-0" />
                  ) : (
                    <FileText className="w-4 h-4 text-sky-400 shrink-0" />
                  )}
                  {n.title}
                </span>
                <span className="text-[11px] font-mono-tech text-slate-400 shrink-0">
                  {n.updatedAt.split('—')[0]}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                {unlocked ? n.content : '🔒 Nội dung được mã hóa — Nhấn để nhập mật khẩu giải mã.'}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
