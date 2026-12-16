import { ChatThreadDefinition } from '../../../types/game';

/**
 * Kịch bản Messenger Tập 1 v2.0 — Đại tu theo nhịp thật của An Elmwood Trail:
 * - Tin nhắn cực ngắn (3-15 chữ/bong bóng), nhịp thở tự nhiên chuẩn GenZ Vũng Tàu.
 * - KHÔNG gắn nút [Ghim] lộ liễu chỉ chỗ manh mối.
 * - Thêm 2 Nhóm Chat sống động (Khối 12 Nguyễn Huệ & CLB Truyền Thông NH).
 * - Đấu trí nhiều vòng, có câu hỏi bẫy + tự gõ bằng chứng (18:55, 72C-419.83) + màn Đèn pin phòng CLB!
 */
export const EP1_THREADS: ChatThreadDefinition[] = [
  // =========================================================================
  // MÁY LAI BÂNG — 1. KHÔNG_TÊN // #443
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
        setFlags: ['intro_chat_started', 'game_started_intro'],
        unlockClueIds: ['clue_package_note'],
        messages: [
          { id: 'u443_m1', senderId: 'unknown443', text: 'Sạc lên pin rồi à?', timestamp: '20:11' },
          { id: 'u443_m2', senderId: 'unknown443', text: 'Lai Bâng.', timestamp: '20:11' },
          {
            id: 'u443_m3',
            senderId: 'unknown443',
            text: 'Nhìn kỹ góc trên màn hình máy con bé Six đi.',
            timestamp: '20:11',
          },
          {
            id: 'u443_m4',
            senderId: 'unknown443',
            text: 'Vết nứt đó không phải rớt ở sân trường Nguyễn Huệ đâu.',
            timestamp: '20:12',
          },
          {
            id: 'u443_m5',
            senderId: 'unknown443',
            text: 'Tối 12/12, nó không bỏ nhà đi. Nó bị kéo lên xe ngay sát hẻm cổng phụ 443.',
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
            label: 'Tại sao mày bỏ máy của Six vô ngăn bàn tao chứ không nộp công an?',
            tone: 'calm',
            nextNodeId: 'u443_reply_calm',
            trustDelta: { unknown443: 5 },
          },
        ],
      },
      u443_reply_angry: {
        id: 'u443_reply_angry',
        messages: [
          { id: 'u443_m6a', senderId: 'unknown443', text: 'Bình tĩnh đi nhóc.', timestamp: '20:12' },
          {
            id: 'u443_m7a',
            senderId: 'unknown443',
            text: 'Tao mà là tụi bắt cóc thì cái máy này nằm dưới đáy Sông Dinh rồi.',
            timestamp: '20:13',
          },
          {
            id: 'u443_m8a',
            senderId: 'unknown443',
            text: 'Trong máy nó có thứ tụi tao không mở được vì dính mật mã của hai đứa mày.',
            timestamp: '20:13',
          },
        ],
        nextNodeId: 'u443_wait_unlock',
      },
      u443_reply_calm: {
        id: 'u443_reply_calm',
        messages: [
          { id: 'u443_m6b', senderId: 'unknown443', text: 'Khá đấy.', timestamp: '20:12' },
          {
            id: 'u443_m7b',
            senderId: 'unknown443',
            text: 'Nộp công an thì máy vô kho niêm phong cả tháng. Lúc đó con bé chắc không còn thở nữa.',
            timestamp: '20:13',
          },
          {
            id: 'u443_m8b',
            senderId: 'unknown443',
            text: 'Chỉ có mày mới đoán nổi 6 số khóa máy nó.',
            timestamp: '20:13',
          },
        ],
        nextNodeId: 'u443_wait_unlock',
      },
      u443_wait_unlock: {
        id: 'u443_wait_unlock',
        messages: [
          {
            id: 'u443_m9',
            senderId: 'unknown443',
            text: 'Đừng nhập ngày nó nhắn chia tay. Nhớ lại xem chuyện gì xảy ra ngay trước đó.',
            timestamp: '20:14',
          },
          {
            id: 'u443_m10',
            senderId: 'unknown443',
            text: 'À, nhắc trước một câu: ở trường Nguyễn Huệ lúc này đừng tin ai hết. Kể cả bạn thân nó.',
            timestamp: '20:14',
          },
        ],
        waitForFlag: {
          flag: 'phone_unlocked',
          resumeNodeId: 'u443_after_unlock',
        },
      },
      u443_after_unlock: {
        id: 'u443_after_unlock',
        messages: [
          { id: 'u443_m11', senderId: 'unknown443', text: '181026.', timestamp: '20:28' },
          { id: 'u443_m12', senderId: 'unknown443', text: 'Tao biết ngay mày không quên tối 18/10 mà.', timestamp: '20:28' },
          {
            id: 'u443_m13',
            senderId: 'unknown443',
            text: 'Lục sạch máy nó đi. Từ tin nhắn, Confession, lịch sử gọi cho tới sao kê tiền.',
            timestamp: '20:29',
          },
          {
            id: 'u443_m14',
            senderId: 'unknown443',
            text: 'Bắt đầu từ bài Confession #4439 chửi mày đi — có đứa trong lớp 12A3 đang run bắn lên đấy.',
            timestamp: '20:29',
          },
        ],
        waitForFlag: {
          flag: 'deleted_folder_unlocked',
          resumeNodeId: 'u443_finale_shock',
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
            text: '[CẢNH BÁO: TÍN HIỆU ĐỒNG BỘ ICLOUD VỪA BỊ QUÉT]',
            timestamp: '21:44',
            isGlitch: true,
          },
          { id: 'u443_f2', senderId: 'unknown443', text: 'LAI BÂNG!!', timestamp: '21:45', isGlitch: true },
          {
            id: 'u443_f3',
            senderId: 'unknown443',
            text: 'Mày khôi phục tấm ảnh đêm 18/10 rồi đúng không?! Tụi nó nhận được cảnh báo rồi!',
            timestamp: '21:45',
            isGlitch: true,
          },
          {
            id: 'u443_f4',
            senderId: 'unknown443',
            text: 'Tao vừa chui khe tôn sau Kho 4 chụp vội đúng 3 phút trước. Con bé VẪN CÒN SỐNG — nhưng tụi nó phát hiện ra rồi!',
            timestamp: '21:45',
            image: './assets/clues/live_bracelet.jpg',
            imageCaption: 'LIVE_CAPTURE_#443.jpg — 3 phút trước',
          },
          {
            id: 'u443_f5',
            senderId: 'unknown443',
            text: 'Nhìn mẩu giấy bên cạnh chiếc vòng ngôi sao đi: "BÂNG ĐỪNG TỚI — TỤI NÓ BIẾT ANH ĐANG GIỮ MÁY!"',
            timestamp: '21:46',
            isGlitch: true,
          },
        ],
        choices: [
          {
            id: 'u443_end_c1',
            label: 'Tao báo Đại Úy Bốp Bốp tới Kho 4 ngay bây giờ! Giữ an toàn cho Six!',
            tone: 'calm',
            nextNodeId: 'u443_finale_close',
          },
          {
            id: 'u443_end_c2',
            label: 'Kệ mẹ tụi nó! Tao đang lấy xe chạy thẳng ra KCN Đông Xuyên!',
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
            id: 'u443_f6',
            senderId: 'unknown443',
            text: 'ĐỪNG TỚI KHO 4! Chiếc bán tải 72C-419.83 vừa chở con bé rời đi rồi!',
            timestamp: '21:46',
            isGlitch: true,
          },
          {
            id: 'u443_f7',
            senderId: 'unknown443',
            text: 'Còn một chiếc xe nữa đang chạy ngược về hướng đường Bình Giã!',
            timestamp: '21:47',
            isGlitch: true,
          },
          {
            id: 'u443_f8',
            senderId: 'unknown443',
            text: 'Khóa cửa lại, trông chừng Giáp Phương Em. Có tiếng đèn pin quét tới chỗ tao rồi... Hẹn Tập 2, Lai Bâng.',
            timestamp: '21:47',
            isGlitch: true,
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 2. NHÓM CHAT KHỐI 12 THPT NGUYỄN HUỆ (GROUP CHAT SỐNG ĐỘNG!)
  // =========================================================================
  {
    id: 'minh_group_12',
    phone: 'minh',
    title: 'Khối 12 THPT Nguyễn Huệ 🎓',
    subtitle: '48 thành viên • Đang xôn xao',
    participantIds: ['minh', 'trung', 'nhan', 'huy', 'phuongem'],
    avatarId: 'trung',
    isGroup: true,
    initialNodeId: 'grp_start',
    nodes: {
      grp_start: {
        id: 'grp_start',
        messages: [
          {
            id: 'g1',
            senderId: 'nhan',
            text: 'Mọi người đọc bài #4439 trên Nguyễn Huệ Confession chưa... !',
            timestamp: '20:05',
          },
          {
            id: 'g2',
            senderId: 'nhan',
            text: 'Tội Six ghê, chia tay rồi mà còn bị ai đó bám đuôi tới tận quán Trạm Gío xong chịu không nổi phải bỏ đi... !',
            timestamp: '20:06',
          },
          {
            id: 'g3',
            senderId: 'trung',
            text: 'Ê Hương Nhàn nói chuyện cho đàng hoàng nha? Mày có bằng chứng gì mà đá xoáy thằng Bâng giữa nhóm khối vậy?',
            timestamp: '20:07',
          },
          {
            id: 'g4',
            senderId: 'huy',
            text: 'Thôi hai đứa bình tĩnh đi, chuyện Six mất tích công an phường cũng đang hỏi thăm rồi. Đừng cãi nhau trong nhóm nữa.',
            timestamp: '20:08',
          },
          {
            id: 'g5',
            senderId: 'nhan',
            text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]',
            timestamp: '20:09',
            isDeleted: true,
          },
          {
            id: 'g6',
            senderId: 'trung',
            text: 'Ủa mắc gì thu hồi? Nãy mới gõ câu "tao còn giữ ảnh chụp màn hình chuyển tiền" xong sợ xóa lẹ vậy??',
            timestamp: '20:10',
          },
        ],
        choices: [
          {
            id: 'grp_c1',
            label: 'Tao không bám đuôi ai hết. Đứa nào viết bài #4439 thì cứ đợi đấy.',
            tone: 'aggressive',
            nextNodeId: 'grp_after_reply',
            trustDelta: { trung: 5, nhan: -5 },
          },
          {
            id: 'grp_c2',
            label: 'Mọi người tập trung tìm Six đi, cãi nhau không giải quyết được gì đâu.',
            tone: 'calm',
            nextNodeId: 'grp_after_reply',
            trustDelta: { huy: 5, phuongem: 5 },
          },
        ],
      },
      grp_after_reply: {
        id: 'grp_after_reply',
        messages: [
          {
            id: 'g7',
            senderId: 'huy',
            text: 'Đúng rồi đó Bâng. Tối 12/12 tao ở phòng CLB tới gần 8h tối còn không thấy Six quay lại lấy đồ, lo muốn chết đây này.',
            timestamp: '20:15',
          },
          {
            id: 'g8',
            senderId: 'nhan',
            text: 'Hứ, ai tật giật mình tự biết.',
            timestamp: '20:16',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 3. HÀ VĂN TRUNG
  // =========================================================================
  {
    id: 'minh_trung',
    phone: 'minh',
    title: 'Hà Văn Trung',
    subtitle: '12A1 • Bạn thân chí cốt',
    participantIds: ['minh', 'trung'],
    avatarId: 'trung',
    initialNodeId: 'trung_start',
    nodes: {
      trung_start: {
        id: 'trung_start',
        messages: [
          { id: 'tr_m1', senderId: 'trung', text: 'Ê Bâng về tới nhà chưa?', timestamp: '20:14' },
          {
            id: 'tr_m2',
            senderId: 'trung',
            text: 'Nãy tan học trời mưa to tao thấy mặt mày trắng bệch lúc móc ngăn bàn. Có chuyện gì thế?',
            timestamp: '20:14',
          },
        ],
        choices: [
          {
            id: 'tr_c1_a',
            label: 'Trung ơi tao nhặt được máy của Six trong ngăn bàn. Màn hình nứt, có giấy đe dọa.',
            tone: 'calm',
            nextNodeId: 'trung_explain',
            trustDelta: { trung: 10 },
          },
          {
            id: 'tr_c1_b',
            label: 'Im lặng đừng kể ai. Mày nhớ hồi tháng 10 ngày nào Six tự dưng đổi tính không?',
            tone: 'deduction',
            nextNodeId: 'trung_explain',
            trustDelta: { trung: 5 },
          },
        ],
      },
      trung_explain: {
        id: 'trung_explain',
        messages: [
          { id: 'tr_m3', senderId: 'trung', text: 'Vãi thật hả mày?! Máy Six á?!', timestamp: '20:15' },
          {
            id: 'tr_m4',
            senderId: 'trung',
            text: 'Tao nói rồi, vụ này éo phải bỏ nhà đi bình thường đâu!',
            timestamp: '20:15',
          },
          {
            id: 'tr_m5',
            senderId: 'trung',
            text: 'Mà nhắc vụ tháng 10... tao nhớ như in luôn. Đúng tối 18/10 sau hôm CLB đi quay ngoại cảnh về là mặt nó cứ như gặp ma.',
            timestamp: '20:16',
          },
          {
            id: 'tr_m6',
            senderId: 'trung',
            text: 'Mày lội lại tin nhắn cũ với nó coi thử xem. Mở được máy nó thì hú tao, tao có tool đọc lại cache GPS ngoại tuyến.',
            timestamp: '20:16',
          },
        ],
        waitForFlag: {
          flag: 'phone_unlocked',
          resumeNodeId: 'trung_after_unlock',
        },
      },
      trung_after_unlock: {
        id: 'trung_after_unlock',
        messages: [
          { id: 'tr_m7', senderId: 'trung', text: 'Mở được rồi hả?! Quá đỉnh!', timestamp: '20:30' },
          {
            id: 'tr_m8',
            senderId: 'trung',
            text: 'Nãy trong nhóm khối 12 tao thấy con Nhàn đáng nghi vãi. Nó vừa gõ câu gì đó xong xóa vội, mày soi thử tin nhắn của nó trong máy Six đi!',
            timestamp: '20:31',
          },
        ],
        waitForFlag: {
          flag: 'note_secret_unlocked',
          resumeNodeId: 'trung_gps_ready',
        },
      },
      trung_gps_ready: {
        id: 'trung_gps_ready',
        setFlags: ['map_unlocked'],
        triggerNotification: {
          phone: 'phuonganh',
          app: 'map',
          title: 'Hà Văn Trung vừa khôi phục cache GPS!',
          body: 'Dữ liệu định vị đêm 12/12 đã mở khóa trong Bản đồ GPS trên Máy Six.',
        },
        messages: [
          { id: 'tr_m9', senderId: 'trung', text: 'Bâng ơi XONG RỒI!!', timestamp: '21:18' },
          {
            id: 'tr_m10',
            senderId: 'trung',
            text: 'Tao rút được 4 điểm Ping GPS đêm 12/12 từ cache máy Six rồi! Mở Bản đồ GPS bên máy Six coi đi.',
            timestamp: '21:18',
          },
          {
            id: 'tr_m11',
            senderId: 'trung',
            text: 'Nó bị chở từ cổng phụ 443 chạy thẳng đường 30/4 ra hướng KCN Đông Xuyên rồi mất sóng luôn! Nghe kỹ file ghi âm 00:47 trong máy Six coi có tiếng động gì quanh đó không!',
            timestamp: '21:19',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 4. SIX (HỒI ỨC NGỌT NGÀO → VẾT NỨT 18/10 → CHIA TAY 21/10)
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
        id: 'pa_old_0a',
        senderId: 'phuonganh',
        text: 'Ê Bâng ơi tấm anh chụp em ở Bãi Trước đẹp xỉu luôn á, em cài làm hình nền liền nha 🥰',
        timestamp: '02/10/2026 — 19:05',
      },
      {
        id: 'pa_old_0b',
        senderId: 'minh',
        text: 'Mẫu xinh sẵn rồi chụp góc nào chả đẹp. Mà cái vòng bạc ngôi sao đeo vừa tay không?',
        timestamp: '02/10/2026 — 19:07',
      },
      {
        id: 'pa_old_0c',
        senderId: 'phuonganh',
        text: 'Vừa in! Em thề không bao giờ tháo ra luôn á, có đi đâu cũng mang theo.',
        timestamp: '02/10/2026 — 19:08',
      },
      {
        id: 'pa_old_1',
        senderId: 'phuonganh',
        text: 'Bâng ơi nay tan học 5h đợi em cổng phụ 443 nha, thèm bánh khọt quá trời!',
        timestamp: '17/10/2026 — 15:20',
      },
      {
        id: 'pa_old_2',
        senderId: 'minh',
        text: 'Ok công chúa, đứng sẵn gốc phượng đợi nè.',
        timestamp: '17/10/2026 — 15:22',
      },
      {
        id: 'pa_old_3',
        senderId: 'phuonganh',
        text: 'Chiều nay em đi quay ngoại cảnh với CLB gần khu Đông Xuyên, tầm 7h em về ngang cổng phụ gặp anh nha.',
        timestamp: '18/10/2026 — 14:10',
      },
      {
        id: 'pa_old_4',
        senderId: 'phuonganh',
        text: 'BÂNG ƠI!',
        timestamp: '18/10/2026 — 19:22',
      },
      {
        id: 'pa_old_4b',
        senderId: 'phuonganh',
        text: 'ANH VỀ NHÀ NGAY ĐI! ĐỪNG ĐỨNG Ở CỔNG PHỤ NỮA!',
        timestamp: '18/10/2026 — 19:22',
      },
      {
        id: 'pa_old_4c',
        senderId: 'phuonganh',
        text: 'Quên chuyện hồi chiều em hẹn đi. Làm ơn đừng hỏi gì hết.',
        timestamp: '18/10/2026 — 19:23',
      },
      {
        id: 'pa_old_5',
        senderId: 'minh',
        text: 'Ủa Six?! Em bị sao vậy? Ở Đông Xuyên có chuyện gì à? Sao anh gọi 3 cuộc em không bắt máy?!',
        timestamp: '18/10/2026 — 19:25',
      },
      {
        id: 'pa_old_6',
        senderId: 'phuonganh',
        text: 'Mình chia tay đi Bâng. Em chán rồi.',
        timestamp: '21/10/2026 — 07:05',
      },
      {
        id: 'pa_old_6b',
        senderId: 'phuonganh',
        text: 'Đừng nhắn tin hay lại gần em ở trường nữa. Phiền lắm.',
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
  // MÁY LAI BÂNG — 5. NGUYỄN LÊ HƯƠNG NHÀN (ĐẤU TRÍ 3 VÒNG CÓ CÂU BẪY!)
  // =========================================================================
  {
    id: 'minh_nhan',
    phone: 'minh',
    title: 'Nguyễn Lê Hương Nhàn',
    subtitle: '12A3 • Bạn thân Six',
    participantIds: ['minh', 'nhan'],
    avatarId: 'nhan',
    unlockFlag: 'phone_unlocked',
    initialNodeId: 'nhan_start',
    nodes: {
      nhan_start: {
        id: 'nhan_start',
        messages: [
          { id: 'nh_m1', senderId: 'nhan', text: 'Gì nữa đây Lai Bâng?', timestamp: '20:32' },
          {
            id: 'nh_m2',
            senderId: 'nhan',
            text: 'Chửi trong nhóm khối chưa đã hay sao còn nhắn riêng cho tôi?',
            timestamp: '20:32',
          },
          {
            id: 'nh_m3',
            senderId: 'nhan',
            text: 'Tôi khai với công an rồi: 20:00 tối 12/12 tôi với Six còn ngồi quán trà sữa. Nó bảo mệt vì bị ông làm phiền nên muốn đi xa vài bữa.',
            timestamp: '20:33',
          },
        ],
        choices: [
          {
            id: 'nh_c1_a',
            label: 'Cô thôi diễn đi Nhàn. Tôi biết chính cô viết bài Confession #4439 vu khống tôi.',
            tone: 'aggressive',
            nextNodeId: 'nhan_challenge_proof',
            trustDelta: { nhan: -5 },
          },
          {
            id: 'nh_c1_b',
            label: 'Nhàn à, Six đang gặp nguy hiểm thật sự. Cô nói thật đi, bài #4439 là do cô đăng đúng không?',
            tone: 'empathetic',
            nextNodeId: 'nhan_challenge_proof',
            trustDelta: { nhan: 5 },
          },
        ],
      },
      nhan_challenge_proof: {
        id: 'nhan_challenge_proof',
        messages: [
          { id: 'nh_m4', senderId: 'nhan', text: 'Haha bị điên à?', timestamp: '20:34' },
          {
            id: 'nh_m5',
            senderId: 'nhan',
            text: 'Ngon chỉ ra xem chi tiết NÀO trong bài #4439 chứng minh là tôi viết? Không nói được thì biến!',
            timestamp: '20:35',
          },
        ],
        choices: [
          {
            id: 'nh_trap_1',
            label: 'Vì cả lớp ai cũng biết cô ghét tôi từ hồi chia tay Six!',
            tone: 'calm',
            nextNodeId: 'nhan_trap_fail_1',
            trustDelta: { nhan: -5 },
          },
          {
            id: 'nh_trap_2',
            label: 'Vì bài đăng lúc 21:14 tối 13/12, giờ đó cô đang online Facebook!',
            tone: 'calm',
            nextNodeId: 'nhan_trap_fail_2',
            trustDelta: { nhan: -5 },
          },
          {
            id: 'nh_c2_deduct',
            label: 'Lỗi gõ sai chữ "Trạm Gío" và dấu "... !" — y hệt từng chữ cô nhắn cho Six tối 10/12!',
            tone: 'deduction',
            nextNodeId: 'nhan_round2_deny',
            setFlags: ['deduction_confession_solved'],
            unlockClueIds: ['clue_confession_4439', 'clue_nhan_typing'],
          },
        ],
      },
      nhan_trap_fail_1: {
        id: 'nhan_trap_fail_1',
        messages: [
          {
            id: 'nh_tf1',
            senderId: 'nhan',
            text: 'Suy diễn vớ vẩn! Ghét ông là viết Confession à? Không có bằng chứng rõ ràng từ bài viết thì im đi!',
            timestamp: '20:36',
          },
        ],
        nextNodeId: 'nhan_retry_prompt',
      },
      nhan_trap_fail_2: {
        id: 'nhan_trap_fail_2',
        messages: [
          {
            id: 'nh_tf2',
            senderId: 'nhan',
            text: '21h tối cả trường Nguyễn Huệ ai chả cầm điện thoại? Đọc kỹ lại bài #4439 với tin nhắn xem đi rồi hãy nói chuyện!',
            timestamp: '20:36',
          },
        ],
        nextNodeId: 'nhan_retry_prompt',
      },
      nhan_retry_prompt: {
        id: 'nhan_retry_prompt',
        messages: [
          { id: 'nh_rt', senderId: 'nhan', text: 'Nào, có bằng chứng thật không?', timestamp: '20:37' },
        ],
        choices: [
          {
            id: 'nh_c2_deduct_retry',
            label: 'Lỗi gõ sai chữ "Trạm Gío" và dấu "... !" — y hệt từng chữ cô nhắn cho Six tối 10/12!',
            tone: 'deduction',
            nextNodeId: 'nhan_round2_deny',
            setFlags: ['deduction_confession_solved'],
            unlockClueIds: ['clue_confession_4439', 'clue_nhan_typing'],
          },
          {
            id: 'nh_retry_wait',
            label: 'Đợi tôi kiểm tra lại bài Confession #4439 và tin nhắn máy Six đã.',
            tone: 'calm',
            nextNodeId: 'nhan_challenge_proof',
          },
        ],
      },
      nhan_round2_deny: {
        id: 'nhan_round2_deny',
        messages: [
          { id: 'nh_m6', senderId: 'nhan', text: '...Gì?', timestamp: '20:38' },
          {
            id: 'nh_m7',
            senderId: 'nhan',
            text: 'Ông lấy đâu ra tin nhắn riêng của tôi với Six?!',
            timestamp: '20:39',
          },
          {
            id: 'nh_m8',
            senderId: 'nhan',
            text: 'Khoan đã — gõ sai chính tả thì trùng hợp thôi! Đầy đứa bấm nhầm chữ Gío, mắc gì đổ cho tôi?!',
            timestamp: '20:39',
          },
        ],
        choices: [
          {
            id: 'nh_c3_killshot',
            label: 'Trùng hợp sao đúng khung 21:02–21:15 tối 13/12 cô lại thu hồi liên tiếp 4 tin nhắn trong máy Six ngay lúc bài #4439 lên sóng?!',
            tone: 'deduction',
            nextNodeId: 'nhan_breakdown',
            suspicionDelta: { nhan: -20 },
          },
          {
            id: 'nh_c3_soft',
            label: 'Nhàn ơi tôi biết cô vừa xóa 4 tin nhắn tối 13/12. Tôi không báo trường đâu, cô chỉ cần nói thật tối 12/12 cô thấy gì thôi!',
            tone: 'empathetic',
            nextNodeId: 'nhan_breakdown',
            trustDelta: { nhan: 15 },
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
          body: 'Đầu mối mới về tối 12/12 vừa mở ra 2 cuộc trò chuyện trên Máy Lai Bâng.',
        },
        messages: [
          { id: 'nh_m9', senderId: 'nhan', text: 'Thôi được rồi... đừng nói nữa...', timestamp: '20:41' },
          {
            id: 'nh_m10',
            senderId: 'nhan',
            text: 'Là tôi viết bài #4439 đấy! Hôm 10/12 tôi thấy nó lén chuyển mấy triệu cho thằng đàn anh lạ mặt ở Trạm Gió mà giấu tôi.',
            timestamp: '20:41',
          },
          {
            id: 'nh_m11',
            senderId: 'nhan',
            text: 'Tôi vừa ghen vừa tức nên viết bóc phốt cho bõ ghét. Tôi thề tôi không ngờ nó mất tích thật!!',
            timestamp: '20:42',
          },
          {
            id: 'nh_m12',
            senderId: 'nhan',
            text: 'Tôi cũng bịa chuyện ngồi với nó lúc 20:00 để khỏi bị hỏi tới. Sự thật là 19:50 tối 12/12 tôi trú mưa gần cổng phụ 443...',
            timestamp: '20:43',
          },
          {
            id: 'nh_m13',
            senderId: 'nhan',
            text: 'Tôi thấy Six đi vội vô con hẻm tối bên hông trường. Có một thằng mặc ÁO KHOÁC CLB TRUYỀN THÔNG đứng vẫy nó ở đầu hẻm!',
            timestamp: '20:43',
          },
          {
            id: 'nh_m14',
            senderId: 'nhan',
            text: 'Bâng ơi tôi xin lỗi ông... Đi hỏi Đặng Gia Huy đi! Cả tối đó chỉ có thằng Huy ở phòng CLB với Six thôi!',
            timestamp: '20:44',
          },
        ],
        choices: [
          {
            id: 'nh_c4_a',
            label: 'Cô giữ kín chuyện này đừng xóa thêm gì nữa. Tôi đi hỏi Đặng Gia Huy ngay.',
            tone: 'calm',
            nextNodeId: 'nhan_end',
            trustDelta: { nhan: 10 },
          },
          {
            id: 'nh_c4_b',
            label: 'Bài Confession của cô suýt phá nát vụ này rồi đấy. Biến khỏi mắt tôi đi.',
            tone: 'aggressive',
            nextNodeId: 'nhan_end',
            trustDelta: { nhan: -10 },
          },
        ],
      },
      nhan_end: {
        id: 'nhan_end',
        messages: [
          {
            id: 'nh_m15',
            senderId: 'nhan',
            text: 'Tôi hối hận lắm rồi... Làm ơn tìm được Six bình an nhé Bâng.',
            timestamp: '20:45',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 6. ĐẶNG GIA HUY (TỰ GÕ 18:55 + ĐỘT NHẬP PHÒNG CLB BẰNG ĐÈN PIN!)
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
          { id: 'hy_m1', senderId: 'huy', text: 'Ê Bâng.', timestamp: '20:46' },
          {
            id: 'hy_m2',
            senderId: 'huy',
            text: 'Nghe nói cậu vẫn tự đi hỏi khắp nơi vụ Six à? Có manh mối gì mới chưa, cần CLB phụ không?',
            timestamp: '20:46',
          },
        ],
        choices: [
          {
            id: 'hy_c1_a',
            label: 'Hỏi thật nhé Huy: tối 12/12 từ 19:45 tới 20:00 cậu chính xác ở đâu?',
            tone: 'calm',
            nextNodeId: 'huy_send_alibi',
          },
          {
            id: 'hy_c1_b',
            label: '19:50 tối 12/12 có người thấy áo khoác CLB Truyền thông dụ Six vào hẻm 443. Giải thích đi.',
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
          title: 'Đã lưu ảnh của Đặng Gia Huy',
          body: 'Ảnh vừa lưu vào Thư viện Ảnh trên Máy Lai Bâng.',
        },
        messages: [
          { id: 'hy_m3', senderId: 'huy', text: 'Khoan đã, cậu nghi tôi á? Hơi quá rồi đấy Bâng.', timestamp: '20:47' },
          {
            id: 'hy_m4',
            senderId: 'huy',
            text: '19:55 tối đó tôi vẫn ở tầng 3 khóa cửa phòng CLB dọn máy quay đây này.',
            timestamp: '20:47',
          },
          {
            id: 'hy_m5',
            senderId: 'huy',
            text: 'Tôi còn chụp ảnh gửi ban quản trị báo tắt điện lúc 19:55 nè. Nhìn cho kỹ đi rồi hãy kết tội!',
            timestamp: '20:47',
            image: './assets/clues/huy_alibi_selfie.jpg',
            imageCaption: 'Ảnh ngoại phạm của Đặng Gia Huy ("19:55")',
          },
        ],
        inputChallenge: {
          prompt: 'Soi kỹ ảnh trong Thư viện Ảnh (bật Đảo Sáng) — Nhập giờ THẬT hiển thị ở hậu cảnh bức ảnh:',
          placeholder: 'Ví dụ: 19:55',
          acceptedAnswers: ['18:55', '1855', '18h55'],
          wrongReplyText:
            'Đặng Gia Huy cười khẩy: "Nhìn nhầm rồi bạn ơi! Mở Thư viện Ảnh bật Đảo Sáng soi kỹ cái máy in sau lưng tôi xem có thấy gì lạ không đã!"',
          successPlayerText:
            'Đừng xạo nữa Huy! Màn hình máy in sau lưng cậu hiện rõ 18:55 chứ không phải 19:55!',
          nextNodeId: 'huy_excuse_printer',
          setFlags: ['hotspot_huy_clock'],
          unlockClueIds: ['clue_huy_clock'],
          suspicionDelta: { huy: 15 },
        },
      },
      huy_excuse_printer: {
        id: 'huy_excuse_printer',
        setFlags: ['huy_lied_about_printer'],
        messages: [
          { id: 'hy_e1', senderId: 'huy', text: '...', timestamp: '20:54' },
          { id: 'hy_e2', senderId: 'huy', text: 'Haha, tưởng gì to tát lắm.', timestamp: '20:55' },
          {
            id: 'hy_e3',
            senderId: 'huy',
            text: 'Cái đồng hồ máy in cũ trong phòng CLB bị chạy chậm đúng 1 tiếng từ tháng trước rồi Bâng ơi.',
            timestamp: '20:55',
          },
          {
            id: 'hy_e4',
            senderId: 'huy',
            text: 'Không tin cậu cứ lên thẳng phòng CLB tầng 3 mà tự kiểm tra. Tôi bận ôn bài rồi, khỏi nhắn nữa!',
            timestamp: '20:56',
          },
        ],
        waitForFlag: {
          flag: 'flashlight_scene_completed',
          resumeNodeId: 'huy_confront_final',
        },
      },
      huy_confront_final: {
        id: 'huy_confront_final',
        messages: [
          {
            id: 'hy_f1',
            senderId: 'system',
            text: 'Bạn vừa rời khỏi phòng CLB tầng 3 cùng 4 vật chứng không thể chối cãi.',
            timestamp: '21:11',
          },
        ],
        choices: [
          {
            id: 'hy_c2_deduct',
            label: '[ĐẬP BẰNG CHỨNG] Đồng hồ máy in chạy đúng từng giây! Tủ thẻ nhớ bị cạy còn kẹt chỉ áo cậu — và tôi vừa nhặt được giấy nợ 65 triệu với Vũ Mạnh Cường dưới gầm bàn!',
            tone: 'deduction',
            nextNodeId: 'huy_confession',
            setFlags: ['deduction_huy_solved'],
            suspicionDelta: { huy: 20, cuong: 15 },
          },
        ],
      },
      huy_confession: {
        id: 'huy_confession',
        setFlags: ['huy_confessed'],
        triggerNotification: {
          phone: 'minh',
          app: 'messenger',
          title: 'Tin nhắn mới: Giáp Phương Em & Vũ Mạnh Cường',
          body: 'Đầu mối mới đã kích hoạt 2 cuộc hội thoại quan trọng trên Máy Lai Bâng.',
        },
        messages: [
          { id: 'hy_m6', senderId: 'huy', text: 'CÁI GÌ?!', timestamp: '21:12' },
          { id: 'hy_m7', senderId: 'huy', text: 'Cậu lẻn vô phòng CLB thật à?! ĐỪNG ĐƯA TỜ GIẤY NỢ ĐÓ CHO ĐẠI ÚY BỐP BỐP!!', timestamp: '21:12' },
          {
            id: 'hy_m8',
            senderId: 'huy',
            text: 'Tụi nó sẽ giết bố tôi mất Bâng ơi...',
            timestamp: '21:13',
          },
          {
            id: 'hy_m9',
            senderId: 'huy',
            text: 'Chiều 12/12 thằng Vũ Mạnh Cường chặn tôi ngoài ngã tư 30/4. Nó dí dao bắt tôi cạy tủ lấy thẻ nhớ của Six rồi nhắn dụ Six ra hẻm 443 lúc 19:50.',
            timestamp: '21:13',
          },
          {
            id: 'hy_m10',
            senderId: 'huy',
            text: 'Tôi thề tôi tưởng tụi nó chỉ lấy thẻ nhớ rồi thả nó về! Ai ngờ vừa bước ra hẻm, hai thằng trên chiếc bán tải đen nhảy xuống bịt miệng kéo Six lên xe luôn!!',
            timestamp: '21:14',
          },
          {
            id: 'hy_m11',
            senderId: 'huy',
            text: 'Trước lúc cửa xe sập lại, Six hét lớn lắm — nó bảo nó đã giấu mật mã trong mấy lần chuyển khoản cho Vũ Mạnh Cường! Bâng kiểm tra ví điện tử trong máy nó đi!',
            timestamp: '21:14',
          },
        ],
        choices: [
          {
            id: 'hy_c3_a',
            label: 'Cậu im lặng 9 ngày suýt hại chết Six rồi đấy Huy. Chuẩn bị ra công an làm nhân chứng đi.',
            tone: 'aggressive',
            nextNodeId: 'huy_aftermath',
            trustDelta: { huy: -10 },
          },
          {
            id: 'hy_c3_b',
            label: 'Muốn chuộc lỗi thì nhớ kỹ xem bọn trên chiếc bán tải nói đi đâu.',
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
            id: 'hy_m12',
            senderId: 'huy',
            text: 'Thằng lái xe quát: "Chạy thẳng 30/4 ra hướng khu cảng!". Bâng cẩn thận thằng Cường, tụi nó có đồ thật đấy...',
            timestamp: '21:15',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 7. ĐẠI ÚY BỐP BỐP (TỰ GÕ BIỂN SỐ XE 72C-419.83!)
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
          { id: 'bb_m1', senderId: 'bopbop', text: 'Lai Bâng đúng không?', timestamp: '20:48' },
          {
            id: 'bb_m2',
            senderId: 'bopbop',
            text: 'Chú là Đại Úy Bốp Bốp bên địa bàn Rạch Dừa. Gia đình Six báo cậu đang đi hỏi lung tung khắp trường. Đừng làm rối hiện trường điều tra.',
            timestamp: '20:48',
          },
        ],
        choices: [
          {
            id: 'bb_c1_a',
            label: 'Thưa chú, cháu có nhân chứng thấy Six bị dụ ra hẻm cổng phụ 443 lúc 19:50 tối 12/12, không phải tự bỏ đi!',
            tone: 'calm',
            nextNodeId: 'bb_send_cctv',
            trustDelta: { bopbop: 15 },
          },
          {
            id: 'bb_c1_b',
            label: 'Công an chỉ xem mỗi camera cổng chính 19:42 thôi à? Chú kiểm tra camera hẻm 443 chưa?',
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
          title: 'Nhận ảnh CCTV hẻm 443 từ Đại Úy Bốp Bốp',
          body: 'Ảnh trích xuất CAM-04 đã lưu vào Thư viện Ảnh Máy Lai Bâng.',
        },
        messages: [
          {
            id: 'bb_m3',
            senderId: 'bopbop',
            text: 'Chú thích kiểu nói thẳng bốp bốp vậy đấy. 19:52 camera hẻm 443 có bắt được chiếc bán tải đen dừng sát vách trường.',
            timestamp: '20:49',
          },
          {
            id: 'bb_m4',
            senderId: 'bopbop',
            text: 'Nhưng trời mưa nhòe quá. Cậu soi thử tấm hình này xem có lọc ra nổi biển số chiếc bán tải đen không rồi nhắn lại chú!',
            timestamp: '20:50',
            image: './assets/clues/cctv_gate443.jpg',
            imageCaption: 'CCTV CAM-04 — Hẻm 443 Bùi Thiện Ngộ (19:52:14)',
          },
        ],
        inputChallenge: {
          prompt: 'Mở ảnh CCTV trong Thư viện Ảnh, bật Đảo Sáng và nhập chính xác biển số chiếc bán tải đen:',
          placeholder: 'Ví dụ: 72C-123.45',
          acceptedAnswers: ['72c-419.83', '72c41983', '72c-41983', '72c 419.83', '419.83', '41983'],
          wrongReplyText:
            'Đại Úy Bốp Bốp: "Chưa đúng biển số trong khung hình đâu Bâng. Mở Thư viện Ảnh bật Đảo Sáng phóng to đuôi chiếc bán tải đen nhìn lại đi!"',
          successPlayerText: 'Cháu lọc sáng đọc rõ rồi thưa chú: Biển số chiếc bán tải đen là 72C-419.83!',
          nextNodeId: 'bb_plate_confirmed',
          setFlags: ['hotspot_cctv_plate'],
          unlockClueIds: ['clue_cctv_plate'],
          trustDelta: { bopbop: 10 },
        },
      },
      bb_plate_confirmed: {
        id: 'bb_plate_confirmed',
        messages: [
          { id: 'bb_pc1', senderId: 'bopbop', text: '72C-419.83!! Chuẩn xác!', timestamp: '20:56' },
          {
            id: 'bb_pc2',
            senderId: 'bopbop',
            text: 'Chú cho người tra đăng kiểm ngay. Cậu có thể tự tra thử biển số này trên cổng đăng kiểm BR-VT xem ra công ty nào đứng tên.',
            timestamp: '20:57',
          },
        ],
        waitForFlag: {
          flag: 'gps_kho4_confirmed',
          resumeNodeId: 'bb_kho4_warning',
        },
      },
      bb_kho4_warning: {
        id: 'bb_kho4_warning',
        messages: [
          { id: 'bb_m5', senderId: 'bopbop', text: 'KHOAN ĐÃ BÂNG!', timestamp: '21:34' },
          {
            id: 'bb_m6',
            senderId: 'bopbop',
            text: 'Cậu vừa khoanh vùng Cụm Kho Lạnh Số 4 ven Sông Dinh à?!',
            timestamp: '21:34',
          },
          {
            id: 'bb_m7',
            senderId: 'bopbop',
            text: 'Chỗ đó CỰC KỲ NGUY HIỂM. Đúng tối 18/10 hai tháng trước, cựu kế toán Trần Hải Đăng mất tích ngay dãy kho đó — sáng ra nền xi măng bị tẩy sạch hóa chất!',
            timestamp: '21:35',
          },
          {
            id: 'bb_m8',
            senderId: 'bopbop',
            text: 'Chú đang xin lệnh phong tỏa cảng Đông Xuyên đêm nay. Khôi phục gấp tệp ảnh trong thư mục Đã Xóa gửi chú — TUYỆT ĐỐI KHÔNG TỰ Ý TỚI KHO 4!',
            timestamp: '21:36',
          },
        ],
        choices: [
          {
            id: 'bb_c2_a',
            label: 'Cháu rõ rồi thưa Đại Úy! Cháu đang mở thư mục Đã Xóa gửi ngay cho chú.',
            tone: 'calm',
            nextNodeId: 'bb_trust_boost',
            trustDelta: { bopbop: 15 },
          },
          {
            id: 'bb_c2_b',
            label: 'Công an mất 2 tháng không phá nổi vụ 18/10, làm sao cháu ngồi yên chờ được?!',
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
            id: 'bb_m9a',
            senderId: 'bopbop',
            text: 'Tốt! Giữ cái đầu lạnh mới cứu được con bé. Chú sẽ gửi riêng cho cậu tên kẻ đứng sau xe 72C-419.83 ngay khi có — nhưng giữ kín miệng đấy.',
            timestamp: '21:37',
          },
        ],
      },
      bb_trust_low: {
        id: 'bb_trust_low',
        messages: [
          {
            id: 'bb_m9b',
            senderId: 'bopbop',
            text: 'Bọn nó có hung khí thật chứ không phải đánh nhau cổng trường! Ở yên trong nhà, khôi phục xong ảnh gửi chú ngay.',
            timestamp: '21:37',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 8. GIÁP PHƯƠNG EM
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
          { id: 'pe_m1', senderId: 'phuongem', text: 'Anh Bâng ơi...', timestamp: '21:15' },
          {
            id: 'pe_m2',
            senderId: 'phuongem',
            text: 'Có thật là anh đang đi tìm chị Six không? Mẹ em khóc ngất nhập viện rồi, em sợ quá anh ơi...',
            timestamp: '21:15',
          },
        ],
        choices: [
          {
            id: 'pe_c1_a',
            label: 'Phương Em đừng sợ, anh thề sẽ đưa chị về. Bài Confession là bịa đặt hết rồi. Ở nhà dạo trước chị có gì lạ không em?',
            tone: 'empathetic',
            nextNodeId: 'pe_open_up',
            trustDelta: { phuongem: 25 },
          },
          {
            id: 'pe_c1_b',
            label: 'Bình tĩnh trả lời nhanh anh: chị em có để lại mật khẩu hay đồ gì trong phòng không?',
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
          { id: 'pe_m3a', senderId: 'phuongem', text: 'Em biết ngay chị không bao giờ bỏ nhà đi mà!!', timestamp: '21:16' },
          {
            id: 'pe_m4a',
            senderId: 'phuongem',
            text: 'Từ giữa tháng 10 tới giờ đêm nào chị cũng khóa trái cửa phòng thức trắng. Em thấy chị ôm chiếc vòng bạc ngôi sao anh tặng khóc suốt...',
            timestamp: '21:16',
          },
          {
            id: 'pe_m5a',
            senderId: 'phuongem',
            text: 'Chị từng dặn em: nếu sau này chị đi đâu lâu không về, nhớ nhắc anh Bâng coi kỹ số cổng mới đường Bùi Thiện Ngộ của trường...',
            timestamp: '21:17',
          },
          {
            id: 'pe_m6a',
            senderId: 'phuongem',
            text: 'Cảm ơn anh Bâng không bỏ mặc chị em. Quanh nhà có gì lạ em nhắn anh liền!',
            timestamp: '21:17',
          },
        ],
      },
      pe_guarded: {
        id: 'pe_guarded',
        setFlags: ['pe_told_bracelet'],
        messages: [
          {
            id: 'pe_m3b',
            senderId: 'phuongem',
            text: 'Anh làm gì mà gắt vậy... Chị không để lại mật khẩu đâu, chỉ dạo gần đây hay thức đêm khóa cửa, còn chiếc vòng bạc ngôi sao anh tặng chị đeo suốt không tháo bao giờ.',
            timestamp: '21:16',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY LAI BÂNG — 9. VŨ MẠNH CƯỜNG
  // =========================================================================
  {
    id: 'minh_cuong',
    phone: 'minh',
    title: 'Vũ Mạnh Cường',
    subtitle: 'Bình Giã – Rạch Dừa',
    participantIds: ['minh', 'cuong'],
    avatarId: 'cuong',
    unlockFlag: 'huy_confessed',
    initialNodeId: 'cuong_start',
    nodes: {
      cuong_start: {
        id: 'cuong_start',
        messages: [
          { id: 'cg_m1', senderId: 'cuong', text: 'Lai Bâng 12A1 Nguyễn Huệ đúng không?', timestamp: '21:16' },
          {
            id: 'cg_m2',
            senderId: 'cuong',
            text: 'Thằng Huy vừa gọi tao khóc lóc bảo mày mò được giấy nợ trong phòng CLB à?',
            timestamp: '21:17',
          },
        ],
        choices: [
          {
            id: 'cg_c1_a',
            label: 'Ông nhận 11,5 triệu của Six rồi còn lái xe 72C-419.83 bắt cóc cô ấy! Giấu cô ấy ở đâu?!',
            tone: 'aggressive',
            nextNodeId: 'cuong_threat',
            suspicionDelta: { cuong: 15 },
          },
          {
            id: 'cg_c1_b',
            label: 'Ông chỉ là tay sai chạy việc thôi đúng không Vũ Mạnh Cường? Ai đứng sau vụ 18/10?',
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
          { id: 'cg_m3', senderId: 'cuong', text: 'Mồm mép khá lắm nhóc con.', timestamp: '21:17' },
          {
            id: 'cg_m4',
            senderId: 'cuong',
            text: 'Đốt cái điện thoại của nó đi rồi câm mồm lại. Đường về nhà mày ngang Bình Giã tối đèn lắm đấy.',
            timestamp: '21:18',
          },
          {
            id: 'cg_m5',
            senderId: 'system',
            text: 'Vũ Mạnh Cường đã chặn tin nhắn từ bạn.',
            timestamp: '21:18',
          },
        ],
      },
    },
  },

  // =========================================================================
  // MÁY SIX — LỊCH SỬ CHAT TĨNH (KHÔNG CÓ NÚT GHIM LỘ LIỄU!)
  // =========================================================================
  {
    id: 'pa_group_clb',
    phone: 'phuonganh',
    title: 'CLB Truyền Thông NH 🎬',
    subtitle: '14 thành viên • Lịch sử lưu trữ',
    participantIds: ['phuonganh', 'huy', 'nhan'],
    avatarId: 'huy',
    isGroup: true,
    staticMessages: [
      {
        id: 'pclb_1',
        senderId: 'huy',
        text: 'Mọi người ơi 18:45 rồi, chuẩn bị gom chân máy ngoài rìa KCN Đông Xuyên về trường nha!',
        timestamp: '18/10/2026 — 18:45',
      },
      {
        id: 'pclb_2',
        senderId: 'nhan',
        text: 'Ủa Six đâu rồi? Nãy nó kêu đi tìm góc hoàng hôn phía mấy cái nhà kho cũ mà chưa thấy ra!',
        timestamp: '18/10/2026 — 18:48',
      },
      {
        id: 'pclb_3',
        senderId: 'huy',
        text: 'Gọi Six không nghe máy mấy đứa ơi, chắc hết pin hay chạy ra đường lớn trước rồi.',
        timestamp: '18/10/2026 — 18:50',
      },
      {
        id: 'pclb_4',
        senderId: 'phuonganh',
        text: 'tao về trước rồi. đừng gọi.',
        timestamp: '18/10/2026 — 18:52',
      },
      {
        id: 'pclb_5',
        senderId: 'huy',
        text: 'Tối tổng duyệt 12/12 mấy đứa lớp 10-11 cứ về sớm tránh mưa nhé, để một mình anh với Six dọn phòng CLB tầng 3 cho.',
        timestamp: '12/12/2026 — 18:25',
      },
    ],
  },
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
        text: 'Six ơi chiều tan học ra quán Trạm Gío uống trà sữa đi, dạo này tránh mặt tao suốt vậy... !',
        timestamp: '10/12/2026 — 16:40',
      },
      {
        id: 'pan_2',
        senderId: 'phuonganh',
        text: 'Xin lỗi Nhàn nha, tối nay tao bận việc gia đình thật sự, hôm tổng duyệt xong tao bù nhé.',
        timestamp: '10/12/2026 — 17:02',
      },
      {
        id: 'pan_3',
        senderId: 'nhan',
        text: 'Việc gia đình gì mà 8h tối tao đi ngang Trạm Gío thấy mày ngồi một mình bấm chuyển tiền lia lịa mặt tái mét thế... ! Giấu bạn thân kiểu đó đấy à... !',
        timestamp: '10/12/2026 — 20:35',
      },
      {
        id: 'pan_4',
        senderId: 'phuonganh',
        text: 'Nhàn đừng nói ai chuyện này được không? Làm ơn đấy, càng ít người biết càng an toàn cho mày...',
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
        text: 'Huy ơi chiếc thẻ nhớ 64GB màu đen trong tủ sắt phòng CLB đâu rồi?! Nãy 19:25 em kiểm tra không thấy đâu!',
        timestamp: '12/12/2026 — 19:31',
      },
      {
        id: 'pah_2',
        senderId: 'huy',
        text: 'À lúc chiều anh lấy copy file tổng duyệt, để quên dưới cốp xe ngoài hẻm cổng phụ 443 Bùi Thiện Ngộ rồi. Ra đầu hẻm đứng 5 phút anh đem ra trả ngay cho.',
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
        text: 'Bác bảo vệ sắp khóa cổng chính rồi em ơi, ra nhanh đi không anh kẹt ở ngoài!',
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
        text: 'Nhận đủ 4 triệu đợt cuối rồi. Nhưng sếp tao đổi ý: tiền không mua được sự im lặng.',
        timestamp: '06/12/2026 — 22:15',
      },
      {
        id: 'pac_1b',
        senderId: 'cuong',
        text: 'Tối thứ Bảy giao bản gốc thẻ nhớ đêm 18/10. Không thì thằng Lai Bâng với con em lớp 10 của mày khỏi đi học yên ổn.',
        timestamp: '06/12/2026 — 22:15',
      },
      {
        id: 'pac_2',
        senderId: 'phuonganh',
        text: 'Tôi xóa sạch rồi mà! Làm ơn tha cho gia đình tôi và Bâng đi!',
        timestamp: '06/12/2026 — 22:19',
      },
      {
        id: 'pac_3',
        senderId: 'cuong',
        text: 'Đừng diễn. Tụi tao biết mày giấu ở trường Nguyễn Huệ.',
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
        text: 'Chị sắp xong rồi, tầm 8h hơn chị mua trà sữa về cho bé nha. Nhớ khóa cửa cổng cẩn thận.',
        timestamp: '12/12/2026 — 18:14',
      },
      {
        id: 'pape_3',
        senderId: 'phuongem',
        text: 'Chị ơi 9h30 rồi sao chưa về? Em gọi thuê bao rồi chị ơi!!',
        timestamp: '12/12/2026 — 21:32',
      },
    ],
  },
];
