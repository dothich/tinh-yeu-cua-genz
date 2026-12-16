import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, Pin, Wallet } from 'lucide-react';
import { useGame } from '../../../store/useGameStore';

function formatVnd(amount: number): string {
  const abs = Math.abs(amount).toLocaleString('vi-VN');
  return amount < 0 ? `-${abs}đ` : `+${abs}đ`;
}

export const WalletApp: React.FC = () => {
  const { episode, state, pinClue, setBoardTab } = useGame();
  const [filterMode, setFilterMode] = useState<'all' | 'out' | 'in'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const filtered = episode.transactions
    .filter((tx) => {
      if (filterMode === 'out') return tx.amount < 0;
      if (filterMode === 'in') return tx.amount > 0;
      return true;
    })
    .slice();

  if (sortOrder === 'oldest') {
    filtered.reverse();
  }

  const isPinned = state.pinnedClueIds.includes('clue_wallet_cuong');

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-slate-100">
      <div className="p-4 bg-gradient-to-br from-[#13293d] via-[#131d33] to-[#0f172a] border-b border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/90 flex items-center justify-center shadow">
              <Wallet className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">
                GenZ Pay • Six
              </div>
              <div className="text-lg font-extrabold font-mono-tech text-white">182.000đ</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              pinClue('clue_wallet_cuong', 'clue_wallet_found');
              setBoardTab('clues');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isPinned
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200'
                : 'bg-[#16223b] hover:bg-[#1e2d4d] border border-slate-600 text-slate-200'
            }`}
          >
            {isPinned ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" /> Đã lưu
              </>
            ) : (
              <>
                <Pin className="w-3.5 h-3.5" /> Lưu sao kê
              </>
            )}
          </button>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-[#0b1120] p-1 rounded-xl border border-slate-700">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                filterMode === 'all' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tất cả
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('out')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                filterMode === 'out' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Chi tiền
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('in')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                filterMode === 'in' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Nhận tiền
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
            className="px-2.5 py-1.5 rounded-xl bg-[#16223b] border border-slate-600 text-xs font-semibold text-slate-200 hover:text-white"
          >
            {sortOrder === 'newest' ? 'Mới → Cũ ↓' : 'Cũ → Mới ↑'}
          </button>
        </div>
      </div>

      {/* Mọi giao dịch hiển thị trung thực như app ví thật — KHÔNG tô sáng sẵn giao dịch nghi vấn */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
        {filtered.map((tx) => (
          <div key={tx.id} className="px-4 py-3 flex items-start gap-3 hover:bg-[#131d33]/50 transition">
            <div
              className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                tx.amount < 0
                  ? 'bg-slate-800 text-slate-300'
                  : 'bg-emerald-500/20 text-emerald-300'
              }`}
            >
              {tx.amount < 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : (
                <ArrowDownLeft className="w-4 h-4" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold truncate text-slate-100">{tx.recipient}</span>
                <span
                  className={`text-sm font-mono-tech font-bold shrink-0 ${
                    tx.amount < 0 ? 'text-slate-200' : 'text-emerald-400'
                  }`}
                >
                  {formatVnd(tx.amount)}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono-tech mt-0.5">
                {tx.date} • {tx.time} • {tx.accountHint}
              </div>
              <div className="mt-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono-tech bg-slate-900/70 text-slate-300 border border-slate-800/80">
                ND: “{tx.memo}”
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
