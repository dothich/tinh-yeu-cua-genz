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
      'Tầng 1: Mật khẩu gồm 6 chữ số theo định dạng DDMMYY (Ngày/Tháng/Năm). Gợi ý ghi rõ: KHÔNG phải ngày gửi tin chia tay chính thức (21/10/2026).',
      'Tầng 2: Chuyển sang Máy Lai Bâng → mở Messenger → đọc lại đoạn chat cũ với Six và hỏi Hà Văn Trung xem Six bắt đầu bất thường từ tối ngày nào trong tháng 10/2026.',
      'Đáp án chính xác: Tối 18/10/2026 là ngày Six đi quay ngoại cảnh CLB về rồi đột ngột nhắn Bâng "về nhà ngay đi, đừng ra cổng phụ nữa". Nhập mật khẩu: 181026.',
    ],
  },
  {
    id: 'puzzle_confession',
    chapterId: 'ch2',
    title: 'Truy dấu tài khoản Clone bài Confession #4439',
    objective: 'Chứng minh ai là kẻ viết bài vu khống Lai Bâng trên Nguyễn Huệ Confession.',
    answer: 'Nối dây đỏ: Confession #4439 ↔ Tin nhắn thói quen gõ chữ của Hương Nhàn',
    completedFlag: 'deduction_confession_solved',
    hints: [
      'Tầng 1: Đọc thật kỹ lỗi chính tả và dấu câu lạ trong bài Confession #4439 (chú ý tên quán trà sữa và cách gõ dấu chấm than).',
      'Tầng 2: Vào Messenger trên Máy Six, xem đoạn chat với Nguyễn Lê Hương Nhàn. So sánh chữ "Trạm Gío" và kiểu kết câu "... !" rồi bấm [Ghim lên Bảng] cả hai manh mối.',
      'Đáp án chính xác: Chuyển sang Bảng Manh Mối bên phải → bấm chọn thẻ "Confession #4439" rồi nối dây đỏ sang thẻ "Thói quen gõ chữ của Hương Nhàn". Sau đó quay lại Máy Lai Bâng chất vấn Nguyễn Lê Hương Nhàn.',
    ],
  },
  {
    id: 'puzzle_alibi_cctv',
    chapterId: 'ch3',
    title: 'Bóc trần ngoại phạm 19:55 & Soi CCTV cổng phụ 443',
    objective: 'Tìm 2 chi tiết ẩn trong ảnh bằng công cụ Kính Lúp/Đảo Sáng rồi nối dây đỏ vạch trần Đặng Gia Huy.',
    answer: 'Soi đồng hồ 18:55 sau lưng Huy + Biển số 72C-419.83 trên CCTV → Nối dây đỏ',
    completedFlag: 'deduction_huy_solved',
    hints: [
      'Tầng 1: Sau khi Hương Nhàn khai thật, hãy nhắn tin với Đặng Gia Huy (để nhận ảnh ngoại phạm) và Đại Úy Bốp Bốp (để nhận ảnh trích xuất CCTV cổng phụ 443).',
      'Tầng 2: Mở Thư viện Ảnh trên Máy Lai Bâng → xem ảnh của Huy, bật chế độ "Đảo Sáng (Enhance)" và bấm vào chiếc đồng hồ trên máy in phía sau vai Huy (chỉ 18:55!). Làm tương tự với ảnh CCTV 19:52, soi vào đuôi xe bán tải đen để thấy biển số 72C-419.83.',
      'Đáp án chính xác: Bấm ghim cả 2 phát hiện lên Bảng Manh Mối → Nối dây đỏ giữa "Ảnh ngoại phạm lệch giờ (18:55)" và "CCTV Bán tải đen 72C-419.83 (19:52)". Sau đó quay lại đối chất Đặng Gia Huy.',
    ],
  },
  {
    id: 'puzzle_note_password',
    chapterId: 'ch4',
    title: 'Giải mã Ghi chú "[KHÓA] NẾU TÔI BIẾN MẤT"',
    objective: 'Tìm mật khẩu 6 ký tự (chữ & số) để mở ghi chú mật trên máy Six.',
    answer: 'KHO483',
    completedFlag: 'note_secret_unlocked',
    hints: [
      'Tầng 1: Mở App Ví Điện Tử trên Máy Six, lọc ra đúng 4 giao dịch chuyển tiền cho Vũ Mạnh Cường, sắp xếp theo thứ tự từ CŨ NHẤT (25/10) đến MỚI NHẤT (06/12).',
      'Tầng 2: Lấy ký tự đầu tiên (viết hoa, không dấu) trong nội dung 4 lần chuyển: "Kinh phi CLB" (K) → "Ho tro mua may" (H) → "Oan gia tra du" (O) → "4 trieu lan cuoi" (4). Sau đó nối thêm 2 số cuối biển số chiếc bán tải đen trong ảnh CCTV (72C-419.83).',
      'Đáp án chính xác: Ghép K-H-O-4 với 83 → Mật khẩu là: KHO483.',
    ],
  },
  {
    id: 'puzzle_voice_gps',
    chapterId: 'ch5',
    title: 'Phân tích Ghi âm 00:47 & Khoanh vùng GPS Vũng Tàu',
    objective: 'Xác định tọa độ chính xác nơi tín hiệu của Six bị dập tắt đêm 12/12.',
    answer: 'Cụm Kho Lạnh Số 4 — Ven Sông Dinh (KCN Đông Xuyên)',
    completedFlag: 'gps_kho4_confirmed',
    hints: [
      'Tầng 1: Mở App Ghi Âm trên Máy Six, bấm Phát file REC_20261212_2041.m4a và bấm vào nút "Phân tích dấu hiệu âm thanh" để thu thập 3 âm thanh nền: mưa đập mái tôn, còi tàu cảng biển và tiếng kéo cửa cuốn sắt.',
      'Tầng 2: Mở Bản Đồ GPS Vũng Tàu trên Máy Six. Sau điểm mất sóng lúc 20:15 ở cổng KCN Đông Xuyên có 3 điểm nghi vấn. Loại khu chung cư Chí Linh (không có còi tàu & nhà kho) và Bãi Long Cung (không gian biển mở, không có mái tôn & cửa cuốn sắt).',
      'Đáp án chính xác: Chọn địa điểm "Cụm Kho Lạnh Số 4 — Ven Sông Dinh (10.4092° N, 107.1295° E)" (cũng khớp hoàn toàn với mật mã KHO4 trong sao kê!) rồi nhấn "Xác nhận Khoanh Vùng".',
    ],
  },
  {
    id: 'puzzle_deleted_folder',
    chapterId: 'ch6',
    title: 'Mã PIN 4 số — Thư mục "Đã xóa gần đây"',
    objective: 'Hoàn tất Suy luận cuối cùng trên Bảng Manh Mối và giải mã tệp ảnh đêm 18/10.',
    answer: '4434',
    completedFlag: 'deleted_folder_unlocked',
    hints: [
      'Tầng 1: Trước tiên vào Bảng Manh Mối, nối cặp dây đỏ cuối cùng giữa "Tọa độ Cụm Kho Lạnh Số 4" và "Ghi chú NẾU TÔI BIẾN MẤT" để xác nhận mảnh ghép mã PIN.',
      'Tầng 2: Đọc kỹ dòng tái bút cuối cùng trong ghi chú của Six: "Số cổng mới đường Bùi Thiện Ngộ của trường mình + Số nhà kho đêm 18/10". Địa chỉ mới của THPT Nguyễn Huệ là 443 Bùi Thiện Ngộ, nhà kho là Kho số 4.',
      'Đáp án chính xác: Ghép 443 và 4 → Nhập mã PIN 4 chữ số: 4434 trong mục "Đã xóa gần đây" của Thư viện Ảnh máy Six.',
    ],
  },
];
