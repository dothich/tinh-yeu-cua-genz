import React from 'react';
import {
  BatteryCharging,
  FileText,
  Flame,
  Globe,
  Home,
  Image,
  Lock,
  MapPin,
  MessageCircle,
  Mic,
  Phone,
  Smartphone,
  Wallet,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useGame } from '../../store/useGameStore';
import { PhoneAppId, PhoneOwner } from '../../types/game';
import { HomeScreen } from './HomeScreen';
import { IncomingCallOverlay } from './IncomingCallOverlay';
import { LockScreen } from './LockScreen';
import { BrowserApp } from './apps/BrowserApp';
import { ConfessionApp } from './apps/ConfessionApp';
import { GalleryApp } from './apps/GalleryApp';
import { MapApp } from './apps/MapApp';
import { MessengerApp } from './apps/MessengerApp';
import { NotesApp } from './apps/NotesApp';
import { PhoneCallApp } from './apps/PhoneCallApp';
import { VoiceMemoApp } from './apps/VoiceMemoApp';
import { WalletApp } from './apps/WalletApp';

interface QuickDockItem {
  id: PhoneAppId;
  label: string;
  icon: React.ReactNode;
  phones: PhoneOwner[];
  badge?: string | number;
}

export const PhoneShell: React.FC = () => {
  const { state, episode, switchPhone, openApp, isGlitching } = useGame();
  const phone = state.activePhone;
  const activeApp = state.activeApps[phone];

  const unreadMinh = Object.entries(state.threadStates).reduce((sum, [tid, ts]) => {
    const def = episode.threads.find((t) => t.id === tid);
    return def?.phone === 'minh' ? sum + ts.unreadCount : sum;
  }, 0);

  const isLockedPa = phone === 'phuonganh' && !state.phuongAnhPhoneUnlocked;

  const allDockItems: QuickDockItem[] = [
    {
      id: 'home',
      label: 'Chính',
      icon: <Home className="w-4 h-4" />,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'messenger',
      label: 'Chat',
      icon: <MessageCircle className="w-4 h-4" />,
      phones: ['minh', 'phuonganh'],
      badge: phone === 'minh' && unreadMinh > 0 ? unreadMinh : undefined,
    },
    {
      id: 'phonecall',
      label: 'Gọi',
      icon: <Phone className="w-4 h-4" />,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'browser',
      label: 'Web',
      icon: <Globe className="w-4 h-4" />,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'gallery',
      label: 'Ảnh',
      icon: <Image className="w-4 h-4" />,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'confession',
      label: 'Cfs',
      icon: <Flame className="w-4 h-4" />,
      phones: ['minh', 'phuonganh'],
    },
    {
      id: 'notes',
      label: 'Ghi chú',
      icon: <FileText className="w-4 h-4" />,
      phones: ['phuonganh'],
    },
    {
      id: 'wallet',
      label: 'Ví',
      icon: <Wallet className="w-4 h-4" />,
      phones: ['phuonganh'],
    },
    {
      id: 'voicememo',
      label: 'Ghi âm',
      icon: <Mic className="w-4 h-4" />,
      phones: ['phuonganh'],
    },
    {
      id: 'map',
      label: 'GPS',
      icon: <MapPin className="w-4 h-4" />,
      phones: ['phuonganh'],
    },
  ];
  const dockItems = allDockItems.filter((d) => d.phones.includes(phone));

  const renderScreen = () => {
    if (isLockedPa) return <LockScreen />;
    switch (activeApp) {
      case 'messenger':
        return <MessengerApp phone={phone} />;
      case 'gallery':
        return <GalleryApp phone={phone} />;
      case 'confession':
        return <ConfessionApp />;
      case 'notes':
        return <NotesApp />;
      case 'voicememo':
        return <VoiceMemoApp />;
      case 'wallet':
        return <WalletApp />;
      case 'map':
        return <MapApp />;
      case 'browser':
        return <BrowserApp phone={phone} />;
      case 'phonecall':
        return <PhoneCallApp phone={phone} />;
      case 'home':
      default:
        return <HomeScreen phone={phone} />;
    }
  };

  return (
    <div className="flex flex-col items-center h-full w-full justify-between py-2.5 px-3 select-none">
      {/* Thanh chuyển đổi 2 điện thoại to rõ đặt ngay đỉnh chiếc điện thoại trung tâm */}
      <div className="w-full max-w-[540px] grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#131d33]/95 backdrop-blur border border-slate-700/80 shadow-xl mb-2.5 shrink-0">
        <button
          type="button"
          onClick={() => switchPhone('minh')}
          className={`relative px-3 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
            phone === 'minh'
              ? 'bg-sky-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Máy Lai Bâng</span>
          {unreadMinh > 0 && (
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-amber-400 text-[11px] font-extrabold text-slate-950 flex items-center justify-center shadow">
              {unreadMinh}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => switchPhone('phuonganh')}
          className={`relative px-3 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
            phone === 'phuonganh'
              ? 'bg-[#d9a85b] text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          {!state.phuongAnhPhoneUnlocked ? (
            <Lock className="w-4 h-4" />
          ) : (
            <Smartphone className="w-4 h-4" />
          )}
          <span>Máy Six</span>
        </button>
      </div>

      {/* Khung vỏ Smartphone cỡ lớn đặt chính giữa màn hình PC */}
      <div
        className={`relative w-full max-w-[540px] flex-1 min-h-0 rounded-[34px] p-[9px] bg-gradient-to-b from-slate-500/70 via-slate-800 to-slate-900 shadow-[0_28px_80px_rgba(0,0,0,0.75)] border border-slate-400/30 flex flex-col ${
          isGlitching ? 'animate-glitch ring-2 ring-amber-400' : ''
        }`}
      >
        {/* Màn hình trong */}
        <div className="relative flex-1 min-h-0 rounded-[24px] bg-[#0f172a] overflow-hidden flex flex-col border border-slate-900">
          {/* Status Bar */}
          <div className="relative z-20 h-8 px-5 bg-[#0b1120] border-b border-slate-800/80 flex items-center justify-between text-xs font-mono-tech text-slate-300 shrink-0">
            <span className="font-semibold">
              {state.flags.includes('ending_triggered') ? '21:46' : '21:14'}
            </span>
            <div className="w-24 h-4 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-700" />
            </div>
            <div className="flex items-center gap-2">
              {phone === 'phuonganh' ? (
                <span className="text-amber-300 flex items-center gap-1 font-semibold">
                  <WifiOff className="w-3.5 h-3.5" /> NO SIM
                </span>
              ) : (
                <span className="text-sky-400 flex items-center gap-1 font-semibold">
                  <Wifi className="w-3.5 h-3.5" /> 5G
                </span>
              )}
              <BatteryCharging className="w-4 h-4 text-emerald-400" />
            </div>
          </div>

          {/* Nội dung ứng dụng */}
          <div className="relative flex-1 min-h-0 overflow-hidden">
            {renderScreen()}
            <IncomingCallOverlay />
          </div>

          {/* Lớp kính nứt nhẹ chỉ hiện cho Máy Six */}
          {phone === 'phuonganh' && (
            <div className="absolute inset-0 cracked-glass-overlay z-30 opacity-65" />
          )}

          {/* Thanh Dock chuyển App 1-click cực tiện (không phải thoát về Home!) */}
          {!isLockedPa && (
            <div className="relative z-20 bg-[#0b1120] border-t border-slate-800 px-2 py-1.5 flex items-center justify-around gap-1 shrink-0 overflow-x-auto">
              {dockItems.map((item) => {
                const isActive = activeApp === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openApp(phone, item.id)}
                    className={`relative flex flex-col items-center justify-center px-2 py-1 rounded-xl min-w-[46px] transition ${
                      isActive
                        ? 'bg-[#d9a85b]/20 text-[#f3cc86] border border-[#d9a85b]/45'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
                    }`}
                  >
                    {item.icon}
                    <span className="text-[10px] font-semibold mt-0.5 leading-none whitespace-nowrap">
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span className="absolute -top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-amber-400 text-[9px] font-extrabold text-slate-950 flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
