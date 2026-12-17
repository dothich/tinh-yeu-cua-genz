import {
  CallLogEntry,
  DialableNumber,
  IncomingCallScript,
  WebArticle,
} from '../../../types/game';

export const EP1_WEB_ARTICLES: WebArticle[] = [
  {
    id: 'web_plate_72c',
    url: 'https://tracuu.dangkiem-brvt.vn/bien-so/72C-41983',
    siteName: 'Cổng Tra Cứu Phương Tiện & Phạt Nguội BR-VT',
    title: 'Hồ sơ phương tiện: Biển kiểm soát 72C-419.83',
    publishedAt: 'Cập nhật: 14/12/2026',
    keywords: ['72c-419.83', '72c41983', '419.83', '41983', 'ban tai', 'bien so', 'xe den', '72c'],
    snippet:
      'Ford Ranger Wildtrak (Màu Đen) • Chủ sở hữu đăng ký: Công ty TNHH Vận Tải Biển Đông Xuyên (P. Rạch Dừa, TP. Vũng Tàu). Ghi nhận camera phạt nguội lúc 20:09 ngày 12/12.',
    body: `MÃ BIỂN KIỂM SOÁT: 72C-419.83
LOẠI XE: Ô tô tải pickup cabin kép — Ford Ranger (Màu Đen)
CHỦ SỞ HỮU ĐĂNG KÝ: CÔNG TY TNHH VẬN TẢI BIỂN ĐÔNG XUYÊN
ĐỊA CHỈ TRỤ SỞ: Đường 30 Tháng 4, Phường Rạch Dừa, TP. Vũng Tàu
ĐIỆN THOẠI LIÊN HỆ KHO VẬN: 0254-385-4430

[NHẬT KÝ CAMERA GIAO THÔNG GẦN NHẤT]
• 12/12/2026 — 20:09:18: Vượt tốc độ 74/50 km/h tại nút giao Đường 30/4 rẽ vào trục Khu Công Nghiệp Đông Xuyên (trời mưa lớn).
• 18/10/2026 — 19:05:42: Di chuyển rời khu vực bến kho ven Sông Dinh hướng ra đường 2 Tháng 9.

Trạng thái: Đang lưu hành bình thường — Chưa có cảnh báo truy nã.`,
    clueId: 'clue_plate_lookup',
    setFlagOnRead: 'web_plate_checked',
  },
  {
    id: 'web_news_1810',
    url: 'https://baobariavungtau.vn/phap-luat/bi-an-cuu-ke-toan-mat-tich-dong-xuyen',
    siteName: 'Báo Điện Tử Bà Rịa - Vũng Tàu',
    title: 'Bí ẩn cựu kế toán công ty vận tải mất tích gần KCN Đông Xuyên tối 18/10',
    publishedAt: '22/10/2026 — 08:15',
    keywords: [
      'tran hai dang',
      'hai dang',
      '18/10',
      '1810',
      'dong xuyen',
      'kho 4',
      'song dinh',
      'mat tich',
      'ke toan',
      'cong ty van tai',
    ],
    snippet:
      'Ông Trần Hải Đăng (34 tuổi, cựu kế toán Công ty TNHH Vận Tải Biển Đông Xuyên) biến mất không dấu vết sau cuộc hẹn tối 18/10 gần khu kho bãi ven Sông Dinh...',
    body: `PHƯỜNG RẠCH DỪA, TP. VŨNG TÀU — Cơ quan chức năng vẫn đang xác minh đơn trình báo mất tích của ông Trần Hải Đăng (34 tuổi, ngụ P. Thắng Nhất), nguyên kế toán trưởng tại một doanh nghiệp kho vận đóng trên địa bàn Phường Rạch Dừa.

Theo người nhà, khoảng 18:30 tối ngày 18/10/2026, ông Đăng nhắn tin cho em trai nói đang mang một tập chứng từ bất thường ra khu Cụm Kho Lạnh ven Sông Dinh (KCN Đông Xuyên) để đối chất lần cuối. Tuy nhiên từ 18:50 cùng ngày, điện thoại của ông hoàn toàn mất liên lạc.

Khi lực lượng tuần tra kiểm tra dãy nhà kho bỏ hoang sáng hôm sau, nền xi măng đã bị dội rửa sạch bằng hóa chất tẩy công nghiệp nên không thu được dấu vết sinh học. Một nhân chứng cho biết vào khung giờ 18:45 tối 18/10 có thấy một nhóm học sinh mặc đồng phục trường THPT Nguyễn Huệ đi quay ngoại cảnh ở đoạn đường gần đó.

Hiện hồ sơ vụ việc do Đội Điều tra khu vực Phường Rạch Dừa tiếp tục theo dõi.`,
    clueId: 'clue_news_1810',
    setFlagOnRead: 'web_news_1810_read',
  },
  {
    id: 'web_nguyenhue_addr',
    url: 'https://vungtau.gov.vn/thong-bao-doi-ten-duong-rach-dua',
    siteName: 'Cổng Thông Tin Hành Chính TP. Vũng Tàu',
    title: 'Thông báo cập nhật số nhà & tên đường Bùi Thiện Ngộ (Bình Giã cũ) — Trường THPT Nguyễn Huệ',
    publishedAt: '05/03/2026',
    keywords: ['nguyen hue', '443', 'bui thien ngo', '977', 'binh gia', 'dia chi', 'rach dua'],
    snippet:
      'Đoạn đường Bình Giã qua địa bàn Phường Rạch Dừa chính thức mang tên đường Bùi Thiện Ngộ. Trường THPT Nguyễn Huệ đổi từ số 977 Bình Giã sang địa chỉ mới 443 Bùi Thiện Ngộ.',
    body: `UBND TP. VŨNG TÀU THÔNG BÁO CẬP NHẬT ĐỊA GIỚI ĐƯỜNG PHỐ PHƯỜNG RẠCH DỪA:

• Tên đường cũ: Đường Bình Giã (đoạn từ nút giao 30/4 qua khu dân cư Rạch Dừa).
• Tên đường mới: Đường Bùi Thiện Ngộ.
• Trường THPT Nguyễn Huệ: Địa chỉ cũ số 977 Bình Giã → Địa chỉ cổng mới chính thức: SỐ 443 ĐƯỜNG BÙI THIỆN NGỘ, Phường Rạch Dừa, TP. Vũng Tàu.
• Tọa độ quy chuẩn: 10.39594° N, 107.1164° E.

Học sinh và phụ huynh lưu ý sử dụng địa chỉ mới 443 Bùi Thiện Ngộ trong hồ sơ thi cử năm học 2026–2027.`,
    isSuggestedBookmark: true,
  },
  {
    id: 'web_forum_cuong',
    url: 'https://congdongrachdua.vn/canh-bao-cho-vay-nong-binh-gia',
    siteName: 'Diễn Đàn Cư Dân Rạch Dừa – Vũng Tàu',
    title: '[Cảnh báo] Nhóm cho vay nặng lãi lôi kéo học sinh, sinh viên quanh đường Bình Giã – 30/4',
    publishedAt: '01/12/2026',
    keywords: ['vu manh cuong', 'manh cuong', 'cuong', 'vay nang lai', 'tram gio', 'cho vay'],
    snippet:
      'Gần đây khu vực các quán nước đối diện cổng phụ trường THPT Nguyễn Huệ xuất hiện nhóm thanh niên do Vũ Mạnh Cường cầm đầu chuyên dụ người vay nóng và nhận tiền qua tài khoản MBBank...',
    body: `BÀI ĐĂNG CỘNG ĐỒNG — ĐÃ XÁC MINH BỞI QUẢN TRỊ VIÊN:

Phụ huynh có con học quanh khu Rạch Dừa lưu ý: Thời gian gần đây đối tượng Vũ Mạnh Cường (từng bỏ học sớm, hay dùng số điện thoại 0987-124-432) thường xuyên lảng vảng quanh các quán trà sữa khu Bình Giã và đường 30/4.

Bình luận nổi bật:
• [Cư dân P.10]: "Thằng Cường này chỉ là chân chạy việc thôi các bác ạ, tối nào cũng thấy nó chạy ra khu kho bãi Đông Xuyên báo cáo cho mấy tay anh chị có ô tô bán tải đen."
• [Học sinh 12]: "Nghe nói Đại Úy Bốp Bốp bên công an phường từng gọi thằng Cường lên làm việc hai lần rồi mà chưa đủ bằng chứng bắt giam!"`,
    isSuggestedBookmark: true,
  },
  {
    id: 'web_missing_six',
    url: 'https://vungtau24h.vn/tin-tim-nguoi-nu-sinh-thpt-nguyen-hue',
    siteName: 'Vũng Tàu 24h — Tin Cộng Đồng',
    title: 'Gia đình khẩn thiết tìm nữ sinh lớp 12 ("Six") trường THPT Nguyễn Huệ mất tích từ đêm 12/12',
    publishedAt: '16/12/2026 — 14:20',
    keywords: ['six', 'giap phuong em', 'lai bang', 'tim nguoi', '12/12', 'van nghe'],
    snippet:
      'Nữ sinh lớp 12A3 biệt danh Six rời trường THPT Nguyễn Huệ lúc 19:42 tối 12/12 sau buổi tổng duyệt văn nghệ. Trên tay luôn đeo một chiếc vòng bạc mặt ngôi sao nhỏ...',
    body: `Gần một tuần sau đêm tổng duyệt văn nghệ cuối kỳ ngày 12/12/2026, gia đình vẫn chưa thể liên lạc với nữ sinh lớp 12A3 trường THPT Nguyễn Huệ (thường được bạn bè gọi là Six).

Đặc điểm nhận dạng: Cao 1m62, tóc đen dài, mặc áo sơ mi trắng khoác ngoài áo gió CLB Truyền thông màu xanh đen, cổ tay trái đeo chiếc vòng bạc mặt ngôi sao.

Em gái nạn nhân — em Giáp Phương Em — chia sẻ trong nước mắt: "Chị em không bao giờ bỏ nhà đi mà không nói một tiếng, nhất là chiếc vòng bạc ngôi sao chị quý nhất đời luôn mang theo bên mình."

Mọi thông tin xin liên hệ Công an Phường Rạch Dừa (Đội Hình sự — Đại Úy Bốp Bốp).`,
    isSuggestedBookmark: true,
  },
];

