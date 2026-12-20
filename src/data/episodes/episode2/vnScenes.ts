import { VnScene } from '../../../types/vn';

/**
 * Kịch bản Visual Novel Lai — TẬP 2: "SÔNG DINH KHÔNG ĐÁY" (DARK HORROR / BLOOD CUT).
 * Tông màu: Trinh thám hình sự nặng đô, trần trụi, ngột ngạt, rình rập và ám ảnh máu lạnh.
 */
export const EP2_VN_SCENES: Record<string, VnScene> = {
  // =========================================================================
  // CHƯƠNG 2.1: CHIẾC HỘP XỐP ƯỚP ĐÁ & NGƯỜI ĐỨNG DƯỚI CỘT ĐÈN (22:05)
  // =========================================================================
  ep2_intro_room: {
    id: 'ep2_intro_room',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.1 — DARK CUT',
    title: 'Chiếc Hộp Xốp Trước Cổng',
    location: 'Phòng ngủ Lai Bâng — Hẻm Bình Giã, P. Rạch Dừa',
    timeLabel: '22:05',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    lines: [
      {
        id: 'e2_1_1',
        text: 'Mưa quất ràn rạt lên khung cửa kính. Cả dãy hẻm Bình Giã vừa chớp điện hai nhịp rồi tắt ngóm, chỉ còn tiếng nước mưa nhỏ tong tỏng ngoài mái tôn.',
        sfx: 'rain',
      },
      {
        id: 'e2_1_2',
        text: 'Trên bàn trước mặt tôi, chiếc điện thoại nứt kính của Six rung lên một hồi dài — tin nhắn hình ảnh từ Giáp Phương Em vừa đổ tới khiến dạ dày tôi thắt lại.',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_1_3',
        text: 'Trước cổng nhà Phương Em là một chiếc hộp xốp ướp đá lạnh rỉ nước đỏ sẫm. Bên trong là một lọn tóc đen bị cắt nham nhở còn dính vết máu khô, cột cùng chiếc dây buộc tóc của Six và mảnh giấy ướt sũng: “MÀY CHẬM 4 PHÚT RỒI, LAI BÂNG.”',
        sfx: 'glitch',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_1_4',
        text: 'Tôi run tay hé rèm nhìn xuống hẻm. Dưới cột đèn vàng chập chờn cuối đường, một bóng áo mưa đen đứng bất động — trên tay hắn nhỏ từng giọt nước mưa hòa thứ gì đó đen sẫm xuống mặt nhựa đường.',
        sfx: 'heartbeat',
        screenFx: 'shake',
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
        text: '“Bâng ơi tao vừa nghe tin ở Kho 4 có vết máu tươi mới bị dội thuốc tẩy! Mày gửi tao file ảnh gốc đêm 18/10 trong máy Six đi, tao chạy lọc sáng soi mặt hai thằng đồ tể trong kho cho!”',
      },
      {
        id: 'e2_1_6',
        text: 'Cảnh báo tự hủy của #443 cuối Tập 1 chợt vang lên lạnh gáy: đoạn script của Trung từng gửi 1 gói log ngược về IP lạ ở Rạch Dừa. Nếu Trung là tai mắt, gửi ảnh gốc đồng nghĩa tự ký án tử cho cả Six lẫn tôi.',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_1_7',
        speakerId: 'trung',
        emotion: 'suspicious',
        text: '“Gửi bản gốc chưa nén đi mày! Đừng chần chừ nữa, mưa bão sắp đánh sập mạng khu Rạch Dừa rồi!”',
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
        label: 'Cắt bớt góc khuôn mặt và xóa siêu dữ liệu rồi gửi bản giả để thử phản ứng của Trung.',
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
        text: '[CẢNH BÁO ĐỎ: 12 giây sau khi gửi ảnh gốc, khung hệ thống nháy lên dòng chữ REMOTE_VIEWER_CONNECTED (IP Rạch Dừa) — ai đó vừa nhìn thẳng qua webcam máy tính bạn! Độ lộ diện +25%]',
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
        text: '“Ủa Bâng? Sao ảnh này bị cắt mất góc container với mất sạch thông số EXIF rồi? Mày nghi tao thật hả?”',
      },
      {
        id: 'e2_2_2b',
        text: 'Tôi im lặng không giải thích. Trong trò chơi này, lòng tin đặt nhầm chỗ phải trả giá bằng máu.',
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
        text: '“Mày tin thằng #443 ẩn danh hơn bạn thân 3 năm cấp ba hả Bâng?! Cái IP ở Rạch Dừa là server proxy tao thuê hồi làm web cho trường! Tùy mày, tự mà bơi đi!”',
      },
      {
        id: 'e2_2_2c',
        text: 'Trung tắt trạng thái hoạt động. Tôi chỉ còn một mình giữa căn phòng tối và sổ vận đơn đẫm máu của Công ty Vận Tải Biển Đông Xuyên.',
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
    title: 'Đột Nhập Sổ Vận Đơn Đẫm Máu',
    location: 'Phòng ngủ Lai Bâng — Bàn điều tra',
    timeLabel: '22:35',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    lines: [
      {
        id: 'e2_2_3',
        text: 'Trong sổ vận đơn ca đêm vừa trích xuất từ Công ty TNHH Vận Tải Biển Đông Xuyên, suốt 2 tháng qua luôn có những chuyến “Hàng Đông Lạnh Đặc Biệt” chạy đúng các đêm mưa bão.',
      },
      {
        id: 'e2_2_4',
        text: 'Hãy mở Điện Thoại → Trình duyệt Web & Ghi chú trên Máy Six để lọc ra 3 vận đơn giả của chiếc bán tải 72C-419.83, ghép ra Mã Bến Trung Chuyển (5 ký tự) để mở khóa hồ sơ!',
      },
    ],
    investigateGoal: {
      requiredFlag: 'ep2_ben07_solved',
      promptText:
        'Mở Điện Thoại → Trình duyệt Web (Sổ vận đơn + Bảng Thủy Triều) & giải mã Ghi chú bị khóa trên Máy Six (5 ký tự).',
      resumeSceneId: 'ep2_cuong_panic',
    },
  },

  // =========================================================================
  // CHƯƠNG 2.3: XÁC CHẾT VEN CẢNG — TIN NHẮN CUỐI CỦA VŨ MẠNH CƯỜNG (23:25)
  // =========================================================================
  ep2_cuong_panic: {
    id: 'ep2_cuong_panic',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.3',
    title: 'Con Chó Phản Chủ Xuống Đáy Sông',
    location: 'Phòng ngủ Lai Bâng',
    timeLabel: '23:25',
    backgroundImg: './assets/vn/bg_bang_room_night.jpg',
    featuredCharacterId: 'cuong',
    featuredEmotion: 'shock',
    lines: [
      {
        id: 'e2_3_1',
        text: 'Vừa giải xong mã bến BEN07, một số rác lạ bất ngờ nhắn tới dồn dập — chính là VŨ MẠNH CƯỜNG, nhưng lần này gã côn đồ đang run rẩy thảm hại như con thú bị dồn vào góc chết.',
        sfx: 'glitch',
      },
      {
        id: 'e2_3_2',
        speakerId: 'cuong',
        emotion: 'scared',
        text: '“Lai Bâng!! Cứu tao với!! Sếp tao cho hai thằng cầm tuýp sắt với dây thừng đi dọn sạch cả tao lẫn thằng Huy đêm nay rồi!! Chân tao bị tụi nó chém rách bươm, tao đang bò trốn sau trạm biến áp...”',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_3_3',
        speakerId: 'cuong',
        emotion: 'shock',
        text: '“Tụi nó giữ con bé Six ở Bến 07 sắp ném xuống sông phi tang giống thằng kế toán! Đừng tin thằng công an — chính thằng...”',
        sfx: 'caught',
        screenFx: 'shake',
      },
      {
        id: 'e2_3_4',
        text: 'Một tấm ảnh rung nhòe bắn thẳng vào màn hình: vũng máu đỏ đặc loang lổ trên nền nhựa ướt, chiếc chìa khóa xe văng bên cạnh một vệt kéo lê dài đẫm máu hướng thẳng ra mép Sông Dinh...',
        sfx: 'shutter',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_3_5',
        speakerNameOverride: 'TỪ ĐIỆN THOẠI VŨ MẠNH CƯỜNG',
        text: '“Con chó phản chủ đã xuống đáy sông rồi. Tới lượt mày và con em lớp 10.”',
        sfx: 'glitch',
      },
    ],
    nextSceneId: 'ep2_house_blackout_1',
    setFlags: ['ep2_cuong_photo_received'],
    unlockClueIds: ['clue_ep2_cuong_puddle'],
  },

  // =========================================================================
  // CHƯƠNG 2.4: LƯỠI XÀ BENG TRONG ĐÊM CÚP ĐIỆN — SINH TỒN 10 GIÂY (00:12)
  // =========================================================================
  ep2_house_blackout_1: {
    id: 'ep2_house_blackout_1',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.4 — SINH TỒN',
    title: 'Lưỡi Xà Beng Sau Cửa Bếp',
    location: 'Nhà Giáp Phương Em — P. Rạch Dừa (Đường dây trực tiếp)',
    timeLabel: '00:12',
    backgroundImg: './assets/vn/bg_phuongem_house_dark.jpg',
    featuredCharacterId: 'phuongem',
    featuredEmotion: 'scared',
    lines: [
      {
        id: 'e2_4_1',
        text: 'TÁCH!! Tiếng ngắt cầu dao điện nổ đanh gọn qua loa điện thoại. Toàn bộ căn nhà Phương Em chìm vào bóng tối đặc quánh.',
        sfx: 'caught',
        screenFx: 'blackout',
      },
      {
        id: 'e2_4_2',
        speakerId: 'phuongem',
        emotion: 'scared',
        text: '“Anh Bâng ơi cứu em!! Có ai đó cắt điện ngoài cổng rồi! Ngoài cửa kính sau bếp có tiếng sắt cào rít lên ghê lắm... KÉT... KÉT... Hắn đang vẽ dấu X bằng thứ gì đỏ lòm lên kính!!”',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_4_3',
        speakerId: 'phuongem',
        emotion: 'shock',
        text: '“Ổ khóa cửa bếp sắp gãy rồi anh ơi!! Em đang đứng giữa hành lang tầng trệt, tay em run quá không cầm nổi điện thoại nữa!!”',
        sfx: 'rattle',
        screenFx: 'shake',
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
        label: '“TẮT NGAY CHUÔNG & HẠ SÁNG MÀN HÌNH! Đi chân trần lên gác, chốt cửa phòng chị Six lại — tuyệt đối không phát ra tiếng động!”',
        tone: 'calm',
        nextSceneId: 'ep2_house_blackout_2',
        trustDelta: { phuongem: 15 },
      },
    ],
  },

  ep2_house_blackout_2: {
    id: 'ep2_house_blackout_2',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.4 — SINH TỒN',
    title: 'Máu Qua Khe Cửa Gỗ',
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
        text: '“RẦM!! Cửa bếp bung rồi! Tiếng ủng cao su ướt sũng kéo theo thanh sắt lê kèn kẹt trên từng bậc cầu thang đi lên đây...”',
        sfx: 'knock',
      },
      {
        id: 'e2_4_5',
        speakerId: 'phuongem',
        emotion: 'shock',
        text: '“Á!! Lưỡi xà beng vừa đâm thủng khe cửa gỗ ngay sát mặt em — mảnh gỗ bắn rách cổ tay em chảy máu rồi!! Trong phòng chỉ có tủ quần áo và cửa sổ ban công thông sang mái tôn nhà bên cạnh!”',
        sfx: 'caught',
        screenFx: 'red_flash',
      },
    ],
    timeLimitSec: 10,
    timeoutSceneId: 'ep2_bad_ending_phuongem',
    choices: [
      {
        id: 'e2_surv_2_wrong',
        label: '“Chui vào tủ quần áo bịt miệng nín thở chờ hắn lục xong rồi bỏ đi!”',
        tone: 'calm',
        nextSceneId: 'ep2_bad_ending_phuongem',
        exposureDelta: 100,
      },
      {
        id: 'e2_surv_2_ok',
        label: '“Hắn thấy máu em rồi — đừng trốn tủ! Leo ngay cửa sổ ban công sang mái tôn nhà bên cạnh, đập vỡ cửa kính gọi chú hàng xóm!”',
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
    title: 'Tiếng Kéo Lê Trong Đêm',
    location: 'Nhà Giáp Phương Em — P. Rạch Dừa',
    timeLabel: '00:16',
    backgroundImg: './assets/vn/bg_phuongem_house_dark.jpg',
    badEndingReason:
      'CHỈ ĐƯỜNG SAI TRONG ĐÊM CÚP ĐIỆN! Kẻ áo mưa đen đạp tung cửa gỗ, túm tóc Giáp Phương Em lôi ngược xuống cầu thang. Tiếng thét bị bịt chặt bằng băng keo, chỉ còn tiếng thanh sắt rơi loảng xoảng và vệt máu kéo dài ra đầu hẻm...',
    lines: [
      {
        id: 'e2_bad_1',
        text: 'RẦM!! Cánh cửa gỗ gãy đôi. Tiếng thét xé lòng của Phương Em nghẹn lại trong tiếng băng keo kéo rẹt.',
        sfx: 'caught',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_bad_2',
        speakerId: 'phuongem',
        emotion: 'shock',
        text: '“ANH BÂNG ƠI... ĐỪNG... ƯM—!!” [RÈ... TÚT... TÚT... TÚT...]',
      },
    ],
  },

  ep2_house_survived: {
    id: 'ep2_house_survived',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.4',
    title: 'Thoát Chết Trong Gang Tấc',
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
        text: '“Em nhảy sang được mái tôn nhà chú hàng xóm rồi anh ơi... Cổ tay em chảy nhiều máu lắm nhưng chú đang gọi công an rồi, tên áo mưa vừa bỏ chạy ra hẻm!”',
      },
      {
        id: 'e2_4_7',
        text: 'Ngay giây đó, màn hình điện thoại tôi giật đỏ rực — trong nhóm Khối 12 tự động gửi đi một tin nhắn từ CHÍNH TÀI KHOẢN CỦA TÔI: “Tao bỏ cuộc rồi. Đừng tìm Six nữa.”',
        sfx: 'glitch',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_4_8',
        speakerId: 'minh',
        text: 'Tài khoản của tôi đã bị chiếm quyền. Nhưng #443 vừa gửi tín hiệu khẩn từ bãi Container số 07 ven Sông Dinh — thứ bên trong đó còn kinh hoàng hơn mọi suy đoán của tôi!',
      },
    ],
    nextSceneId: 'ep2_container_07',
  },

  // =========================================================================
  // CHƯƠNG 2.5: CONTAINER SỐ 07 — LÒ MỔ BỎ HOANG (01:05)
  // =========================================================================
  ep2_container_07: {
    id: 'ep2_container_07',
    chapterTag: 'TẬP 2 • CHƯƠNG 2.5 — KINH DỊ',
    title: 'Lò Mổ Container Số 07',
    location: 'Bãi Container bỏ hoang — Cầu Cảng Sông Dinh',
    timeLabel: '01:05',
    backgroundImg: './assets/vn/bg_song_dinh_port.jpg',
    featuredCharacterId: 'unknown443',
    featuredEmotion: 'shock',
    lines: [
      {
        id: 'e2_5_1',
        text: 'Tiếng còi tàu lai dắt vang trầm đục trên mặt Sông Dinh đen ngòm. #443 vừa bật truyền hình trực tiếp từ bên trong Container số 07.',
        sfx: 'horn',
      },
      {
        id: 'e2_5_2',
        speakerId: 'unknown443',
        emotion: 'shock',
        text: '“Mùi thuốc tẩy Clo trộn mùi máu tanh nồng nặc... Giữa sàn sắt có một chiếc ghế trói đầy dây rút nhựa đứt phựt dính máu tươi, cạnh đó là hai chiếc móng tay gãy cào xước cả vách tôn...”',
        sfx: 'heartbeat',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_5_3',
        text: 'Khi ống kính lia lên vách tôn phía sau chiếc ghế, máu trong người tôi đông cứng lại: hàng chục tấm ảnh chụp lén CHÍNH TÔI ngồi trước máy tính tối nay 21/12 bị ghim bằng đinh rỉ — mắt tôi trong ảnh bị rạch chéo bằng dao lam!',
        sfx: 'glitch',
        screenFx: 'shake',
      },
      {
        id: 'e2_5_4',
        speakerId: 'unknown443',
        emotion: 'scared',
        text: '“Cạnh chiếc máy ảnh CLB Truyền thông có ổ cứng di động dính máu của anh trai tao — Trần Hải Đăng! Tao vừa đồng bộ dữ liệu khóa sang máy mày, giải mã NGAY đi trước khi tụi nó quay lại bến!”',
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
        text: 'Ổ cứng mở khóa! Đoạn clip 6 giây đêm 18/10 hiện rõ cảnh hai tên đồ tể kéo lê cái xác bọc bạt xanh thấm máu của Trần Hải Đăng ra mép cầu cảng buộc tạ sắt — kẻ đứng chỉ tay ra lệnh đeo chiếc đồng hồ khắc logo nhà tài trợ THPT Nguyễn Huệ!',
        sfx: 'glitch',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_6_2',
        speakerId: 'unknown443',
        emotion: 'shock',
        text: '“Bâng!! Hai chiếc bán tải vừa bịt kín đầu cầu cảng rồi! Tụi nó thấy ánh đèn trong Container 07!!”',
        sfx: 'shutter',
      },
      {
        id: 'e2_6_3',
        text: 'PỤP!! PỤP!! Hai tiếng súng giảm thanh vang khô khốc. #443 gầm lên đau đớn rồi rơi ùm xuống mặt nước Sông Dinh đen kịt — dưới ánh đèn pha vàng vọt, một vệt máu đỏ thẫm loang dần trên mặt sóng...',
        sfx: 'caught',
        screenFx: 'red_flash',
      },
      {
        id: 'e2_6_4',
        text: 'Toàn bộ hồ sơ đẫm máu của Công ty Đông Xuyên và đoạn clip hành quyết 6 giây đang nằm trong tay tôi. Chỉ còn 14 giây trước khi lệnh xóa từ xa quét sạch máy:',
      },
    ],
    timeLimitSec: 14,
    timeoutSceneId: 'ep2_end_leak_public',
    choices: [
      {
        id: 'e2_end_c1',
        label: 'Tung toàn bộ clip hành quyết & hồ sơ lên mạng + gửi thẳng Công an Tỉnh BR-VT (vượt cấp P. Rạch Dừa)!',
        tone: 'aggressive',
        nextSceneId: 'ep2_end_leak_public',
        setFlags: ['ep2_ending_public'],
      },
      {
        id: 'e2_end_c2',
        label: 'Giữ kín clip làm con bài mặc cả — nhận cuộc gọi trực tiếp từ kẻ cầm đầu để câu giờ cho #443 bơi vào bờ!',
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
    title: 'Cơn Bão Máu Trên Mạng',
    location: 'Phường Rạch Dừa, TP. Vũng Tàu',
    timeLabel: '02:10',
    backgroundImg: './assets/vn/bg_song_dinh_port.jpg',
    isEpisodeEnding: true,
    setFlags: ['ep2_completed'],
    lines: [
      {
        id: 'e2_ea_1',
        text: 'Chỉ 10 phút sau khi tôi bấm gửi, đoạn clip hành quyết 6 giây và toàn bộ hồ sơ vận đơn ma bùng nổ khắp mạng xã hội Vũng Tàu và đến thẳng tay Đội Trọng Án Công an Tỉnh.',
      },
      {
        id: 'e2_ea_2',
        text: 'Đường dây Đông Xuyên buộc phải rút chạy khẩn cấp khỏi cầu cảng Sông Dinh. Nhưng tin nhắn cuối cùng từ số ẩn danh khiến máu trong người tôi lạnh buốt:',
        sfx: 'heartbeat',
      },
      {
        id: 'e2_ea_3',
        speakerNameOverride: 'KẺ CẦM ĐẦU',
        text: '“Chơi lớn đấy, Lai Bâng. Muốn thấy Six còn đủ lành lặn thì đừng tìm dưới đáy Sông Dinh nữa — tìm Bản Sao Thứ Hai ngoài bãi cát Chí Linh đi.”',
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
        text: 'Tôi khóa tệp clip lại và bấm chấp nhận cuộc gọi từ số máy ẩn. 4 phút câu giờ đủ để #443 bị thương ở vai bám được vào cọc tre ven bờ bên kia Sông Dinh gửi về đúng 1 chấm tọa độ xanh.',
      },
      {
        id: 'e2_eb_2',
        text: 'Nhưng thứ khiến tay tôi run bần bật lại là 5 giây cuối cùng của cuộc gọi — khi kẻ cầm đầu lỡ tắt bộ lọc méo giọng:',
        sfx: 'glitch',
      },
      {
        id: 'e2_eb_3',
        speakerNameOverride: 'KẺ CẦM ĐẦU',
        text: '“Giữ kỹ ổ cứng dính máu đó đi, Lai Bâng. Hẹn gặp lại cậu ở trường THPT Nguyễn Huệ... hoặc ở bãi cát Chí Linh.”',
      },
    ],
  },
};
