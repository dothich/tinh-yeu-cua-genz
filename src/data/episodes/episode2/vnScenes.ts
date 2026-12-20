import { VnScene } from '../../../types/vn';

/**
 * Kịch bản Visual Novel Lai cho Tập 2: "SÔNG DINH KHÔNG ĐÁY".
 * Người chơi trải nghiệm toàn bộ phân cảnh kinh dị ngoài đời thực, đối chất & sinh tồn
 * ở chế độ Visual Novel toàn màn hình, đồng thời lôi Điện Thoại lên giải 6 câu đố hóc búa!
 */
export const EP2_VN_SCENES: Record<string, VnScene> = {
  // =========================================================================
  // CHƯƠNG 2.1: NGƯỜI ĐỨNG DƯỚI CỘT ĐÈN (22:05)
  // =========================================================================
  ep2_intro_room: {
    id: 'ep2_intro_room',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.1',
    title: 'Người Đứng Dưới Cột Đèn',
    location: 'Phòng ngủ Lai Bâng — Hẻm Bình Giã, P. Rạch Dừa',
    timeLabel: '22:05',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    lines: [
      {
        id: 'e2_1_1',
        text: 'Mưa quất ràn rạt lên khung cửa kính. Toàn bộ dãy hẻm Bình Giã vừa chớp tắt điện hai lần liên tiếp rồi tối sầm lại.',
        sfx: 'rain',
      },
      {
        id: 'e2_1_2',
        text: 'Kho Lạnh Số 4 ven Sông Dinh đã trống rỗng trước khi kịp cứu Six. Trên bàn trước mặt tôi chỉ còn ánh sáng lạnh từ màn hình máy tính và chiếc điện thoại kính nứt của em.',
      },
      {
        id: 'e2_1_3',
        text: 'Tôi khẽ hé rèm nhìn xuống hẻm. Dưới cột đèn vàng cuối đường, một bóng áo mưa đen đứng bất động — ống kính điện thoại trên tay hắn chĩa thẳng lên cửa sổ phòng tôi.',
        sfx: 'heartbeat',
        screenFx: 'shake',
      },
      {
        id: 'e2_1_4',
        speakerId: 'minh',
        text: 'Bọn chúng không còn trốn nữa. Từ giây phút này, cả tôi lẫn Giáp Phương Em đều đã nằm trong tầm ngắm...',
      },
    ],
    nextSceneId: 'ep2_trung_trap',
  },

  ep2_trung_trap: {
    id: 'ep2_trung_trap',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.1',
    title: 'Nghi Vấn Người Bạn Thân',
    location: 'Phòng ngủ Lai Bâng — Hẻm Bình Giã',
    timeLabel: '22:14',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'trung',
    featuredEmotion: 'suspicious',
    lines: [
      {
        id: 'e2_1_5',
        speakerId: 'trung',
        emotion: 'neutral',
        text: '“Bâng ơi tao vừa thấy xe cảnh sát chạy ầm ầm ngoài đường 30/4! Mày ổn không? Gửi tao file ảnh gốc đêm 18/10 trong máy Six đi, tao chạy AI phóng to mặt hai thằng trong kho cho!”',
      },
      {
        id: 'e2_1_6',
        text: 'Lời cảnh báo tự hủy của #443 cuối Tập 1 bỗng vang lại trong đầu tôi: đoạn script GPS mà Trung chạy từng gửi 1 gói log ngược về một IP lạ ở Rạch Dừa.',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_1_7',
        speakerId: 'trung',
        emotion: 'suspicious',
        text: '“Nhanh lên mày, mạng khu Rạch Dừa sắp sập vì mưa bão rồi! Gửi bản gốc chưa nén nha!”',
      },
    ],
    choices: [
      {
        id: 'e2_c_trung_real',
        label: 'Gửi thẳng bản ảnh gốc EVIDENCE_1810_KHO4.jpg cho Hà Văn Trung.',
        tone: 'empathetic',
        nextSceneId: 'ep2_trung_after_real',
        exposureDelta: 25,
        trustDelta: { trung: 10 },
        setFlags: ['ep2_sent_real_photo_trung'],
      },
      {
        id: 'e2_c_trung_fake',
        label: 'Cắt bớt góc khuôn mặt và xóa siêu dữ liệu rồi mới gửi bản giả để thử phản ứng của Trung.',
        tone: 'deduction',
        nextSceneId: 'ep2_trung_after_fake',
        trustDelta: { trung: -5 },
        setFlags: ['ep2_sent_fake_photo_trung'],
      },
      {
        id: 'e2_c_trung_refuse',
        label: 'Từ chối thẳng và chất vấn vụ gói log gửi về IP lạ ở Rạch Dừa.',
        tone: 'aggressive',
        nextSceneId: 'ep2_trung_after_refuse',
        trustDelta: { trung: -15 },
        setFlags: ['ep2_confronted_trung'],
      },
    ],
  },

  ep2_trung_after_real: {
    id: 'ep2_trung_after_real',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.2',
    title: 'Hồ Sơ Ma Ở Rạch Dừa',
    location: 'Phòng ngủ Lai Bâng',
    timeLabel: '22:22',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'trung',
    featuredEmotion: 'neutral',
    lines: [
      {
        id: 'e2_2_1a',
        speakerId: 'trung',
        text: '“Ok nhận được rồi! Để tao xử lý... khoan, tự dưng mạng nhà tao rớt, tí tao nhắn lại nha.”',
      },
      {
        id: 'e2_2_2a',
        text: '[CẢNH BÁO: 12 giây sau khi gửi ảnh gốc, thông báo REMOTE_VIEWER_CONNECTED từ IP Rạch Dừa thoáng hiện trên góc màn hình rồi biến mất! Độ lộ diện +25%]',
        sfx: 'glitch',
        screenFx: 'red_flash',
      },
    ],
    nextSceneId: 'ep2_investigate_portal',
  },

  ep2_trung_after_fake: {
    id: 'ep2_trung_after_fake',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.2',
    title: 'Hồ Sơ Ma Ở Rạch Dừa',
    location: 'Phòng ngủ Lai Bâng',
    timeLabel: '22:22',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'trung',
    featuredEmotion: 'suspicious',
    lines: [
      {
        id: 'e2_2_1b',
        speakerId: 'trung',
        emotion: 'suspicious',
        text: '“Ủa Bâng? Sao ảnh này bị cắt mất góc container với mất sạch thông số EXIF rồi? Mày không tin tao hả?”',
      },
      {
        id: 'e2_2_2b',
        text: 'Tôi cố giữ giọng bình tĩnh. Dù Trung có vô tội hay không, thứ duy nhất chắc chắn lúc này là Công ty TNHH Vận Tải Biển Đông Xuyên.',
      },
    ],
    nextSceneId: 'ep2_investigate_portal',
  },

  ep2_trung_after_refuse: {
    id: 'ep2_trung_after_refuse',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.2',
    title: 'Hồ Sơ Ma Ở Rạch Dừa',
    location: 'Phòng ngủ Lai Bâng',
    timeLabel: '22:22',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'trung',
    featuredEmotion: 'angry',
    lines: [
      {
        id: 'e2_2_1c',
        speakerId: 'trung',
        emotion: 'angry',
        text: '“Mày nghe lời thằng #443 ẩn danh mà nghi bạn thân từ hồi lớp 10 hả Bâng?! Cái IP ở Rạch Dừa đó là server proxy tao thuê hồi làm web cho trường! Tùy mày, tự mà điều tra đi!”',
      },
      {
        id: 'e2_2_2c',
        text: 'Trung tắt trạng thái hoạt động. Cảm giác cô độc bủa vây căn phòng tối — tôi chỉ còn cách tự bẻ khóa hồ sơ của Công ty Vận Tải Biển Đông Xuyên.',
      },
    ],
    nextSceneId: 'ep2_investigate_portal',
  },

  // =========================================================================
  // PHA ĐIỀU TRA #1: BẺ KHÓA VẬN ĐƠN CA ĐÊM (MÃ BEN07) & LỊCH THỦY TRIỀU
  // =========================================================================
  ep2_investigate_portal: {
    id: 'ep2_investigate_portal',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.2',
    title: 'Đột Nhập Dữ Liệu Đông Xuyên',
    location: 'Phòng ngủ Lai Bâng — Bàn điều tra',
    timeLabel: '22:35',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    lines: [
      {
        id: 'e2_2_3',
        text: 'Trên Trình duyệt Web và Ghi chú mới đồng bộ từ máy Six, tôi tìm thấy đường dẫn tới sổ vận đơn ca đêm của Công ty TNHH Vận Tải Biển Đông Xuyên.',
      },
      {
        id: 'e2_2_4',
        text: 'Trong 12 chuyến hàng tưởng như bình thường, có 3 chuyến giả mạo trọng lượng để chở người. Hãy mở Điện Thoại, lục Web & Ghi chú, tìm ra **Mã Bến Trung Chuyển (5 ký tự)** rồi gửi vào khung chat với Đại Úy Bốp Bốp hoặc giải mã Ghi chú vận đơn!',
      },
    ],
    investigateGoal: {
      requiredFlag: 'ep2_ben07_solved',
      promptText:
        'Mở Điện Thoại → Trình duyệt Web & Ghi chú trên Máy Six để giải mã 3 vận đơn giả của Công ty Đông Xuyên (tìm Mã Bến 5 ký tự).',
      resumeSceneId: 'ep2_cuong_panic',
    },
  },

  // =========================================================================
  // CHƯƠNG 2.3: CUỘC GỌI TỪ ĐÁY SÔNG & TIN NHẮN CUỐI CỦA VŨ MẠNH CƯỜNG (23:25)
  // =========================================================================
  ep2_cuong_panic: {
    id: 'ep2_cuong_panic',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.3',
    title: 'Con Tốt Bị Bịt Đầu Mối',
    location: 'Phòng ngủ Lai Bâng',
    timeLabel: '23:25',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'cuong',
    featuredEmotion: 'scared',
    lines: [
      {
        id: 'e2_3_1',
        text: 'Ngay khi tôi vừa giải mã xong mã bến trung chuyển BEN07 sát cầu cảng Sông Dinh, một số rác lạ bất ngờ nhắn tới — người gửi khiến tôi lạnh sống lưng: VŨ MẠNH CƯỜNG.',
        sfx: 'glitch',
      },
      {
        id: 'e2_3_2',
        speakerId: 'cuong',
        emotion: 'scared',
        text: '“Lai Bâng! Mày còn thức không?! Đệt mẹ, sếp tao vừa ra lệnh dọn sạch cả tao lẫn thằng Huy đêm nay vì vụ lộ biển số 72C-419.83!”',
      },
      {
        id: 'e2_3_3',
        speakerId: 'cuong',
        emotion: 'shock',
        text: '“Tao đang trốn gần trạm biến áp ven cảng... tụi nó sắp chuyển con bé Six ra khỏi Bến 07 rồi! Đừng tin thằng công an — trong đồn có...”',
        sfx: 'shutter',
      },
      {
        id: 'e2_3_4',
        text: 'Tin nhắn đứt ngang! 3 giây sau chỉ có một tấm ảnh chụp rung nhòe nền đất ướt dính máu, chìa khóa xe rơi vãi và một vũng nước mưa phản chiếu ánh đèn vàng...',
        sfx: 'heartbeat',
        screenFx: 'shake',
      },
    ],
    nextSceneId: 'ep2_house_blackout_1',
    setFlags: ['ep2_cuong_photo_received'],
    unlockClueIds: ['clue_ep2_cuong_puddle'],
  },

  // =========================================================================
  // CHƯƠNG 2.4: SĂN ĐUỔI TRONG ĐÊM CÚP ĐIỆN — SINH TỒN 10 GIÂY/NHỊP (00:12)
  // =========================================================================
  ep2_house_blackout_1: {
    id: 'ep2_house_blackout_1',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.4',
    title: 'Đêm Cúp Điện — Nhà Giáp Phương Em',
    location: 'Nhà riêng gần Chợ Rạch Dừa (Kết nối trực tiếp)',
    timeLabel: '00:12',
    backgroundImg: './assets/vn/bg_phuongem_house_dark.jpg',
    featuredCharacterId: 'phuongem',
    featuredEmotion: 'scared',
    lines: [
      {
        id: 'e2_4_1',
        text: 'TÁCH!! Tiếng ngắt cầu dao điện vang lên chát chúa qua loa điện thoại.',
        sfx: 'caught',
        screenFx: 'blackout',
      },
      {
        id: 'e2_4_2',
        speakerId: 'phuongem',
        emotion: 'scared',
        text: '“Anh Bâng ơi cứu em!! Điện nhà em vừa bị ai đó gạt cầu dao ngoài cổng tắt ngúm rồi! Mẹ còn đang nằm viện, ở nhà chỉ có mình em!”',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_4_3',
        speakerId: 'phuongem',
        emotion: 'shock',
        text: '“Có tiếng cạy ổ khóa cửa sắt sau bếp! Kẹt... kẹt... Em đang đứng ngay hành lang tầng trệt, em phải làm gì bây giờ anh Bâng?!”',
        sfx: 'rattle',
      },
    ],
    timeLimitSec: 12,
    timeoutSceneId: 'ep2_bad_ending_phuongem',
    choices: [
      {
        id: 'e2_surv_1_wrong',
        label: '“Bật đèn pin điện thoại chạy thẳng ra mở cửa chính lao ra đường kêu hàng xóm!”',
        tone: 'aggressive',
        nextSceneId: 'ep2_bad_ending_phuongem',
        exposureDelta: 100,
      },
      {
        id: 'e2_surv_1_ok',
        label: '“TẮT NGAY CHUÔNG & GIẢM ĐỘ SÁNG MÀN HÌNH! Đi chân trần lên gác, chốt cửa phòng chị Six lại — tuyệt đối không bật đèn!”',
        tone: 'calm',
        nextSceneId: 'ep2_house_blackout_2',
        trustDelta: { phuongem: 15 },
      },
    ],
  },

  ep2_house_blackout_2: {
    id: 'ep2_house_blackout_2',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.4',
    title: 'Tiếng Bước Chân Trên Cầu Thang',
    location: 'Tầng 2 — Nhà Giáp Phương Em',
    timeLabel: '00:15',
    backgroundImg: './assets/vn/bg_phuongem_house_dark.jpg',
    featuredCharacterId: 'phuongem',
    featuredEmotion: 'shock',
    lines: [
      {
        id: 'e2_4_4',
        speakerId: 'phuongem',
        emotion: 'scared',
        text: '“Em khóa cửa phòng chị Six rồi... Nhưng hắn phá được cửa sau bếp vào nhà rồi anh ơi! Tiếng đế giày nặng lắm đang đi lên cầu thang...”',
        sfx: 'knock',
      },
      {
        id: 'e2_4_5',
        speakerId: 'phuongem',
        emotion: 'shock',
        text: '“Hắn đang vặn tay nắm cửa phòng này!! Cửa gỗ sắp bung chốt rồi! Trong phòng chỉ có tủ quần áo và cửa sổ ban công thông sang mái tôn nhà bên cạnh!”',
        sfx: 'rattle',
        screenFx: 'shake',
      },
    ],
    timeLimitSec: 10,
    timeoutSceneId: 'ep2_bad_ending_phuongem',
    choices: [
      {
        id: 'e2_surv_2_wrong',
        label: '“Chui vào tủ quần áo nín thở chờ hắn lục xong rồi bỏ đi!”',
        tone: 'calm',
        nextSceneId: 'ep2_bad_ending_phuongem',
        exposureDelta: 100,
      },
      {
        id: 'e2_surv_2_ok',
        label: '“Hắn biết em ở trong phòng rồi — đừng trốn tủ! Leo ngay cửa sổ ban công sang mái tôn nhà bên cạnh, đập cửa gọi chú hàng xóm!”',
        tone: 'deduction',
        nextSceneId: 'ep2_house_survived',
        trustDelta: { phuongem: 20 },
        setFlags: ['ep2_phuongem_saved'],
      },
    ],
  },

  ep2_bad_ending_phuongem: {
    id: 'ep2_bad_ending_phuongem',
    chapterTag: 'BAD ENDING • TẬP 2',
    title: 'Đường Dây Đứt Đoạn',
    location: 'Nhà Giáp Phương Em — P. Rạch Dừa',
    timeLabel: '00:16',
    backgroundImg: './assets/vn/bg_phuongem_house_dark.jpg',
    badEndingReason:
      'CHỈ ĐƯỜNG SAI TRONG ĐÊM CÚP ĐIỆN! Kẻ áo mưa đen đã tóm được Giáp Phương Em ngay trước khi em kịp thoát ra ngoài. Tiếng hét bị bịt chặt rồi đường dây ngắt rụp — mất cả Six lẫn Phương Em, cuộc điều tra hoàn toàn sụp đổ...',
    lines: [
      {
        id: 'e2_bad_1',
        text: 'RẦM!! Tiếng cửa gỗ bị đạp tung vang lên chói tai qua loa điện thoại.',
        sfx: 'caught',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_bad_2',
        speakerId: 'phuongem',
        emotion: 'shock',
        text: '“ANH BÂNG ƠI—!!” [RÈ... TÚT... TÚT... TÚT...]',
      },
    ],
  },

  ep2_house_survived: {
    id: 'ep2_house_survived',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.4',
    title: 'Thoát Hiểm Trong Gang Tấc',
    location: 'Phòng ngủ Lai Bâng',
    timeLabel: '00:28',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'phuongem',
    featuredEmotion: 'sad',
    lines: [
      {
        id: 'e2_4_6',
        speakerId: 'phuongem',
        emotion: 'sad',
        text: '“Em leo sang được nhà chú hàng xóm rồi anh ơi... Đèn nhà chú bật sáng làm tên áo mưa phải bỏ chạy ra con hẻm tối! Em sợ quá...”',
      },
      {
        id: 'e2_4_7',
        text: 'Ngay khi Phương Em vừa an toàn, màn hình điện thoại tôi bỗng giật mạnh — trong nhóm Khối 12 tự động gửi đi một tin nhắn từ CHÍNH TÀI KHOẢN CỦA TÔI: “Tao bỏ cuộc rồi. Đừng tìm Six nữa.”',
        sfx: 'glitch',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_4_8',
        speakerId: 'minh',
        text: 'Tài khoản của tôi đã bị xâm nhập. Nhưng cùng lúc đó, #443 vừa gửi tọa độ bãi Container số 07 sát mép Sông Dinh — nơi chiếc máy ảnh của CLB Truyền thông đang nằm chờ!',
      },
    ],
    nextSceneId: 'ep2_container_07',
  },

  // =========================================================================
  // CHƯƠNG 2.5: CHIẾC CONTAINER SỐ 07 — CÚ SỐC TÂM LÝ (01:05)
  // =========================================================================
  ep2_container_07: {
    id: 'ep2_container_07',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.5',
    title: 'Chiếc Container Số 07',
    location: 'Bãi Container bỏ hoang — Cầu Cảng Sông Dinh',
    timeLabel: '01:05',
    backgroundImg: './assets/vn/bg_song_dinh_port.jpg',
    featuredCharacterId: 'unknown443',
    featuredEmotion: 'shock',
    lines: [
      {
        id: 'e2_5_1',
        text: 'Tiếng còi tàu lai dắt vang trầm đục trên mặt Sông Dinh đen ngòm. #443 vừa bật kết nối hình ảnh trực tiếp từ bên trong Container số 07.',
        sfx: 'horn',
      },
      {
        id: 'e2_5_2',
        speakerId: 'unknown443',
        emotion: 'shock',
        text: '“Lai Bâng... trong này không có con bé Six. Nhưng mày nhìn lên vách tôn phía sau cái bàn sắt đi...”',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_5_3',
        text: 'Dán kín trên vách tôn rỉ sét là hàng chục tấm ảnh chụp lén CHÍNH TÔI đang ngồi trước bàn máy tính ngay tối hôm nay 21/12 — góc chụp từ mái nhà đối diện hẻm Bình Giã!',
        sfx: 'glitch',
        screenFx: 'shake',
      },
      {
        id: 'e2_5_4',
        speakerId: 'unknown443',
        emotion: 'scared',
        text: '“Trên bàn có chiếc ổ cứng di động của anh trai tao — Trần Hải Đăng! Nhưng nó bị khóa 2 lớp. Tao vừa đồng bộ gói dữ liệu sang máy mày rồi, giải mã NGAY đi trước khi tụi nó quay lại bến!”',
      },
    ],
    investigateGoal: {
      requiredFlag: 'ep2_hdd_unlocked',
      promptText:
        'Mở Điện Thoại → Ghi chú trên Máy Six & giải mã Ổ Cứng Trần Hải Đăng (Mật mã 8 số từ ngày mất tích 18/10 + 4 số cuối biển số xe đảo ngược).',
      resumeSceneId: 'ep2_finale_river',
    },
  },

  // =========================================================================
  // CHƯƠNG 2.6: CAO TRÀO — SÔNG DINH KHÔNG ĐÁY (01:52)
  // =========================================================================
  ep2_finale_river: {
    id: 'ep2_finale_river',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.6 — CAO TRÀO',
    title: 'Sông Dinh Không Đáy',
    location: 'Cầu Cảng Sông Dinh — TP. Vũng Tàu',
    timeLabel: '01:52',
    backgroundImg: './assets/vn/bg_song_dinh_port.jpg',
    featuredCharacterId: 'unknown443',
    featuredEmotion: 'shock',
    lines: [
      {
        id: 'e2_6_1',
        text: 'Ổ cứng mở khóa! Đoạn clip 6 giây đêm 18/10 hiện rõ kẻ đứng chỉ tay ra lệnh thủ tiêu Trần Hải Đăng đeo một chiếc đồng hồ dây kim loại chạm khắc — trùng khớp với logo nhà tài trợ trường THPT Nguyễn Huệ!',
        sfx: 'glitch',
      },
      {
        id: 'e2_6_2',
        speakerId: 'unknown443',
        emotion: 'shock',
        text: '“Bâng!! Đèn pha hai chiếc xe vừa bịt kín đầu cầu cảng rồi! Tụi nó phát hiện tao trong Container 07!!”',
        sfx: 'shutter',
      },
      {
        id: 'e2_6_3',
        text: 'PỤP!! Một tiếng súng giảm thanh vang khô khốc, tiếp theo là tiếng rơi ùm nặng nề xuống mặt nước Sông Dinh đen kịt...',
        sfx: 'caught',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_6_4',
        text: 'Toàn bộ hồ sơ bẩn của Công ty Vận Tải Biển Đông Xuyên và đoạn clip 6 giây đang nằm gọn trong tay tôi. Chỉ còn 12 giây trước khi lệnh xóa từ xa quét sạch máy:',
      },
    ],
    timeLimitSec: 14,
    timeoutSceneId: 'ep2_end_leak_public',
    choices: [
      {
        id: 'e2_end_c1',
        label: 'Tung toàn bộ hồ sơ lên mạng & gửi thẳng Công an Tỉnh BR-VT (vượt cấp P. Rạch Dừa) để ép đường dây lộ mặt!',
        tone: 'aggressive',
        nextSceneId: 'ep2_end_leak_public',
        setFlags: ['ep2_ending_public'],
      },
      {
        id: 'e2_end_c2',
        label: 'Giữ kín hồ sơ làm con bài mặc cả — chấp nhận cuộc gọi trực tiếp từ kẻ cầm đầu để câu giờ cho #443 bơi vào bờ!',
        tone: 'deduction',
        nextSceneId: 'ep2_end_bargain',
        exposureDelta: 20,
        setFlags: ['ep2_ending_bargain'],
      },
    ],
  },

  ep2_end_leak_public: {
    id: 'ep2_end_leak_public',
    chapterTag: 'KẾT THÚC TẬP 2 • NHÁNH A',
    title: 'Cơn Bão Truyền Thông',
    location: 'Phường Rạch Dừa, TP. Vũng Tàu',
    timeLabel: '02:10',
    backgroundImg: './assets/vn/bg_song_dinh_port.jpg',
    isEpisodeEnding: true,
    setFlags: ['ep2_completed'],
    lines: [
      {
        id: 'e2_ea_1',
        text: 'Chỉ 10 phút sau khi tôi bấm gửi, toàn bộ hồ sơ vận đơn ma của Công ty Vận Tải Biển Đông Xuyên bùng nổ khắp mạng xã hội Vũng Tàu và đến thẳng tay Đội Trọng Án Công an Tỉnh.',
      },
      {
        id: 'e2_ea_2',
        text: 'Đường dây Đông Xuyên buộc phải rút chạy khẩn cấp khỏi cầu cảng Sông Dinh. Nhưng tin nhắn cuối cùng từ số ẩn danh khiến tim tôi thắt lại:',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_ea_3',
        speakerNameOverride: 'KẺ CẦM ĐẦU',
        text: '“Chơi lớn đấy, Lai Bâng. Muốn gặp lại Six còn nguyên vẹn thì đừng tìm ở Sông Dinh nữa — tìm Bản Sao Thứ Hai ở Chí Linh đi.”',
      },
    ],
  },

  ep2_end_bargain: {
    id: 'ep2_end_bargain',
    chapterTag: 'KẾT THÚC TẬP 2 • NHÁNH B',
    title: 'Giọng Nói Quen Thuộc',
    location: 'Phòng ngủ Lai Bâng — TP. Vũng Tàu',
    timeLabel: '02:12',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    isEpisodeEnding: true,
    setFlags: ['ep2_completed'],
    lines: [
      {
        id: 'e2_eb_1',
        text: 'Tôi khóa tệp hồ sơ lại và bấm chấp nhận cuộc gọi từ số máy ẩn. 4 phút câu giờ đủ để #443 bám được vào cọc tre ven bờ bên kia Sông Dinh gửi về đúng 1 chấm tọa độ xanh.',
      },
      {
        id: 'e2_eb_2',
        text: 'Nhưng thứ khiến tay tôi lạnh toát lại là 5 giây cuối cùng của cuộc gọi — khi kẻ cầm đầu lỡ tắt bộ lọc méo giọng:',
        sfx: 'glitch',
      },
      {
        id: 'e2_eb_3',
        speakerNameOverride: 'KẺ CẦM ĐẦU',
        text: '“Giữ kỹ ổ cứng đó đi, Lai Bâng. Hẹn gặp lại cậu ở trường THPT Nguyễn Huệ... hoặc ở bãi cát Chí Linh.”',
      },
    ],
  },
};
