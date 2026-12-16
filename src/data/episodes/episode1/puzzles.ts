import { PuzzleDefinition } from '../../../types/game';

export const EP1_PUZZLES: PuzzleDefinition[] = [
  {
    id: 'puzzle_lockscreen',
    chapterId: 'ch1',
    title: 'Mật khẩu 6 số — Máy Six',
    objective: 'Mở khóa màn hình chiếc điện thoại nứt kính của Six.',
    answer: '181026',
    completedFlag: 'phone_unlocked',
    hints: [
      'Tầng 1: Mật khẩu 6 số dạng DDMMYY. Không phải ngày gửi tin chia tay (21/10/2026) — hãy tìm ngày xảy ra biến cố trước đó 3 ngày.',
      'Tầng 2: Trên Máy Lai Bâng, mở Messenger → xem lại đoạn chat cũ với Six và hỏi Hà Văn Trung xem Six bắt đầu hoảng loạn từ tối ngày nào.',
      'Đáp án chính xác: Tối 18/10/2026 Six đột ngột nhắn "ANH VỀ NHÀ NGAY ĐI!" sau buổi đi quay CLB → nhập 181026.',
    ],
  },
  {
    id: 'puzzle_confession',
    chapterId: 'ch2',
    title: 'Vạch mặt kẻ đăng Confession #4439',
    objective: 'Đấu trí trực tiếp và chỉ đúng bằng chứng buộc Nguyễn Lê Hương Nhàn nhận tội.',
    answer: 'Chỉ ra lỗi gõ "Trạm Gío" + "... !" và 4 tin nhắn thu hồi tối 13/12',
    completedFlag: 'nhan_confessed',
    hints: [
      'Tầng 1: Đọc kỹ bài #4439 trong Nguyễn Huệ Confessions, chú ý lỗi chính tả ở tên quán trà sữa và cách dùng dấu chấm than.',
      'Tầng 2: Mở Messenger trên Máy Six → xem đoạn chat với Nguyễn Lê Hương Nhàn. Soi kỹ cách gõ "Trạm Gío", dấu "... !" và 4 tin nhắn bị thu hồi đúng tối 13/12.',
      'Đáp án chính xác: Nhắn tin với Nguyễn Lê Hương Nhàn trên Máy Lai Bâng → chọn bằng chứng lỗi gõ "Trạm Gío" & "... !", sau đó ép tiếp bằng 4 tin nhắn bị thu hồi khung 21:02–21:15 tối 13/12.',
    ],
  },
  {
    id: 'puzzle_alibi_cctv',
    chapterId: 'ch3',
    title: 'Lọc ảnh ngoại phạm, CCTV & Đột nhập Phòng CLB bằng Đèn Pin',
    objective: 'Tự soi Đảo Sáng tìm giờ thật (18:55), biển số xe (72C-419.83) và lục phòng CLB tìm 4 vật chứng.',
    answer: 'Nhập 18:55 cho Đặng Gia Huy, 72C-419.83 cho Đại Úy Bốp Bốp → soi Đèn Pin tìm đủ 4 vật chứng',
    completedFlag: 'huy_confessed',
    hints: [
      'Tầng 1: Mở Thư viện Ảnh Máy Lai Bâng → bấm vào ảnh của Đặng Gia Huy và ảnh CCTV của Đại Úy Bốp Bốp → bật nút "Đảo Sáng" ở góc trên phải để hiện chi tiết trong bóng tối.',
      'Tầng 2: Sau vai Đặng Gia Huy, màn hình máy in hiện 18:55. Trên ảnh CCTV, đuôi chiếc bán tải đen hiện biển số 72C-419.83. Tự gõ 2 kết quả này vào khung chất vấn trong Messenger.',
      'Đáp án chính xác: Nhập 18:55 với Huy → màn Đèn Pin phòng CLB sẽ mở ra; rê đèn pin tìm 4 điểm (máy in bên phải, tủ sắt bên trái, giấy nợ dưới gầm bàn, bảng lịch quay phía trên) để hạ gục Huy!',
    ],
  },
  {
    id: 'puzzle_note_password',
    chapterId: 'ch4',
    title: 'Giải mã Ghi chú "[KHÓA] NẾU TÔI BIẾN MẤT"',
    objective: 'Tìm mật khẩu 6 ký tự (chữ & số) để mở ghi chú mật trên Máy Six.',
    answer: 'KHO483',
    completedFlag: 'note_secret_unlocked',
    hints: [
      'Tầng 1: Mở Ví Điện Tử trên Máy Six, lọc 4 giao dịch chuyển cho Vũ Mạnh Cường rồi bấm đổi thứ tự từ CŨ → MỚI.',
      'Tầng 2: Lấy ký tự đầu tiên (viết hoa) của 4 nội dung: "Kinh phi CLB" (K) → "Ho tro mua may" (H) → "Oan gia tra du" (O) → "4 trieu lan cuoi" (4), nối với 2 số cuối biển số 72C-419.83.',
      'Đáp án chính xác: Ghép K-H-O-4 với 83 → Mật khẩu là KHO483.',
    ],
  },
  {
    id: 'puzzle_voice_gps',
    chapterId: 'ch5',
    title: 'Phân tích Ghi âm 00:47 & Khoanh vùng GPS Vũng Tàu',
    objective: 'Xác định tọa độ nơi tín hiệu của Six bị dập tắt đêm 12/12.',
    answer: 'Cụm Kho Lạnh Số 4 — Ven Sông Dinh (KCN Đông Xuyên)',
    completedFlag: 'gps_kho4_confirmed',
    hints: [
      'Tầng 1: Mở App Ghi Âm trên Máy Six, nghe file REC_20261212_2041.m4a và trích xuất 3 dấu hiệu âm thanh: mái tôn mưa lớn, còi tàu cảng biển, cửa cuốn sắt.',
      'Tầng 2: Mở Bản đồ GPS Vũng Tàu trên Máy Six. Đối chiếu 3 vùng nghi vấn (A, B, C) quanh điểm mất sóng KCN Đông Xuyên với 3 âm thanh vừa thu được.',
      'Đáp án chính xác: Chọn VÙNG C — "Cụm Kho Lạnh Số 4 — Bến Cảng Ven Sông Dinh" rồi nhấn Xác nhận Khoanh Vùng.',
    ],
  },
  {
    id: 'puzzle_deleted_folder',
    chapterId: 'ch6',
    title: 'Mã PIN 4 số & Khôi phục tệp ảnh đêm 18/10',
    objective: 'Mở mục "Đã xóa gần đây" trên Máy Six và hoàn thành 3 nhịp khôi phục sector ảnh hỏng.',
    answer: 'Mã PIN: 4434 → Chọn 2 ô có tổng bằng 18, 43 và 83',
    completedFlag: 'deleted_folder_unlocked',
    hints: [
      'Tầng 1: Đọc kỹ dòng tái bút trong Ghi chú mật của Six: số cổng mới đường Bùi Thiện Ngộ của trường THPT Nguyễn Huệ (3 số — có thể tra trong Trình duyệt Web) + số hiệu nhà kho đêm 18/10 (1 số).',
      'Tầng 2: Trường THPT Nguyễn Huệ có cổng mới là 443 Bùi Thiện Ngộ, nhà kho là Kho 4 → Mã PIN là 4434.',
      'Đáp án chính xác: Nhập 4434 vào mục "Đã xóa gần đây" trong Thư viện Ảnh Máy Six → ở mini-game khôi phục ảnh, chọn 2 số có tổng lần lượt bằng 18 (VD: 11+7), 43 (VD: 19+24) và 83 (VD: 41+42).',
    ],
  },
];
