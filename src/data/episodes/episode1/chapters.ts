import { ChapterDefinition } from '../../../types/game';

export const EP1_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'ch1',
    number: '1.1',
    title: 'Gói Đồ Dưới Mưa',
    subtitle: 'Chiếc điện thoại nứt kính trong ngăn bàn lớp 12A1 và lời đe dọa từ #443.',
    completeFlag: 'phone_unlocked',
    objectives: [
      {
        id: 'obj_1_1',
        text: 'Đọc tin nhắn mở đầu từ KHÔNG_TÊN // #443 và hỏi thăm Hà Văn Trung trên Máy Lai Bâng.',
        doneFlag: 'intro_chat_started',
      },
      {
        id: 'obj_1_2',
        text: 'Lục lại lịch sử chat cũ giữa Lai Bâng và Six để tìm ngày thái độ cô đột ngột thay đổi.',
        doneFlag: 'phone_unlocked',
      },
    ],
  },
  {
    id: 'ch2',
    number: '1.2',
    title: 'Bóng Ma Trên Confession',
    subtitle: 'Truy tìm kẻ đứng sau bài viết #4439 vu khống Lai Bâng trên Nguyễn Huệ Confession.',
    unlockFlag: 'phone_unlocked',
    completeFlag: 'nhan_confessed',
    objectives: [
      {
        id: 'obj_2_1',
        text: 'Đọc bài Confession #4439 và đối chiếu thói quen gõ chữ trong Messenger máy Six.',
        doneFlag: 'clue_confession_4439_pinned',
      },
      {
        id: 'obj_2_2',
        text: 'Ghim 2 manh mối và Nối dây đỏ trên Bảng Manh Mối để vạch trần chủ nhân tài khoản clone.',
        doneFlag: 'deduction_confession_solved',
      },
      {
        id: 'obj_2_3',
        text: 'Chất vấn Nguyễn Lê Hương Nhàn trên Máy Lai Bâng để ép cô khai sự thật tối 12/12.',
        doneFlag: 'nhan_confessed',
      },
    ],
  },
  {
    id: 'ch3',
    number: '1.3',
    title: 'Lệch Pha Thời Gian',
    subtitle: 'Bóc trần chứng cứ ngoại phạm giả và chiếc bán tải đen trước hẻm 443 Bùi Thiện Ngộ.',
    unlockFlag: 'nhan_confessed',
    completeFlag: 'huy_confessed',
    objectives: [
      {
        id: 'obj_3_1',
        text: 'Liên hệ Đặng Gia Huy và Đại Úy Bốp Bốp để thu thập ảnh ngoại phạm & trích xuất CCTV cổng phụ 443.',
        doneFlag: 'cctv_received',
      },
      {
        id: 'obj_3_2',
        text: 'Mở Thư viện Ảnh, bật Kính Lúp & Đảo Sáng (Enhance) để soi 2 điểm mâu thuẫn trên ảnh của Huy và ảnh CCTV.',
        doneFlag: 'hotspot_cctv_plate',
      },
      {
        id: 'obj_3_3',
        text: 'Nối dây đỏ giữa Chứng cứ ngoại phạm 19:55 và CCTV 19:52 trên Bảng Manh Mối rồi đối chất Đặng Gia Huy.',
        doneFlag: 'huy_confessed',
      },
    ],
  },
  {
    id: 'ch4',
    number: '1.4',
    title: 'Dòng Tiền Đẫm Máu',
    subtitle: 'Giải mã chuỗi chuyển khoản cho Vũ Mạnh Cường để mở Ghi chú mật của Six.',
    unlockFlag: 'huy_confessed',
    completeFlag: 'note_secret_unlocked',
    objectives: [
      {
        id: 'obj_4_1',
        text: 'Kiểm tra App Ví Điện Tử trên máy Six và đối chiếu 4 giao dịch chuyển cho Vũ Mạnh Cường.',
        doneFlag: 'clue_wallet_found',
      },
      {
        id: 'obj_4_2',
        text: 'Nhập mật khẩu giải mã Ghi chú "[KHÓA] NẾU TÔI BIẾN MẤT" trong App Ghi Chú máy Six.',
        doneFlag: 'note_secret_unlocked',
      },
    ],
  },
  {
    id: 'ch5',
    number: '1.5',
    title: 'Bản Ghi Âm 00:47 & Điểm Chết Sông Dinh',
    subtitle: 'Phân tích âm thanh hiện trường và khoanh vùng tọa độ mất sóng trên bản đồ Vũng Tàu.',
    unlockFlag: 'note_secret_unlocked',
    completeFlag: 'gps_kho4_confirmed',
    objectives: [
      {
        id: 'obj_5_1',
        text: 'Mở App Ghi Âm trên máy Six, nghe và phân tích toàn bộ manh mối âm thanh trong file REC_20261212_2041.m4a.',
        doneFlag: 'voicememo_analyzed',
      },
      {
        id: 'obj_5_2',
        text: 'Mở Bản Đồ GPS Vũng Tàu, đối chiếu tín hiệu mất sóng với âm thanh nền để khoanh vùng đúng địa điểm giam giữ.',
        doneFlag: 'gps_kho4_confirmed',
      },
    ],
  },
  {
    id: 'ch6',
    number: '1.6',
    title: 'Thư Mục Đã Xóa & Tín Hiệu Sống',
    subtitle: 'Tổng hợp bằng chứng cuối cùng, giải mã tệp mật đêm 18/10 và đối diện cú shock cuối Tập 1.',
    unlockFlag: 'gps_kho4_confirmed',
    completeFlag: 'ending_triggered',
    objectives: [
      {
        id: 'obj_6_1',
        text: 'Nối cặp dây đỏ cuối cùng trên Bảng Manh Mối giữa Tọa độ Kho 4 Sông Dinh và Ghi chú "NẾU TÔI BIẾN MẤT".',
        doneFlag: 'deduction_final_solved',
      },
      {
        id: 'obj_6_2',
        text: 'Mở khóa thư mục "Đã xóa gần đây" trong Thư viện Ảnh máy Six bằng mã 4 chữ số để xem bằng chứng đêm 18/10.',
        doneFlag: 'deleted_folder_unlocked',
      },
      {
        id: 'obj_6_3',
        text: 'Đọc tin nhắn khẩn cuối cùng từ KHÔNG_TÊN // #443 để khép lại Tập 1.',
        doneFlag: 'ending_triggered',
      },
    ],
  },
];
