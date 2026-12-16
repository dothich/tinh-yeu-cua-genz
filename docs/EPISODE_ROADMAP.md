# Lộ trình Phát triển & Hướng dẫn Mở rộng — Tình yêu của GenZ (Tập 1 → Tập 4)

> Tài liệu này **KHÔNG chứa spoiler chân tướng cuối cùng** — bạn có thể đọc thoải mái trước khi chơi Tập 1.
> *(Tài liệu chứa toàn bộ chân tướng & cú twist cho các tập sau nằm riêng ở `docs/STORY_BIBLE_SPOILERS.md` — chỉ mở khi đã phá đảo Tập 1 hoặc chuẩn bị code Tập 2!)*

---

## 1. Danh sách Nhân vật Cốt lõi (Cố định xuyên suốt 4 Tập)
Toàn bộ danh sách nhân vật được định nghĩa tập trung tại `src/data/characters.ts` (đổi tên hoặc thông tin 1 chỗ sẽ áp dụng toàn bộ game):

- **Lai Bâng** (`minh`) — Nhân vật chính (người chơi nhập vai), lớp 12, Trường THPT Nguyễn Huệ (Vũng Tàu).
- **Six** (`phuonganh`) — Người yêu cũ của Lai Bâng, mất tích bí ẩn đêm 12/12 sau buổi tổng duyệt văn nghệ.
- **Nguyễn Lê Hương Nhàn** (`nhan`) — Bạn thân nữ của Six.
- **Đặng Gia Huy** (`huy`) — Hội trưởng CLB Truyền thông THPT Nguyễn Huệ, người thân thiết với Six sau khi cô chia tay Bâng.
- **Hà Văn Trung** (`trung`) — Bạn thân rành công nghệ của Lai Bâng.
- **Vũ Mạnh Cường** (`cuong`) — Đàn anh khóa trên mờ ám quanh tuyến đường Bình Giã – Rạch Dừa.
- **Giáp Phương Em** (`phuongem`) — Em gái ruột của Six.
- **Đại Úy Bốp Bốp** (`bopbop`) — Cán bộ điều tra hình sự khu vực Phường Rạch Dừa.
- **KHÔNG_TÊN // #443** (`unknown443`) — Tài khoản ẩn danh gửi chiếc điện thoại nứt màn hình cho Bâng.

---

## 2. Lộ trình 4 Tập (Episode Structure)

| Tập | Tựa đề | Trạng thái | Tóm tắt chủ đề & Địa điểm chính (Không Spoiler) |
| :--- | :--- | :--- | :--- |
| **Tập 1** | **Tín Hiệu Mất Tích** | **Hoàn chỉnh (Chơi được ngay)** | Nhận chiếc điện thoại nứt kính tại THPT Nguyễn Huệ (443 Bùi Thiện Ngộ / 977 Bình Giã), bóc trần lời nói dối trên Confession, soi CCTV & chứng cứ ngoại phạm, giải mã dòng tiền và khoanh vùng điểm mất sóng GPS tại khu vực Rạch Dừa – KCN Đông Xuyên. |
| **Tập 2** | **Sông Dinh Không Đáy** | *Khung sườn sẵn sàng mở rộng* | Lần theo chủ nhân thật sự đứng tên chiếc bán tải đen `72C-419.83`, đột nhập dữ liệu công ty vỏ bọc tại Phường Rạch Dừa, đối mặt trực diện với Vũ Mạnh Cường và bảo vệ Giáp Phương Em khi kẻ lạ bắt đầu theo dõi tận nhà. |
| **Tập 3** | **Bản Sao Thứ Hai** | *Khung sườn sẵn sàng mở rộng* | Truy tìm chiếc thẻ nhớ gốc của đêm 18/10, khám phá mối liên hệ rùng rợn giữa vụ án ven KCN Đông Xuyên với bãi biển Chí Linh – Long Cung, lật mặt kẻ nội gián mà Lai Bâng từng tin tưởng tuyệt đối. |
| **Tập 4** | **Cuộc Gọi Cuối Cùng** | *Khung sườn sẵn sàng mở rộng* | Đếm ngược giải cứu Six theo thời gian thực qua bộ đàm & GPS, đối đầu trùm cuối đứng sau `#443` và mở khóa 3 cái kết (True Ending / Dark Ending / Sacrifice Ending) dựa trên toàn bộ chỉ số Niềm tin & Bằng chứng tích lũy từ Tập 1→4. |

---

## 3. Cách cắm thêm Tập 2 (Episode 2) vào kiến trúc game

Kiến trúc dữ liệu của **Tình yêu của GenZ** được tách hoàn toàn khỏi UI (`src/data/episodes/`):

1. Tạo thư mục mới `src/data/episodes/episode2/` với cấu trúc y hệt `episode1/`:
   - `chapters.ts` — Danh sách chương & mục tiêu của Tập 2.
   - `chats.ts` — Cây hội thoại phân nhánh (`Record<string, ChatThreadData>`).
   - `phoneData.ts` — Ảnh mới, bài Confession mới, Ghi chú, Voice Memo, Sao kê Ví, Tọa độ GPS mới.
   - `puzzles.ts` — Câu đố & Gợi ý 3 tầng của Tập 2.
   - `deductions.ts` — Các cặp dây đỏ mới trên Bảng Manh Mối.
2. Export `episode2Data: EpisodeDefinition` và đăng ký vào mảng `EPISODES` trong `src/data/episodes/index.ts`.
3. State lưu tiến độ (`SaveState`) đã có sẵn trường `episodeId`, `trust`, `suspicion`, `collectedClues`, và chức năng **Xuất/Nhập file JSON** để mang nguyên chỉ số Niềm tin & nhánh kết thúc từ Tập 1 sang Tập 2!
