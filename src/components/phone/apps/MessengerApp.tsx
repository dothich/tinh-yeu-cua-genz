import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FastForward,
  Pin,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { CHARACTERS } from '../../../data/characters';
import { useGame } from '../../../store/useGameStore';
import { ChatMessageItem, PhoneOwner } from '../../../types/game';
import { soundEngine } from '../../../utils/soundEngine';

export const MessengerApp: React.FC<{ phone: PhoneOwner }> = ({ phone }) => {
  const {
    episode,
    state,
    activeThreadId,
    setActiveThreadId,
    selectChatChoice,
    markThreadRead,
    pinClue,
    openApp,
    setBoardTab,
  } = useGame();

  const flagSet = new Set(state.flags);
  const threads = episode.threads.filter(
    (t) => t.phone === phone && (!t.unlockFlag || flagSet.has(t.unlockFlag))
  );

  const selectedId = activeThreadId[phone];
  const selectedThread = threads.find((t) => t.id === selectedId) ?? null;

  const endRef = useRef<HTMLDivElement | null>(null);

  const messages: ChatMessageItem[] = selectedThread
    ? selectedThread.staticMessages
      ? selectedThread.staticMessages
      : state.threadStates[selectedThread.id]?.history ?? []
    : [];

  // Hiệu ứng "đang nhập..." từng tin nhắn giống An Elmwood Trail
  const [visibleCountByThread, setVisibleCountByThread] = useState<Record<string, number>>({});
  const currentThreadKey = selectedThread?.id ?? '';
  const isStaticThread = Boolean(selectedThread?.staticMessages);
  const shownCount = isStaticThread
    ? messages.length
    : visibleCountByThread[currentThreadKey] ?? messages.length;

  const isTypingNext = !isStaticThread && selectedThread !== null && shownCount < messages.length;
  const displayedMessages = messages.slice(0, Math.min(shownCount, messages.length));

  useEffect(() => {
    if (!selectedThread || selectedThread.staticMessages) return;
    setVisibleCountByThread((prev) => {
      if (prev[selectedThread.id] === undefined) {
        return { ...prev, [selectedThread.id]: messages.length };
      }
      return prev;
    });
  }, [selectedThread, messages.length]);

  useEffect(() => {
    if (!selectedThread || selectedThread.staticMessages) return;
    const curr = visibleCountByThread[selectedThread.id];
    if (curr === undefined || curr >= messages.length) return;

    const nextMsg = messages[curr];
    const delay =
      nextMsg.senderId === 'minh' || nextMsg.senderId === 'system'
        ? 90
        : Math.min(1150, Math.max(520, nextMsg.text.length * 10));

    const timer = window.setTimeout(() => {
      if (nextMsg.senderId !== 'minh' && nextMsg.senderId !== 'system') {
        soundEngine.playMessageIn();
      }
      setVisibleCountByThread((prev) => ({
        ...prev,
        [selectedThread.id]: (prev[selectedThread.id] ?? 0) + 1,
      }));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [selectedThread, messages, visibleCountByThread]);

  const threadProgress = selectedThread ? state.threadStates[selectedThread.id] : undefined;
  const currentNode =
    selectedThread?.nodes && threadProgress
      ? selectedThread.nodes[threadProgress.currentNodeId]
      : undefined;

  const availableChoices =
    !isTypingNext && currentNode?.choices
      ? currentNode.choices.filter(
          (c) =>
            (!c.requiredFlag || flagSet.has(c.requiredFlag)) &&
            (!c.requiredClueId || state.pinnedClueIds.includes(c.requiredClueId))
        )
      : [];

  useEffect(() => {
    if (selectedThread && phone === 'minh') {
      markThreadRead(selectedThread.id);
    }
  }, [selectedThread, phone, markThreadRead, messages.length]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [displayedMessages.length, isTypingNext, selectedThread?.id]);

  const handleSelectChoice = (
    threadId: string,
    choice: NonNullable<typeof currentNode>['choices'] extends Array<infer U> | undefined ? U : never
  ) => {
    setVisibleCountByThread((prev) => ({
      ...prev,
      [threadId]: messages.length + 1,
    }));
    selectChatChoice(threadId, choice);
  };

  // Danh sách hội thoại
  if (!selectedThread) {
    return (
      <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
        <div className="px-4 py-3.5 border-b border-slate-800 bg-[#131d33] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold tracking-tight text-white">Messenger</h2>
            <p className="text-xs text-slate-400">
              {phone === 'minh'
                ? 'Hộp thư của Lai Bâng'
                : 'Lịch sử tin nhắn — Six'}
            </p>
          </div>
          <span className="text-xs font-mono-tech px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 font-semibold">
            {threads.length} cuộc chat
          </span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
          {threads.map((t) => {
            const char = CHARACTERS[t.avatarId];
            const progress = state.threadStates[t.id];
            const hist = t.staticMessages ?? progress?.history ?? [];
            const lastMsg = hist[hist.length - 1];
            const unread = progress?.unreadCount ?? 0;
            const hasChoices = Boolean(
              t.nodes && progress && t.nodes[progress.currentNodeId]?.choices?.length
            );

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveThreadId(phone, t.id)}
                className="w-full px-4 py-3.5 flex items-center gap-3.5 hover:bg-[#16223b] active:bg-[#1b2946] transition text-left"
              >
                <div className="relative shrink-0">
                  {char.avatarImage ? (
                    <img
                      src={char.avatarImage}
                      alt={char.name}
                      className="w-12 h-12 rounded-full object-cover border border-white/20 shadow"
                    />
                  ) : (
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white border border-white/15"
                      style={{ backgroundColor: char.avatarColor }}
                    >
                      {char.avatarText}
                    </div>
                  )}
                  {phone === 'minh' && t.avatarId !== 'phuonganh' && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0f172a]" />
                  )}
                  {unread > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-amber-400 text-[11px] font-extrabold text-slate-950 flex items-center justify-center ring-2 ring-[#0f172a]">
                      {unread}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm truncate ${
                        unread > 0 ? 'font-extrabold text-white' : 'font-bold text-slate-100'
                      }`}
                    >
                      {t.title}
                    </span>
                    <span className="text-[11px] font-mono-tech text-slate-400 shrink-0">
                      {lastMsg?.timestamp ?? ''}
                    </span>
                  </div>
                  <p
                    className={`text-xs truncate mt-1 ${
                      unread > 0 ? 'text-slate-100 font-medium' : 'text-slate-400'
                    }`}
                  >
                    {lastMsg?.text ?? t.subtitle}
                  </p>
                  {hasChoices && (
                    <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-[#e5be78]">
                      <Sparkles className="w-3 h-3" /> Đang chờ bạn trả lời
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Màn hình chi tiết cuộc trò chuyện
  const headerChar = CHARACTERS[selectedThread.avatarId];

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      {/* Header cuộc chat */}
      <div className="px-3.5 py-3 border-b border-slate-800 bg-[#131d33] flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setActiveThreadId(phone, null)}
          className="p-2 rounded-xl hover:bg-slate-800 text-slate-200 transition"
          title="Quay lại danh sách"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {headerChar.avatarImage ? (
          <img
            src={headerChar.avatarImage}
            alt={headerChar.name}
            className="w-10 h-10 rounded-full object-cover border border-white/20 shadow"
          />
        ) : (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ backgroundColor: headerChar.avatarColor }}
          >
            {headerChar.avatarText}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold text-white truncate">{selectedThread.title}</div>
          <div className="text-xs text-slate-400 truncate flex items-center gap-1">
            {isTypingNext ? (
              <span className="text-emerald-400 font-semibold animate-pulse">
                đang nhập tin nhắn...
              </span>
            ) : (
              selectedThread.subtitle
            )}
          </div>
        </div>

        {isTypingNext && (
          <button
            type="button"
            onClick={() =>
              setVisibleCountByThread((prev) => ({
                ...prev,
                [selectedThread.id]: messages.length,
              }))
            }
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1 shrink-0"
            title="Hiện nhanh toàn bộ tin nhắn"
          >
            <FastForward className="w-3.5 h-3.5" /> Nhanh
          </button>
        )}
      </div>

      {/* Tin nhắn chữ to 14.5px dễ đọc */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3">
        {displayedMessages.map((m) => {
          if (m.senderId === 'system') {
            return (
              <div
                key={m.id}
                className="text-center text-xs text-slate-300 bg-[#131d33] border border-slate-700/80 rounded-xl px-3 py-2 my-2"
              >
                {m.text}
              </div>
            );
          }

          const isSelf =
            (phone === 'minh' && m.senderId === 'minh') ||
            (phone === 'phuonganh' && m.senderId === 'phuonganh');

          const senderChar = CHARACTERS[m.senderId];
          const isPinned = m.clueId ? state.pinnedClueIds.includes(m.clueId) : false;

          return (
            <div
              key={m.id}
              className={`flex items-end gap-2 ${isSelf ? 'justify-end' : 'justify-start'}`}
            >
              {!isSelf && (
                <div className="shrink-0 mb-5">
                  {senderChar.avatarImage ? (
                    <img
                      src={senderChar.avatarImage}
                      alt={senderChar.shortName}
                      className="w-7 h-7 rounded-full object-cover border border-white/20"
                    />
                  ) : (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ backgroundColor: senderChar.avatarColor }}
                    >
                      {senderChar.avatarText}
                    </div>
                  )}
                </div>
              )}

              <div className={`flex flex-col max-w-[84%] ${isSelf ? 'items-end' : 'items-start'}`}>
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow ${
                    m.isGlitch
                      ? 'bg-[#2a1726] border border-amber-400/70 text-amber-100 font-mono-tech'
                      : m.isDeleted
                      ? 'bg-slate-900/70 border border-dashed border-slate-700 text-slate-400 italic'
                      : isSelf
                      ? 'bg-sky-600 text-white rounded-br-sm'
                      : m.senderId === 'unknown443'
                      ? 'bg-[#17233d] border border-[#d9a85b]/45 text-slate-100 rounded-bl-sm'
                      : 'bg-[#1a2642] border border-slate-700/60 text-slate-100 rounded-bl-sm'
                  }`}
                >
                  {m.image && (
                    <button
                      type="button"
                      onClick={() => openApp(phone, 'gallery')}
                      className="block mb-2.5 rounded-xl overflow-hidden border border-white/20 hover:opacity-95 transition text-left"
                    >
                      <img
                        src={m.image}
                        alt={m.imageCaption ?? 'Ảnh đính kèm'}
                        className="w-full max-h-52 object-cover"
                      />
                      <div className="px-2.5 py-1.5 bg-[#0b1120]/90 text-xs text-sky-300 flex items-center justify-between font-semibold">
                        <span className="truncate">{m.imageCaption ?? 'Xem trong Thư viện Ảnh'}</span>
                        <span className="shrink-0 ml-1 underline">Soi ảnh →</span>
                      </div>
                    </button>
                  )}

                  <p className="whitespace-pre-line">{m.text}</p>

                  {m.clueId && (
                    <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          pinClue(m.clueId!);
                          setBoardTab('clues');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg transition ${
                          isPinned
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                            : 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950'
                        }`}
                      >
                        {isPinned ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Đã ghim lên Bảng
                          </>
                        ) : (
                          <>
                            <Pin className="w-3.5 h-3.5" /> Ghim manh mối này
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-[11px] text-slate-400 mt-1 px-1 font-mono-tech">
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Bong bóng đang nhập */}
        {isTypingNext && (
          <div className="flex items-end gap-2">
            {headerChar.avatarImage && (
              <img
                src={headerChar.avatarImage}
                alt={headerChar.shortName}
                className="w-7 h-7 rounded-full object-cover border border-white/20"
              />
            )}
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#1a2642] border border-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#e5be78] animate-bounce [animation-delay:-0.25s]" />
              <span className="w-2 h-2 rounded-full bg-[#e5be78] animate-bounce [animation-delay:-0.12s]" />
              <span className="w-2 h-2 rounded-full bg-[#e5be78] animate-bounce" />
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Khu vực lựa chọn hội thoại chữ to rõ dễ bấm */}
      {availableChoices.length > 0 && (
        <div className="p-3 border-t border-slate-800 bg-[#131d33] space-y-2 shrink-0">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-[#e5be78] font-bold px-1">
            Chọn câu trả lời của Lai Bâng:
          </div>
          {availableChoices.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleSelectChoice(selectedThread.id, ch)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm leading-snug transition border active:scale-[0.99] ${
                ch.tone === 'deduction'
                  ? 'bg-[#d9a85b]/20 hover:bg-[#d9a85b]/30 border-[#e5be78] text-amber-100 font-bold shadow'
                  : ch.tone === 'aggressive'
                  ? 'bg-[#1a2642] hover:bg-[#223154] border-amber-500/45 text-slate-100'
                  : ch.tone === 'empathetic'
                  ? 'bg-[#1a2642] hover:bg-[#223154] border-emerald-400/45 text-slate-100'
                  : 'bg-[#1a2642] hover:bg-[#223154] border-sky-400/40 text-slate-100'
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>
      )}

      {phone === 'phuonganh' && (
        <div className="px-3 py-2 border-t border-slate-800 bg-[#131d33] text-xs text-slate-300 flex items-center justify-center gap-1.5 shrink-0">
          <ShieldAlert className="w-4 h-4 text-[#e5be78]" />
          Chế độ đọc lịch sử — Tìm tin nhắn khả nghi để ghim lên Bảng!
        </div>
      )}
    </div>
  );
};
