import React from 'react';
import {
  FileText,
  Flame,
  Globe,
  Image,
  MapPin,
  MessageCircle,
  Mic,
  Phone,
  Wallet,
} from 'lucide-react';
import { useGame } from '../../store/useGameStore';
import { PhoneAppId, PhoneOwner } from '../../types/game';

interface AppIconConfig {
  id: PhoneAppId;
  label: string;
  icon: React.ReactNode;
  bg: string;
  badge?: number | string;
  phones: PhoneOwner[];
  highlight?: boolean;
}

export const HomeScreen: React.FC<{ phone: PhoneOwner }> = ({ phone }) => {
  const { state, episode, openApp } = useGame();

  const unreadMessages = Object.entries(state.threadStates).reduce((acc, [tid, ts]) => {
    const def = episode.threads.find((t) => t.id === tid);
    if (def?.phone === phone) return acc + ts.unreadCount;
    return acc;
  }, 0);

  const hasMapUnlocked =
    state.flags.includes('map_unlocked') || state.flags.includes('note_secret_unlocked');
  const hasSecretNoteLocked = !state.unlockedNoteIds.includes('note_secret_locked');
  const hasDeletedPending =
    state.flags.includes('deduction_final_solved') && !state.deletedFolderUnlocked;

  const allApps: AppIconConfig[] = [
    {
      id: 'messenger',
      label: 'Messenger',
      icon: <MessageCircle className="w-7 h-7 text-white" />,
      bg: 'from-sky-500 to-blue-600',
      badge: unreadMessages > 0 ? unreadMessages : undefined,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'phonecall',
      label: 'Điện Thoại',
      icon: <Phone className="w-7 h-7 text-white" />,
      bg: 'from-emerald-500 to-green-600',
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'browser',
      label: 'Trình duyệt',
      icon: <Globe className="w-7 h-7 text-white" />,
      bg: 'from-sky-500 to-indigo-600',
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'gallery',
      label: 'Thư viện Ảnh',
      icon: <Image className="w-7 h-7 text-white" />,
      bg: 'from-indigo-500 to-violet-600',
      badge: hasDeletedPending ? 'PIN' : undefined,
      highlight: hasDeletedPending,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'confession',
      label: 'Nguyễn Huệ Cfs',
      icon: <Flame className="w-7 h-7 text-white" />,
      bg: 'from-amber-500 to-orange-600',
      badge:
        !state.flags.includes('deduction_confession_solved') && phone === 'phuonganh'
          ? '!'
          : undefined,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'notes',
      label: 'Ghi chú',
      icon: <FileText className="w-7 h-7 text-white" />,
      bg: 'from-yellow-500 to-amber-600',
      badge: hasSecretNoteLocked && state.flags.includes('huy_confessed') ? '🔒' : undefined,
      phones: ['phuonganh'],
    },
    {
      id: 'wallet',
      label: 'Ví Điện Tử',
      icon: <Wallet className="w-7 h-7 text-white" />,
      bg: 'from-emerald-500 to-teal-600',
      badge:
        state.flags.includes('huy_confessed') && !state.flags.includes('note_secret_unlocked')
          ? '4'
          : undefined,
      phones: ['phuonganh'],
    },
    {
      id: 'voicememo',
      label: 'Ghi Âm',
      icon: <Mic className="w-7 h-7 text-white" />,
      bg: 'from-cyan-500 to-teal-600',
      badge:
        state.flags.includes('note_secret_unlocked') && !state.flags.includes('voicememo_analyzed')
          ? 'MỚI'
          : undefined,
      phones: ['phuonganh'],
    },
    {
      id: 'map',
      label: 'Bản đồ GPS',
      icon: <MapPin className="w-7 h-7 text-white" />,
      bg: 'from-blue-500 to-cyan-600',
      badge: hasMapUnlocked && !state.flags.includes('gps_kho4_confirmed') ? 'GPS' : undefined,
      highlight: hasMapUnlocked && !state.flags.includes('gps_kho4_confirmed'),
      phones: ['phuonganh'],
    },
  ];
  const apps = allApps.filter((a) => a.phones.includes(phone));

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-5 bg-[#0f172a] overflow-y-auto select-none">
      {/* Ảnh nền nhẹ */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            phone === 'phuonganh'
              ? `url('./assets/clues/phuonganh_portrait.jpg')`
              : `url('./assets/clues/school_corridor_night.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/75 via-[#0f172a]/70 to-[#0b1120]/95 pointer-events-none" />

      {/* Widget Thời tiết & Vị trí */}
      <div className="relative z-10">
        <div className="rounded-2xl bg-[#131d33]/85 backdrop-blur-md border border-slate-600/40 p-4 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-mono-tech uppercase tracking-wider text-[#e5be78] font-bold">
                {phone === 'minh' ? 'Thiết bị: Lai Bâng' : 'Máy thu giữ: Six'}
              </div>
              <div className="text-base font-bold text-white mt-0.5">
                Phường Rạch Dừa, Vũng Tàu
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                24°C • Mưa đêm • THPT Nguyễn Huệ
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-2xl font-bold font-mono-tech text-white">
                {state.flags.includes('ending_triggered') ? '21:46' : '21:14'}
              </div>
              <div className="text-xs text-slate-400">21/12/2026</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lưới ứng dụng lớn, dễ bấm */}
      <div className="relative z-10 grid grid-cols-3 gap-y-6 gap-x-4 my-auto py-5">
        {apps.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => openApp(phone, app.id)}
            className="group flex flex-col items-center gap-2 focus:outline-none"
          >
            <div
              className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${app.bg} flex items-center justify-center shadow-lg group-hover:scale-105 active:scale-95 transition ${
                app.highlight ? 'ring-2 ring-[#e5be78] animate-pulse-gold' : 'ring-1 ring-white/20'
              }`}
            >
              {app.icon}
              {app.badge !== undefined && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-5 px-1.5 rounded-full bg-[#e5be78] border border-slate-950 text-[11px] font-extrabold text-slate-950 flex items-center justify-center shadow">
                  {app.badge}
                </span>
              )}
            </div>
            <span className="text-xs font-semibold text-slate-100 text-center leading-tight drop-shadow">
              {app.label}
            </span>
          </button>
        ))}
      </div>

      {/* Trạng thái dưới màn hình */}
      <div className="relative z-10 rounded-xl bg-slate-900/75 border border-slate-700/60 px-3.5 py-2 text-xs text-slate-400 text-center font-mono-tech">
        {phone === 'phuonganh'
          ? 'CHẾ ĐỘ NGOẠI TUYẾN • KHÔNG CÓ SIM'
          : 'MẠNG 5G • VŨNG TÀU'}
      </div>
    </div>
  );
};
