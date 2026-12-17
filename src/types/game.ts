export type PhoneOwner = 'minh' | 'phuonganh';

export type PhoneAppId =
  | 'home'
  | 'messenger'
  | 'gallery'
  | 'confession'
  | 'notes'
  | 'voicememo'
  | 'wallet'
  | 'map'
  | 'browser'
  | 'phonecall';

export type BoardTabId = 'clues' | 'missions' | 'suspects' | 'hints';

export type CharacterId =
  | 'minh'
  | 'phuonganh'
  | 'nhan'
  | 'huy'
  | 'trung'
  | 'cuong'
  | 'phuongem'
  | 'bopbop'
  | 'unknown443';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  shortName: string;
  role: string;
  schoolOrArea: string;
  avatarText: string;
  avatarColor: string;
  avatarImage?: string;
  isSuspect: boolean;
  initialTrust: number; // 0 - 100
  initialSuspicion: number; // 0 - 100
  bio: string;
  knownFacts: {
    id: string;
    text: string;
    requiredFlag?: string;
  }[];
}

export interface ChatChoice {
  id: string;
  label: string;
  tone?: 'calm' | 'aggressive' | 'empathetic' | 'deduction';
  nextNodeId: string;
  requiredFlag?: string;
  requiredClueId?: string;
  setFlags?: string[];
  unlockClueIds?: string[];
  trustDelta?: Partial<Record<CharacterId, number>>;
  suspicionDelta?: Partial<Record<CharacterId, number>>;
  exposureDelta?: number; // Tăng mức độ bị hung thủ phát hiện (0-100)
}

export interface ChatMessageItem {
  id: string;
  senderId: CharacterId | 'system';
  text: string;
  timestamp: string;
  image?: string;
  imageCaption?: string;
  clueId?: string; // Nếu có, người chơi có thể bấm ghim ngay từ tin nhắn này
  isDeleted?: boolean;
  isGlitch?: boolean;
  delayMs?: number;
}

export interface ChatInputChallenge {
  prompt: string;
  placeholder: string;
  acceptedAnswers: string[]; // Chuẩn hóa không phân biệt hoa thường/dấu cách/gạch ngang
  wrongReplyText: string;
  successPlayerText: string; // Tin nhắn Lai Bâng gửi đi khi nhập đúng
  nextNodeId: string;
  setFlags?: string[];
  unlockClueIds?: string[];
  trustDelta?: Partial<Record<CharacterId, number>>;
  suspicionDelta?: Partial<Record<CharacterId, number>>;
}

export interface ChatNode {
  id: string;
  messages: ChatMessageItem[];
  setFlags?: string[];
  unlockClueIds?: string[];
  trustDelta?: Partial<Record<CharacterId, number>>;
  suspicionDelta?: Partial<Record<CharacterId, number>>;
  exposureDelta?: number;
  triggerGlitch?: boolean;
  triggerCutsceneId?: string;
  triggerNotification?: {
    phone: PhoneOwner;
    app: PhoneAppId;
    title: string;
    body: string;
  };
  choices?: ChatChoice[];
  timeLimitSec?: number; // Đếm ngược sinh tử trên lựa chọn!
  timeoutNodeId?: string; // Nếu hết giờ không bấm -> nhảy sang nhánh hậu quả
  inputChallenge?: ChatInputChallenge;
  nextNodeId?: string;
  waitForFlag?: {
    flag: string;
    resumeNodeId: string;
    hintBanner?: string;
  };
  isEndingTrigger?: boolean;
  badEndingReason?: string; // Nếu có -> Kích hoạt Bad Ending ngay giữa chừng!
  disableAiInput?: boolean; // Tạm ẩn khung chat tự do ở khoảnh khắc phán quyết sinh tử
  availability?: 'online' | 'offline' | 'blocked';
  unavailableReason?: string;
}

export interface ChatThreadDefinition {
  id: string;
  phone: PhoneOwner;
  title: string;
  subtitle: string;
  participantIds: CharacterId[];
  avatarId: CharacterId;
  isGroup?: boolean;
  unlockFlag?: string; // Nếu có, chỉ hiện khi cờ này bật
  initialNodeId?: string; // Cho các luồng tương tác (máy Bâng)
  staticMessages?: ChatMessageItem[]; // Cho lịch sử chat cũ trên máy Six / Bâng
  nodes?: Record<string, ChatNode>;
}

export interface PhotoHotspot {
  id: string;
  xPercent: number; // 0-100
  yPercent: number; // 0-100
  radiusPercent: number;
  label: string;
  detailText: string;
  requiresEnhance?: boolean;
  unlockClueId: string;
  setFlag?: string;
}