export const EP1_CALL_LOGS: CallLogEntry[] = [
  // Nhật ký cuộc gọi trên Máy Six (đầy manh mối ẩn — tự soi, không cầm tay chỉ việc!)
  {
    id: 'cl_pa_1',
    phone: 'phuonganh',
    displayName: 'Đặng Gia Huy',
    phoneNumber: '0914-431-212',
    time: '12/12 — 19:38',
    duration: '01:12',
    direction: 'incoming',
  },
  {
    id: 'cl_pa_5',
    phone: 'phuonganh',
    displayName: 'Trực ban Hình sự P. Rạch Dừa',
    phoneNumber: '0254-385-1113',
    time: '11/12 — 19:05',
    duration: '00:42',
    direction: 'outgoing',
  },
  {
    id: 'cl_pa_2',
    phone: 'phuonganh',
    displayName: 'Số máy bàn lạ (Vũng Tàu)',
    phoneNumber: '0254-385-4430',
    time: '07/12 — 22:04',
    duration: '00:28',
    direction: 'incoming',
  },
  {
    id: 'cl_pa_3',
    phone: 'phuonganh',
    displayName: 'Vũ Mạnh Cường',
    phoneNumber: '0987-124-432',
    time: '06/12 — 21:58',
    duration: '02:05',
    direction: 'incoming',
  },
  {
    id: 'cl_pa_4',
    phone: 'phuonganh',
    displayName: 'Lai Bâng',
    phoneNumber: '0908-612-794',
    time: '18/10 — 19:24',
    duration: '00:00',
    direction: 'missed',
    note: '3 cuộc gọi nhỡ liên tiếp tối 18/10.',
  },

  // Nhật ký cuộc gọi trên Máy Lai Bâng
  {
    id: 'cl_lb_1',
    phone: 'minh',
    displayName: 'Hà Văn Trung',
    phoneNumber: '0933-882-104',
    time: '21/12 — 19:45',
    duration: '03:18',
    direction: 'outgoing',
  },
  {
    id: 'cl_lb_2',
    phone: 'minh',
    displayName: 'Số máy Six (Thuê bao)',
    phoneNumber: '0909-724-618',
    time: '13/12 — 08:12',
    duration: '00:00',
    direction: 'outgoing',
    note: 'Thuê bao quý khách vừa gọi hiện không liên lạc được.',
  },
  {
    id: 'cl_lb_3',
    phone: 'minh',
    displayName: 'Giáp Phương Em',
    phoneNumber: '0972-443-910',
    time: '15/12 — 16:30',
    duration: '00:44',
    direction: 'incoming',
  },
];

