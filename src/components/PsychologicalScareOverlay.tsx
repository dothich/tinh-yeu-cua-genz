import React, { useEffect, useState } from 'react';
import { Radio } from 'lucide-react';
import { useGame } from '../store/useGameStore';
import { soundEngine } from '../utils/soundEngine';

type ActiveScare =
  | { type: 'door_knock'; step: 'blackout' | 'text' }
  | { type: 'six_ghost'; step: 'typing' | 'word' | 'recalled' }
  | { type: 'find_my_280m'; step: 'ping' | 'closer' }
  | { type: 'paranoia_trung'; step: 'alert' };

/**
 * 4 sự kiện tâm lý bất ngờ phá vỡ cảm giác an toàn của người chơi (tách nhịp chống đè nhau):
 * 1. Sau khi mở khóa máy Six ~14s: chớp tối 0.42s + 3 tiếng gõ cửa gỗ ngoài phòng + lời nhắn rợn gáy.
 * 2. Sau khi Đặng Gia Huy thú nhận ~7.5s: tài khoản Six (không SIM!) tự hiện "đang nhập..." gửi chữ "đừng" rồi tự thu hồi!
 * 3. Sau khi mở khóa Ghi chú mật ~6s: Cảnh báo Find My Device — ai đó đang định vị máy Six từ 280m → 190m trên đường Bình Giã!
 * 4. SAU KHI biến cố #3 kết thúc hoàn toàn (khi mở Bản đồ GPS hoặc sau 9s): Tin nhắn mã hóa tự hủy #443 nghi ngờ script Hà Văn Trung!
 */
