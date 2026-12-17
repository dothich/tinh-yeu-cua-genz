import { CutsceneScript, FlashlightItem } from '../../../types/game';

export const EP1_CUTSCENES: CutsceneScript[] = [
  {
    id: 'cs_opening',
    triggerFlag: 'game_started_intro',
    chapterTag: 'PHẦN MỞ ĐẦU • 21/12/2026 — 17:15',
    title: 'Ngăn bàn lớp 12A1',
    backgroundImg: './assets/clues/package_rain.jpg',
    mood: 'rain',
    lines: [
      'Cơn mưa chiều cuối tháng 12 trút trắng xóa xuống sân trường THPT Nguyễn Huệ.',
      'Đã 9 ngày kể từ tối Six biến mất sau buổi tổng duyệt văn nghệ. Cả trường đồn em bỏ nhà đi vì áp lực... và vì tôi.',
      'Lúc cúi xuống gom tập vở trong ngăn bàn, tay tôi chạm phải một túi zip lạnh ngắt, dính đầy nước mưa.',
      'Bên trong là chiếc điện thoại nứt toác góc màn hình của Six — không còn SIM. Kèm theo một mảnh giấy in vỏn vẹn ký hiệu: #443.',
      'Vừa cắm sạc bật nguồn lên, điện thoại của chính tôi rung lên bần bật...',
    ],
    ctaLabel: 'Cầm điện thoại lên',
  },
  {
    id: 'cs_memory_beach',
    triggerFlag: 'phone_unlocked',
    chapterTag: 'HỒI ỨC • BÃI TRƯỚC, VŨNG TÀU',
    title: 'Tấm ảnh chưa từng xóa',
    backgroundImg: './assets/clues/phuonganh_portrait.jpg',
    mood: 'memory',
    lines: [
      'Mật khẩu 181026 khớp ngay lập tức. Màn hình chính bừng sáng.',
      'Hình nền vẫn là tấm ảnh hoàng hôn Bãi Trước tôi chụp cho em hôm đầu tháng 10 — lúc em còn cười híp mắt giơ chiếc vòng bạc hình ngôi sao lên khoe.',
      'Hai tháng trước, em nhắn dòng tin chia tay lạnh lùng nhất đời rồi chặn sạch mọi liên lạc.',
      'Vậy mà em vẫn chưa từng xóa tấm hình này. Rốt cuộc tối 18/10 ở khu Đông Xuyên, em đã nhìn thấy thứ gì?',
    ],
    ctaLabel: 'Tiếp tục lục máy Six',
  },
  {
    id: 'cs_club_breakin',
    triggerFlag: 'huy_lied_about_printer',
    chapterTag: 'CHƯƠNG 1.3 • 21:05 — DÃY B, THPT NGUYỄN HUỆ',
    title: 'Bóng tối tầng 3 phòng CLB',
    backgroundImg: './assets/clues/school_corridor_night.jpg',
    mood: 'tension',
    lines: [
      'Đặng Gia Huy cười nhạt chối bay biến: "Đồng hồ máy in phòng CLB bị chạy chậm 1 tiếng từ tháng trước rồi, không tin cứ lên kiểm tra."',
      'Hắn tưởng tôi không dám quay lại trường lúc tối muộn thế này.',
      'Tôi khoác áo mưa, băng qua hẻm cổng phụ 443 Bùi Thiện Ngộ và lẻn lên cầu thang dãy B khi bác bảo vệ vừa đi tuần dãy A.',
      'Cửa phòng CLB Truyền thông chỉ khép hờ. Bên trong tối đen như mực. Tôi bật đèn pin điện thoại lên...',
    ],
    ctaLabel: 'Bật đèn pin — Soi phòng CLB',
    openFlashlightAfter: true,
  },
  {
    id: 'cs_finale_shock',
    triggerFlag: 'deleted_folder_unlocked',
    chapterTag: 'CHƯƠNG 1.6 • KHO LẠNH SỐ 4 — SÔNG DINH',
    title: 'Vệt máu đêm 18/10',
    backgroundImg: './assets/clues/warehouse_1810.jpg',
    mood: 'shock',
    lines: [
      'Từng mảnh dữ liệu cuối cùng ghép khớp lại. Bức ảnh chụp trộm đêm 18/10 hiện rõ trên màn hình nứt.',
      'Nền xi măng ướt loang lổ một vệt máu kéo lê về phía thùng container. Hai bóng đàn ông đứng giữa kho lạnh tối om.',
      'Six không hề bỏ nhà đi. Em đã đánh đổi cả tình yêu của chúng tôi để giữ tôi và Phương Em đứng ngoài tầm ngắm sát thủ.',
      'Ngay giây phút tệp ảnh được giải mã hoàn tất... máy tôi bỗng giật màn hình đỏ rực. Tin nhắn khẩn từ #443 vừa đổ tới!',
    ],
    ctaLabel: 'Mở ngay tin nhắn #443',
  },
  {
    id: 'cs_ending_police',
    triggerFlag: 'finale_police',
    chapterTag: 'CAO TRÀO TẬP 1 • NHÁNH A — 21:58, KCN ĐÔNG XUYÊN',
    title: 'Còi Hụ Đêm Mưa — Kho Lạnh Trống Rỗng',
    backgroundImg: './assets/clues/live_bracelet.jpg',
    mood: 'shock',
    lines: [
      '12 phút sau cuộc gọi khẩn cho Đại Úy Bốp Bốp, ánh đèn xanh đỏ và tiếng còi hụ cảnh sát xé toạc màn mưa dọc trục đường 30/4.',
      'Cửa cuốn sắt Cụm Kho Lạnh Số 4 bị cắt khóa kéo bật lên. Bên trong nồng nặc mùi hóa chất tẩy rửa công nghiệp...',
      'Kho lạnh hoàn toàn trống rỗng. Dưới ánh đèn pin, trên nền xi măng ướt chỉ còn lại sợi dây thừng mới cắt và chiếc vòng tay bạc hình ngôi sao vẫn còn ấm hơi tay.',
      'Ai đó đã kịp báo tin cho chiếc bán tải đen 72C-419.83 đưa Six rời đi trước khi lực lượng ập vào đúng 4 phút...',
      'Từ tối nay, cuộc săn tìm bước sang màn tối hơn nhiều. Ai là kẻ nội gián đứng ngay cạnh tôi?',
    ],
    ctaLabel: 'Xem tổng kết Tập 1',
  },
  {
    id: 'cs_ending_solo',
    triggerFlag: 'finale_solo',
    chapterTag: 'CAO TRÀO TẬP 1 • NHÁNH B — 21:54, ĐƯỜNG 30 THÁNG 4',
    title: 'Ánh Đèn Pha Trên Đường 30/4',
    backgroundImg: './assets/clues/cctv_gate443.jpg',
    mood: 'shock',
    lines: [
      'Tôi không chờ thêm được một giây nào nữa. Khoác vội áo mưa, tôi rồ ga phóng xuyên qua cơn mưa nặng hạt từ Bình Giã lao thẳng ra KCN Đông Xuyên.',
      'Đúng khúc cua tối đèn rẽ vào cổng KCN, hai luồng đèn pha trắng lóa gầm rú lao ngược chiều ép tôi sát lề đường — một chiếc Ford Ranger đen biển 72C-419.83!',
      'Trong một tích tắc khi hai xe lướt sát qua nhau, khe kính ghế sau hé mở — một bàn tay mảnh khảnh dính máu đập mạnh lên mặt kính: CHÍNH LÀ SIX!',
      'Chiếc bán tải rồ ga bứt tốc biến mất vào màn mưa hướng về ngã tư Chí Linh. Đúng giây đó, điện thoại trong túi tôi rung bần bật tin nhắn từ Giáp Phương Em...',
      '“Anh Bâng ơi đừng về nhà một mình!! Có một người đàn ông mặc áo mưa đen đang đứng ngay đầu hẻm nhà anh!!”',
    ],
    ctaLabel: 'Xem tổng kết Tập 1',
  },
];

