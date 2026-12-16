import { EpisodeDefinition } from '../../types/game';
import { EP1_CHAPTERS } from './episode1/chapters';
import { EP1_THREADS } from './episode1/chats';
import { EP1_CLUES, EP1_DEDUCTIONS } from './episode1/deductions';
import {
  EP1_CONFESSIONS,
  EP1_MAP_PINS,
  EP1_NOTES,
  EP1_PHOTOS,
  EP1_TRANSACTIONS,
  EP1_VOICE_MEMOS,
} from './episode1/phoneData';
import { EP1_CUTSCENES, EP1_FLASHLIGHT_ITEMS } from './episode1/cinematics';
import {
  EP1_CALL_LOGS,
  EP1_DIALABLE_NUMBERS,
  EP1_INCOMING_CALLS,
  EP1_WEB_ARTICLES,
} from './episode1/extraAppsData';
import { EP1_PUZZLES } from './episode1/puzzles';

export const EPISODE_1: EpisodeDefinition = {
  id: 'ep1',
  number: 1,
  title: 'Tín Hiệu Mất Tích',
  subtitle: 'Trường THPT Nguyễn Huệ — Phường Rạch Dừa, TP. Vũng Tàu',
  status: 'playable',
  synopsis:
    '9 ngày sau khi Six biến mất, Lai Bâng tìm thấy chiếc điện thoại nứt màn hình của cô trong ngăn bàn lớp 12A1 kèm lời đe dọa ẩn danh #443. Cuộc điều tra bắt đầu giữa những lời nói dối học đường và bóng tối ven Sông Dinh.',
  phoneLockPasscode: '181026',
  phoneLockHint: 'Ngày em bắt đầu phải rời xa anh — không phải ngày dòng tin chia tay được gửi. (DDMMYY)',
  deletedFolderPasscode: '4434',
  deletedFolderHint: 'Tái bút trong Ghi chú mật: Số cổng mới trường mình (đường Bùi Thiện Ngộ) + Số hiệu nhà kho.',
  chapters: EP1_CHAPTERS,
  threads: EP1_THREADS,
  photos: EP1_PHOTOS,
  confessions: EP1_CONFESSIONS,
  notes: EP1_NOTES,
  voiceMemos: EP1_VOICE_MEMOS,
  transactions: EP1_TRANSACTIONS,
  mapPins: EP1_MAP_PINS,
  webArticles: EP1_WEB_ARTICLES,
  callLogs: EP1_CALL_LOGS,
  dialableNumbers: EP1_DIALABLE_NUMBERS,
  incomingCalls: EP1_INCOMING_CALLS,
  cutscenes: EP1_CUTSCENES,
  flashlightItems: EP1_FLASHLIGHT_ITEMS,
  clues: EP1_CLUES,
  deductions: EP1_DEDUCTIONS,
  puzzles: EP1_PUZZLES,
};

/**
 * Danh sách khung mở rộng cho toàn bộ series 4 Tập.
 * Chỉ cần tạo thư mục episode2/..episode4/ và đăng ký vào đây để mở khóa tập mới!
 */
export const EPISODE_CATALOG: Array<Pick<EpisodeDefinition, 'id' | 'number' | 'title' | 'subtitle' | 'status' | 'synopsis'>> = [
  {
    id: EPISODE_1.id,
    number: EPISODE_1.number,
    title: EPISODE_1.title,
    subtitle: EPISODE_1.subtitle,
    status: 'playable',
    synopsis: EPISODE_1.synopsis,
  },
  {
    id: 'ep2',
    number: 2,
    title: 'Sông Dinh Không Đáy',
    subtitle: 'Truy dấu biển số 72C-419.83 & Công ty vỏ bọc tại P. Rạch Dừa',
    status: 'coming_soon',
    synopsis:
      'Chiếc bán tải đen đã chuyển Six rời khỏi Kho 4 ngay trước khi công an ập tới. Lai Bâng và Giáp Phương Em phải giải mã hồ sơ công ty vận tải ma tại Rạch Dừa và đối mặt với Vũ Mạnh Cường.',
  },
  {
    id: 'ep3',
    number: 3,
    title: 'Bản Sao Thứ Hai',
    subtitle: 'Vùng cát Chí Linh – Long Cung & Kẻ nội gián lộ diện',
    status: 'coming_soon',
    synopsis:
      'Đoạn clip 14 giây đêm 18/10 dần được khôi phục hoàn chỉnh — hé lộ một gương mặt quen thuộc ngay trong cộng đồng quanh trường THPT Nguyễn Huệ.',
  },
  {
    id: 'ep4',
    number: 4,
    title: 'Cuộc Gọi Cuối Cùng',
    subtitle: 'Đếm ngược sinh tử & Chân tướng #443',
    status: 'coming_soon',
    synopsis:
      'Toàn bộ chỉ số Niềm tin và Bằng chứng từ Tập 1–3 quyết định 3 cái kết khác nhau trong cuộc giải cứu Six nghẹt thở.',
  },
];
