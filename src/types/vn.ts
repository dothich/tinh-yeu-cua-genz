import { CharacterId } from './game';

export type VnEmotion = 'neutral' | 'scared' | 'angry' | 'suspicious' | 'shock' | 'sad';

export interface VnChoice {
  id: string;
  label: string;
  nextSceneId: string;
  tone?: 'calm' | 'aggressive' | 'empathetic' | 'deduction';
  exposureDelta?: number;
  trustDelta?: Partial<Record<CharacterId, number>>;
  setFlags?: string[];
  requiredFlag?: string;
}

export interface VnLine {
  id: string;
  /** Không truyền speakerId nếu là lời dẫn truyện / độc thoại nội tâm */
  speakerId?: CharacterId;
  speakerNameOverride?: string;
  emotion?: VnEmotion;
  text: string;
  sfx?: 'heartbeat' | 'knock' | 'glitch' | 'rain' | 'horn' | 'shutter' | 'rattle' | 'caught';
  /** Hiệu ứng màn hình đặc biệt cho dòng thoại này */
  screenFx?: 'blackout' | 'shake' | 'red_flash';
}

export interface VnScene {
  id: string;
  chapterTag: string;
  title: string;
  location: string;
  timeLabel: string;
  backgroundImg: string;
  /** Nhân vật đang xuất hiện trên sân khấu VN */
  featuredCharacterId?: CharacterId;
  featuredEmotion?: VnEmotion;
  lines: VnLine[];
  /** Nếu có: lựa chọn phân nhánh cuối cảnh */
  choices?: VnChoice[];
  /** Nếu có: đếm ngược sinh tử cho lựa chọn (VD: 10s chỉ đường cho Phương Em) */
  timeLimitSec?: number;
  timeoutSceneId?: string;
  /** Nếu không có choices và không yêu cầu mở điện thoại -> tự chuyển sang nextSceneId */
  nextSceneId?: string;
  /** Nếu có: tạm dừng VN, mời người chơi lôi Điện Thoại lên điều tra cho tới khi đạt flag này */
  investigateGoal?: {
    requiredFlag: string;
    promptText: string;
    resumeSceneId: string;
  };
  setFlags?: string[];
  unlockClueIds?: string[];
  exposureDelta?: number;
  badEndingReason?: string;
  isEpisodeEnding?: boolean;
}