export const EP1_FLASHLIGHT_ITEMS: FlashlightItem[] = [
  {
    id: 'fl_printer_clock',
    xPercent: 76,
    yPercent: 52,
    title: 'Đồng hồ điện tử trên máy in CLB',
    description:
      'Màn hình LED xanh sáng rõ: 21:06 — KHỚP CHÍNH XÁC TỪNG PHÚT với đồng hồ điện thoại của bạn! Đặng Gia Huy đã nói dối trắng trợn chuyện máy in chạy sai giờ!',
    clueId: 'clue_huy_clock',
    setFlag: 'fl_found_printer',
  },
  {
    id: 'fl_locker_thread',
    xPercent: 22,
    yPercent: 45,
    title: 'Hộc tủ sắt đựng thẻ nhớ',
    description:
      'Ổ khóa có vết trầy mới tinh do mở gấp. Ngăn cất thẻ nhớ 64GB của Six trống rỗng — nhưng kẹt ngay khe bản lề là một mẩu chỉ vải áo gió màu xanh đen giống hệt áo Đặng Gia Huy mặc trong ảnh!',
    setFlag: 'fl_found_locker',
  },
  {
    id: 'fl_debt_receipt',
    xPercent: 48,
    yPercent: 77,
    title: 'Mẩu giấy vay nợ nhàu nát dưới gầm bàn',
    description:
      'Giấy hẹn trả nợ lãi suất cắt cổ bị vò nát rơi cạnh chân ghế Hội trưởng CLB: "Đặng Minh T. (bố Đặng Gia Huy) — Quá hạn 65 triệu. Liên hệ thu hồi: Vũ Mạnh Cường — 0987.124.432."',
    clueId: 'clue_club_debt',
    setFlag: 'fl_found_debt',
  },
  {
    id: 'fl_map_1810',
    xPercent: 36,
    yPercent: 25,
    title: 'Lịch trình quay ngoại cảnh 18/10 trên bảng ghim',
    description:
      'Trên tờ lịch quay chiều 18/10 của CLB Truyền thông, nét bút đỏ của Six khoanh gấp quanh dòng chữ: "Bờ kênh rìa KCN Đông Xuyên — Cụm kho cũ ven Sông Dinh (18:30)".',
    setFlag: 'fl_found_schedule',
  },
];