export interface PhotoOverlay {
  type: 'timestamp' | 'plate' | 'clock' | 'note';
  xPercent: number;
  yPercent: number;
  text: string;
  subtext?: string;
  onlyWhenEnhanced?: boolean;
  rotationDeg?: number;
}

export interface GalleryPhoto {
  id: string;
  phone: PhoneOwner;
  title: string;
  date: string;
  location: string;
  cameraMeta: string;
  imageSrc: string;
  description: string;
  isDeletedFolder?: boolean; // Trong thư mục "Đã xóa gần đây" bị khóa mã 4 số
  requiredFlag?: string;
  clueId?: string;
  hotspots?: PhotoHotspot[];
  overlays?: PhotoOverlay[];
}

export interface ConfessionPost {
  id: string;
  code: string; // #4439
  timestamp: string;
  content: string;
  likes: number;
  comments: {
    id: string;
    author: string;
    time: string;
    text: string;
    isSuspicious?: boolean;
  }[];
  clueId?: string;
  requiredFlag?: string;
}

export interface NoteItem {
  id: string;
  title: string;
  updatedAt: string;
  isLocked?: boolean;
  lockHint?: string;
  password?: string; // Chuẩn hóa không phân biệt hoa/thường
  puzzleId?: string;
  content: string;
  clueId?: string;
  setFlagOnUnlock?: string;
}

export interface VoiceMemoSegment {
  id: string;
  startSec: number;
  endSec: number;
  speaker: string;
  text: string;
  sfxTag?: 'rain' | 'horn' | 'shutter' | 'metal' | 'voice';
  isKeyClue?: boolean;
  clueNote?: string;
}

export interface VoiceMemoItem {
  id: string;
  filename: string;
  recordedAt: string;
  durationSec: number;
  locationNote: string;
  audioSrc?: string;
  segments: VoiceMemoSegment[];
  clueId: string;
  setFlagOnAnalyze?: string;
}

export interface WalletTransaction {
  id: string;
  date: string;
  time: string;
  recipient: string;
  accountHint: string;
  amount: number; // âm là chuyển đi, dương là nhận vào
  memo: string;
  category: 'normal' | 'suspicious';
  highlightChar?: string; // Ký tự đầu phục vụ giải đố (không hiện lộ liễu, chỉ dùng verify/hint)
}

export interface MapPin {
  id: string;
  code: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  xPercent: number; // Tọa độ vẽ trên SVG bản đồ Vũng Tàu
  yPercent: number;
  time?: string;
  type: 'ping' | 'landmark' | 'candidate';
  description: string;
  audioMatchClues?: string[];
  isCorrectTarget?: boolean;
}

export interface WebArticle {
  id: string;
  url: string;
  siteName: string;
  title: string;
  publishedAt: string;
  keywords: string[]; // Từ khóa khớp tìm kiếm
  snippet: string;
  body: string;
  clueId?: string;
  setFlagOnRead?: string;
  isSuggestedBookmark?: boolean;
}

export interface CallLogEntry {
  id: string;
  phone: PhoneOwner;
  displayName: string;
  phoneNumber: string;
  time: string;
  duration: string;
  direction: 'incoming' | 'outgoing' | 'missed';
  note?: string;
}

export interface DialableNumber {
  number: string; // Chỉ chứa số không dấu gạch, VD: "02543854430"
  displayNumber: string;
  callerLabel: string;
  subtitle: string;
  transcript: Array<{
    speaker: string;
    text: string;
    sfx?: 'horn' | 'rain' | 'shutter' | 'metal' | 'voice';
  }>;
  fullTranscriptFlag?: string; // Chỉ phát transcript đầy đủ khi đã đạt flag này
  earlyTranscript?: Array<{
    speaker: string;
    text: string;
    sfx?: 'horn' | 'rain' | 'shutter' | 'metal' | 'voice';
  }>;
  clueId?: string;
  setFlagOnCall?: string;
}

export interface IncomingCallScript {
  id: string;
  triggerFlag: string;
  callerName: string;
  callerNumber: string;
  subtitle: string;
  audioSrc?: string;
  lines: Array<{
    id: string;
    speaker: string;
    text: string;
    atSec?: number; // Mốc giây xuất hiện khớp với file audioSrc
    sfx?: 'horn' | 'rain' | 'shutter' | 'metal' | 'voice';
  }>;
  choices: Array<{
    id: string;
    label: string;
    replyText: string;
    trustDelta?: Partial<Record<CharacterId, number>>;
    suspicionDelta?: Partial<Record<CharacterId, number>>;
  }>;
  closingLine: string;
  setFlagOnFinish: string;
}