export const EP1_DIALABLE_NUMBERS: DialableNumber[] = [
  {
    number: '02543854430',
    displayNumber: '0254-385-4430',
    callerLabel: 'Tổng đài Kho Vận Biển Đông Xuyên',
    subtitle: 'Đường dây bàn • KCN Đông Xuyên, Vũng Tàu',
    clueId: 'clue_voicemail_port',
    setFlagOnCall: 'called_port_voicemail',
    transcript: [
      {
        speaker: '[Tín hiệu nối máy — Tiếng mưa & rè nhẹ]',
        text: 'Tút... tút... Cạch.',
        sfx: 'rain',
      },
      {
        speaker: 'Tổng đài tự động (Hộp thư ngoài giờ)',
        text: '“Xin chào, quý khách đã gọi tới Trạm điều phối Công ty TNHH Vận Tải Biển Đông Xuyên — Phường Rạch Dừa, TP. Vũng Tàu.”',
        sfx: 'voice',
      },
      {
        speaker: 'Tổng đài tự động',
        text: '“Hiện đã ngoài giờ hành chính. Các xe vận tải nội bộ và xe bán tải trực ca đêm vui lòng tập kết tại CỤM KHO LẠNH SỐ 4 sát bến Sông Dinh. Đọc mã cửa cuốn cho bảo vệ ca trực.”',
        sfx: 'horn',
      },
      {
        speaker: '[Giọng lạ xen ngang đường dây rồi cúp rụp]',
        text: '“Alo? Ai gọi số nội bộ đêm hôm thế?! ...” [TÚT TÚT TÚT]',
        sfx: 'shutter',
      },
    ],
  },
  {
    number: '0987124432',
    displayNumber: '0987-124-432',
    callerLabel: 'Vũ Mạnh Cường',
    subtitle: 'Di động • Khu vực Bình Giã – Rạch Dừa',
    setFlagOnCall: 'called_cuong_direct',
    fullTranscriptFlag: 'cuong_threatened',
    earlyTranscript: [
      {
        speaker: '[Nhấc máy đột ngột — Tiếng nhạc quán nhậu ồn ào bị vặn nhỏ]',
        text: '“Alo? Số lạ nào gọi đêm hôm thế?”',
        sfx: 'voice',
      },
      {
        speaker: 'Giọng đàn ông khàn đục (cảnh giác)',
        text: '“Không phải mối quen thì cúp máy đi! Đứa nào cho mày số này — đừng gọi nhầm lần nữa!”',
        sfx: 'metal',
      },
      {
        speaker: '[Cúp máy ngang]',
        text: 'TÚT... TÚT... TÚT... (Cuộc gọi kết thúc — 00:11)',
      },
    ],
    transcript: [
      {
        speaker: '[Cạch! — Tiếng động cơ xe bán tải nổ ầm ì trong nền]',
        text: '[Tiếng mưa quất lên kính lái ầm ầm]',
        sfx: 'rain',
      },
      {
        speaker: 'Vũ Mạnh Cường (gằn giọng)',
        text: '“Lai Bâng đúng không? Mày gan lắm mới dám bấm thẳng số tao sau khi tao đã chặn tin nhắn mày.”',
        sfx: 'voice',
      },
      {
        speaker: 'Vũ Mạnh Cường',
        text: '“Nghe cho kỹ này thằng ranh: con bé Six tự đào hố chôn nó từ tối 18/10 rồi. Mày còn gọi số bàn ở Đông Xuyên hay lảng vảng gần Rạch Dừa nữa thì đừng trách tao không nể mặt học sinh!”',
        sfx: 'metal',
      },
      {
        speaker: '[Ngắt máy đột ngột]',
        text: 'Cuộc gọi đã kết thúc (00:24).',
      },
    ],
  },
  {
    number: '0909724618',
    displayNumber: '0909-724-618',
    callerLabel: 'Hộp thư thoại của Six',
    subtitle: 'Thuê bao ngoài vùng phủ sóng (SIM đã bị tháo)',
    transcript: [
      {
        speaker: '[Hộp thư thoại cá nhân — Ghi âm từ tháng 9/2026]',
        text: '“Alo, Six đang bận đi quay CLB hoặc đang đi ăn bánh khọt với Lai Bâng rồi! Có chuyện gì để lại lời nhắn sau tiếng bíp nha~” [BÍP]',
        sfx: 'voice',
      },
      {
        speaker: '[Hệ thống]',
        text: 'Hộp thư thoại đã đầy. Không thể lưu thêm tin nhắn.',
      },
    ],
  },
  {
    number: '02543851113',
    displayNumber: '0254-385-1113',
    callerLabel: 'Trực ban Hình sự P. Rạch Dừa',
    subtitle: 'Đường dây nóng • Phường Rạch Dừa, TP. Vũng Tàu',
    setFlagOnCall: 'called_police_desk_anomaly',
    transcript: [
      {
        speaker: '[Cán bộ trực ban nhấc máy]',
        text: '“Alo, trực ban Công an Phường Rạch Dừa nghe đây.”',
        sfx: 'voice',
      },
      {
        speaker: 'Lai Bâng',
        text: '“Chú ơi cho cháu tra lại nhật ký cuộc gọi cầu cứu lúc 19:05 tối 11/12 của nữ sinh lớp 12 trường Nguyễn Huệ tên Six được không ạ?”',
        sfx: 'voice',
      },
      {
        speaker: '[Tiếng gõ bàn phím lục sổ điện tử... Im lặng 4 giây]',
        text: '“Lạ nhỉ... Tối 11/12 từ 19:00 đến 19:30 đường dây nóng KHÔNG CÓ bất kỳ bản ghi cuộc gọi nào mang số đó. Nhật ký ca trực tối 11/12 đã bị một tài khoản nội bộ xóa tay lúc 20:10 cùng ngày...”',
        sfx: 'metal',
      },
      {
        speaker: '[Tiếng ngắt máy vội vã]',
        text: '“Khoan đã, cháu là ai? Mấy chuyện sổ trực ban nội bộ cháu không được hỏi đâu!” [TÚT TÚT TÚT]',
      },
    ],
  },
  {
    number: '0914431212',
    displayNumber: '0914-431-212',
    callerLabel: 'Đặng Gia Huy',
    subtitle: 'Di động • Hội trưởng CLB Truyền thông',
    transcript: [
      {
        speaker: '[Đổ chuông 2 hồi... Bị bấm từ chối bận máy]',
        text: '“Thuê bao quý khách vừa gọi hiện đang bận...”',
      },
    ],
  },
];

