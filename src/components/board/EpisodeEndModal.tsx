import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Download,
  Eye,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { useGame } from '../../store/useGameStore';

export const EpisodeEndModal: React.FC = () => {
  const { state, episode, activeCutscene, resetGame, startEpisode2, exportSaveJson } = useGame();
  const [dismissed, setDismissed] = useState(false);

  if (!state.endingReached || activeCutscene || dismissed) return null;

  const isSecret = state.endingReached === 'secret';
  const isSoloBranch = state.flags.includes('finale_solo');
  const hintsUsed = Object.values(state.revealedHints).reduce((s, n) => s + n, 0);
  const detectiveRank =
    isSecret && state.exposure <= 15 && hintsUsed === 0
      ? { grade: 'S', label: 'Thám Tử Bóng Đêm', color: 'text-[#f3cc86]' }
      : isSecret && state.exposure <= 40
      ? { grade: 'A', label: 'Điều Tra Viên Sắc Bén', color: 'text-emerald-400' }
      : state.exposure <= 60
      ? { grade: 'B', label: 'Người Tìm Sự Thật', color: 'text-sky-400' }
      : { grade: 'C', label: 'Thoát Hiểm Trong Gang Tấc', color: 'text-amber-400' };

  const handleExport = () => {
    const json = exportSaveJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tinh-yeu-cua-genz-ep1-completed-${state.endingReached}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050814]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#111a2e] border border-[#d9a85b]/55 shadow-[0_0_80px_rgba(15,23,42,0.9)] overflow-hidden">
        <div className="relative h-52 overflow-hidden bg-[#0b1120]">
          <img
            src="./assets/clues/live_bracelet.jpg"
            alt="Hiện trường cuối Tập 1"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111a2e] via-[#111a2e]/45 to-transparent" />
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/75 hover:bg-slate-800 text-slate-200"
            title="Đóng để xem lại bảng điều tra"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3 left-6 right-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d9a85b] text-xs font-mono-tech font-extrabold text-slate-950 tracking-wider uppercase mb-1.5">
              {isSecret ? (
                <>
                  <Sparkles className="w-3.5 h-3.5" /> KẾT THÚC BÍ MẬT TẬP 1 ĐÃ MỞ KHÓA
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3.5 h-3.5" /> KẾT THÚC TẬP 1 — TÍN HIỆU MẤT TÍCH
                </>
              )}
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              {isSecret ? '“Dấu Vết Ngầm” (Secret Cliffhanger)' : '“Trong Tầm Ngắm” (Standard Cliffhanger)'}
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="rounded-xl bg-[#0e1628] border border-sky-400/40 px-4 py-2.5 text-xs text-sky-200 flex items-center justify-between gap-2">
            <span className="font-mono-tech font-bold uppercase tracking-wider">
              {isSoloBranch
                ? 'NHÁNH CAO TRÀO B • ĐUỔI THEO TRÊN ĐƯỜNG 30/4'
                : 'NHÁNH CAO TRÀO A • PHONG TỎA KHO LẠNH SỐ 4'}
            </span>
            <span className="text-slate-400 font-mono-tech">Đã lưu cho Tập 2</span>
          </div>

          <p className="text-sm text-slate-100 leading-relaxed">
            {isSoloBranch ? (
              <>
                Giữa cơn mưa mù mịt trên đường 30/4, bạn đã tận mắt nhìn thấy bàn tay dính máu của <b>Six</b> đập vào kính sau chiếc bán tải đen <b>72C-419.83</b> trước khi nó rồ ga mất hút về hướng Chí Linh — đồng nghĩa cô vẫn còn sống nhưng đang bị đưa đi nơi khác!
              </>
            ) : (
              <>
                Còi xe công an xé toạc màn mưa ập vào Cụm Kho Lạnh Số 4, nhưng kẻ bắt cóc đã kịp đưa <b>Six</b> rời đi trước đúng <b>4 phút</b> — bỏ lại chiếc vòng tay bạc hình ngôi sao vẫn còn ấm hơi tay và dấu hỏi lạnh gáy về <b>kẻ nội gián</b>!
              </>
            )}
          </p>

          {isSecret ? (
            <div className="rounded-2xl bg-[#16223b] border border-[#d9a85b]/50 p-4 space-y-2.5">
              <div className="text-xs font-mono-tech font-bold text-[#e5be78] flex items-center gap-1.5 uppercase">
                <Award className="w-4 h-4" /> CẢNH ẨN (MỞ NHỜ NIỀM TIN CAO VỚI GIÁP PHƯƠNG EM & ĐẠI ÚY BỐP BỐP)
              </div>
              <div className="text-sm text-slate-100 leading-relaxed space-y-2">
                <p>
                  <b>[21:48 — Giáp Phương Em]:</b> “Anh Bâng ơi đừng ra ngoài!! Em vừa qua nhà anh định đưa đồ cho chị thì thấy một người đàn ông mặc áo mưa đen đứng dưới cột đèn đầu hẻm Bình Giã, cầm điện thoại chụp thẳng lên cửa sổ phòng anh!!”
                </p>
                <p>
                  <b>[21:49 — Đại Úy Bốp Bốp (Mã hóa)]:</b> “Bâng, đọc xong xóa ngay. Hồ sơ đăng kiểm chiếc bán tải đen <b>72C-419.83</b> không đứng tên Vũ Mạnh Cường — nó thuộc sở hữu của <b>Công ty TNHH Vận Tải Biển Đông Xuyên</b>, đăng ký ngay tại Phường Rạch Dừa. Chủ doanh nghiệp này lại từng là mạnh thường quân tài trợ cho chính trường THPT Nguyễn Huệ...”
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#0e1628] border border-slate-700 p-4 text-sm text-slate-300 flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-[#e5be78] shrink-0 mt-0.5" />
              <span>
                <b>Gợi ý mở khóa Kết thúc Bí Mật:</b> Chơi lại và giữ thái độ chân thành, hợp tác với cả <b>Giáp Phương Em</b> (Niềm tin ≥ 55%) và <b>Đại Úy Bốp Bốp</b> (Niềm tin ≥ 50%), đồng thời ghim ít nhất 6 manh mối để hé lộ danh tính chủ sở hữu thực sự của chiếc bán tải 72C-419.83!
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-xl bg-[#0e1628] border border-[#d9a85b]/45 p-3">
              <div className={`text-2xl font-black font-mono-tech ${detectiveRank.color}`}>
                HẠNG {detectiveRank.grade}
              </div>
              <div className="text-[11px] text-slate-300 font-semibold mt-0.5">{detectiveRank.label}</div>
            </div>
            <div className="rounded-xl bg-[#0e1628] border border-slate-700/80 p-3">
              <div className={`text-xl font-extrabold font-mono-tech ${state.exposure >= 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {state.exposure}%
              </div>
              <div className="text-xs text-slate-400">Độ Lộ Diện</div>
            </div>
            <div className="rounded-xl bg-[#0e1628] border border-slate-700/80 p-3">
              <div className="text-xl font-extrabold font-mono-tech text-[#e5be78]">
                {state.pinnedClueIds.length}/{episode.clues.length}
              </div>
              <div className="text-xs text-slate-400">Manh mối đã lưu</div>
            </div>
            <div className="rounded-xl bg-[#0e1628] border border-slate-700/80 p-3">
              <div className="text-xl font-extrabold font-mono-tech text-sky-400">
                {state.trust.phuongem}% / {state.trust.bopbop}%
              </div>
              <div className="text-xs text-slate-400">Niềm tin P.Em / Đ.Úy</div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0e1628] border border-slate-700/70 px-4 py-3 text-sm text-slate-200">
            <span className="font-mono-tech font-bold text-[#e5be78]">TIẾP THEO TRONG TẬP 2:</span>{' '}
            <b>Sông Dinh Không Đáy</b> — Đột nhập hồ sơ công ty vỏ bọc tại Phường Rạch Dừa, giải cứu bản sao thẻ nhớ thứ hai và đối đầu trực diện đường dây Đông Xuyên.
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm font-semibold text-slate-100 flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" /> Xem lại Bảng Điều Tra
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-sm font-extrabold text-slate-950 flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Lưu file Save cho Tập 2
            </button>
            {state.episodeId === 'ep1' && (
              <button
                type="button"
                onClick={() => {
                  setDismissed(false);
                  startEpisode2(state.ambientEnabled);
                }}
                className="px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-sm font-extrabold text-white flex items-center gap-1.5 shadow-lg"
              >
                <Sparkles className="w-4 h-4" /> Chơi tiếp Tập 2 (Visual Novel Lai)
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setDismissed(false);
                resetGame();
              }}
              className="px-4 py-2.5 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-sm font-extrabold text-slate-950 flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Chơi lại Tập {episode.number}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