export const PsychologicalScareOverlay: React.FC = () => {
  const { state, activeCutscene, flashlightOpen, markScareTriggered } = useGame();
  const [scare, setScare] = useState<ActiveScare | null>(null);

  const blockedByOverlay = Boolean(
    !state.started || activeCutscene || flashlightOpen || state.badEndingReason || scare !== null
  );

  // Biến cố 1: 3 tiếng gõ cửa sau khi mở khóa Máy Six
  useEffect(() => {
    if (
      blockedByOverlay ||
      !state.phuongAnhPhoneUnlocked ||
      state.triggeredScareIds.includes('scare_door_knock')
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      markScareTriggered('scare_door_knock');
      soundEngine.playDoorKnock();
      setScare({ type: 'door_knock', step: 'blackout' });
      window.setTimeout(() => {
        soundEngine.playHeartbeat(1.1);
        setScare((curr) => (curr?.type === 'door_knock' ? { type: 'door_knock', step: 'text' } : curr));
      }, 420);
      window.setTimeout(() => {
        setScare((curr) => (curr?.type === 'door_knock' ? null : curr));
      }, 5800);
    }, 14000);

    return () => window.clearTimeout(timer);
  }, [
    blockedByOverlay,
    state.phuongAnhPhoneUnlocked,
    state.triggeredScareIds,
    markScareTriggered,
  ]);

  // Biến cố 2: Tài khoản Six bỗng nhiên "đang nhập..." gửi chữ "đừng" rồi tự thu hồi!
  useEffect(() => {
    if (
      blockedByOverlay ||
      !state.flags.includes('huy_confessed') ||
      state.triggeredScareIds.includes('scare_six_ghost')
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      markScareTriggered('scare_six_ghost');
      soundEngine.playHeartbeat(1.2);
      setScare({ type: 'six_ghost', step: 'typing' });

      window.setTimeout(() => {
        soundEngine.playMessageIn();
        setScare((curr) => (curr?.type === 'six_ghost' ? { type: 'six_ghost', step: 'word' } : curr));
      }, 2800);

      window.setTimeout(() => {
        soundEngine.playGlitchShock();
        setScare((curr) => (curr?.type === 'six_ghost' ? { type: 'six_ghost', step: 'recalled' } : curr));
      }, 4900);

      window.setTimeout(() => {
        setScare((curr) => (curr?.type === 'six_ghost' ? null : curr));
      }, 7800);
    }, 7500);

    return () => window.clearTimeout(timer);
  }, [
    blockedByOverlay,
    state.flags,
    state.triggeredScareIds,
    markScareTriggered,
  ]);

  // Biến cố 3: Cảnh báo Find My Device — ai đó đang định vị máy Six cách 280m -> 190m!
  useEffect(() => {
    if (
      blockedByOverlay ||
      !state.flags.includes('note_secret_unlocked') ||
      state.triggeredScareIds.includes('scare_find_my_280m')
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      markScareTriggered('scare_find_my_280m');
      soundEngine.playGlitchShock();
      soundEngine.playHeartbeat(1.15);
      setScare({ type: 'find_my_280m', step: 'ping' });

      window.setTimeout(() => {
        soundEngine.playHeartbeat(1.3);
        soundEngine.playCountdownTick(true);
        setScare((curr) => (curr?.type === 'find_my_280m' ? { type: 'find_my_280m', step: 'closer' } : curr));
      }, 3200);

      window.setTimeout(() => {
        setScare((curr) => (curr?.type === 'find_my_280m' ? null : curr));
      }, 7200);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [
    blockedByOverlay,
    state.flags,
    state.triggeredScareIds,
    markScareTriggered,
  ]);

  // Biến cố 4: Cảnh báo Paranoia nghi ngờ nội gián — CHỈ nổ sau khi Biến cố #3 đã kết thúc hoàn toàn!
  const isViewingMap = state.activePhone === 'phuonganh' && state.activeApps.phuonganh === 'map';
  useEffect(() => {
    if (
      blockedByOverlay ||
      !state.flags.includes('map_unlocked') ||
      !state.triggeredScareIds.includes('scare_find_my_280m') ||
      state.triggeredScareIds.includes('scare_paranoia_trung')
    ) {
      return;
    }

    const delayMs = isViewingMap ? 2200 : 9000;
    const timer = window.setTimeout(() => {
      markScareTriggered('scare_paranoia_trung');
      soundEngine.playGlitchShock();
      soundEngine.playHeartbeat(1.2);
      setScare({ type: 'paranoia_trung', step: 'alert' });
      window.setTimeout(() => {
        setScare((curr) => (curr?.type === 'paranoia_trung' ? null : curr));
      }, 7800);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [
    blockedByOverlay,
    isViewingMap,
    state.flags,
    state.triggeredScareIds,
    markScareTriggered,
  ]);

  if (!scare) return null;

  if (scare.type === 'door_knock') {
    if (scare.step === 'blackout') {
      return <div className="fixed inset-0 z-[70] bg-black pointer-events-none" />;
    }
    return (
      <div className="fixed inset-0 z-[65] pointer-events-none flex items-start justify-center pt-16 px-4">
        <div className="max-w-md w-full rounded-2xl bg-[#09060d]/95 border border-rose-500/60 shadow-[0_0_50px_rgba(225,29,72,0.35)] p-4 text-center space-y-1.5 animate-shake">
          <div className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-rose-400 font-bold">
            [CỐC... CỐC... CỐC... — NGOÀI CỬA PHÒNG]
          </div>
          <p className="text-sm font-semibold text-white">
            “Đèn phòng mày vẫn còn sáng đấy, Lai Bâng. Kéo rèm lại đi.”
          </p>
          <p className="text-xs text-slate-400 italic">
            (Không có ai đứng ngoài hành lang khi bạn nhìn ra...)
          </p>
        </div>
      </div>
    );
  }

  if (scare.type === 'find_my_280m') {
    return (
      <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[65] pointer-events-none max-w-md w-full px-4">
        <div className="rounded-2xl bg-[#11080f]/95 border border-rose-500/75 shadow-[0_0_55px_rgba(225,29,72,0.45)] p-4 flex items-start gap-3 animate-shake">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/50 flex items-center justify-center text-rose-400 shrink-0 animate-pulse">
            <Radio className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-[11px] font-mono-tech uppercase tracking-wider text-rose-400 font-extrabold">
              CẢNH BÁO TÌM IPHONE • MÁY SIX
            </div>
            <p className="text-xs text-slate-100 leading-relaxed">
              Một tài khoản lạ vừa gửi yêu cầu định vị thiết bị này qua sóng Wi-Fi lân cận.
            </p>
            <div className="text-xs font-mono-tech font-bold text-amber-300">
              {scare.step === 'ping'
                ? 'Khoảng cách nguồn quét: 280m — Đường Bình Giã...'
                : 'CẬP NHẬT: 190m — Đang tiến chậm về phía hẻm nhà bạn... [MẤT TÍN HIỆU]'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scare.type === 'paranoia_trung') {
    return (
      <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[65] pointer-events-none max-w-md w-full px-4">
        <div className="rounded-2xl bg-[#100914]/95 border border-amber-400/75 shadow-[0_0_55px_rgba(245,158,11,0.35)] p-4 space-y-1.5 animate-shake">
          <div className="text-[11px] font-mono-tech uppercase tracking-wider text-amber-300 font-extrabold">
            [TÍN HIỆU MÃ HÓA #443 • TỰ HỦY SAU 7 GIÂY]
          </div>
          <p className="text-xs text-slate-100 leading-relaxed font-medium">
            “Đoạn script thằng Hà Văn Trung vừa chạy trên máy Six có gửi 1 gói log ngược về một IP lạ ở Rạch Dừa. Đừng đưa ảnh gốc đêm 18/10 cho BẤT KỲ AI — kể cả bạn thân mày.”
          </p>
        </div>
      </div>
    );
  }

  // Biến cố 2: Tin nhắn ma từ tài khoản của Six
  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[65] pointer-events-none max-w-sm w-full px-4">
      <div className="rounded-2xl bg-[#0e1526]/95 border border-sky-400/50 shadow-[0_16px_48px_rgba(0,0,0,0.85)] p-3.5 flex items-center gap-3">
        <img
          src="./assets/clues/phuonganh_portrait.jpg"
          alt="Six"
          className="w-11 h-11 rounded-full object-cover border border-white/25 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-white">Six</span>
            <span className="text-[10px] font-mono-tech text-rose-400 font-bold">
              ĐĂNG NHẬP LẠ
            </span>
          </div>
          {scare.step === 'typing' && (
            <div className="text-xs text-emerald-400 font-medium animate-pulse mt-0.5">
              Six đang nhập tin nhắn...
            </div>
          )}
          {scare.step === 'word' && (
            <div className="text-base font-bold text-white mt-0.5">“đừng”</div>
          )}
          {scare.step === 'recalled' && (
            <div className="text-xs text-slate-400 italic mt-0.5">
              [Six đã thu hồi một tin nhắn]
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
