import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Globe,
  Pin,
  Search,
  Sparkles,
} from 'lucide-react';
import { useGame } from '../../../store/useGameStore';
import { PhoneOwner, WebArticle } from '../../../types/game';

function normalizeVi(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export const BrowserApp: React.FC<{ phone: PhoneOwner }> = ({ phone }) => {
  const { episode, state, pinClue, markFlag } = useGame();
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<WebArticle | null>(null);

  const searchResults = useMemo(() => {
    const q = normalizeVi(submittedQuery);
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return episode.webArticles.filter((art) => {
      const haystack = normalizeVi(
        `${art.title} ${art.siteName} ${art.snippet} ${art.body} ${art.keywords.join(' ')}`
      );
      return tokens.some((tk) => haystack.includes(tk)) || art.keywords.some((kw) => q.includes(normalizeVi(kw)));
    });
  }, [episode.webArticles, submittedQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveArticle(null);
    setSubmittedQuery(query.trim());
  };

  const openArticle = (art: WebArticle) => {
    setActiveArticle(art);
    if (art.setFlagOnRead) {
      markFlag(art.setFlagOnRead);
    }
  };

  // Màn hình đọc chi tiết bài báo / trang tra cứu
  if (activeArticle) {
    const isPinned = activeArticle.clueId
      ? state.pinnedClueIds.includes(activeArticle.clueId)
      : false;

    return (
      <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
        <div className="px-3.5 py-2.5 border-b border-slate-800 bg-[#131d33] flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveArticle(null)}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0 px-3 py-1 rounded-lg bg-[#0b1120] border border-slate-700 text-xs font-mono-tech text-slate-300 truncate">
            {activeArticle.url}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          <div>
            <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
              {activeArticle.siteName}
            </div>
            <h2 className="text-base font-extrabold text-white leading-snug mt-1">
              {activeArticle.title}
            </h2>
            <div className="text-xs text-slate-400 font-mono-tech mt-1">
              {activeArticle.publishedAt}
            </div>
          </div>

          <div className="rounded-2xl bg-[#16223b] border border-slate-700/80 p-4 text-sm text-slate-100 leading-relaxed whitespace-pre-line">
            {activeArticle.body}
          </div>

          {activeArticle.clueId && (
            <button
              type="button"
              onClick={() => pinClue(activeArticle.clueId!)}
              className={`w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
                isPinned
                  ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                  : 'bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 shadow'
              }`}
            >
              {isPinned ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Đã ghim vào Bảng Manh Mối
                </>
              ) : (
                <>
                  <Pin className="w-4 h-4" /> Ghim tài liệu này vào Bảng Manh Mối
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
      {/* Thanh địa chỉ & Tìm kiếm */}
      <div className="p-3.5 border-b border-slate-800 bg-[#131d33] space-y-2.5 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-400" />
            {phone === 'phuonganh' ? 'Lịch sử Trình duyệt — Six' : 'Vũng Tàu Search'}
          </h2>
          {submittedQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSubmittedQuery('');
              }}
              className="text-xs text-sky-300 hover:underline"
            >
              Trang chủ
            </button>
          )}
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tra biển số, tên người, địa chỉ, tin tức..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0b1120] border border-slate-700 focus:border-[#e5be78] focus:outline-none text-sm text-white placeholder:text-slate-500"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-xs font-extrabold shrink-0 transition"
          >
            Tìm
          </button>
        </form>
      </div>

      {/* Kết quả tìm kiếm hoặc Trang chủ Bookmarks */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        {submittedQuery ? (
          searchResults.length > 0 ? (
            <>
              <div className="text-xs text-slate-400 font-mono-tech">
                Tìm thấy {searchResults.length} kết quả cho “{submittedQuery}”
              </div>
              {searchResults.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => openArticle(art)}
                  className="w-full text-left rounded-2xl bg-[#16223b] hover:bg-[#1c2b4a] border border-slate-700/80 hover:border-[#d9a85b]/60 p-3.5 space-y-1.5 transition"
                >
                  <div className="text-[11px] font-mono-tech text-sky-300 truncate">{art.url}</div>
                  <div className="text-sm font-bold text-white leading-snug">{art.title}</div>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{art.snippet}</p>
                </button>
              ))}
            </>
          ) : (
            <div className="rounded-2xl bg-[#131d33] border border-slate-800 p-5 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-200">
                Không tìm thấy kết quả cho “{submittedQuery}”.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hãy thử nhập chính xác từ khóa xuất hiện trong vụ án: biển số xe, tên nhân vật, địa chỉ đường phố hoặc mốc ngày tháng.
              </p>
            </div>
          )
        ) : (
          <>
            {phone === 'phuonganh' && (
              <div className="rounded-2xl bg-[#16223b] border border-slate-700/80 p-3.5 space-y-2">
                <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-slate-400" /> Lịch sử tìm kiếm gần đây (10/12 – 12/12)
                </div>
                <div className="space-y-1.5 text-xs text-slate-400 font-mono-tech">
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#0b1120] border border-slate-800">
                    • làm sao biết mình đang bị theo dõi ban đêm
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#0b1120] border border-slate-800">
                    • cách khóa mật khẩu ghi chú và thư mục đã xóa
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#0b1120] border border-slate-800">
                    • số điện thoại trực ban công an phường rạch dừa
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-sky-400" /> Trang tin & Tra cứu khu vực Vũng Tàu
              </div>
              {episode.webArticles
                .filter((a) => a.isSuggestedBookmark)
                .map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => openArticle(art)}
                    className="w-full text-left rounded-2xl bg-[#16223b] hover:bg-[#1c2b4a] border border-slate-700/80 p-3.5 space-y-1 transition"
                  >
                    <div className="text-[11px] font-bold text-sky-400">{art.siteName}</div>
                    <div className="text-sm font-bold text-white leading-snug">{art.title}</div>
                    <p className="text-xs text-slate-300 line-clamp-2">{art.snippet}</p>
                  </button>
                ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