export const EP1_INCOMING_CALLS: IncomingCallScript[] = [
  {
    id: 'call_443_kho4_urgent',
    triggerFlag: 'gps_kho4_confirmed',
    callerName: 'SỐ ẨN DANH // #443',
    callerNumber: 'PRIVATE NUMBER • MÃ HÓA',
    subtitle: 'Cuộc gọi khẩn cấp qua đường truyền nhiễu',
    audioSrc: './assets/audio/call_443.wav',
    lines: [
      {
        id: 'ic_1',
        atSec: 0,
        speaker: '[Tiếng mưa xối xả & còi tàu vọng xa]',
        text: '[Rè... tiếng thở dốc cực gấp gáp qua ống nghe]',
        sfx: 'rain',
      },
      {
        id: 'ic_2',
        atSec: 3.2,
        speaker: 'KHÔNG_TÊN // #443 (giọng bị bóp méo điện tử, khẩn trương)',
        text: '“Nghe rõ không Lai Bâng?! Mày khoanh vùng ra Cụm Kho Lạnh Số 4 ven Sông Dinh rồi đúng không?!”',
        sfx: 'horn',
      },
      {
        id: 'ic_3',
        atSec: 9.2,
        speaker: 'KHÔNG_TÊN // #443',
        text: '“Tao đang nấp ngay ngoài hàng rào tôn Kho 4 đây! Bọn chúng vừa nhận điện báo động vì có ai đó tra cứu biển số và dò sóng khu này! Hai thằng đang kéo cửa cuốn sắt chuẩn bị di chuyển con bé Six đi nơi khác!”',
        sfx: 'shutter',
      },
      {
        id: 'ic_4',
        atSec: 15.8,
        speaker: 'KHÔNG_TÊN // #443',
        text: '“Mày phải khôi phục bằng được bức ảnh trong thư mục Đã Xóa trên máy Six NGAY BÂY GIỜ! Đọc lại dòng tái bút trong Ghi chú mật con bé đi — đó là thứ duy nhất đủ sức ép công an phong tỏa cảng Đông Xuyên đêm nay!”',
        sfx: 'metal',
      },
    ],
    choices: [
      {
        id: 'ic_c1',
        label: 'Ông rốt cuộc là ai?! Sao ông lại liều mạng ở ngay Kho 4 để giúp tôi cứu Six?!',
        replyText:
          '“Cựu kế toán Trần Hải Đăng đêm 18/10... là anh trai tao. Tao không để tụi nó xóa sổ thêm một mạng người nào nữa. Giải mã thư mục Đã Xóa ngay đi!”',
        trustDelta: { unknown443: 15 },
      },
      {
        id: 'ic_c2',
        label: 'Giữ chân tụi nó đừng để bọn nó làm hại Six! Tôi đang mở khóa thư mục Đã Xóa ngay lập tức!',
        replyText:
          '“Tao sẽ tìm cách giữ khoảng cách chụp lại bằng chứng nó còn sống cho mày. Nhanh lên Lai Bâng — có ánh đèn pin quét ra phía hàng rào rồi!”',
        trustDelta: { unknown443: 10 },
      },
    ],
    closingLine: '[Tiếng bước chân chạy trên sỏi ướt... TÚT... TÚT... MẤT KẾT NỐI]',
    setFlagOnFinish: 'call_443_answered',
  },
];
