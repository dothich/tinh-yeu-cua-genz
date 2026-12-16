import { ChatThreadDefinition } from '../../../types/game';

/**
 * Toàn bộ kịch bản Messenger của Tập 1 ("Tín Hiệu Mất Tích").
 * - Máy Lai Bâng: 7 luồng chat phân nhánh trực tiếp với hệ thống Trust/Suspicion, đợi cờ sự kiện & vạch mặt nghi phạm + 1 lịch sử chat cũ với Six.
 * - Máy Six: 4 luồng lịch sử chat tĩnh (giàu manh mối ngầm để soi đối chiếu).
 */
export const EP1_THREADS: ChatThreadDefinition[] = [
  // =========================================================================
  // MÁY LAI BÂNG — 1. KHÔNG_TÊN // #443 (MỞ ĐẦU & CÚ SHOCK CUỐI TẬP 1)
  // =========================================================================
  {
    id: 'minh_unknown443',
    phone: 'minh',
    title: 'KHÔNG_TÊN // #443',
    subtitle: 'Tài khoản mã hóa • Không xác định',
    participantIds: ['minh', 'unknown443'],
    avatarId: 'unknown443',
    initialNodeId: 'u443_start',
    nodes: {
      u443_start: {
        id: 'u443_start',
        setFlags: ['intro_chat_started'],
        unlockClueIds: ['clue_package_note'],
        messages: [
          {
            id: 'u443_m1',
            senderId: 'unknown443',
            text: 'Sạc pin lên rồi à, Lai Bâng?',
            timestamp: '20:11',
          },
          {
            id: 'u443_m2',
            senderId: 'unknown443',
            text: 'Chắc mày vừa đọc tờ giấy trong ngăn bàn lớp 12A1 rồi. Nhìn kỹ vết nứt trên màn hình máy Six đi — nó không rơi ở trường đâu.',
            timestamp: '20:11',
          },
          {
            id: 'u443_m3',
            senderId: 'unknown443',
            text: 'Công an Phường Rạch Dừa tưởng con bé áp lực thi cử bỏ nhà đi. Cả trường THPT Nguyễn Huệ tưởng mày bám đuôi ép nó chạy trốn. Còn tao biết một sự thật khác: tối 12/12, nó bị kéo lên xe ngay sát cổng phụ 443 Bùi Thiện Ngộ.',
            timestamp: '20:12',
          },
        ],
        choices: [
          {
            id: 'u443_c1_a',
            label: 'Mày là thằng nào?! Mày bắt cóc Six đúng không?!',
            tone: 'aggressive',
            nextNodeId: 'u443_reply_angry',
            suspicionDelta: { unknown443: 5 },
          },
          {
            id: 'u443_c1_b',
            label: 'Tại sao mày lại đưa điện thoại của Six cho tao chứ không đưa công an?',
            tone: 'calm',
            nextNodeId: 'u443_reply_calm',
            trustDelta: { unknown443: 5 },
          },
        ],
      },
      u443_reply_angry: {
        id: 'u443_reply_angry',
        messages: [
          {
            id: 'u443_m4a',
            senderId: 'unknown443',
            text: 'Bình tĩnh đi thằng nhóc. Nếu tao là kẻ bắt cóc, cái điện thoại này đang nằm dưới đáy Sông Dinh chứ không nằm trong ngăn bàn mày.',
            timestamp: '20:12',
          },
          {
            id: 'u443_m5a',
            senderId: 'unknown443',
            text: 'Trong máy nó có thứ tụi tao không mở được vì dính mật khẩu cá nhân của hai đứa mày. Mày là người duy nhất đủ hiểu Six để bẻ khóa nó.',
            timestamp: '20:13',
          },
        ],
        nextNodeId: 'u443_wait_unlock',
      },
      u443_reply_calm: {
        id: 'u443_reply_calm',
        messages: [
          {
            id: 'u443_m4b',
            senderId: 'unknown443',
            text: 'Thông minh đấy. Đưa công an thì máy bị niêm phong vào kho vật chứng mất cả tháng, hoặc tệ hơn — rơi vào tay kẻ không nên thấy.',
            timestamp: '20:12',
          },
          {
            id: 'u443_m5b',
            senderId: 'unknown443',
            text: 'Mật khẩu 6 số trên máy nó gắn với hai đứa mày. Chỉ có mày mới mở được trước khi quá muộn.',
            timestamp: '20:13',
          },
        ],
        nextNodeId: 'u443_wait_unlock',
      },
      u443_wait_unlock: {
        id: 'u443_wait_unlock',
        messages: [
          {
            id: 'u443_m6',
            senderId: 'unknown443',
            text: 'Bật sang máy Six mà mở khóa đi. Đừng đoán bừa ngày chia tay — nhớ lại xem chuyện gì khiến nó đổi thái độ trước khi đá mày.',
            timestamp: '20:13',
          },
          {
            id: 'u443_m7',
            senderId: 'unknown443',
            text: 'À, nhắc trước: đừng tin bất kỳ ai ở Nguyễn Huệ. Bạn thân nó nói dối, thằng Hội trưởng CLB nói dối, ngay cả bài Confession #4439 chửi mày cũng là rác rưởi dàn dựng.',
            timestamp: '20:14',
          },
        ],
        waitForFlag: {
          flag: 'phone_unlocked',
          resumeNodeId: 'u443_after_unlock',
          hintBanner: 'Chuyển sang Máy Six (góc trên bên trái) và giải mật khẩu 6 số để tiếp tục.',
        },
      },
      u443_after_unlock: {
        id: 'u443_after_unlock',
        messages: [
          {
            id: 'u443_m8',
            senderId: 'unknown443',
            text: '181026. Khá lắm, Lai Bâng. Quả nhiên mày nhớ rõ tối 18/10.',
            timestamp: '20:28',
          },
          {
            id: 'u443_m9',
            senderId: 'unknown443',
            text: 'Bây giờ lục tung máy nó đi: Confession, Messenger, Ví điện tử, Ghi chú, Ghi âm. Bắt đầu từ con nhỏ viết bài Confession #4439 chửi mày trước — nó đang giấu một chi tiết về tối 12/12 đấy.',
            timestamp: '20:29',
          },
        ],
        waitForFlag: {
          flag: 'deleted_folder_unlocked',
          resumeNodeId: 'u443_finale_shock',
          hintBanner: 'Tiếp tục điều tra các đầu mối trên máy Six & Bảng Manh Mối cho tới khi mở được Thư mục "Đã xóa gần đây".',
        },
      },
      u443_finale_shock: {
        id: 'u443_finale_shock',
        triggerGlitch: true,
        setFlags: ['ending_triggered'],
        messages: [
          {
            id: 'u443_f1',
            senderId: 'unknown443',
            text: '[CẢNH BÁO TÍN HIỆU BỊ CHẶN — ĐANG TRUYỀN TỆP KHẨN...]',
            timestamp: '21:44',
            isGlitch: true,
          },
          {
            id: 'u443_f2',
            senderId: 'unknown443',
            text: 'MÀY MỞ FILE ĐÊM 18/10 RỒI À?! TỤI NÓ VỪA BẮT ĐƯỢC TÍN HIỆU ĐỒNG BỘ ICLOUD CỦA MÁY SIX!',
            timestamp: '21:45',
            isGlitch: true,
          },
          {
            id: 'u443_f3',
            senderId: 'unknown443',
            text: 'Tao vừa liều mạng chui qua khe thông gió phía sau Kho 4 chụp vội tấm này cách đây ĐÚNG 3 PHÚT. Con bé VẪN CÒN THỞ — nhưng tụi nó đã kéo cửa sắt lại rồi!',
            timestamp: '21:45',
            image: './assets/clues/live_bracelet.jpg',
            imageCaption: 'LIVE_CAPTURE_#443.jpg — Chụp 3 phút trước (Vòng tay bạc ngôi sao dính máu + mẩu giấy)',
          },
          {
            id: 'u443_f4',
            senderId: 'unknown443',
            text: 'Nhìn kỹ chữ trên mẩu giấy nó viết vội bằng máu tay kìa: "BÂNG ĐỪNG TỚI — TỤI NÓ BIẾT ANH ĐANG GIỮ MÁY!"',
            timestamp: '21:46',
            isGlitch: true,
          },
        ],
        choices: [
          {
            id: 'u443_end_c1',
            label: 'Tao sẽ gọi Đại Úy Bốp Bốp tới Kho 4 ngay lập tức! Giữ an toàn cho Six!',
            tone: 'calm',
            nextNodeId: 'u443_finale_close',
          },
          {
            id: 'u443_end_c2',
            label: 'Kệ mẹ tụi nó! Tao đang chạy thẳng ra KCN Đông Xuyên ngay bây giờ!',
            tone: 'aggressive',
            nextNodeId: 'u443_finale_close',
          },
        ],
      },
      u443_finale_close: {
        id: 'u443_finale_close',
        triggerGlitch: true,
        isEndingTrigger: true,
        messages: [
          {
            id: 'u443_f5',
            senderId: 'unknown443',
            text: 'ĐỪNG TỚI KHO 4 MỘT MÌNH! Xe bán tải 72C-419.83 vừa nổ máy dời con bé đi nơi khác rồi — và có một chiếc xe đang chạy ngược về phía đường Bình Giã!',
            timestamp: '21:46',
            isGlitch: true,
          },
          {
            id: 'u443_f6',
            senderId: 'unknown443',
            text: 'Khóa cửa phòng lại, bảo vệ Giáp Phương Em. Tao phải cắt sóng ngay, có tiếng bước chân ngoài hành lang kho... Hẹn gặp lại ở Tập 2, Lai Bâng.',
            timestamp: '21:47',
            isGlitch: true,
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 2. HÀ VĂN TRUNG (ĐỒNG MINH CÔNG NGHỆ)
  // =========================================================================
  {
    id: 'minh_trung',
    phone: 'minh',
    title: 'Hà Văn Trung',
    subtitle: 'Lớp 12A1 • Bạn thân chí cốt',
    participantIds: ['minh', 'trung'],
    avatarId: 'trung',
    initialNodeId: 'trung_start',
    nodes: {
      trung_start: {
        id: 'trung_start',
        messages: [
          {
            id: 'tr_m1',
            senderId: 'trung',
            text: 'Bâng ơi mày về tới nhà chưa? Nãy tan học trời mưa to quá tao thấy mặt mày cắt không còn giọt máu lúc mở ngăn bàn, có chuyện gì thế?',
            timestamp: '20:14',
          },
        ],
        choices: [
          {
            id: 'tr_c1_a',
            label: 'Trung ơi tao nhặt được điện thoại của Six trong ngăn bàn kèm giấy đe dọa!',
            tone: 'calm',
            nextNodeId: 'trung_explain',
            trustDelta: { trung: 10 },
          },
          {
            id: 'tr_c1_b',
            label: 'Đừng nói ai nhé, tao cần mày giúp tra mật khẩu điện thoại của Six.',
            tone: 'deduction',
            nextNodeId: 'trung_explain',
            trustDelta: { trung: 5 },
          },
        ],
      },
      trung_explain: {
        id: 'trung_explain',
        messages: [
          {
            id: 'tr_m2',
            senderId: 'trung',
            text: 'CÁI GÌ CƠ?! Điện thoại của Six á?! Vãi chưởng thật sự, tao đã nghi vụ này không phải bỏ nhà đi bình thường rồi!',
            timestamp: '20:15',
          },
          {
            id: 'tr_m3',
            senderId: 'trung',
            text: 'Mà khoan, màn hình khóa đòi 6 số đúng không? Tao nhớ rõ lắm: hồi tháng 10 Six không phải đột nhiên chán mày đâu. Đúng tối 18/10 sau buổi đi quay ngoại cảnh CLB Truyền thông về là nó lạ hẳn, hôm sau cứ lấm lét nhìn ra cổng phụ 443!',
            timestamp: '20:16',
            clueId: 'clue_1810_shift',
          },
          {
            id: 'tr_m4',
            senderId: 'trung',
            text: 'Mày lướt lại tin nhắn cũ của mày với Six ngày 18/10 xem! Mở được máy rồi báo tao ngay, tao có tool đọc lại tọa độ GPS ngoại tuyến từ bộ nhớ cache đấy.',
            timestamp: '20:16',
          },
        ],
        waitForFlag: {
          flag: 'phone_unlocked',
          resumeNodeId: 'trung_after_unlock',
          hintBanner: 'Mở khóa Máy Six để nhờ Hà Văn Trung hỗ trợ kỹ thuật tiếp.',
        },
      },
      trung_after_unlock: {
        id: 'trung_after_unlock',
        messages: [
          {
            id: 'tr_m5',
            senderId: 'trung',
            text: 'Ngon lành! Mở được máy rồi à? Mày nhớ xem kỹ trang Nguyễn Huệ Confession với tin nhắn cũ trong máy Six nha.',
            timestamp: '20:30',
          },
          {
            id: 'tr_m6',
            senderId: 'trung',
            text: 'Hôm trước bài Confession #4439 chửi mày rõ ràng là người quen viết, tao có cãi nhau dưới comment đó. Soi kỹ cách gõ chữ xem trúng ai không!',
            timestamp: '20:31',
          },
        ],
        waitForFlag: {
          flag: 'note_secret_unlocked',
          resumeNodeId: 'trung_gps_ready',
          hintBanner: 'Tiếp tục điều tra Confession, Đặng Gia Huy và giải mã Ghi chú mật của Six.',
        },
      },
      trung_gps_ready: {
        id: 'trung_gps_ready',
        setFlags: ['map_unlocked'],
        triggerNotification: {
          phone: 'phuonganh',
          app: 'map',
          title: 'Đã khôi phục cache GPS!',
          body: 'Hà Văn Trung vừa khôi phục 4 điểm Ping GPS đêm 12/12 trong App Bản Đồ trên Máy Six.',
        },
        messages: [
          {
            id: 'tr_m7',
            senderId: 'trung',
            text: 'Bâng ơi tao vừa chạy script trích xuất bộ nhớ đệm định vị trên máy Six xong rồi! Dù bị tháo SIM, hệ điều hành vẫn kịp lưu 4 điểm Ping GPS đêm 12/12 từ cổng THPT Nguyễn Huệ ra hướng KCN Đông Xuyên!',
            timestamp: '21:18',
          },
          {
            id: 'tr_m8',
            senderId: 'trung',
            text: 'Mày mở App Ghi Âm nghe kỹ file dài 47 giây lúc 20:41, rồi đối chiếu tiếng môi trường với 3 khu vực khoanh vùng trên Bản Đồ Vũng Tàu nhé! Chú ý đừng vội tin ai — tao nghe đồn quanh khu Đông Xuyên dính tới xã hội đen thật đấy...',
            timestamp: '21:19',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 3. SIX (LỊCH SỬ CHAT CŨ — CHỨA MANH MỐI 18/10)
  // =========================================================================
  {
    id: 'minh_phuonganh_history',
    phone: 'minh',
    title: 'Six',
    subtitle: 'Không thể gửi tin nhắn • Đã chặn từ 21/10',
    participantIds: ['minh', 'phuonganh'],
    avatarId: 'phuonganh',
    staticMessages: [
      {
        id: 'pa_old_1',
        senderId: 'phuonganh',
        text: 'Bâng ơi nay tan học 5h đợi em ở cổng phụ 443 nha, mình đi ăn bánh khọt rồi ra Bãi Trước hóng gió!',
        timestamp: '17/10/2026 — 15:20',
      },
      {
        id: 'pa_old_2',
        senderId: 'minh',
        text: 'Ok công chúa, anh đứng sẵn gốc phượng đợi nhé.',
        timestamp: '17/10/2026 — 15:22',
      },
      {
        id: 'pa_old_3',
        senderId: 'phuonganh',
        text: 'Chiều nay em đi quay ngoại cảnh với CLB Truyền thông gần khu Đông Xuyên, khoảng 7h tối em về qua cổng phụ gặp anh nha.',
        timestamp: '18/10/2026 — 14:10',
      },
      {
        id: 'pa_old_4',
        senderId: 'phuonganh',
        text: 'BÂNG ƠI! ANH VỀ NHÀ NGAY ĐI! ĐỪNG RA CỔNG PHỤ NỮA! QUÊN CHUYỆN HỒI CHIỀU EM NÓI ĐI, LÀM ƠN ĐỪNG HỎI GÌ HẾT!',
        timestamp: '18/10/2026 — 19:22',
        clueId: 'clue_1810_shift',
      },
      {
        id: 'pa_old_5',
        senderId: 'minh',
        text: 'Ủa Six?! Em bị sao vậy? Có chuyện gì ở Đông Xuyên à? Sao anh gọi em không bắt máy?!',
        timestamp: '18/10/2026 — 19:24',
      },
      {
        id: 'pa_old_6',
        senderId: 'phuonganh',
        text: 'Mình chia tay đi Bâng. Em chán rồi. Đừng nhắn tin hay lại gần em ở trường nữa, phiền phức lắm.',
        timestamp: '21/10/2026 — 07:05',
      },
      {
        id: 'pa_old_7',
        senderId: 'system',
        text: 'Bạn không thể trả lời cuộc trò chuyện này.',
        timestamp: '21/10/2026 — 07:06',
      },
    ],
  },

  // =========================================================================
  // MÁY LAI BÂNG — 4. NGUYỄN LÊ HƯƠNG NHÀN (BẠN THÂN — RED HERRING)
  // =========================================================================
  {
    id: 'minh_nhan',
    phone: 'minh',
    title: 'Nguyễn Lê Hương Nhàn',
    subtitle: 'Lớp 12A3 • Bạn thân Six',
    participantIds: ['minh', 'nhan'],
    avatarId: 'nhan',
    unlockFlag: 'phone_unlocked',
    initialNodeId: 'nhan_start',
    nodes: {
      nhan_start: {
        id: 'nhan_start',
        messages: [
          {
            id: 'nh_m1',
            senderId: 'nhan',
            text: 'Lại là ông à Lai Bâng? Ông chưa làm khổ Six đủ sao mà còn mặt mũi nhắn tin cho tôi?',
            timestamp: '20:32',
          },
          {
            id: 'nh_m2',
            senderId: 'nhan',
            text: 'Tôi khai rõ với công an rồi: tối 12/12 lúc 20:00 tôi với Six còn ngồi nói chuyện ở quán trà sữa đối diện đường Bình Giã, nó bảo mệt mỏi vì bị ông bám đuôi nên muốn đi xa vài ngày. Giờ biến khỏi tin nhắn tôi đi!',
            timestamp: '20:33',
          },
        ],
        choices: [
          {
            id: 'nh_c1_a',
            label: 'Hương Nhàn bình tĩnh nghe tôi nói — Six không bỏ nhà đi, cô ấy đang gặp nguy hiểm thật sự!',
            tone: 'empathetic',
            nextNodeId: 'nhan_defensive',
            trustDelta: { nhan: 5 },
          },
          {
            id: 'nh_c1_b',
            label: 'Cô đang nói dối! Tối 12/12 cô không hề ngồi với Six lúc 20:00 đúng không?',
            tone: 'aggressive',
            nextNodeId: 'nhan_defensive',
            trustDelta: { nhan: -10 },
            suspicionDelta: { nhan: 5 },
          },
        ],
      },
      nhan_defensive: {
        id: 'nhan_defensive',
        messages: [
          {
            id: 'nh_m3',
            senderId: 'nhan',
            text: 'Nói nhảm cái gì thế? Bằng chứng đâu mà ông dám vu khống tôi nói dối? Nếu không có gì chứng minh thì đừng có làm phiền tôi nữa... !',
            timestamp: '20:34',
          },
        ],
        waitForFlag: {
          flag: 'deduction_confession_solved',
          resumeNodeId: 'nhan_confront',
          hintBanner: 'Cần bằng chứng vạch mặt Hương Nhàn: Ghim Confession #4439 + Tin nhắn Hương Nhàn trên máy Six rồi Nối dây đỏ trên Bảng Manh Mối!',
        },
      },
      nhan_confront: {
        id: 'nhan_confront',
        messages: [
          {
            id: 'nh_m4',
            senderId: 'system',
            text: 'Suy luận Bảng Manh Mối đã sẵn sàng — Bạn có thể vạch mặt chủ nhân bài Confession #4439.',
            timestamp: '20:40',
          },
        ],
        choices: [
          {
            id: 'nh_c2_deduct',
            label: '[VẠCH MẶT] "Trạm Gío" và dấu "... !" — Chính cô viết bài Confession #4439 vu khống tôi rồi thu hồi 4 tin nhắn tối 13/12 đúng không?!',
            tone: 'deduction',
            requiredFlag: 'deduction_confession_solved',
            nextNodeId: 'nhan_breakdown',
            suspicionDelta: { nhan: -20 },
          },
        ],
      },
      nhan_breakdown: {
        id: 'nhan_breakdown',
        setFlags: ['nhan_confessed'],
        triggerNotification: {
          phone: 'minh',
          app: 'messenger',
          title: 'Tin nhắn mới từ Đặng Gia Huy & Đại Úy Bốp Bốp',
          body: 'Manh mối mới về hẻm cổng phụ 443 đã mở khóa hai cuộc đối thoại quan trọng!',
        },
        messages: [
          {
            id: 'nh_m5',
            senderId: 'nhan',
            text: '...Làm sao... làm sao ông biết?! Ông đang giữ điện thoại của Six à?!',
            timestamp: '20:41',
          },
          {
            id: 'nh_m6',
            senderId: 'nhan',
            text: 'Được rồi!! Tôi nhận! Là tôi viết bài #4439 đấy! Hôm 10/12 tôi thấy nó lén chuyển mấy triệu cho một thằng đàn anh lạ mặt ở Trạm Gió mà giấu tôi, tôi vừa ghen tị vừa tức nên viết bài bóc phốt cho bõ ghét... Tôi thề tôi không ngờ nó mất tích thật!!',
            timestamp: '20:42',
          },
          {
            id: 'nh_m7',
            senderId: 'nhan',
            text: 'Vì sợ công an truy ra bài Confession nên tôi mới bịa chuyện gặp nó lúc 20:00! Sự thật là lúc 19:50 tối 12/12, lúc tôi đi ngang cổng phụ 443 Bùi Thiện Ngộ trú mưa, tôi thấy Six đang vội vã đi vào con hẻm tối bên hông trường — VÀ NGƯỜI GỌI NÓ RA ĐÓ MẶC ÁO KHOÁC CLB TRUYỀN THÔNG!',
            timestamp: '20:43',
          },
          {
            id: 'nh_m8',
            senderId: 'nhan',
            text: 'Bâng ơi tôi xin lỗi ông... Tôi hối hận lắm rồi. Ông đi hỏi Đặng Gia Huy đi! Cả tối đó chỉ có thằng Huy ở lại phòng CLB Truyền thông với Six thôi!',
            timestamp: '20:44',
          },
        ],
        choices: [
          {
            id: 'nh_c3_a',
            label: 'Cô tự giữ kín chuyện này đừng xóa thêm gì nữa. Tôi sẽ đi tìm Đặng Gia Huy ngay.',
            tone: 'calm',
            nextNodeId: 'nhan_end',
            trustDelta: { nhan: 15 },
          },
          {
            id: 'nh_c3_b',
            label: 'Cô biết bài Confession của cô suýt phá hỏng cuộc điều tra không?! Đừng cản đường tôi nữa.',
            tone: 'aggressive',
            nextNodeId: 'nhan_end',
            trustDelta: { nhan: -5 },
          },
        ],
      },
      nhan_end: {
        id: 'nhan_end',
        messages: [
          {
            id: 'nh_m9',
            senderId: 'nhan',
            text: 'Tôi biết lỗi rồi... Có bất cứ chuyện gì ở lớp 12A3 tôi sẽ báo ông ngay. Làm ơn tìm thấy Six bình an nhé Bâng.',
            timestamp: '20:45',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 5. ĐẶNG GIA HUY (HỘI TRƯỞNG CLB TRUYỀN THÔNG)
  // =========================================================================
  {
    id: 'minh_huy',
    phone: 'minh',
    title: 'Đặng Gia Huy',
    subtitle: 'Hội trưởng CLB Truyền thông • 12A2',
    participantIds: ['minh', 'huy'],
    avatarId: 'huy',
    unlockFlag: 'nhan_confessed',
    initialNodeId: 'huy_start',
    nodes: {
      huy_start: {
        id: 'huy_start',
        messages: [
          {
            id: 'hy_m1',
            senderId: 'huy',
            text: 'Chào Bâng. Nghe nói cậu vẫn đang tự tìm Six à? Có cần mình hỗ trợ gì không? Mấy hôm nay cả CLB Truyền thông ai cũng rối bời hết cả lên.',
            timestamp: '20:46',
          },
        ],
        choices: [
          {
            id: 'hy_c1_a',
            label: 'Huy cho mình hỏi thật: tối 12/12 từ 19:45 đến 20:00 cậu chính xác đang ở đâu?',
            tone: 'calm',
            nextNodeId: 'huy_send_alibi',
          },
          {
            id: 'hy_c1_b',
            label: 'Có nhân chứng thấy áo khoác CLB Truyền thông dẫn Six ra hẻm 443 lúc 19:50. Cậu giải thích sao?',
            tone: 'aggressive',
            nextNodeId: 'huy_send_alibi',
            suspicionDelta: { huy: 10 },
            trustDelta: { huy: -10 },
          },
        ],
      },
      huy_send_alibi: {
        id: 'huy_send_alibi',
        setFlags: ['huy_sent_alibi'],
        triggerNotification: {
          phone: 'minh',
          app: 'gallery',
          title: 'Đã lưu ảnh ngoại phạm của Đặng Gia Huy',
          body: 'Mở Thư viện Ảnh máy Lai Bâng, bật Đảo Sáng (Enhance) và soi kỹ hậu cảnh bức ảnh!',
        },
        messages: [
          {
            id: 'hy_m2',
            senderId: 'huy',
            text: 'Khoan đã Bâng, cậu nghi ngờ mình sao? Hơi quá rồi đấy! Lúc 19:55 mình vẫn đang ở tầng 3 khóa cửa phòng CLB Truyền thông dọn máy quay đây này.',
            timestamp: '20:47',
          },
          {
            id: 'hy_m3',
            senderId: 'huy',
            text: 'Mình còn chụp ảnh gửi vào nhóm ban quản trị CLB để báo đã tắt điện khóa cửa lúc 19:55 nè. Cậu xem đi rồi hãy kết tội người khác.',
            timestamp: '20:47',
            image: './assets/clues/huy_alibi_selfie.jpg',
            imageCaption: 'Ảnh ngoại phạm của Đặng Gia Huy (Ghi chú: 19:55 tối 12/12)',
          },
        ],
        waitForFlag: {
          flag: 'deduction_huy_solved',
          resumeNodeId: 'huy_confront',
          hintBanner: 'Nhận thêm CCTV từ Đại Úy Bốp Bốp → Soi Đảo Sáng cả 2 ảnh trong Thư viện Ảnh → Nối dây đỏ trên Bảng Manh Mối!',
        },
      },
      huy_confront: {
        id: 'huy_confront',
        messages: [
          {
            id: 'hy_m4',
            senderId: 'system',
            text: 'Bạn đã bóc trần đồng hồ máy in 18:55 và biển số bán tải 72C-419.83 tại hẻm 443!',
            timestamp: '20:58',
          },
        ],
        choices: [
          {
            id: 'hy_c2_deduct',
            label: '[BẮT THÓP] Đồng hồ máy in sau lưng cậu chỉ 18:55 chứ không phải 19:55! Còn 19:52 camera hẻm 443 quay rõ áo khoác CLB đứng cạnh chiếc bán tải đen 72C-419.83!',
            tone: 'deduction',
            requiredFlag: 'deduction_huy_solved',
            nextNodeId: 'huy_confession',
          },
        ],
      },
      huy_confession: {
        id: 'huy_confession',
        setFlags: ['huy_confessed'],
        triggerNotification: {
          phone: 'minh',
          app: 'messenger',
          title: 'Đầu mối mới: Vũ Mạnh Cường & Giáp Phương Em',
          body: 'Kiểm tra Ví Điện Tử trên máy Six và đối thoại với Vũ Mạnh Cường / Giáp Phương Em!',
        },
        messages: [
          {
            id: 'hy_m5',
            senderId: 'huy',
            text: '...',
            timestamp: '20:59',
          },
          {
            id: 'hy_m6',
            senderId: 'huy',
            text: 'Đừng... đừng báo Đại Úy Bốp Bốp ngay Bâng ơi! Tụi nó sẽ giết bố mình mất!!',
            timestamp: '21:00',
          },
          {
            id: 'hy_m7',
            senderId: 'huy',
            text: 'Bố mình dính nợ nặng lãi của băng thằng Vũ Mạnh Cường ngoài đường Bình Giã. Chiều 12/12 thằng Cường chặn mình ngoài ngã tư 30/4, nó dí dao bắt mình phải mở tủ sắt phòng CLB trộm thẻ nhớ của Six và nhắn dụ Six ra hẻm cổng phụ 443 lúc 19:50!',
            timestamp: '21:01',
          },
          {
            id: 'hy_m8',
            senderId: 'huy',
            text: 'Mình thề mình tưởng tụi nó chỉ đòi thẻ nhớ rồi thả nó đi!! Ai ngờ vừa bước vào hẻm 443, hai thằng trên chiếc bán tải 72C-419.83 nhảy xuống bịt miệng kéo Six lên xe luôn! Mình sợ quá nên sửa giờ bức ảnh chụp từ 18:55 để tự cứu thân...',
            timestamp: '21:02',
          },
          {
            id: 'hy_m9',
            senderId: 'huy',
            text: 'Mà trước khi bị kéo lên xe, Six hét to lắm — nó bảo nó đã ghi mật khẩu vào mấy lần chuyển khoản cho Vũ Mạnh Cường! Bâng ơi kiểm tra ví điện tử trong máy nó đi!',
            timestamp: '21:02',
          },
        ],
        choices: [
          {
            id: 'hy_c3_a',
            label: 'Cậu hèn hạ thật đấy Huy. Giữ im lặng và chuẩn bị ra làm nhân chứng khi công an gọi.',
            tone: 'aggressive',
            nextNodeId: 'huy_aftermath',
            trustDelta: { huy: -10 },
          },
          {
            id: 'hy_c3_b',
            label: 'Cậu bị ép nhưng giấu chuyện suốt 9 ngày suýt hại chết cô ấy. Nếu muốn chuộc lỗi thì nhớ kỹ xem bọn trên xe nói gì.',
            tone: 'calm',
            nextNodeId: 'huy_aftermath',
            trustDelta: { huy: 10 },
          },
        ],
      },
      huy_aftermath: {
        id: 'huy_aftermath',
        messages: [
          {
            id: 'hy_m10',
            senderId: 'huy',
            text: 'Mình chỉ kịp nghe thằng lái xe gào lên: "Chạy thẳng đường 30/4 ra hướng khu cảng!". Bâng ơi cẩn thận thằng Vũ Mạnh Cường, nó không phải học sinh bình thường đâu...',
            timestamp: '21:03',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 6. ĐẠI ÚY BỐP BỐP (CÔNG AN HÌNH SỰ P. RẠCH DỪA)
  // =========================================================================
  {
    id: 'minh_bopbop',
    phone: 'minh',
    title: 'Đại Úy Bốp Bốp',
    subtitle: 'Điều tra hình sự • P. Rạch Dừa, Vũng Tàu',
    participantIds: ['minh', 'bopbop'],
    avatarId: 'bopbop',
    unlockFlag: 'nhan_confessed',
    initialNodeId: 'bb_start',
    nodes: {
      bb_start: {
        id: 'bb_start',
        messages: [
          {
            id: 'bb_m1',
            senderId: 'bopbop',
            text: 'Lai Bâng à? Chú là Đại Úy Bốp Bốp phụ trách địa bàn Rạch Dừa. Gia đình Six có báo cậu đang tự ý hỏi cung bạn học khắp trường. Nhắc trước: đừng làm rối hiện trường điều tra.',
            timestamp: '20:48',
          },
        ],
        choices: [
          {
            id: 'bb_c1_a',
            label: 'Thưa chú, cháu có nhân chứng khẳng định 19:50 tối 12/12 Six bị dụ ra hẻm cổng phụ 443 Bùi Thiện Ngộ chứ không tự bỏ đi!',
            tone: 'calm',
            nextNodeId: 'bb_send_cctv',
            trustDelta: { bopbop: 15 },
          },
          {
            id: 'bb_c1_b',
            label: 'Chú chỉ xem mỗi camera cổng chính 19:42 nên mới kết luận bỏ nhà đi! Chú kiểm tra camera hẻm cổng phụ 443 chưa?',
            tone: 'aggressive',
            nextNodeId: 'bb_send_cctv',
            trustDelta: { bopbop: -5 },
            suspicionDelta: { bopbop: 5 },
          },
        ],
      },
      bb_send_cctv: {
        id: 'bb_send_cctv',
        setFlags: ['cctv_received'],
        triggerNotification: {
          phone: 'minh',
          app: 'gallery',
          title: 'Nhận ảnh trích xuất CCTV từ Đại Úy Bốp Bốp',
          body: 'Mở Thư viện Ảnh máy Lai Bâng → bật Đảo Sáng (Enhance) soi biển số xe bán tải đen!',
        },
        messages: [
          {
            id: 'bb_m2',
            senderId: 'bopbop',
            text: 'Chú thích kiểu thẳng thắn bốp bốp như thế. Đúng là lúc 19:52 camera góc hẻm 443 Bùi Thiện Ngộ có bắt được một chiếc bán tải đen dừng bất thường, nhưng mưa mù quá nên bộ phận kỹ thuật đang lọc biển số.',
            timestamp: '20:49',
          },
          {
            id: 'bb_m3',
            senderId: 'bopbop',
            text: 'Chú gửi cậu xem một khung hình cắt để cậu nhận diện xem bóng áo khoác đứng cạnh xe có phải đồng phục trường Nguyễn Huệ không. Đọc được gì báo ngay cho chú!',
            timestamp: '20:50',
            image: './assets/clues/cctv_gate443.jpg',
            imageCaption: 'CCTV CAM-04 — Hẻm 443 Bùi Thiện Ngộ (12/12/2026 — 19:52:14)',
          },
        ],
        waitForFlag: {
          flag: 'gps_kho4_confirmed',
          resumeNodeId: 'bb_kho4_warning',
          hintBanner: 'Tiếp tục giải mã CCTV, sao kê Vũ Mạnh Cường, ghi âm 00:47 và khoanh vùng GPS để báo cáo Đại Úy Bốp Bốp.',
        },
      },
      bb_kho4_warning: {
        id: 'bb_kho4_warning',
        messages: [
          {
            id: 'bb_m4',
            senderId: 'bopbop',
            text: 'KHOAN ĐÃ BÂNG! Cậu vừa báo Cụm Kho Lạnh Số 4 ven Sông Dinh (KCN Đông Xuyên) kèm biển số 72C-419.83 à?!',
            timestamp: '21:34',
          },
          {
            id: 'bb_m5',
            senderId: 'bopbop',
            text: 'Chú nói nghiêm túc với cậu: khu Kho số 4 đó ĐẶC BIỆT NGUY HIỂM. Hai tháng trước đúng ngày 18/10, có một vụ báo mất tích của cựu kế toán Trần Hải Đăng ngay tại dãy kho ven sông Dinh nhưng hiện trường bị tẩy sạch không còn dấu vết.',
            timestamp: '21:35',
          },
          {
            id: 'bb_m6',
            senderId: 'bopbop',
            text: 'Chú đang xin lệnh khám xét khẩn cấp ngay đêm nay và tra cứu hồ sơ đăng kiểm xe 72C-419.83. Nếu máy Six còn tệp bằng chứng nào trong thư mục Đã Xóa thì giải mã gửi chú ngay — TUYỆT ĐỐI KHÔNG TỰ Ý ĐẾN KHO 4!',
            timestamp: '21:36',
          },
        ],
        choices: [
          {
            id: 'bb_c2_a',
            label: 'Cháu rõ rồi thưa Đại Úy! Cháu đang nối dữ liệu cuối cùng để giải mã thư mục Đã Xóa gửi ngay cho chú.',
            tone: 'calm',
            nextNodeId: 'bb_trust_boost',
            trustDelta: { bopbop: 15 },
          },
          {
            id: 'bb_c2_b',
            label: 'Cấp trên của chú mất 2 tháng không phá nổi vụ 18/10, cháu làm sao chờ được khi Six đang trong tay chúng?!',
            tone: 'aggressive',
            nextNodeId: 'bb_trust_low',
            trustDelta: { bopbop: -10 },
          },
        ],
      },
      bb_trust_boost: {
        id: 'bb_trust_boost',
        messages: [
          {
            id: 'bb_m7a',
            senderId: 'bopbop',
            text: 'Tốt! Giữ bình tĩnh là cách duy nhất cứu được con bé. Chú sẽ gửi riêng cho cậu kết quả tra cứu chủ xe 72C-419.83 ngay khi có — nhưng giữ kín miệng đấy, nội bộ vụ này phức tạp hơn cậu tưởng.',
            timestamp: '21:37',
          },
        ],
      },
      bb_trust_low: {
        id: 'bb_trust_low',
        messages: [
          {
            id: 'bb_m7b',
            senderId: 'bopbop',
            text: 'Cậu còn là học sinh cấp 3, bọn nó có hung khí thật chứ không phải đánh nhau cổng trường! Ở yên trong nhà, mở xong tệp ảnh thì gửi qua đây.',
            timestamp: '21:37',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 7. GIÁP PHƯƠNG EM (EM GÁI SIX — QUYẾT ĐỊNH SECRET ENDING)
  // =========================================================================
  {
    id: 'minh_phuongem',
    phone: 'minh',
    title: 'Giáp Phương Em',
    subtitle: 'Lớp 10 • Em gái Six',
    participantIds: ['minh', 'phuongem'],
    avatarId: 'phuongem',
    unlockFlag: 'huy_confessed',
    initialNodeId: 'pe_start',
    nodes: {
      pe_start: {
        id: 'pe_start',
        messages: [
          {
            id: 'pe_m1',
            senderId: 'phuongem',
            text: 'Anh Bâng... có thật là anh đang tìm chị em không? Mấy bữa nay trên trường tụi nó đồn bài Confession chửi anh ghê lắm, em sợ lắm anh ơi, mẹ em khóc tới nhập viện luôn rồi...',
            timestamp: '21:05',
          },
        ],
        choices: [
          {
            id: 'pe_c1_a',
            label: 'Phương Em đừng sợ, anh thề sẽ tìm chị về. Bài Confession đó đã bị vạch trần là bịa đặt rồi. Ở nhà gần đây chị có biểu hiện gì lạ không em?',
            tone: 'empathetic',
            nextNodeId: 'pe_open_up',
            trustDelta: { phuongem: 25 },
          },
          {
            id: 'pe_c1_b',
            label: 'Em bình tĩnh trả lời nhanh cho anh: chị em có để lại mật khẩu hay vật gì ở nhà không?',
            tone: 'aggressive',
            nextNodeId: 'pe_guarded',
            trustDelta: { phuongem: -5 },
          },
        ],
      },
      pe_open_up: {
        id: 'pe_open_up',
        setFlags: ['pe_told_bracelet'],
        messages: [
          {
            id: 'pe_m2a',
            senderId: 'phuongem',
            text: 'Em biết ngay chị không bao giờ bỏ đi mà!! Từ giữa tháng 10 tới giờ, đêm nào chị cũng khóa trái cửa phòng rồi thức trắng. Có lần em thấy chị ôm chiếc vòng tay bạc hình ngôi sao anh tặng mà khóc nức nở...',
            timestamp: '21:06',
          },
          {
            id: 'pe_m3a',
            senderId: 'phuongem',
            text: 'Chị bảo chị không bao giờ tự tháo chiếc vòng tay bạc ngôi sao đó ra đâu. Với lại chị từng dặn em: nếu sau này chị đi đâu lâu mà không về, nhớ nhắc anh Bâng xem kỹ số cổng mới đường Bùi Thiện Ngộ của trường...',
            timestamp: '21:07',
          },
          {
            id: 'pe_m4a',
            senderId: 'phuongem',
            text: 'Cảm ơn anh Bâng đã không bỏ mặc chị em... Nếu có chuyện gì lạ quanh nhà, em sẽ nhắn anh liền!',
            timestamp: '21:08',
          },
        ],
      },
      pe_guarded: {
        id: 'pe_guarded',
        setFlags: ['pe_told_bracelet'],
        messages: [
          {
            id: 'pe_m2b',
            senderId: 'phuongem',
            text: 'Anh làm gì mà gắt với em vậy... Em cũng đang hoảng muốn chết đây này. Chị không để lại mật khẩu gì đâu, chỉ có dạo gần đây hay thức đêm khóa cửa, còn chiếc vòng tay bạc ngôi sao anh tặng thì chị đeo suốt không tháo bao giờ.',
            timestamp: '21:06',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 8. VŨ MẠNH CƯỜNG (ĐÀN ANH NGUY HIỂM — ĐE DỌA TRỰC TIẾP)
  // =========================================================================
  {
    id: 'minh_cuong',
    phone: 'minh',
    title: 'Vũ Mạnh Cường',
    subtitle: 'Bình Giã – Rạch Dừa • Cảnh báo nguy hiểm',
    participantIds: ['minh', 'cuong'],
    avatarId: 'cuong',
    unlockFlag: 'huy_confessed',
    initialNodeId: 'cuong_start',
    nodes: {
      cuong_start: {
        id: 'cuong_start',
        messages: [
          {
            id: 'cg_m1',
            senderId: 'cuong',
            text: 'Nhóc Lai Bâng 12A1 Nguyễn Huệ đúng không? Thằng Huy vừa gọi tao khóc lóc bảo mày đang chĩa mũi vào chuyện người lớn à?',
            timestamp: '21:07',
          },
        ],
        choices: [
          {
            id: 'cg_c1_a',
            label: 'Ông đã nhận 11,5 triệu của Six rồi còn lái chiếc bán tải 72C-419.83 bắt cóc cô ấy! Cô ấy đang ở đâu?!',
            tone: 'aggressive',
            nextNodeId: 'cuong_threat',
            suspicionDelta: { cuong: 15 },
          },
          {
            id: 'cg_c1_b',
            label: 'Ông chỉ là người trung gian nhận lệnh thôi đúng không Vũ Mạnh Cường? Ai là người đứng sau vụ 18/10?',
            tone: 'deduction',
            nextNodeId: 'cuong_threat',
            suspicionDelta: { cuong: 10 },
          },
        ],
      },
      cuong_threat: {
        id: 'cuong_threat',
        setFlags: ['cuong_threatened'],
        triggerGlitch: true,
        messages: [
          {
            id: 'cg_m2',
            senderId: 'cuong',
            text: 'Mồm mép khá lắm nhóc con. Nhưng mày chưa hiểu mày đang đụng vào ai ở khu Đông Xuyên này đâu.',
            timestamp: '21:08',
          },
          {
            id: 'cg_m3',
            senderId: 'cuong',
            text: 'Con bé đó tự chuốc họa khi chõ ống kính vào chuyện không nên quay. Tao chỉ nhắc một lần duy nhất: ĐỐT CÁI ĐIỆN THOẠI NÓ ĐI VÀ CÂM MỒM LẠI. Con đường từ nhà mày tới cổng 977 Bình Giã tối đèn lắm đấy.',
            timestamp: '21:09',
          },
          {
            id: 'cg_m4',
            senderId: 'system',
            text: 'Vũ Mạnh Cường đã chặn tin nhắn từ bạn.',
            timestamp: '21:09',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY SIX — LỊCH SỬ CHAT TĨNH (SOI MANH MỐI NGẦM!)
  // =========================================================================
  {
    id: 'pa_nhan_chat',
    phone: 'phuonganh',
    title: 'Nguyễn Lê Hương Nhàn',
    subtitle: 'Lớp 12A3 • Bạn thân',
    participantIds: ['phuonganh', 'nhan'],
    avatarId: 'nhan',
    staticMessages: [
      {
        id: 'pan_1',
        senderId: 'nhan',
        text: 'Six ơi chiều tan học ra quán Trạm Gío uống trà sữa với tao đi, dạo này mày tránh mặt tao suốt thế... !',
        timestamp: '10/12/2026 — 16:40',
        clueId: 'clue_nhan_typing',
      },
      {
        id: 'pan_2',
        senderId: 'phuonganh',
        text: 'Xin lỗi Nhàn nha, tối nay tao có việc bận gia đình thật sự, để hôm tổng duyệt xong tao bù nhé.',
        timestamp: '10/12/2026 — 17:02',
      },
      {
        id: 'pan_3',
        senderId: 'nhan',
        text: 'Việc gia đình gì mà lúc 8h tối tao đi ngang Trạm Gío thấy mày ngồi một mình bấm chuyển tiền lia lịa mặt tái mét thế... ! Đừng tưởng tao không thấy, mày giấu bạn thân kiểu đó đấy à... !',
        timestamp: '10/12/2026 — 20:35',
        clueId: 'clue_nhan_typing',
      },
      {
        id: 'pan_4',
        senderId: 'phuonganh',
        text: 'Nhàn đừng nói với ai chuyện này được không? Làm ơn đấy, càng ít người biết càng an toàn cho mày...',
        timestamp: '10/12/2026 — 20:41',
      },
      {
        id: 'pan_5',
        senderId: 'nhan',
        text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]',
        timestamp: '13/12/2026 — 21:02',
        isDeleted: true,
      },
      {
        id: 'pan_6',
        senderId: 'nhan',
        text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]',
        timestamp: '13/12/2026 — 21:04',
        isDeleted: true,
      },
      {
        id: 'pan_7',
        senderId: 'nhan',
        text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]',
        timestamp: '13/12/2026 — 21:11',
        isDeleted: true,
      },
      {
        id: 'pan_8',
        senderId: 'nhan',
        text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]',
        timestamp: '13/12/2026 — 21:15',
        isDeleted: true,
      },
    ],
  },
  {
    id: 'pa_huy_chat',
    phone: 'phuonganh',
    title: 'Đặng Gia Huy',
    subtitle: 'Hội trưởng CLB Truyền thông',
    participantIds: ['phuonganh', 'huy'],
    avatarId: 'huy',
    staticMessages: [
      {
        id: 'pah_1',
        senderId: 'phuonganh',
        text: 'Huy ơi chiếc thẻ nhớ 64GB màu đen trong tủ sắt phòng CLB đâu rồi?! Nãy 19:25 em lên kiểm tra không thấy đâu cả!',
        timestamp: '12/12/2026 — 19:31',
      },
      {
        id: 'pah_2',
        senderId: 'huy',
        text: 'À lúc chiều anh lấy xuống copy file lễ tổng duyệt, nãy để quên dưới cốp xe ngoài hẻm cổng phụ 443 Bùi Thiện Ngộ rồi. Em đi ra đầu hẻm đứng chờ 5 phút anh đem ra trả ngay cho, trời mưa đừng đi xa.',
        timestamp: '12/12/2026 — 19:35',
      },
      {
        id: 'pah_3',
        senderId: 'phuonganh',
        text: 'Sao anh không đem thẳng lên phòng CLB? Ngoài hẻm tối lắm...',
        timestamp: '12/12/2026 — 19:37',
      },
      {
        id: 'pah_4',
        senderId: 'huy',
        text: 'Bác bảo vệ sắp khóa cổng chính rồi em ơi, ra nhanh đi không anh bị kẹt ở ngoài đó!',
        timestamp: '12/12/2026 — 19:39',
      },
    ],
  },
  {
    id: 'pa_cuong_chat',
    phone: 'phuonganh',
    title: 'Vũ Mạnh Cường',
    subtitle: 'Số lạ • Không lưu danh bạ',
    participantIds: ['phuonganh', 'cuong'],
    avatarId: 'cuong',
    staticMessages: [
      {
        id: 'pac_1',
        senderId: 'cuong',
        text: 'Nhận đủ 4 triệu đợt cuối rồi. Nhưng sếp tao đổi ý: tiền không mua được sự im lặng. Tối thứ Bảy này giao bản gốc thẻ nhớ đêm 18/10, nếu không thằng Lai Bâng với con em lớp 10 của mày đừng hòng đi học yên ổn.',
        timestamp: '06/12/2026 — 22:15',
      },
      {
        id: 'pac_2',
        senderId: 'phuonganh',
        text: 'Tôi đã xóa sạch rồi, tôi không có ý định báo ai cả! Làm ơn tha cho gia đình tôi và Bâng đi!',
        timestamp: '06/12/2026 — 22:19',
      },
      {
        id: 'pac_3',
        senderId: 'cuong',
        text: 'Đừng diễn kịch với tao. Tụi tao biết mày còn giữ thẻ nhớ ở trường Nguyễn Huệ.',
        timestamp: '06/12/2026 — 22:22',
      },
    ],
  },
  {
    id: 'pa_phuongem_chat',
    phone: 'phuonganh',
    title: 'Em Gái (Phương Em)',
    subtitle: 'Gia đình • Nhà gần Chợ Rạch Dừa',
    participantIds: ['phuonganh', 'phuongem'],
    avatarId: 'phuongem',
    staticMessages: [
      {
        id: 'pape_1',
        senderId: 'phuongem',
        text: 'Chị hai ơi nay tổng duyệt mấy giờ chị về? Mẹ nấu canh chua cá đối rồi nè.',
        timestamp: '12/12/2026 — 18:10',
      },
      {
        id: 'pape_2',
        senderId: 'phuonganh',
        text: 'Chị sắp xong rồi, tầm 8h hơn chị mua trà sữa về cho bé nha. Nhớ khóa cửa cổng cẩn thận đừng ra ngoài trời mưa.',
        timestamp: '12/12/2026 — 18:14',
      },
      {
        id: 'pape_3',
        senderId: 'phuongem',
        text: 'Chị ơi 9h30 rồi sao chị chưa về? Em gọi thuê bao rồi chị ơi!!',
        timestamp: '12/12/2026 — 21:32',
      },
    ],
  },
];