export interface ClueCardDefinition {
  id: string;
  title: string;
  shortLabel: string;
  category: 'chat' | 'photo' | 'confession' | 'finance' | 'audio' | 'map' | 'note' | 'web' | 'call';
  summary: string;
  sourceApp: PhoneAppId;
  sourcePhone: PhoneOwner;
  defaultPos: { x: number; y: number };
  relatedCharacterId?: CharacterId;
  imageThumb?: string;
}

export interface DeductionRule {
  id: string;
  clueA: string;
  clueB: string;
  title: string;
  conclusion: string;
  setFlags: string[];
  unlockClueId?: string;
  suspicionDelta?: Partial<Record<CharacterId, number>>;
  trustDelta?: Partial<Record<CharacterId, number>>;
  notification?: {
    phone: PhoneOwner;
    app: PhoneAppId;
    title: string;
    body: string;
  };
}

export interface PuzzleDefinition {
  id: string;
  chapterId: string;
  title: string;
  objective: string;
  answer: string;
  completedFlag: string;
  hints: [string, string, string]; // Gợi ý 3 tầng
}

export interface ChapterDefinition {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  unlockFlag?: string;
  completeFlag: string;
  objectives: {
    id: string;
    text: string;
    doneFlag: string;
  }[];
}

export interface CutsceneScript {
  id: string;
  triggerFlag?: string; // Nếu có, tự phát 1 lần khi flag bật
  chapterTag: string;
  title: string;
  backgroundImg: string;
  mood: 'rain' | 'memory' | 'tension' | 'shock';
  lines: string[];
  ctaLabel: string;
  openFlashlightAfter?: boolean;
}

export interface FlashlightItem {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  description: string;
  clueId?: string;
  setFlag?: string;
}

export interface EpisodeDefinition {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  status: 'playable' | 'coming_soon';
  synopsis: string;
  phoneLockPasscode: string;
  phoneLockHint: string;
  deletedFolderPasscode: string;
  deletedFolderHint: string;
  chapters: ChapterDefinition[];
  threads: ChatThreadDefinition[];
  photos: GalleryPhoto[];
  confessions: ConfessionPost[];
  notes: NoteItem[];
  voiceMemos: VoiceMemoItem[];
  transactions: WalletTransaction[];
  mapPins: MapPin[];
  webArticles: WebArticle[];
  callLogs: CallLogEntry[];
  dialableNumbers: DialableNumber[];
  incomingCalls: IncomingCallScript[];
  cutscenes: CutsceneScript[];
  flashlightItems: FlashlightItem[];
  clues: ClueCardDefinition[];
  deductions: DeductionRule[];
  puzzles: PuzzleDefinition[];
}

export interface ThreadProgress {
  currentNodeId: string;
  history: ChatMessageItem[];
  unreadCount: number;
  waitingForFlag?: string;
  resumeNodeId?: string;
  hintBanner?: string;
  isTyping?: boolean;
}

export interface NotificationToast {
  id: string;
  phone: PhoneOwner;
  app: PhoneAppId;
  title: string;
  body: string;
  createdAt: number;
}

export interface GameSaveState {
  version: number;
  episodeId: string;
  started: boolean;
  activePhone: PhoneOwner;
  activeApps: Record<PhoneOwner, PhoneAppId>;
  activeBoardTab: BoardTabId;
  phuongAnhPhoneUnlocked: boolean;
  deletedFolderUnlocked: boolean;
  dataRecoveryCompleted: boolean;
  flashlightSceneCompleted: boolean;
  foundFlashlightItemIds: string[];
  seenCutsceneIds: string[];
  triggeredScareIds: string[];
  completedCallIds: string[];
  unlockedNoteIds: string[];
  inspectedHotspotIds: string[];
  analyzedVoiceMemoIds: string[];
  solvedDeductionIds: string[];
  pinnedClueIds: string[];
  cluePositions: Record<string, { x: number; y: number }>;
  revealedHints: Record<string, number>;
  flags: string[];
  exposure: number; // 0-100: Nguy cơ bị kẻ bắt cóc phát hiện
  badEndingReason?: string | null;
  trust: Record<CharacterId, number>;
  suspicion: Record<CharacterId, number>;
  threadStates: Record<string, ThreadProgress>;
  soundEnabled: boolean;
  ambientEnabled: boolean;
  endingReached?: 'standard' | 'secret' | null;
  lastSavedAt: number;
}
