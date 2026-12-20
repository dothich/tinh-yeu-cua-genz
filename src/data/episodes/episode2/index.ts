import { EpisodeDefinition } from '../../../types/game';
import { EP1_CALL_LOGS, EP1_DIALABLE_NUMBERS } from '../episode1/extraAppsData';
import { EP1_MAP_PINS, EP1_TRANSACTIONS, EP1_VOICE_MEMOS } from '../episode1/phoneData';
import { EP2_VN_SCENES } from './vnScenes';

export { EP2_VN_SCENES };

/**
 * TẬP 2: SÔNG DINH KHÔNG ĐÁY (Visual Novel Lai — Hybrid VN + Điện Thoại)
 * Kết hợp các cảnh Visual Novel toàn màn hình (đối chất, sinh tồn cúp điện 10s, Container 07)
 * với 2 pha điều tra hóc búa trên Điện Thoại (Mật mã Vận đơn BEN07 & Ổ cứng 18103891).
 */
export const EPISODE_2: EpisodeDefinition = {
  id: 'ep2',
  number: 2,
  title: 'Sông Dinh Không Đáy',
  subtitle: 'Visual Novel Lai • Công ty Vận Tải Biển Đông Xuyên & Cầu Cảng Sông Dinh',
  status: 'playable',
  synopsis:
    'Ngay sau đêm Kho Lạnh Số 4 trống rỗng, kẻ áo mưa đen bắt đầu săn ngược lại Lai Bâng và Giáp Phương Em trong cơn bão cúp điện. Trải nghiệm chế độ Visual Novel Lai kịch tính: chỉ đường sinh tồn 10 giây, bẻ khóa vận đơn ma BEN07 và đối mặt cú sốc Container số 07.',
  phoneLockPasscode: '181026',
  phoneLockHint: 'Máy Six đã được mở khóa từ Tập 1.',
  deletedFolderPasscode: '4434',
  deletedFolderHint: 'Mã PIN 4 số từ Tập 1.',
  chapters: [
    {
      id: 'ep2_ch1',
      number: '2.1',
      title: 'Người Đứng Dưới Cột Đèn',
      subtitle: 'Hẻm Bình Giã cúp điện & nghi vấn Hà Văn Trung',
      completeFlag: 'ep2_ben07_solved',
      objectives: [
        { id: 'e2_o1', text: 'Vượt qua cuộc chất vấn đầu đêm với Hà Văn Trung', doneFlag: 'ep2_ben07_solved' },
      ],
    },
    {
      id: 'ep2_ch2',
      number: '2.2',
      title: 'Đêm Cúp Điện & Container Số 07',
      subtitle: 'Giải cứu Giáp Phương Em và bẻ khóa ổ cứng Trần Hải Đăng',
      unlockFlag: 'ep2_ben07_solved',
      completeFlag: 'ep2_completed',
      objectives: [
        { id: 'e2_o2', text: 'Chỉ đường cho Giáp Phương Em thoát kẻ cạy khóa', doneFlag: 'ep2_phuongem_saved' },
        { id: 'e2_o3', text: 'Giải mã Ổ cứng Trần Hải Đăng (8 chữ số)', doneFlag: 'ep2_hdd_unlocked' },
      ],
    },
  ],
  threads: [
    {
      id: 'minh_bopbop',
      phone: 'minh',
      title: 'Đại Úy Bốp Bốp',
      subtitle: 'Điều tra hình sự • P. Rạch Dừa',
      participantIds: ['minh', 'bopbop'],
      avatarId: 'bopbop',
      initialNodeId: 'ep2_bb_start',
      nodes: {
        ep2_bb_start: {
          id: 'ep2_bb_start',
          messages: [
            {
              id: 'e2_bb_1',
              senderId: 'bopbop',
              text: 'Bâng, chú đang giữ hiện trường Kho 4. Nếu cháu lần ra được mã bến trung chuyển từ sổ vận đơn của Công ty Đông Xuyên thì báo chú ngay — đừng tự ý ra bến sông đêm nay!',
              timestamp: '22:30',
            },
          ],
          choices: [
            {
              id: 'e2_bb_c1',
              label: 'Cháu đang đối chiếu sổ vận đơn ca đêm trên Web và Ghi chú máy Six.',
              tone: 'calm',
              nextNodeId: 'ep2_bb_wait',
            },
          ],
        },
        ep2_bb_wait: {
          id: 'ep2_bb_wait',
          messages: [
            {
              id: 'e2_bb_2',
              senderId: 'bopbop',
              text: 'Nhanh lên. Tối 11/12 chú đi công tác Bà Rịa không trực ca — chuyện sổ trực ban bị xóa chú sẽ tự kiểm tra nội bộ.',
              timestamp: '22:32',
            },
          ],
        },
      },
    },
    {
      id: 'minh_trung',
      phone: 'minh',
      title: 'Hà Văn Trung',
      subtitle: '12A1 • Bạn thân',
      participantIds: ['minh', 'trung'],
      avatarId: 'trung',
      initialNodeId: 'ep2_tr_start',
      nodes: {
        ep2_tr_start: {
          id: 'ep2_tr_start',
          messages: [
            {
              id: 'e2_tr_1',
              senderId: 'trung',
              text: 'Mạng Rạch Dừa chập chờn vãi. Tao vừa đẩy bản lưu cổng nội bộ Đông Xuyên với Bảng Thủy Triều Sông Dinh sang Trình duyệt Web của mày rồi đó.',
              timestamp: '22:26',
            },
          ],
        },
      },
    },
  ],
  photos: [
    {
      id: 'photo_ep2_cuong_puddle',
      phone: 'minh',
      title: 'Ảnh cuối từ số rác Vũ Mạnh Cường',
      date: '21/12/2026 — 23:26',
      location: 'Gần Cầu Cảng Sông Dinh (EXIF đã bị xóa)',
      cameraMeta: 'Chụp vội dưới mưa • Mất kết nối ngay sau khi gửi',
      imageSrc: './assets/vn/clue_cuong_puddle.jpg',
      description:
        'Bức ảnh rung nhòe chụp nền nhựa ướt dính máu và chìa khóa xe rơi vãi. Trong vũng nước mưa có ánh đèn vàng phản chiếu ngược một biển hiệu công nghiệp ven bến.',
      requiredFlag: 'ep2_cuong_photo_received',
      clueId: 'clue_ep2_cuong_puddle',
      overlays: [
        {
          type: 'plate',
          xPercent: 52,
          yPercent: 68,
          text: 'BẾN 07 — SÔNG DINH',
          onlyWhenEnhanced: true,
        },
      ],
    },
  ],
  confessions: [],
  notes: [
    {
      id: 'note_ep2_manifest_lock',
      title: '[KHÓA] SỔ VẬN ĐƠN CA ĐÊM — ĐÔNG XUYÊN',
      updatedAt: '21/12/2026 — 22:28',
      isLocked: true,
      lockHint:
        'Tra "Sổ vận đơn ca đêm Đông Xuyên" trong Trình duyệt Web: lọc đúng 3 chuyến hàng GIẢ (xe Ford Ranger 72C-419.83 khai trọng lượng bất hợp lý so với xe bán tải) theo thứ tự thời gian cũ → mới, ghép chữ cái đầu tên hàng + số bến xuất hiện trên bảng thủy triều Sông Dinh (5 ký tự, VD: ABC12).',
      password: 'BEN07',
      puzzleId: 'ep2_puzzle_ben07',
      clueId: 'clue_ep2_ben07',
      setFlagOnUnlock: 'ep2_ben07_solved',
      content:
        'GIẢI MÃ THÀNH CÔNG MÃ BẾN: BEN07 (CẦU CẢNG CONTAINER SỐ 07 — SÔNG DINH)\n\n• 3 chuyến vận đơn giả ngày 18/10, 05/12 và 12/12 đều xuất phát từ Bến 07 lúc 20:30 – 23:30 khi thủy triều Sông Dinh dâng đỉnh.\n• Người ký duyệt tài trợ thiết bị CLB Truyền thông THPT Nguyễn Huệ trùng chữ ký viết tắt với cổ đông ẩn danh của Công ty TNHH Vận Tải Biển Đông Xuyên.\n\n[Quay lại màn hình Visual Novel để tiếp tục diễn biến!]',
    },
    {
      id: 'note_ep2_hdd_lock',
      title: '[KHÓA 2 LỚP] Ổ CỨNG TRẦN HẢI ĐĂNG (CONTAINER 07)',
      updatedAt: '22/12/2026 — 01:08',
      isLocked: true,
      lockHint:
        'Mật mã 8 chữ số do Trần Hải Đăng đặt: Ngày tháng biến cố (DDMM) ghép với 4 chữ số cuối biển số chiếc bán tải đen 72C-419.83 NHƯNG viết ĐẢO NGƯỢC lại.',
      password: '18103891',
      puzzleId: 'ep2_puzzle_hdd',
      clueId: 'clue_ep2_hdd',
      setFlagOnUnlock: 'ep2_hdd_unlocked',
      content:
        'GIẢI MÃ THÀNH CÔNG Ổ CỨNG TRẦN HẢI ĐĂNG!\n\n• Tệp CLIP_1810_6SEC.mp4: Kẻ ra lệnh thủ tiêu Trần Hải Đăng đêm 18/10 đeo chiếc đồng hồ dây kim loại chạm khắc logo nhà tài trợ THPT Nguyễn Huệ.\n• Đường dây rửa tiền & buôn lậu hàng đông lạnh hoạt động xuyên suốt từ Cảng Sông Dinh sang Bãi Cát Chí Linh.\n\n[Quay lại màn hình Visual Novel ngay — #443 đang gặp nguy hiểm!]',
    },
  ],
  voiceMemos: EP1_VOICE_MEMOS,
  transactions: EP1_TRANSACTIONS,
  mapPins: EP1_MAP_PINS,
  webArticles: [
    {
      id: 'web_ep2_manifest',
      url: 'https://portal.dongxuyen-logistics.vn/van-don-ca-dem',
      siteName: 'Cổng Nội Bộ — Công ty TNHH Vận Tải Biển Đông Xuyên',
      title: 'Sổ Vận Đơn Ca Đêm (Trích xuất ngoại tuyến bởi Hà Văn Trung)',
      publishedAt: 'Cập nhật: 21/12/2026 — 22:25',
      keywords: ['van don', 'dong xuyen', 'ben 07', '72c-419.83', 'ca dem', 'kho 4'],
      snippet:
        'Danh sách các chuyến xe ca đêm chạy trục Đường 30/4 — KCN Đông Xuyên — Sông Dinh. Chú ý tải trọng bất thường của xe bán tải 72C-419.83.',
      body: `NHẬT KÝ VẬN ĐƠN CA ĐÊM — CÔNG TY VẬN TẢI BIỂN ĐÔNG XUYÊN
(Lưu ý: Xe bán tải Ford Ranger 72C-419.83 chỉ chở tối đa ~900 kg, nhưng 3 chuyến dưới đây khai báo bất thường và đều chạy đêm mưa lớn!)

1. [18/10 — 19:00] Xe 72C-419.83 • Hàng: "Băng đá công nghiệp" • Khai báo: 4.500 kg (BẤT THƯỜNG!)
2. [01/11 — 08:15] Xe tải 72C-102.11 • Hàng: "Cá nục đông lạnh" • Khai báo: 3.200 kg (Hợp lệ)
3. [05/12 — 23:10] Xe 72C-419.83 • Hàng: "Ép kiện lưới cá" • Khai báo: 5.100 kg (BẤT THƯỜNG!)
4. [12/12 — 20:05] Xe 72C-419.83 • Hàng: "Nước đá cây kho lạnh" • Khai báo: 4.800 kg (BẤT THƯỜNG!)

→ Ký tự đầu 3 chuyến giả (không dấu, cũ → mới): B - E - N.`,
      isSuggestedBookmark: true,
    },
    {
      id: 'web_ep2_tide',
      url: 'https://thuytrieu-vungtau.vn/song-dinh-21-12-2026',
      siteName: 'Trạm Khí Tượng Thủy Văn Vũng Tàu',
      title: 'Bảng Thủy Triều Sông Dinh — Đêm 21/12/2026 & Các Cầu Cảng KCN Đông Xuyên',
      publishedAt: '21/12/2026 — 18:00',
      keywords: ['thuy trieu', 'song dinh', 'ben 07', 'container', 'cau cang', 'vung tau'],
      snippet:
        'Đỉnh triều đêm 21/12 rơi vào 23:30 (+3,8m). Chỉ duy nhất Cầu Cảng Container số 07 có tàu lai dắt dầu khí neo đậu đêm nay.',
      body: `DỰ BÁO THỦY TRIỀU SÔNG DINH — ĐÊM 21/12/2026:
• 22:00: +3,2m — Mưa rào kèm gió giật cấp 6.
• 23:30: +3,8m (ĐỈNH TRIỀU) — Nước ngập bậc cầu thang số 4 tại Bến 07.

TÌNH TRẠNG CÁC BẾN CẢNG ĐÊM NAY:
• Bến 02 (Cảng cá): Đóng cửa bảo trì từ 19:00.
• Bến 04 (Kho Lạnh Số 4): Đang bị Công an P. Rạch Dừa phong tỏa.
• BẾN 07 (Bãi Container bỏ hoang): Đèn cảng tắt, ghi nhận 01 tàu lai dắt dầu khí neo tạm lúc 23:30.`,
      isSuggestedBookmark: true,
    },
  ],
  callLogs: EP1_CALL_LOGS,
  dialableNumbers: EP1_DIALABLE_NUMBERS,
  incomingCalls: [],
  cutscenes: [],
  flashlightItems: [],
  clues: [
    {
      id: 'clue_ep2_ben07',
      title: 'Mã Bến Trung Chuyển BEN07',
      shortLabel: 'Bến 07 Sông Dinh',
      category: 'web',
      summary: '3 vận đơn giả mạo tải trọng của xe 72C-419.83 khớp với Cầu Cảng Container số 07 ven Sông Dinh lúc đỉnh triều 23:30.',
      sourceApp: 'notes',
      sourcePhone: 'phuonganh',
      defaultPos: { x: 24, y: 24 },
      relatedCharacterId: 'cuong',
    },
    {
      id: 'clue_ep2_cuong_puddle',
      title: 'Ảnh vũng nước cuối của Vũ Mạnh Cường',
      shortLabel: 'Ảnh cuối Cường',
      category: 'photo',
      summary: 'Vũ Mạnh Cường bị bịt đầu mối gần Bến 07 khi định tiết lộ tay trong công an.',
      sourceApp: 'gallery',
      sourcePhone: 'minh',
      defaultPos: { x: 290, y: 24 },
      relatedCharacterId: 'cuong',
      imageThumb: './assets/vn/clue_cuong_puddle.jpg',
    },
    {
      id: 'clue_ep2_hdd',
      title: 'Ổ cứng Trần Hải Đăng (Clip 6 giây)',
      shortLabel: 'Ổ cứng 18/10',
      category: 'note',
      summary: 'Đoạn clip 6 giây đêm 18/10 ghi lại chiếc đồng hồ logo nhà tài trợ trường THPT Nguyễn Huệ.',
      sourceApp: 'notes',
      sourcePhone: 'phuonganh',
      defaultPos: { x: 556, y: 24 },
      relatedCharacterId: 'unknown443',
    },
  ],
  deductions: [],
  puzzles: [
    {
      id: 'ep2_puzzle_ben07',
      chapterId: 'ep2_ch1',
      title: 'Mật mã Vận đơn Ca đêm (5 ký tự)',
      objective: 'Giải mã Sổ vận đơn ca đêm Công ty Đông Xuyên trong Ghi chú Máy Six.',
      answer: 'BEN07',
      completedFlag: 'ep2_ben07_solved',
      hints: [
        'Tầng 1: Mở Trình duyệt Web → đọc bài "Sổ Vận Đơn Ca Đêm" và "Bảng Thủy Triều Sông Dinh".',
        'Tầng 2: Ghép chữ cái đầu (không dấu) của 3 chuyến xe bán tải 72C-419.83 khai báo tải trọng bất thường: B - E - N, nối với số bến có tàu neo đêm nay (07).',
        'Đáp án chính xác: Nhập BEN07 vào Ghi chú bị khóa trên Máy Six.',
      ],
    },
    {
      id: 'ep2_puzzle_hdd',
      chapterId: 'ep2_ch2',
      title: 'Mật mã 8 số — Ổ cứng Trần Hải Đăng',
      objective: 'Mở khóa ổ cứng di động của Trần Hải Đăng trong Ghi chú Máy Six.',
      answer: '18103891',
      completedFlag: 'ep2_hdd_unlocked',
      hints: [
        'Tầng 1: Ngày tháng biến cố 18/10 viết dạng DDMM là 1810.',
        'Tầng 2: 4 chữ số cuối biển số 72C-419.83 là 1983 — đảo ngược lại thành 3891.',
        'Đáp án chính xác: Ghép 1810 + 3891 → Nhập 18103891 vào Ghi chú Ổ cứng trên Máy Six.',
      ],
    },
  ],
};
