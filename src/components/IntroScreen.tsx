import React, { useState } from 'react';
import {
  AlertTriangle,
  Headphones,
  MapPin,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { useGame } from '../store/useGameStore';

export const IntroScreen: React.FC = () => {
  const { startGame, startEpisode2, continueSavedGame, hasSaveInStorage, episode } = useGame();
  const [ambientOnStart, setAmbientOnStart] = useState(true);

  return (
    <div className="relative h-screen w-screen bg-[#0b1120] text-slate-100 overflow-y-auto flex items-center justify-center p-6">
      {/* Ảnh nền minh họa 2D hành lang đêm mưa */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-35 scale-105 pointer-events-none"
        style={{ backgroundImage: `url('./assets/clues/school_corridor_night.jpg')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-t from-[#0b1120] via-[#0f172a]/80 to-[#0b1120]/65 pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl rounded-3xl bg-[#111a2e]/95 backdrop-blur-xl border border-slate-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* Thanh đầu sang trọng */}
        <div className="px-6 py-3 bg-[#0b1120]/90 border-b border-slate-800 flex items-center justify-between gap-3 text-xs">
          <span className="font-mono-tech font-bold text-[#e5be78] flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" /> TRINH THÁM HÌNH SỰ • TƯƠNG TÁC TRÊN PC
          </span>
          <span className="font-mono-tech text-slate-300 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-sky-400" /> P. Rạch Dừa, TP. Vũng Tàu
          </span>
        </div>

        <div className="p-7 md:p-9 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9a85b]/15 border border-[#d9a85b]/40 text-xs font-mono-tech font-bold text-[#f3cc86]">
              TẬP {episode.number} / 4 • {episode.title.toUpperCase()}
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
              Tình yêu của <span className="text-[#e5be78]">GenZ</span>
            </h1>
            <p className="text-sm text-slate-300 font-medium">
              Bối cảnh: Trường THPT Nguyễn Huệ (977 Bình Giã / 443 Bùi Thiện Ngộ, TP. Vũng Tàu) & Khu vực KCN Đông Xuyên
            </p>
          </div>

          {/* Lời dẫn mở màn chữ to rõ */}
          <div className="rounded-2xl bg-[#16223b]/90 border border-slate-700/70 p-5 space-y-3 text-base text-slate-100 leading-relaxed">
            <p>
              <b>9 ngày trước</b>, sau đêm tổng duyệt văn nghệ dưới cơn mưa lớn tại trường <b>THPT Nguyễn Huệ</b>, người yêu cũ của bạn — <b>Six</b> — bỗng nhiên biến mất không dấu vết.
            </p>
            <p>
              Trên mạng xã hội chỉ còn lại một dòng story nền đen <i>“Mệt rồi, đừng ai tìm tôi nữa”</i> và những bài viết nặc danh trên <b>Nguyễn Huệ Confession</b> chĩa mũi dùi vu khống chính bạn — <b>Lai Bâng</b>.
            </p>
            <p className="text-[#f3cc86] font-semibold">
              Chiều nay, trong ngăn bàn lớp 12A1, bạn tìm thấy chiếc điện thoại nứt góc màn hình của Six nằm trong túi zip ướt nước mưa, kèm một tờ giấy đe dọa từ kẻ tự xưng <b>KHÔNG_TÊN // #443</b>...
            </p>
          </div>

          {/* Điểm nổi bật & Lưu ý */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
            <div className="rounded-xl bg-[#0e1628] border border-slate-700/70 p-4 space-y-1 text-slate-200">
              <div className="font-bold text-white flex items-center gap-2">
                <Headphones className="w-4 h-4 text-sky-400" /> Tự phá án & Thẩm vấn Gemini AI
              </div>
              <p className="text-slate-300 leading-relaxed text-xs">
                Không cầm tay chỉ việc — tự lục <b>2 chiếc điện thoại</b>, tự gõ câu hỏi chất vấn trực tiếp nhân vật qua <b>Gemini AI</b>, và <b>đeo tai nghe</b> để cảm nhận tiếng mưa đêm, nhịp tim và bước chân.
              </p>
            </div>

            <div className="rounded-xl bg-amber-950/25 border border-amber-400/35 p-4 space-y-1 text-amber-100">
              <div className="font-bold text-[#e5be78] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Cẩn trọng lời nói — Hư cấu
              </div>
              <p className="text-slate-300 leading-relaxed text-xs">
                Lỡ miệng khai đang giữ máy Six với sai người hoặc để <b>Lộ Diện chạm 100%</b> sẽ kích hoạt <b>Bad Ending</b>. Mọi nhân vật và sự kiện đều là hư cấu lấy cảm hứng địa lý Vũng Tàu.
              </p>
            </div>
          </div>

          {/* Nút bắt đầu */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-800">
            <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={ambientOnStart}
                onChange={(e) => setAmbientOnStart(e.target.checked)}
                className="accent-[#d9a85b] w-4 h-4 rounded"
              />
              <span>Bật nhạc nền Dark Ambient khi bắt đầu</span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {hasSaveInStorage && (
                <button
                  type="button"
                  onClick={continueSavedGame}
                  className="px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-sm font-extrabold text-slate-950 shadow-lg flex items-center gap-2 transition active:scale-95"
                >
                  <Play className="w-4 h-4 fill-current" /> Tiếp tục tiến độ cũ
                </button>
              )}

              <button
                type="button"
                onClick={() => startGame(ambientOnStart)}
                className="px-5 py-3 rounded-2xl bg-[#d9a85b] hover:bg-[#e5be78] text-sm font-extrabold text-slate-950 shadow-[0_0_24px_rgba(217,168,91,0.4)] flex items-center gap-2 transition active:scale-95"
              >
                {hasSaveInStorage ? (
                  <>
                    <RotateCcw className="w-4 h-4" /> Chơi Tập 1 mới
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" /> Bắt đầu Tập 1
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => startEpisode2(ambientOnStart)}
                className="px-5 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-sm font-extrabold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] flex items-center gap-2 transition active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" /> Tập 2: Visual Novel Lai (MỚI)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
