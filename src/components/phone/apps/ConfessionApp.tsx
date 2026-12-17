import React, { useEffect } from 'react';
import { Flame, Heart, MessageSquare } from 'lucide-react';
import { useGame } from '../../../store/useGameStore';

export const ConfessionApp: React.FC = () => {
  const { episode, discoverClueSilently } = useGame();

  // Tự ghi nhận manh mối bài #4439 một cách lặng lẽ khi người chơi mở đọc Confession
  useEffect(() => {
    discoverClueSilently('clue_confession_4439');
  }, [discoverClueSilently]);

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      <div className="px-4 py-3.5 border-b border-slate-800 bg-[#131d33]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow">
            <Flame className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-white">THPT Nguyễn Huệ Confessions</h2>
            <p className="text-xs text-slate-400">Phường Rạch Dừa, Vũng Tàu • 14,2K theo dõi</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
        {episode.confessions.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl bg-[#16223b] border border-slate-700/80 p-4 space-y-3 shadow"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-md bg-[#d9a85b]/20 border border-[#d9a85b]/45 font-mono-tech text-xs font-bold text-[#f3cc86]">
                {post.code}
              </span>
              <span className="text-xs font-mono-tech text-slate-400">{post.timestamp}</span>
            </div>

            <p className="text-sm leading-relaxed text-slate-100 whitespace-pre-line">
              {post.content}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-700/70 text-xs text-slate-300">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <Heart className="w-4 h-4 text-amber-400" /> {post.likes}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageSquare className="w-4 h-4 text-sky-400" /> {post.comments.length}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              {post.comments.map((cm) => (
                <div
                  key={cm.id}
                  className="rounded-xl px-3 py-2.5 text-xs bg-[#0f172a] border border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-white">{cm.author}</span>
                    <span className="text-[11px] text-slate-400 font-mono-tech">{cm.time}</span>
                  </div>
                  <p className="text-slate-200 leading-relaxed">{cm.text}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
