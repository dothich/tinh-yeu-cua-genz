import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { checkAiConnection, GeminiModelId } from '../services/aiClient';
import { useGame } from '../store/useGameStore';

interface AiSettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export const AiSettingsModal: React.FC<AiSettingsModalProps> = ({ open, onClose }) => {
  const { aiSettings, updateAiSettings } = useGame();
  const [status, setStatus] = useState<{ checking: boolean; ok: boolean; label: string }>({
    checking: false,
    ok: false,
    label: 'Chưa kiểm tra',
  });
  const [showAdvanced, setShowAdvanced] = useState(false);

  const runCheck = async () => {
    setStatus({ checking: true, ok: false, label: 'Đang kiểm tra kết nối...' });
    const res = await checkAiConnection(aiSettings);
    setStatus({ checking: false, ok: res.ok, label: res.label });
  };

  useEffect(() => {
    if (open) {
      void runCheck();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl bg-[#0f172a] border border-slate-700 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden text-slate-100">
        {/* Header */}
        <div className="px-5 py-4 bg-[#131d33] border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#d9a85b]/20 border border-[#d9a85b]/50 flex items-center justify-center text-[#f3cc86]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">Gemini AI — Thẩm Vấn Tự Do</h2>
              <p className="text-xs text-slate-400">
                Tự gõ bất kỳ câu hỏi nào vào Messenger, nhân vật đáp trả theo bối cảnh thật
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Bật / Tắt AI */}
          <div className="rounded-2xl bg-[#16223b] border border-slate-700/80 p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-white">Bật khung chat tự do với Gemini AI</div>
              <div className="text-xs text-slate-300 mt-0.5">
                Khi tắt, game chạy 100% ngoại tuyến bằng kịch bản gốc v3.5.
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateAiSettings({ enabled: !aiSettings.enabled })}
              className={`w-12 h-7 rounded-full p-1 transition flex items-center shrink-0 ${
                aiSettings.enabled ? 'bg-emerald-500 justify-end' : 'bg-slate-700 justify-start'
              }`}
              aria-label="Bật hoặc tắt Gemini AI"
            >
              <span className="w-5 h-5 rounded-full bg-white shadow" />
            </button>
          </div>

          {/* Trạng thái máy chủ Proxy */}
          <div className="rounded-2xl bg-[#131d33] border border-slate-800 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {status.ok ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <WifiOff className="w-5 h-5 text-amber-400 shrink-0" />
              )}
              <div className="min-w-0">
                <div className="text-xs font-mono-tech uppercase text-slate-400 font-bold">
                  Trạng thái kết nối
                </div>
                <div className="text-xs text-slate-100 font-semibold truncate">{status.label}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={runCheck}
              disabled={status.checking}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 shrink-0 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${status.checking ? 'animate-spin' : ''}`} />
              Kiểm tra
            </button>
          </div>

          {/* Chọn Model Gemini */}
          <div className="space-y-2">
            <label className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#e5be78]" /> Chọn mô hình Gemini
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  {
                    id: 'gemini-3.5-flash-lite',
                    name: 'Gemini 3.5 Flash-Lite',
                    desc: 'Phản hồi siêu nhanh (~1s), tiết kiệm hạn mức nhất',
                  },
                  {
                    id: 'gemini-4-hydrogen',
                    name: 'Gemini 4 Hydrogen',
                    desc: 'Tâm lý & đấu trí sâu sắc hơn (trễ hơn một chút)',
                  },
                ] as Array<{ id: GeminiModelId; name: string; desc: string }>
              ).map((m) => {
                const active = aiSettings.model === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => updateAiSettings({ model: m.id })}
                    className={`text-left rounded-2xl p-3 border transition ${
                      active
                        ? 'bg-[#d9a85b]/15 border-[#e5be78] text-white'
                        : 'bg-[#131d33] border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs font-extrabold">{m.name}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{m.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lưu ý bảo mật & Tùy chọn Key cá nhân */}
          <div className="pt-1 border-t border-slate-800 space-y-2.5">
            <button
              type="button"
              onClick={() => setShowAdvanced((s) => !s)}
              className="text-xs font-bold text-sky-300 hover:text-sky-200 flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5" />
              {showAdvanced ? 'Ẩn cấu hình API Key / Proxy cá nhân' : 'Tùy chọn nâng cao (API Key riêng / Proxy URL)'}
            </button>

            {showAdvanced && (
              <div className="space-y-3 rounded-2xl bg-[#0b1120] border border-slate-800 p-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Gemini API Key cá nhân (tùy chọn — bỏ trống để dùng máy chủ chung)
                  </label>
                  <input
                    type="password"
                    value={aiSettings.customApiKey}
                    onChange={(e) => updateAiSettings({ customApiKey: e.target.value })}
                    placeholder="Dán API Key từ Google AI Studio..."
                    className="w-full px-3 py-2 rounded-xl bg-[#131d33] border border-slate-700 focus:border-[#e5be78] focus:outline-none text-xs font-mono-tech text-white"
                  />
                  <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    Chỉ lưu cục bộ trong trình duyệt máy bạn, không gửi đi đâu ngoài Gemini API.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    URL Proxy Cloudflare Worker (tùy chọn)
                  </label>
                  <input
                    type="url"
                    value={aiSettings.customProxyUrl}
                    onChange={(e) => updateAiSettings({ customProxyUrl: e.target.value })}
                    placeholder="https://tinh-yeu-cua-genz-ai.<subdomain>.workers.dev"
                    className="w-full px-3 py-2 rounded-xl bg-[#131d33] border border-slate-700 focus:border-[#e5be78] focus:outline-none text-xs font-mono-tech text-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#131d33] border-t border-slate-800 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#d9a85b] hover:bg-[#e5be78] text-slate-950 text-xs font-extrabold transition"
          >
            Xong — Quay lại điều tra
          </button>
        </div>
      </div>
    </div>
  );
};
