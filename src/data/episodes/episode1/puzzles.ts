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
      'Tầng 1: Mật khẩu gồm 6 chữ số dạng ngày-tháng-năm (DDMMYY). Không phải ngày gửi tin chia tay (21/10/2026) — hãy tìm ngày Six bắt đầu hoảng loạn trước đó 3 hôm.',
      'Tầng 2: Trên Máy Lai Bâng, mở Messenger → kéo đọc lại đoạn lịch sử tin nhắn cũ với Six xem tối ngày nào cô bất ngờ nhắn khẩn cấp bảo bạn về nhà ngay.',
      'Đáp án chính xác: Tối 18/10/2026 Six đột ngột nhắn "ANH VỀ NHÀ NGAY ĐI!" sau buổi đi quay CLB → nhập 181026.',
    ],
  },
  {
    id: 'puzzle_confession',
    chapterId: 'ch2',
    title: 'Vạch mặt kẻ đăng Confession #4439',
    objective: 'Tìm ra dấu vết ngôn ngữ chứng minh chủ nhân bài viết và đấu trí với Nguyễn Lê Hương Nhàn.',
    answer: 'Tự gõ lỗi "Trạm Gío" hoặc "... !" và ép tiếp bằng 4 tin nhắn thu hồi tối 13/12',
    completedFlag: 'nhan_confessed',
    hints: [
      'Tầng 1: Đọc kỹ bài #4439 trong Nguyễn Huệ Confessions, để ý lỗi chính tả kỳ lạ ở tên quán trà sữa và cách dùng dấu câu cuối câu.',
      'Tầng 2: Mở Messenger trên Máy Six → xem đoạn chat với Nguyễn Lê Hương Nhàn. Soi kỹ chữ "Trạm Gío", dấu "... !" và 4 tin nhắn bị thu hồi đúng tối 13/12.',
      'Đáp án chính xác: Mở chat với Nguyễn Lê Hương Nhàn trên Máy Lai Bâng → cáo buộc bài #4439 rồi tự gõ "Trạm Gío" (hoặc "... !"), sau đó ép tiếp bằng 4 tin nhắn thu hồi (đừng để lộ chuyện đang giữ máy Six!).',
    ],
  },
  {
    id: 'puzzle_alibi_cctv',
    chapterId: 'ch3',
    title: 'Lọc ảnh ngoại phạm, CCTV & Đột nhập Phòng CLB bằng Đèn Pin',
    objective: 'Bắt thóp lời khai giả của Đặng Gia Huy (18:55), đọc biển số CCTV (72C-419.83) và lục phòng CLB tìm 4 vật chứng.',
    answer: 'Tránh bẫy khai máy Six → nhập 18:55 cho Huy, 72C-419.83 cho Đại Úy Bốp Bốp → soi Đèn Pin tìm đủ 4 vật chứng',
    completedFlag: 'huy_confessed',
    hints: [
      'Tầng 1: Tuyệt đối KHÔNG khai đang giữ điện thoại của Six với Đặng Gia Huy (sập bẫy Bad Ending!). Khi nhận được ảnh của Huy và ảnh CCTV từ Đại Úy Bốp Bốp, hãy mở trong Thư viện Ảnh và thử bật nút "Đảo Sáng" ở góc trên phải.',
      'Tầng 2: Sau vai Đặng Gia Huy, màn hình máy in hiện rõ 18:55. Trên ảnh CCTV hẻm 443, đuôi chiếc bán tải đen hiện biển số 72C-419.83. Tự gõ 2 kết quả này vào khung chat tương ứng.',
      'Đáp án chính xác: Nhập 18:55 với Huy → màn Đèn Pin phòng CLB sẽ mở ra (nhớ nhấn SPACE tắt đèn nấp khi nghe tiếng bước chân kẻ đi tuần!); soi tìm đủ 4 vật chứng để hạ gục Huy.',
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
      'Tầng 1: Mở Ví Điện Tử (GenZ Pay) trên Máy Six, kiểm tra toàn bộ các giao dịch lớn chuyển cho cùng một người tên VU MANH CUONG rồi đảo thứ tự xem từ CŨ → MỚI.',
      'Tầng 2: Ghép ký tự đầu tiên (viết hoa) của 4 lời nhắn theo thứ tự cũ → mới: "Kinh phi CLB" (K) → "Ho tro mua may" (H) → "Oan gia tra du" (O) → "4 trieu lan cuoi" (4), nối với 2 chữ số cuối biển số 72C-419.83.',
      'Đáp án chính xác: Ghép K-H-O-4 với 83 → Mật khẩu là KHO483.',
    ],
  },
  {
    id: 'puzzle_voice_gps',
    chapterId: 'ch5',
    title: 'Nghe Ghi âm 00:47 & Khoanh vùng GPS Vũng Tàu',
    objective: 'Xác định chính xác địa điểm nơi tín hiệu của Six bị dập tắt đêm 12/12.',
    answer: 'Cụm Kho Lạnh Số 4 — Ven Sông Dinh (KCN Đông Xuyên)',
    completedFlag: 'gps_kho4_confirmed',
    hints: [
      'Tầng 1: Mở App Ghi Âm trên Máy Six, chọn tệp REC_20261212_2041.m4a và bấm nút Phát để nghe lần lượt các tạp âm nền (mưa đập bề mặt kim loại, còi tàu thủy, cửa cuốn sắt).',
      'Tầng 2: Mở Bản đồ GPS trên Máy Six và đối chiếu đặc điểm thực tế của 3 khu vực nghi vấn (A, B, C) với âm thanh vừa nghe được. Chọn sai khu vực sẽ tăng +15% Lộ Diện!',
      'Đáp án chính xác: Chọn VÙNG C — "Cụm Kho Lạnh Số 4 — Bến Cảng Ven Sông Dinh" rồi nhấn Xác nhận Khoanh Vùng.',
    ],
  },
  {
    id: 'puzzle_deleted_folder',
    chapterId: 'ch6',
    title: 'Mã PIN 4 số & Khôi phục tệp ảnh đêm 18/10 (35 giây)',
    objective: 'Mở mục "Đã xóa gần đây" trên Máy Six và hoàn thành 4 sector khôi phục ảnh trước khi Remote Wipe hoàn tất.',
    answer: 'Mã PIN: 4434 → Chọn đúng cặp duy nhất có tổng 18 (7+11), 43 (19+24), 83 (41+42) và 121 (64+57) trong 35 giây',
    completedFlag: 'deleted_folder_unlocked',
    hints: [
      'Tầng 1: Đọc kỹ dòng tái bút trong Ghi chú mật của Six: số địa chỉ cổng mới đường Bùi Thiện Ngộ của trường THPT Nguyễn Huệ (có thể tra cứu trong Trình duyệt Web) + con số nhà kho đêm 18/10.',
      'Tầng 2: Cổng mới THPT Nguyễn Huệ là 443 Bùi Thiện Ngộ, nhà kho là Kho 4 → Mã PIN 4 số là 4434.',
      'Đáp án chính xác: Nhập 4434 vào mục "Đã xóa gần đây" → trong 35 giây (chọn sai bị trừ 5s), lần lượt chọn cặp duy nhất: 7+11 (18), 19+24 (43), 41+42 (83) và 64+57 (121).',
    ],
  },
];
