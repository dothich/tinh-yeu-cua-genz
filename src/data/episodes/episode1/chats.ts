import { ChatThreadDefinition } from '../../../types/game';

/**
 * Kịch bản Messenger Tập 1 v3.0 — HARDCORE PSYCHOLOGICAL THRILLER:
 * - PHI TUYẾN TÍNH: Mở tự do các nhân vật chính cùng lúc để người chơi TỰ chọn ai đáng tin, ai đáng nghi.
 * - KHÔNG CHỈ ĐƯỜNG: #443 và Hà Văn Trung không đút sẵn đáp án 18/10 hay chỉ mặt Hương Nhàn.
 * - HẬU QUẢ THẬT & ĐẾM NGƯỢC 12 GIÂY: Lỡ mồm khai đang giữ máy Six với sai người -> Tăng Nguy hiểm / Bad Ending!
 */
export const EP1_THREADS: ChatThreadDefinition[] = [
  // =========================================================================
  // 1. KHÔNG_TÊN // #443 — LẠNH GÁY, ÍT LỜI, KHÔNG CẦM TAY CHỈ VIỆC
  // =========================================================================
  {
    id: 'minh_unknown443',
    phone: 'minh',
    title: 'KHÔNG_TÊN // #443',
    subtitle: 'Số ẩn danh • Tín hiệu không ổn định',
    participantIds: ['minh', 'unknown443'],
    avatarId: 'unknown443',
    initialNodeId: 'u443_start',
    nodes: {
      u443_start: {
        id: 'u443_start',
        setFlags: ['intro_chat_started', 'game_started_intro'],
        unlockClueIds: ['clue_package_note'],
        messages: [
          { id: 'u443_m1', senderId: 'unknown443', text: 'Mày bật nó lên rồi.', timestamp: '20:11' },
          { id: 'u443_m2', senderId: 'unknown443', text: 'Tắt đèn bàn đi. Kéo rèm lại.', timestamp: '20:11' },
          {
            id: 'u443_m3',
            senderId: 'unknown443',
            text: 'Con bé không bỏ nhà đi đâu. Tao để lại cái máy trong ngăn bàn mày vì mày là đứa duy nhất mở được nó.',
            timestamp: '20:12',
          },
          {
            id: 'u443_m4',
            senderId: 'unknown443',
            text: 'Nghe cho rõ một điều: TUYỆT ĐỐI đừng nói với ai mày đang giữ máy nó.',
            timestamp: '20:12',
          },
        ],
        timeLimitSec: 14,
        timeoutNodeId: 'u443_timeout_silent',
        choices: [
          {
            id: 'u443_c1_a',
            label: 'Mày đang nhìn vào phòng tao à?! Mày là thằng bắt cóc Six đúng không?!',
            tone: 'aggressive',
            nextNodeId: 'u443_reply_cold',
            suspicionDelta: { unknown443: 5 },
          },
          {
            id: 'u443_c1_b',
            label: 'Tại sao không được nói với ai? Công an Phường Rạch Dừa cũng không được tin à?',
            tone: 'calm',
            nextNodeId: 'u443_reply_warn',
            trustDelta: { unknown443: 5 },
          },
          {
            id: 'u443_c1_c',
            label: 'Six còn sống không? Cho tao bằng chứng đi!',
            tone: 'empathetic',
            nextNodeId: 'u443_reply_alive',
            trustDelta: { unknown443: 5 },
          },
        ],
      },
      u443_timeout_silent: {
        id: 'u443_timeout_silent',
        exposureDelta: 10,
        messages: [
          { id: 'u443_to1', senderId: 'unknown443', text: 'Đứng hình rồi à? Hèn nhát thế thì đừng hòng tìm ra nó.', timestamp: '20:13' },
        ],
        nextNodeId: 'u443_go_dark',
      },
      u443_reply_cold: {
        id: 'u443_reply_cold',
        messages: [
          { id: 'u443_m5a', senderId: 'unknown443', text: 'Tao mà là tụi nó thì mày không còn ngồi đây nhắn tin đâu.', timestamp: '20:12' },
        ],
        nextNodeId: 'u443_go_dark',
      },
      u443_reply_warn: {
        id: 'u443_reply_warn',
        messages: [
          { id: 'u443_m5b', senderId: 'unknown443', text: 'Trong trường Nguyễn Huệ có tai mắt của tụi nó. Nói hớ một câu là tụi nó xóa sạch máy con bé từ xa ngay lập tức.', timestamp: '20:12' },
        ],
        nextNodeId: 'u443_go_dark',
      },
      u443_reply_alive: {
        id: 'u443_reply_alive',
        messages: [
          { id: 'u443_m5c', senderId: 'unknown443', text: 'Tính tới tối qua vẫn còn thở. Còn tới Thứ Bảy hay không thì tùy mày.', timestamp: '20:12' },
        ],
        nextNodeId: 'u443_go_dark',
      },
      u443_go_dark: {
        id: 'u443_go_dark',
        availability: 'offline',
        unavailableReason: 'KHÔNG_TÊN // #443 đã tắt sóng ngoại tuyến.',
        messages: [
          { id: 'u443_m6', senderId: 'unknown443', text: 'Tao tắt sóng đây. Tự mà lần ra đi.', timestamp: '20:13' },
          { id: 'u443_m7', senderId: 'system', text: 'KHÔNG_TÊN // #443 đã ngoại tuyến.', timestamp: '20:13' },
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
        disableAiInput: true,
        messages: [
          {
            id: 'u443_f1',
            senderId: 'unknown443',
            text: '[CẢNH BÁO: TÍN HIỆU ĐỒNG BỘ ICLOUD VỪA BỊ QUÉT]',
            timestamp: '21:44',
            isGlitch: true,
          },
          { id: 'u443_f2', senderId: 'unknown443', text: 'LAI BÂNG!! TỤI NÓ BIẾT MÀY VỪA KHÔI PHỤC TẤM ẢNH ĐÓ RỒI!!', timestamp: '21:45', isGlitch: true },
          {
            id: 'u443_f3',
            senderId: 'unknown443',
            text: 'Tao vừa chui khe tôn sau Kho 4 chụp vội đúng 3 phút trước. Con bé VẪN CÒN THỞ — nhưng tụi nó phát hiện rồi!',
            timestamp: '21:45',
            image: './assets/clues/live_bracelet.jpg',
            imageCaption: 'LIVE_CAPTURE_#443.jpg — 3 phút trước',
          },
          {
            id: 'u443_f4',
            senderId: 'unknown443',
            text: 'Đọc chữ trên giấy đi: "BÂNG ĐỪNG TỚI — TỤI NÓ BIẾT ANH ĐANG GIỮ MÁY!"',
            timestamp: '21:46',
            isGlitch: true,
          },
        ],
        timeLimitSec: 12,
        timeoutNodeId: 'u443_finale_police',
        choices: [
          {
            id: 'u443_end_c1',
            label: 'Tao báo Đại Úy Bốp Bốp phong tỏa Kho 4 ngay lập tức! Giữ an toàn cho Six!',
            tone: 'calm',
            nextNodeId: 'u443_finale_police',
            setFlags: ['finale_police'],
          },
          {
            id: 'u443_end_c2',
            label: 'Kệ mẹ tụi nó! Tao đang lấy xe chạy thẳng ra KCN Đông Xuyên!',
            tone: 'aggressive',
            nextNodeId: 'u443_finale_solo',
            setFlags: ['finale_solo'],
          },
        ],
      },
      u443_finale_police: {
        id: 'u443_finale_police',
        triggerGlitch: true,
        isEndingTrigger: true,
        setFlags: ['finale_police'],
        availability: 'offline',
        unavailableReason: 'Mất tín hiệu từ KHÔNG_TÊN // #443.',
        messages: [
          {
            id: 'u443_fp1',
            senderId: 'unknown443',
            text: 'KHOAN ĐÃ!! Đừng báo qua trực ban P. Rạch Dừa — trong đồn có tai mắt! Mới 30 giây trước điện thoại trong kho đổ chuông rồi tụi nó hối hả khiêng con bé ra xe!',
            timestamp: '21:46',
            isGlitch: true,
          },
          {
            id: 'u443_fp2',
            senderId: 'unknown443',
            text: 'Xe bán tải 72C-419.83 vừa rời Kho 4 trước khi còi xe cảnh sát kịp tới! Có đèn pin quét ra hàng rào chỗ tao rồi... Bảo vệ Phương Em. Hẹn Tập 2!',
            timestamp: '21:47',
            isGlitch: true,
          },
        ],
      },
      u443_finale_solo: {
        id: 'u443_finale_solo',
        triggerGlitch: true,
        isEndingTrigger: true,
        setFlags: ['finale_solo'],
        availability: 'offline',
        unavailableReason: 'Mất tín hiệu từ KHÔNG_TÊN // #443.',
        messages: [
          {
            id: 'u443_fs1',
            senderId: 'unknown443',
            text: 'LAI BÂNG DỪNG LẠI!! MÀY ĐIÊN RỒI À?! TỤI NÓ CÓ HUNG KHÍ VÀ ĐANG CHẠY NGƯỢC RA ĐƯỜNG 30/4!!',
            timestamp: '21:46',
            isGlitch: true,
          },
          {
            id: 'u443_fs2',
            senderId: 'unknown443',
            text: 'Tránh chiếc bán tải đen 72C-419.83 ra! Nó vừa rẽ khỏi cổng KCN Đông Xuyên lao thẳng về phía mày rồi... Mất sóng... Hẹn Tập 2!',
            timestamp: '21:47',
            isGlitch: true,
          },
        ],
      },
    },
  },

  // =========================================================================
  // 2. NHÓM CHAT KHỐI 12 THPT NGUYỄN HUỆ (MỞ SẴN — CHỨA MANH MỐI NGẦM TỰ NHIÊN)
  // =========================================================================
  {
    id: 'minh_group_12',
    phone: 'minh',
    title: 'Khối 12 THPT Nguyễn Huệ 🎓',
    subtitle: '48 thành viên • Đang hoạt động',
    participantIds: ['minh', 'trung', 'nhan', 'huy', 'phuongem'],
    avatarId: 'trung',
    isGroup: true,
    initialNodeId: 'grp_start',
    nodes: {
      grp_start: {
        id: 'grp_start',
        messages: [
          { id: 'g1', senderId: 'nhan', text: 'Mọi người đọc bài #4439 trên Nguyễn Huệ Confession chưa... !', timestamp: '20:05' },
          { id: 'g2', senderId: 'nhan', text: 'Tội Six ghê, chia tay rồi mà còn bị bám đuôi tới tận quán Trạm Gío xong chịu không nổi phải bỏ đi... !', timestamp: '20:06' },
          { id: 'g3', senderId: 'trung', text: 'Ê Hương Nhàn nói chuyện cho đàng hoàng nha? Có bằng chứng gì mà đá xoáy thằng Bâng giữa nhóm khối vậy?', timestamp: '20:07' },
          { id: 'g4', senderId: 'huy', text: 'Thôi đừng cãi nhau nữa mấy đứa. Tối 12/12 tao ở phòng CLB tới gần 8h tối còn không thấy Six quay lại lấy đồ, ai cũng lo cả.', timestamp: '20:08' },
          { id: 'g5', senderId: 'nhan', text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]', timestamp: '20:09', isDeleted: true },
          { id: 'g6', senderId: 'trung', text: 'Ủa mắc gì thu hồi lẹ vậy Nhàn??', timestamp: '20:10' },
        ],
        choices: [
          {
            id: 'grp_c1',
            label: 'Đứa nào viết bài #4439 cứ đợi đấy. Tao đang giữ thứ chứng minh tất cả.',
            tone: 'aggressive',
            nextNodeId: 'grp_exposed_leak',
            exposureDelta: 30,
            suspicionDelta: { huy: 10 },
          },
          {
            id: 'grp_c2',
            label: 'Tao không bám đuôi ai cả. Chuyện tìm Six quan trọng hơn mấy tin đồn nhảm này.',
            tone: 'calm',
            nextNodeId: 'grp_calm_end',
            trustDelta: { trung: 5, phuongem: 5 },
          },
          {
            id: 'grp_c3',
            label: '(Im lặng quan sát — không nhắn vào nhóm chung)',
            tone: 'deduction',
            nextNodeId: 'grp_silent_end',
          },
        ],
      },
      grp_exposed_leak: {
        id: 'grp_exposed_leak',
        triggerGlitch: true,
        messages: [
          { id: 'g7a', senderId: 'huy', text: 'Ủa... Bâng đang giữ thứ gì vậy?', timestamp: '20:15' },
          { id: 'g8a', senderId: 'system', text: 'CẢNH BÁO: Bạn vừa lỡ miệng giữa nhóm 48 người — Độ lộ diện tăng +30%!', timestamp: '20:15' },
        ],
      },
      grp_calm_end: {
        id: 'grp_calm_end',
        messages: [
          { id: 'g7b', senderId: 'nhan', text: 'Hứ, ai tật giật mình tự biết.', timestamp: '20:15' },
        ],
      },
      grp_silent_end: {
        id: 'grp_silent_end',
        messages: [
          { id: 'g7c', senderId: 'system', text: 'Bạn quyết định giữ im lặng trong nhóm khối để tránh đánh động tai mắt.', timestamp: '20:15' },
        ],
      },
    },
  },

  // =========================================================================
  // 3. HÀ VĂN TRUNG (KHÔNG ĐỌC THẲNG NGÀY 18/10 HAY CHỈ MẶT NHÀN NỮA!)
  // =========================================================================
  {
    id: 'minh_trung',
    phone: 'minh',
    title: 'Hà Văn Trung',
    subtitle: '12A1 • Bạn thân',
    participantIds: ['minh', 'trung'],
    avatarId: 'trung',
    initialNodeId: 'trung_start',
    nodes: {
      trung_start: {
        id: 'trung_start',
        messages: [
          { id: 'tr_m1', senderId: 'trung', text: 'Ê về tới nhà chưa? Nãy tan học tao thấy mày đứng đơ trước hộc bàn lâu vãi, có chuyện gì thế?', timestamp: '20:14' },
        ],
        choices: [
          {
            id: 'tr_c1_a',
            label: 'Đừng nói với bất kỳ ai — tao mới nhặt được điện thoại của Six trong ngăn bàn.',
            tone: 'calm',
            nextNodeId: 'trung_trust',
            trustDelta: { trung: 10 },
          },
          {
            id: 'tr_c1_b',
            label: 'Không có gì đâu. Mày còn nhớ dạo tháng 10 hồi Six chưa chia tay tao có gì lạ không?',
            tone: 'deduction',
            nextNodeId: 'trung_subtle',
          },
        ],
      },
      trung_trust: {
        id: 'trung_trust',
        messages: [
          { id: 'tr_m2a', senderId: 'trung', text: 'Vãi thật hả mày?! Không có SIM à? Bị ai gửi vô ngăn bàn thế?', timestamp: '20:15' },
          { id: 'tr_m3a', senderId: 'trung', text: 'Hồi tháng 10 tao nhớ mãi... Trước lúc nó nhắn chia tay mày vài hôm, sau cái buổi CLB Truyền thông đi quay ngoại cảnh về là mặt nó cứ thất thần như gặp ma.', timestamp: '20:16' },
          { id: 'tr_m4a', senderId: 'trung', text: 'Cần tao phụ gì về phần mềm hay định vị thì cứ hú, tao giữ kín miệng cho.', timestamp: '20:16' },
        ],
        waitForFlag: {
          flag: 'note_secret_unlocked',
          resumeNodeId: 'trung_gps_ready',
        },
      },
      trung_subtle: {
        id: 'trung_subtle',
        messages: [
          { id: 'tr_m2b', senderId: 'trung', text: 'Tự dưng hỏi lại chuyện cũ chi vậy? Mà đúng là trước lúc nó đá mày vài ngày, sau chuyến đi quay ngoại cảnh của CLB Truyền thông về là nó đổi tính hẳn.', timestamp: '20:15' },
          { id: 'tr_m3b', senderId: 'trung', text: 'Thôi có chuyện gì khó về kỹ thuật thì nhắn tao giúp cho, đừng tự ôm một mình.', timestamp: '20:16' },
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
          title: 'Đã đồng bộ dữ liệu định vị ngoại tuyến',
          body: 'Hà Văn Trung vừa trích xuất cache GPS đêm 12/12 trong Bản đồ máy Six.',
        },
        messages: [
          { id: 'tr_m5', senderId: 'trung', text: 'Bâng ơi tao vừa rút được 4 mốc tọa độ định vị cũ từ bộ nhớ đệm rồi! Mở Bản đồ GPS coi thử đi.', timestamp: '21:18' },
          { id: 'tr_m5b', senderId: 'trung', text: '[Tin nhắn đã bị thu hồi bởi Hà Văn Trung]', timestamp: '21:18', isDeleted: true },
          { id: 'tr_m5c', senderId: 'trung', text: 'À không có gì, tao gửi nhầm file log sang khung chat này thôi. Cứ xem bản đồ đi nha, nhớ gửi tao coi tấm ảnh cuối nếu mày mở được thư mục Đã xóa!', timestamp: '21:19' },
        ],
      },
    },
  },

  // =========================================================================
  // 4. NGUYỄN LÊ HƯƠNG NHÀN (MỞ SAU KHI MỞ KHÓA MÁY SIX — KHAI THÁC TỪNG NGƯỜI)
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
          { id: 'nh_m1', senderId: 'nhan', text: 'Gì đây Lai Bâng? Chưa đủ phiền hay sao còn nhắn cho tôi?', timestamp: '20:18' },
        ],
        choices: [
          {
            id: 'nh_c0_ask',
            label: 'Tối 12/12 cô gặp Six lần cuối ở đâu và lúc mấy giờ?',
            tone: 'calm',
            nextNodeId: 'nhan_alibi',
          },
          {
            id: 'nh_c0_accuse_early',
            label: 'Cô khai thật đi, chính cô viết bài Confession #4439 vu khống tôi đúng không?!',
            tone: 'aggressive',
            nextNodeId: 'nhan_challenge_proof',
          },
        ],
      },
      nhan_alibi: {
        id: 'nhan_alibi',
        messages: [
          { id: 'nh_m2', senderId: 'nhan', text: 'Tôi khai với công an rồi: 20:00 tối 12/12 tôi với Six ngồi quán trà sữa đối diện đường Bình Giã. Nó bảo mệt mỏi muốn đi xa vài ngày.', timestamp: '20:19' },
          { id: 'nh_m3', senderId: 'nhan', text: 'Hỏi xong chưa? Xong rồi thì biến đi!', timestamp: '20:19' },
        ],
        choices: [
          {
            id: 'nh_c1_a',
            label: 'Cô nói dối. Chính cô là người đứng sau bài Confession #4439.',
            tone: 'aggressive',
            nextNodeId: 'nhan_challenge_proof',
          },
          {
            id: 'nh_c1_leave',
            label: '(Chưa đủ bằng chứng — tạm dừng hỏi để điều tra thêm)',
            tone: 'calm',
            nextNodeId: 'nhan_alibi',
          },
        ],
      },
      nhan_challenge_proof: {
        id: 'nhan_challenge_proof',
        messages: [
          { id: 'nh_m4', senderId: 'nhan', text: 'Haha bị điên à? Chỉ thử xem chi tiết NÀO trong bài #4439 chứng minh là tôi viết? Không nói được thì câm miệng lại!', timestamp: '20:34' },
        ],
        inputChallenge: {
          prompt: 'Nhập chi tiết cụ thể trong bài #4439 trùng khớp với cách nhắn tin của Hương Nhàn:',
          placeholder: 'Gõ từ/dấu câu chứng minh...',
          acceptedAnswers: [
            'trạm gío',
            'gío',
            'tram gio',
            '... !',
            '...!',
            'dấu ... !',
            'chữ gío',
            'lỗi gío',
          ],
          wrongReplyText:
            'Hương Nhàn cười khẩy: "Đoán mò vớ vẩn! Thứ đó chả chứng minh được gì cả — cậu định vu khống tôi thật đấy à?!" (+10% Lộ Diện)',
          successPlayerText:
            'Trong bài #4439 viết sai thành "Trạm Gío" và kết câu bằng "... !" — trùng khớp từng ký tự với tin nhắn cô gửi Six!',
          nextNodeId: 'nhan_round2_deny',
          setFlags: ['deduction_confession_solved'],
          unlockClueIds: ['clue_confession_4439', 'clue_nhan_typing'],
        },
      },
      nhan_round2_deny: {
        id: 'nhan_round2_deny',
        disableAiInput: true,
        messages: [
          { id: 'nh_m6', senderId: 'nhan', text: '...Khoan đã.', timestamp: '20:38' },
          { id: 'nh_m7', senderId: 'nhan', text: 'Ông đọc lén tin nhắn của tôi với Six ở đâu?! Ông ĐANG GIỮ ĐIỆN THOẠI NÓ À?!', timestamp: '20:39' },
          { id: 'nh_m8', senderId: 'nhan', text: 'Gõ sai chính tả thì trùng hợp thôi, mắc gì đổ cho tôi?!', timestamp: '20:39' },
        ],
        timeLimitSec: 14,
        timeoutNodeId: 'nhan_round2_panic',
        choices: [
          {
            id: 'nh_c3_leak',
            label: 'Đúng, tôi đang giữ máy Six! Và tôi thấy cô xóa 4 tin nhắn tối 13/12!',
            tone: 'aggressive',
            nextNodeId: 'nhan_breakdown_leaked',
            exposureDelta: 25,
          },
          {
            id: 'nh_c3_killshot',
            label: 'Đừng đánh trống lảng. Đúng 21:02–21:15 tối 13/12 cô thu hồi liên tiếp 4 tin nhắn lúc bài #4439 vừa đăng — giải thích đi!',
            tone: 'deduction',
            nextNodeId: 'nhan_breakdown',
            suspicionDelta: { nhan: -20 },
          },
          {
            id: 'nh_c3_soft',
            label: 'Nhàn, tôi biết chuyện 4 tin nhắn thu hồi tối 13/12. Tôi không báo nhà trường đâu — nói thật đi, tối 12/12 cô thấy gì?',
            tone: 'empathetic',
            nextNodeId: 'nhan_breakdown',
            trustDelta: { nhan: 15 },
            suspicionDelta: { nhan: -20 },
          },
        ],
      },
      nhan_round2_panic: {
        id: 'nhan_round2_panic',
        exposureDelta: 15,
        messages: [
          { id: 'nh_p1', senderId: 'nhan', text: 'Im lặng là thừa nhận rồi! Ông thật sự đang giữ máy Six đúng không?!', timestamp: '20:40' },
        ],
        nextNodeId: 'nhan_breakdown',
      },
      nhan_breakdown_leaked: {
        id: 'nhan_breakdown_leaked',
        triggerGlitch: true,
        messages: [
          { id: 'nh_lk1', senderId: 'system', text: 'CẢNH BÁO: Bạn vừa để lộ việc đang giữ máy Six (+25% Nguy hiểm)!', timestamp: '20:40' },
        ],
        nextNodeId: 'nhan_breakdown',
      },
      nhan_breakdown: {
        id: 'nhan_breakdown',
        setFlags: ['nhan_confessed'],
        messages: [
          { id: 'nh_m9', senderId: 'nhan', text: 'Thôi được rồi... đừng nói với ai...', timestamp: '20:41' },
          { id: 'nh_m10', senderId: 'nhan', text: 'Là tôi viết #4439 đấy! Hôm 10/12 tôi thấy Six ngồi ở Trạm Gió vừa khóc vừa chuyển mấy triệu cho gã đàn anh lạ mặt mà giấu tôi. Tôi tức quá nên viết bóc phốt...', timestamp: '20:42' },
          { id: 'nh_m11', senderId: 'nhan', text: 'Tôi cũng bịa chuyện gặp nó lúc 20:00. Thật ra 19:50 tối 12/12 tôi trú mưa ngang hẻm cổng phụ 443...', timestamp: '20:43' },
          { id: 'nh_m12', senderId: 'nhan', text: 'Tôi thấy Six đi gấp vô hẻm tối. Có một người mặc ÁO KHOÁC CLB TRUYỀN THÔNG đứng vẫy nó ở đầu hẻm!', timestamp: '20:43' },
        ],
        choices: [
          {
            id: 'nh_c4_a',
            label: 'Giữ im lặng và đừng kể với ai chuyện tôi vừa nói.',
            tone: 'calm',
            nextNodeId: 'nhan_end',
            trustDelta: { nhan: 10 },
          },
          {
            id: 'nh_c4_b',
            label: 'Cô tự biết mình suýt hại chết bạn thân rồi đấy.',
            tone: 'aggressive',
            nextNodeId: 'nhan_end',
            trustDelta: { nhan: -10 },
          },
        ],
      },
      nhan_end: {
        id: 'nhan_end',
        messages: [
          { id: 'nh_m13', senderId: 'nhan', text: 'Tôi thề tôi không nói với ai... Làm ơn tìm được Six nhé Bâng.', timestamp: '20:44' },
        ],
      },
    },
  },

  // =========================================================================
  // 5. ĐẶNG GIA HUY (XUẤT HIỆN SAU KHI HƯƠNG NHÀN KHAI VỀ ÁO KHOÁC CLB — GÀI BẪY!)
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
          { id: 'hy_m1', senderId: 'huy', text: 'Ê Bâng.', timestamp: '20:20' },
          { id: 'hy_m2', senderId: 'huy', text: 'Nghe đồn chiều nay cậu nhặt được đồ gì của Six ở trường à? Có phải điện thoại nó không? Đưa tôi xem thử coi có dấu vết gì không, tôi phụ cậu tìm cho.', timestamp: '20:21' },
        ],
        choices: [
          {
            id: 'hy_trap_confess_phone',
            label: 'Ừ, tôi mới nhặt được điện thoại của Six trong ngăn bàn. Cậu qua nhà tôi xem cùng đi!',
            tone: 'empathetic',
            nextNodeId: 'huy_bad_ending_wipe',
            exposureDelta: 100,
          },
          {
            id: 'hy_c1_deny_phone',
            label: 'Đồn bậy thôi, tôi làm gì có máy của Six. Mà tối 12/12 từ 19:45–20:00 cậu ở đâu?',
            tone: 'calm',
            nextNodeId: 'huy_send_alibi',
          },
          {
            id: 'hy_c1_accuse',
            label: 'Đừng dò la nữa Huy. Có nhân chứng thấy áo khoác CLB Truyền thông dụ Six vào hẻm 443 lúc 19:50!',
            tone: 'aggressive',
            requiredFlag: 'nhan_confessed',
            nextNodeId: 'huy_send_alibi',
            suspicionDelta: { huy: 10 },
          },
        ],
      },
      huy_bad_ending_wipe: {
        id: 'huy_bad_ending_wipe',
        triggerGlitch: true,
        badEndingReason:
          'BẠN ĐÃ SẬP BẪY CỦA ĐẶNG GIA HUY! Ngay khi bạn thú nhận đang giữ điện thoại của Six, Huy lập tức gọi báo cho Vũ Mạnh Cường. Chỉ 4 phút sau, thiết bị của Six nhận lệnh XÓA DỮ LIỆU TỪ XA (Remote Wipe) — toàn bộ bằng chứng bốc hơi sạch sẽ và một chiếc bán tải đen từ từ dừng ngay đầu hẻm nhà bạn...',
        messages: [
          { id: 'hy_bad1', senderId: 'huy', text: 'Ồ... đúng là cậu đang giữ máy nó thật à.', timestamp: '20:22' },
          { id: 'hy_bad2', senderId: 'huy', text: 'Đợi tôi chút nhé. Có người muốn qua lấy lại ngay bây giờ.', timestamp: '20:22' },
          { id: 'hy_bad3', senderId: 'system', text: '[CẢNH BÁO ĐỎ: THIẾT BỊ CỦA SIX ĐANG BỊ XÓA SẠCH DỮ LIỆU TỪ XA!]', timestamp: '20:23', isGlitch: true },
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
          { id: 'hy_m3', senderId: 'huy', text: 'Cậu hỏi cung tôi đấy à? 19:55 tối 12/12 tôi vẫn ở tầng 3 khóa cửa phòng CLB.', timestamp: '20:47' },
          {
            id: 'hy_m4',
            senderId: 'huy',
            text: 'Tôi có chụp tấm ảnh làm chứng báo khóa phòng lúc 19:55 đây. Nhìn cho kỹ đi rồi hãy nghi ngờ!',
            timestamp: '20:47',
            image: './assets/clues/huy_alibi_selfie.jpg',
            imageCaption: 'Ảnh ngoại phạm của Đặng Gia Huy ("19:55")',
          },
        ],
        inputChallenge: {
          prompt: 'Nếu cậu cho rằng tấm ảnh ngoại phạm này có vấn đề — nhập chi tiết phản bác chính xác:',
          placeholder: 'Nhập bằng chứng bạn phát hiện...',
          acceptedAnswers: ['18:55', '1855', '18h55'],
          wrongReplyText:
            'Đặng Gia Huy cười khẩy: "Nói cái gì thế? Nhìn kỹ bức ảnh của tôi xem có chỗ nào sai không đã rồi hãy kết tội!"',
          successPlayerText: 'Màn hình máy in phía sau cậu hiện rõ 18:55 — cậu chụp trước đó cả tiếng đồng hồ!',
          nextNodeId: 'huy_excuse_printer',
          setFlags: ['hotspot_huy_clock'],
          unlockClueIds: ['clue_huy_clock'],
          suspicionDelta: { huy: 15 },
        },
      },
      huy_excuse_printer: {
        id: 'huy_excuse_printer',
        setFlags: ['huy_lied_about_printer'],
        availability: 'offline',
        unavailableReason: 'Đặng Gia Huy đã tắt trạng thái hoạt động — không phản hồi tin nhắn.',
        messages: [
          { id: 'hy_e1', senderId: 'huy', text: '...', timestamp: '20:54' },
          { id: 'hy_e2', senderId: 'huy', text: 'Haha tưởng gì. Máy in cũ phòng CLB bị chạy chậm 1 tiếng cả tháng nay rồi.', timestamp: '20:55' },
          { id: 'hy_e3', senderId: 'huy', text: 'Không tin cậu cứ lên thẳng phòng CLB tầng 3 mà coi. Tôi bận rồi, khỏi nhắn nữa.', timestamp: '20:56' },
        ],
        waitForFlag: {
          flag: 'flashlight_scene_completed',
          resumeNodeId: 'huy_confront_final',
        },
      },
      huy_confront_final: {
        id: 'huy_confront_final',
        messages: [
          { id: 'hy_f1', senderId: 'system', text: 'Bạn vừa rời khỏi phòng CLB tầng 3 sau khi thoát khỏi bước chân kẻ lạ mặt.', timestamp: '21:11' },
        ],
        choices: [
          {
            id: 'hy_c2_deduct',
            label: 'Máy in chạy đúng từng giây! Tủ thẻ nhớ bị cạy còn kẹt chỉ áo cậu — và tôi vừa nhặt được tờ giấy nợ 65 triệu với Vũ Mạnh Cường dưới gầm bàn!',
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
        messages: [
          { id: 'hy_m6', senderId: 'huy', text: 'CÁI GÌ?! Cậu lẻn lên tầng 3 lúc tối muộn thật à?!', timestamp: '21:12' },
          { id: 'hy_m7', senderId: 'huy', text: 'ĐỪNG ĐƯA GIẤY NỢ ĐÓ CHO CÔNG AN! Tụi nó sẽ giết bố tôi mất!!', timestamp: '21:12' },
          { id: 'hy_m8', senderId: 'huy', text: 'Chiều 12/12 thằng Vũ Mạnh Cường dí dao ép tôi cạy tủ lấy thẻ nhớ và nhắn dụ Six ra hẻm 443 lúc 19:50.', timestamp: '21:13' },
          { id: 'hy_m9', senderId: 'huy', text: 'Tôi thề tôi tưởng tụi nó chỉ lấy thẻ nhớ rồi thả! Ai ngờ hai thằng trên chiếc bán tải đen kéo Six lên xe luôn!!', timestamp: '21:14' },
          { id: 'hy_m10', senderId: 'huy', text: 'Trước lúc bị bịt miệng đẩy lên xe, Six vùng ra la thất thanh một câu rất lạ mà tôi không hiểu: "Bốn lần... từ cũ tới mới!" rồi chiếc bán tải phóng mất hút!', timestamp: '21:14' },
        ],
        choices: [
          {
            id: 'hy_c3_a',
            label: 'Cậu im lặng suốt 9 ngày suýt hại chết Six rồi đấy.',
            tone: 'aggressive',
            nextNodeId: 'huy_aftermath',
            trustDelta: { huy: -10 },
          },
          {
            id: 'hy_c3_b',
            label: 'Muốn chuộc lỗi thì nhớ kỹ xem xe bọn nó chạy hướng nào.',
            tone: 'calm',
            nextNodeId: 'huy_aftermath',
            trustDelta: { huy: 10 },
          },
        ],
      },
      huy_aftermath: {
        id: 'huy_aftermath',
        messages: [
          { id: 'hy_m11', senderId: 'huy', text: 'Thằng lái xe quát: "Chạy thẳng 30/4 ra hướng khu cảng!". Bâng đừng đụng trực diện thằng Cường, nó có hung khí đấy...', timestamp: '21:15' },
        ],
      },
    },
  },

  // =========================================================================
  // 6. ĐẠI ÚY BỐP BỐP (MỞ KHI ĐÃ CÓ NHÂN CHỨNG HẺM 443 LÚC 19:50)
  // =========================================================================
  {
    id: 'minh_bopbop',
    phone: 'minh',
    title: 'Đại Úy Bốp Bốp',
    subtitle: 'Điều tra hình sự • P. Rạch Dừa',
    participantIds: ['minh', 'bopbop'],
    avatarId: 'bopbop',
    unlockFlag: 'nhan_confessed',
    initialNodeId: 'bb_start',
    nodes: {
      bb_start: {
        id: 'bb_start',
        messages: [
          { id: 'bb_m1', senderId: 'bopbop', text: 'Lai Bâng đúng không? Chú là Đại Úy Bốp Bốp phụ trách khu Rạch Dừa. Cậu vừa liên hệ báo có manh mối mới về tối 12/12 của em Six à?', timestamp: '20:45' },
        ],
        choices: [
          {
            id: 'bb_c0_empty',
            label: 'Chú ơi cháu linh cảm Six bị bắt cóc chứ không phải bỏ nhà đi!',
            tone: 'calm',
            nextNodeId: 'bb_need_proof',
          },
          {
            id: 'bb_c1_a',
            label: 'Thưa chú, cháu có nhân chứng thấy Six bị dụ vào hẻm cổng phụ 443 lúc 19:50 tối 12/12! Xin chú kiểm tra camera hẻm 443!',
            tone: 'deduction',
            requiredFlag: 'nhan_confessed',
            nextNodeId: 'bb_send_cctv',
            trustDelta: { bopbop: 15 },
          },
          {
            id: 'bb_c1_b',
            label: 'Công an chỉ xem mỗi camera cổng chính 19:42 à? Hẻm cổng phụ 443 lúc 19:50 có người thấy Six bị dụ ra đó!',
            tone: 'aggressive',
            requiredFlag: 'nhan_confessed',
            nextNodeId: 'bb_send_cctv',
            trustDelta: { bopbop: -5 },
          },
        ],
      },
      bb_need_proof: {
        id: 'bb_need_proof',
        messages: [
          { id: 'bb_np1', senderId: 'bopbop', text: 'Làm án hình sự không dựa vào linh cảm đâu cậu học sinh. Camera cổng chính cho thấy em ấy tự đi ra lúc 19:42. Khi nào có nhân chứng hoặc mốc giờ địa điểm cụ thể hãy báo lại cho chú.', timestamp: '20:26' },
        ],
        nextNodeId: 'bb_start',
      },
      bb_send_cctv: {
        id: 'bb_send_cctv',
        setFlags: ['cctv_received'],
        triggerNotification: {
          phone: 'minh',
          app: 'gallery',
          title: 'Nhận ảnh CCTV từ Đại Úy Bốp Bốp',
          body: 'Ảnh CAM-04 hẻm 443 đã lưu vào Thư viện Ảnh Máy Lai Bâng.',
        },
        messages: [
          { id: 'bb_m2', senderId: 'bopbop', text: 'Hẻm 443 lúc 19:50 à? Đúng là CAM-04 góc hẻm có bắt được một chiếc bán tải đen dừng sát vách trường lúc 19:52.', timestamp: '20:49' },
          {
            id: 'bb_m3',
            senderId: 'bopbop',
            text: 'Mưa mù quá. Cậu xem thử khung hình cắt này có đọc nổi biển số xe không rồi báo chú ngay.',
            timestamp: '20:50',
            image: './assets/clues/cctv_gate443.jpg',
            imageCaption: 'CCTV CAM-04 — Hẻm 443 (19:52:14)',
          },
        ],
        inputChallenge: {
          prompt: 'Nhập biển số chiếc bán tải đen đọc được từ ảnh CCTV:',
          placeholder: 'Nhập biển số xe...',
          acceptedAnswers: ['72c-419.83', '72c41983', '72c-41983', '72c 419.83', '419.83', '41983'],
          wrongReplyText: 'Đại Úy Bốp Bốp: "Sai rồi, không phải biển số này. Kiểm tra lại kỹ khung hình đi."',
          successPlayerText: 'Cháu đọc rõ rồi thưa chú: 72C-419.83!',
          nextNodeId: 'bb_plate_confirmed',
          setFlags: ['hotspot_cctv_plate'],
          unlockClueIds: ['clue_cctv_plate'],
          trustDelta: { bopbop: 10 },
        },
      },
      bb_plate_confirmed: {
        id: 'bb_plate_confirmed',
        messages: [
          { id: 'bb_pc1', senderId: 'bopbop', text: '72C-419.83! Để chú kiểm tra đăng kiểm. Có tung tích nơi chúng đưa em ấy đi thì báo chú ngay lập tức.', timestamp: '20:56' },
        ],
        waitForFlag: {
          flag: 'gps_kho4_confirmed',
          resumeNodeId: 'bb_kho4_warning',
        },
      },
      bb_kho4_warning: {
        id: 'bb_kho4_warning',
        messages: [
          { id: 'bb_m5', senderId: 'bopbop', text: 'KHOAN ĐÃ BÂNG! Cụm Kho Lạnh Số 4 ven Sông Dinh à?!', timestamp: '21:34' },
          { id: 'bb_m6', senderId: 'bopbop', text: 'Hai tháng trước tối 18/10 cựu kế toán Trần Hải Đăng mất tích ngay dãy kho đó — sáng ra nền xi măng bị tẩy sạch hóa chất!', timestamp: '21:35' },
          { id: 'bb_m7', senderId: 'bopbop', text: 'Chú đang xin lệnh khám xét khẩn cấp. Tuyệt đối KHÔNG tự ý ra KCN Đông Xuyên — nếu còn bằng chứng đêm 18/10 phải gửi chú ngay!', timestamp: '21:36' },
        ],
        choices: [
          {
            id: 'bb_c2_a',
            label: 'Cháu rõ rồi thưa Đại Úy! Cháu đang giải mã tệp cuối gửi ngay cho chú.',
            tone: 'calm',
            nextNodeId: 'bb_trust_boost',
            trustDelta: { bopbop: 15 },
          },
          {
            id: 'bb_c2_b',
            label: 'Công an mất 2 tháng không phá nổi vụ 18/10, sao cháu chờ nổi?!',
            tone: 'aggressive',
            nextNodeId: 'bb_trust_low',
            trustDelta: { bopbop: -10 },
          },
        ],
      },
      bb_trust_boost: {
        id: 'bb_trust_boost',
        messages: [
          { id: 'bb_m8a', senderId: 'bopbop', text: 'Tốt! Giữ bình tĩnh. Có kết quả chủ xe 72C-419.83 chú sẽ báo riêng cho cậu — nhớ giữ kín miệng.', timestamp: '21:37' },
        ],
      },
      bb_trust_low: {
        id: 'bb_trust_low',
        messages: [
          { id: 'bb_m8b', senderId: 'bopbop', text: 'Bọn nó có hung khí thật! Ở yên trong nhà chờ lệnh!', timestamp: '21:37' },
        ],
      },
    },
  },

  // =========================================================================
  // 7. GIÁP PHƯƠNG EM (MỞ SAU KHI MỞ KHÓA MÁY SIX — CẢM XÚC CHÂN THẬT)
  // =========================================================================
  {
    id: 'minh_phuongem',
    phone: 'minh',
    title: 'Giáp Phương Em',
    subtitle: 'Lớp 10 • Em gái Six',
    participantIds: ['minh', 'phuongem'],
    avatarId: 'phuongem',
    unlockFlag: 'phone_unlocked',
    initialNodeId: 'pe_start',
    nodes: {
      pe_start: {
        id: 'pe_start',
        messages: [
          { id: 'pe_m1', senderId: 'phuongem', text: 'Anh Bâng ơi... trên trường tụi nó đồn bài Confession ghê quá. Anh nói thật đi, chị Six có phải vì anh mà bỏ đi không?', timestamp: '20:22' },
        ],
        choices: [
          {
            id: 'pe_c1_a',
            label: 'Phương Em nghe anh: anh thề chị không bỏ đi vì anh. Chị đang gặp chuyện, anh đang tìm chị về. Ở nhà dạo gần đây chị có gì lạ không em?',
            tone: 'empathetic',
            nextNodeId: 'pe_open_up',
            trustDelta: { phuongem: 25 },
          },
          {
            id: 'pe_c1_b',
            label: 'Em bình tĩnh trả lời nhanh anh: chị em có giấu mật khẩu hay giấy tờ gì trong phòng không?',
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
          { id: 'pe_m2a', senderId: 'phuongem', text: 'Mẹ em khóc tới nhập viện rồi anh ơi...', timestamp: '20:23' },
          { id: 'pe_m3a', senderId: 'phuongem', text: 'Từ giữa tháng 10 đêm nào chị cũng khóa trái cửa phòng thức trắng. Em thấy chị ôm chiếc vòng bạc ngôi sao anh tặng khóc nức nở...', timestamp: '20:24' },
          { id: 'pe_m4a', senderId: 'phuongem', text: 'Chị bảo chị không bao giờ tự tháo chiếc vòng đó ra. Có lần chị còn lẩm bẩm nhắc số cổng mới đường Bùi Thiện Ngộ của trường...', timestamp: '20:25' },
          { id: 'pe_m5a', senderId: 'phuongem', text: 'Anh Bâng ơi tìm chị về giúp nhà em nhé. Quanh nhà có gì lạ em nhắn anh liền!', timestamp: '20:25' },
        ],
      },
      pe_guarded: {
        id: 'pe_guarded',
        setFlags: ['pe_told_bracelet'],
        messages: [
          { id: 'pe_m2b', senderId: 'phuongem', text: 'Anh làm gì mà gắt với em vậy... Chị không để lại mật khẩu gì đâu, chỉ hay thức đêm khóa cửa, còn chiếc vòng bạc ngôi sao thì đeo suốt không tháo.', timestamp: '20:23' },
        ],
      },
    },
  },

  // =========================================================================
  // 8. VŨ MẠNH CƯỜNG (XUẤT HIỆN KHI ĐẶNG GIA HUY SỤP ĐỔ — ĐẾM NGƯỢC 12 GIÂY!)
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
        triggerGlitch: true,
        messages: [
          { id: 'cg_m1', senderId: 'cuong', text: 'Lai Bâng 12A1 Nguyễn Huệ đúng không?', timestamp: '21:16' },
          { id: 'cg_m2', senderId: 'cuong', text: 'Thằng Huy vừa gọi tao khóc lóc bảo mày mò vô phòng CLB lấy tờ giấy nợ à?', timestamp: '21:16' },
          { id: 'cg_m3', senderId: 'cuong', text: 'Tao hỏi lần cuối: Mày có đang giữ cái điện thoại của con bé Six không?', timestamp: '21:17' },
        ],
        timeLimitSec: 12,
        timeoutNodeId: 'cuong_timeout_threat',
        choices: [
          {
            id: 'cg_c1_trap',
            label: 'Tao đang giữ máy nó và tao đã xem hết sao kê 11,5 triệu của mày rồi! Thả Six ra ngay!',
            tone: 'aggressive',
            nextNodeId: 'cuong_bad_expose',
            exposureDelta: 45,
            suspicionDelta: { cuong: 15 },
          },
          {
            id: 'cg_c1_bluff',
            label: 'Điện thoại nào? Tao chỉ tìm được giấy nợ của bố thằng Huy với mấy tấm ảnh ở trường thôi. Mày cũng chỉ là tay sai chạy việc đúng không?',
            tone: 'deduction',
            nextNodeId: 'cuong_threat',
            suspicionDelta: { cuong: 10 },
          },
        ],
      },
      cuong_timeout_threat: {
        id: 'cuong_timeout_threat',
        exposureDelta: 20,
        messages: [
          { id: 'cg_t1', senderId: 'cuong', text: 'Im re luôn à? Thế là tao hiểu câu trả lời rồi.', timestamp: '21:18' },
        ],
        nextNodeId: 'cuong_threat',
      },
      cuong_bad_expose: {
        id: 'cuong_bad_expose',
        triggerGlitch: true,
        messages: [
          { id: 'cg_be1', senderId: 'cuong', text: 'Tốt lắm thằng ranh. Cảm ơn đã khai thật. Để tao báo sếp qua tận Bình Giã đón mày.', timestamp: '21:18' },
          { id: 'cg_be2', senderId: 'system', text: 'CẢNH BÁO: Bạn vừa để lộ thông tin nhạy cảm với Vũ Mạnh Cường (+45% Nguy hiểm)!', timestamp: '21:18' },
        ],
        nextNodeId: 'cuong_threat',
      },
      cuong_threat: {
        id: 'cuong_threat',
        setFlags: ['cuong_threatened'],
        availability: 'blocked',
        unavailableReason: 'Bạn không thể trả lời cuộc trò chuyện này (Vũ Mạnh Cường đã chặn bạn).',
        messages: [
          { id: 'cg_m4', senderId: 'cuong', text: 'Đường từ nhà mày ra cổng 977 Bình Giã tối đèn lắm. Biết điều thì câm mồm lại.', timestamp: '21:19' },
          { id: 'cg_m5', senderId: 'system', text: 'Vũ Mạnh Cường đã chặn tin nhắn từ bạn.', timestamp: '21:19' },
        ],
      },
    },
  },

  // =========================================================================
  // 9. LỊCH SỬ CHAT CŨ VỚI SIX (MÁY LAI BÂNG)
  // =========================================================================
  {
    id: 'minh_phuonganh_history',
    phone: 'minh',
    title: 'Six',
    subtitle: 'Không thể gửi tin nhắn • Đã chặn từ 21/10',
    participantIds: ['minh', 'phuonganh'],
    avatarId: 'phuonganh',
    staticMessages: [
      { id: 'pa_old_0a', senderId: 'phuonganh', text: 'Ê Bâng ơi tấm anh chụp em ở Bãi Trước đẹp xỉu luôn á, em cài làm hình nền liền nha 🥰', timestamp: '02/10/2026 — 19:05' },
      { id: 'pa_old_0b', senderId: 'minh', text: 'Mẫu xinh sẵn rồi chụp góc nào chả đẹp. Vòng bạc ngôi sao đeo vừa tay không?', timestamp: '02/10/2026 — 19:07' },
      { id: 'pa_old_0c', senderId: 'phuonganh', text: 'Vừa in! Em thề không bao giờ tháo ra luôn á.', timestamp: '02/10/2026 — 19:08' },
      { id: 'pa_old_1', senderId: 'phuonganh', text: 'Bâng ơi nay tan học 5h đợi em cổng phụ 443 nha, thèm bánh khọt quá!', timestamp: '17/10/2026 — 15:20' },
      { id: 'pa_old_2', senderId: 'minh', text: 'Ok công chúa, đứng gốc phượng đợi nè.', timestamp: '17/10/2026 — 15:22' },
      { id: 'pa_old_3', senderId: 'phuonganh', text: 'Chiều nay em đi quay ngoại cảnh với CLB gần Đông Xuyên, tầm 7h em về ngang cổng phụ gặp anh nha.', timestamp: '18/10/2026 — 14:10' },
      { id: 'pa_old_4', senderId: 'phuonganh', text: 'BÂNG ƠI!', timestamp: '18/10/2026 — 19:22' },
      { id: 'pa_old_4b', senderId: 'phuonganh', text: 'ANH VỀ NHÀ NGAY ĐI! ĐỪNG ĐỨNG Ở CỔNG PHỤ NỮA!', timestamp: '18/10/2026 — 19:22' },
      { id: 'pa_old_4c', senderId: 'phuonganh', text: 'Quên chuyện hồi chiều đi. Đừng hỏi gì hết.', timestamp: '18/10/2026 — 19:23' },
      { id: 'pa_old_5', senderId: 'minh', text: 'Ủa Six?! Em bị sao vậy? Sao anh gọi 3 cuộc em không bắt máy?!', timestamp: '18/10/2026 — 19:25' },
      { id: 'pa_old_6', senderId: 'phuonganh', text: 'Mình chia tay đi Bâng. Em chán rồi.', timestamp: '21/10/2026 — 07:05' },
      { id: 'pa_old_6b', senderId: 'phuonganh', text: 'Đừng nhắn tin hay lại gần em ở trường nữa. Phiền lắm.', timestamp: '21/10/2026 — 07:05' },
      { id: 'pa_old_7', senderId: 'system', text: 'Bạn không thể trả lời cuộc trò chuyện này.', timestamp: '21/10/2026 — 07:06' },
    ],
  },

  // =========================================================================
  // MÁY SIX — LỊCH SỬ CHAT TĨNH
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
      { id: 'pclb_1', senderId: 'huy', text: 'Mọi người ơi 18:45 rồi, gom chân máy ngoài rìa KCN Đông Xuyên về trường nha!', timestamp: '18/10/2026 — 18:45' },
      { id: 'pclb_2', senderId: 'nhan', text: 'Ủa Six đâu rồi? Nãy kêu đi tìm góc hoàng hôn phía mấy cái nhà kho cũ mà chưa thấy ra!', timestamp: '18/10/2026 — 18:48' },
      { id: 'pclb_3', senderId: 'huy', text: 'Gọi Six không nghe máy mấy đứa ơi.', timestamp: '18/10/2026 — 18:50' },
      { id: 'pclb_4', senderId: 'phuonganh', text: 'tao về trước rồi. đừng gọi.', timestamp: '18/10/2026 — 18:52' },
      { id: 'pclb_5', senderId: 'huy', text: 'Tối tổng duyệt 12/12 mấy đứa lớp 10-11 cứ về sớm tránh mưa nhé, để anh với Six dọn phòng CLB tầng 3 cho.', timestamp: '12/12/2026 — 18:25' },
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
      { id: 'pan_1', senderId: 'nhan', text: 'Six ơi chiều tan học ra quán Trạm Gío uống trà sữa đi, dạo này tránh mặt tao suốt vậy... !', timestamp: '10/12/2026 — 16:40' },
      { id: 'pan_2', senderId: 'phuonganh', text: 'Xin lỗi Nhàn nha, tối nay tao bận việc gia đình thật sự, hôm tổng duyệt xong tao bù nhé.', timestamp: '10/12/2026 — 17:02' },
      { id: 'pan_3', senderId: 'nhan', text: 'Việc gia đình gì mà 8h tối tao đi ngang Trạm Gío thấy mày ngồi một mình bấm chuyển tiền lia lịa mặt tái mét thế... ! Giấu bạn thân kiểu đó đấy à... !', timestamp: '10/12/2026 — 20:35' },
      { id: 'pan_4', senderId: 'phuonganh', text: 'Nhàn đừng nói ai chuyện này được không? Càng ít người biết càng an toàn cho mày...', timestamp: '10/12/2026 — 20:41' },
      { id: 'pan_5', senderId: 'nhan', text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]', timestamp: '13/12/2026 — 21:02', isDeleted: true },
      { id: 'pan_6', senderId: 'nhan', text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]', timestamp: '13/12/2026 — 21:04', isDeleted: true },
      { id: 'pan_7', senderId: 'nhan', text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]', timestamp: '13/12/2026 — 21:11', isDeleted: true },
      { id: 'pan_8', senderId: 'nhan', text: '[Tin nhắn đã bị thu hồi bởi Nguyễn Lê Hương Nhàn]', timestamp: '13/12/2026 — 21:15', isDeleted: true },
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
      { id: 'pah_1', senderId: 'phuonganh', text: 'Huy ơi chiếc thẻ nhớ 64GB màu đen trong tủ sắt phòng CLB đâu rồi?! Nãy 19:25 em kiểm tra không thấy đâu!', timestamp: '12/12/2026 — 19:31' },
      { id: 'pah_2', senderId: 'huy', text: 'Lúc chiều anh lấy copy file tổng duyệt, để quên dưới cốp xe ngoài hẻm cổng phụ 443 Bùi Thiện Ngộ rồi. Ra đầu hẻm đứng 5 phút anh đem ra trả ngay cho.', timestamp: '12/12/2026 — 19:35' },
      { id: 'pah_3', senderId: 'phuonganh', text: 'Sao anh không đem thẳng lên phòng CLB? Ngoài hẻm tối lắm...', timestamp: '12/12/2026 — 19:37' },
      { id: 'pah_4', senderId: 'huy', text: 'Bác bảo vệ sắp khóa cổng chính rồi em ơi, ra nhanh đi không anh kẹt ở ngoài!', timestamp: '12/12/2026 — 19:39' },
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
      { id: 'pac_1', senderId: 'cuong', text: 'Nhận đủ 4 triệu đợt cuối rồi. Nhưng sếp tao đổi ý: tiền không mua được sự im lặng.', timestamp: '06/12/2026 — 22:15' },
      { id: 'pac_1b', senderId: 'cuong', text: 'Tối thứ Bảy giao bản gốc thẻ nhớ đêm 18/10. Không thì thằng Lai Bâng với con em lớp 10 của mày khỏi đi học yên ổn.', timestamp: '06/12/2026 — 22:15' },
      { id: 'pac_2', senderId: 'phuonganh', text: 'Tôi xóa sạch rồi mà! Làm ơn tha cho gia đình tôi và Bâng đi!', timestamp: '06/12/2026 — 22:19' },
      { id: 'pac_3', senderId: 'cuong', text: 'Đừng diễn. Tụi tao biết mày giấu ở trường Nguyễn Huệ.', timestamp: '06/12/2026 — 22:22' },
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
      { id: 'pape_1', senderId: 'phuongem', text: 'Chị hai ơi nay tổng duyệt mấy giờ chị về? Mẹ nấu canh chua cá đối rồi nè.', timestamp: '12/12/2026 — 18:10' },
      { id: 'pape_2', senderId: 'phuonganh', text: 'Chị sắp xong rồi, tầm 8h hơn chị mua trà sữa về cho bé nha. Nhớ khóa cửa cổng cẩn thận.', timestamp: '12/12/2026 — 18:14' },
      { id: 'pape_3', senderId: 'phuongem', text: 'Chị ơi 9h30 rồi sao chưa về? Em gọi thuê bao rồi chị ơi!!', timestamp: '12/12/2026 — 21:32' },
    ],
  },
];
