# Hồng Hoang Lộ

**Hồng Hoang Lộ** là game phiêu lưu roguelike pha cốt truyện tu tiên và bí ẩn Thiên Danh. Người chơi bắt đầu với một nhân vật chính; các đồng hành được mở khóa dần qua hành trình và các tuyến truyện riêng.

- **Chơi trực tiếp:** https://thongdz09.github.io/hong-hoang-lo/
- **Mã nguồn:** https://github.com/thongdz09/hong-hoang-lo

## Chạy game

### Cách 1 — mở trực tiếp

Tải repository về máy, giải nén rồi mở `index.html` bằng trình duyệt hiện đại.

### Cách 2 — chạy máy chủ cục bộ

Mở Terminal tại thư mục dự án và chạy:

```bash
python -m http.server 8000
```

Sau đó mở http://localhost:8000.

## Bắt đầu chơi

1. Chọn **Bắt đầu** ở màn hình chính.
2. Chọn **Tạo bản lưu mới**.
3. Chọn đúng một nhân vật chính rồi khởi hành.
4. Khám phá bản đồ, thu thập manh mối, gặp nhân chứng và hoàn thành các bước kết giao để mở khóa đồng hành.
5. Dùng **Tiếp tục bản lưu** để quay lại hành trình đã lưu trên cùng trình duyệt và thiết bị.

Game lưu tiến trình bằng `localStorage` của trình duyệt. Bản lưu không tự đồng bộ giữa các thiết bị hoặc trình duyệt khác nhau. Xóa dữ liệu trang web có thể xóa bản lưu.

## Các hệ thống chính

- **Khám phá roguelike:** bản đồ theo tầng/khu vực, sự kiện, vật chứng, chiến đấu và các lựa chọn cốt truyện.
- **Đội hình tiến triển:** bắt đầu với một nhân vật chính; đồng hành gia nhập qua tuyến truyện.
- **Hồ sơ cốt truyện:** nhật ký theo dõi chính truyện và tuyến nhân vật.
- **Đối thoại:** hội thoại chia từng câu, có điều khiển đọc bằng giọng tiếng Việt khi trình duyệt hỗ trợ.
- **Bách khoa Codex:** nhấn vào thuật ngữ được gạch chân trong hội thoại để xem giải thích.
- **Lưu tự động:** tiến trình khám phá và trạng thái chiến đấu được ghi vào bộ nhớ trình duyệt tại các mốc an toàn.

## Mini-game: Mê Trận Ký Tự

Mê Trận Ký Tự là một thử thách logic ngắn xuất hiện ngẫu nhiên khi khám phá **Dị Tượng** (xác suất 16% mỗi lần bước vào Dị Tượng). Mỗi lượt chọn ngẫu nhiên một trong năm câu đố, với ba đáp án:

- **Trả lời đúng:** nhận 35 linh thạch, 2 vật liệu và mở thành tựu **Giải trận**.
- **Trả lời sai:** mỗi thành viên còn sống mất 18% sinh lực hiện tại; phản chấn không thể hạ gục nhân vật.
- **Bỏ qua:** rời mê trận mà không nhận thưởng và không chịu phản chấn.

Đây là mini-game rủi ro/phần thưởng trong vòng khám phá, không phải một màn chơi tách rời.

## Ba kết thúc chính

Ba kết thúc thế giới hiện được định nghĩa trong cốt truyện và điều kiện gameplay:

1. **Thiên Đạo Vĩnh Tồn** — chấp nhận đề nghị của Thiên Khắc và giữ đại trận vận hành. Thế giới ổn định hơn, nhưng cơ chế hiến tên cưỡng ép vẫn tiếp tục.
2. **Vạn Giới Phá Trận** — phá hủy Thiên Danh Đại Trận, giải phóng những linh hồn bị giữ làm nhiên liệu. Đổi lại, bảy quy luật từng giữ các vùng đất ổn định cũng sụp đổ và thế giới bước vào thời kỳ hỗn loạn.
3. **Nhân Gian Tự Đạo** — cùng đồng đội tái cấu trúc đại trận bằng Linh Hỏa Tân Nguyên và cơ chế tự nguyện. Đây là kết thúc có điều kiện nghiêm ngặt, cần hoàn thành các mảnh Thiên Danh, tuyến đồng hành và những chứng cứ then chốt.

**Lưu ý về tên gọi V16:** *Khai Danh*, *Tàng Danh* và *Cân Bằng Mới* là các biến thể hậu truyện gắn với ba kết thúc tương ứng, không phải ba kết thúc thế giới bổ sung.

## Vòng lặp roguelike và rà soát cân bằng

Một lượt chơi vận hành theo chu trình:

1. **Khám phá tầng:** di chuyển trực tiếp trên bản đồ 2.5D, tương tác với các dấu `S` (chính truyện / dị tượng), `N` (nhiệm vụ đồng hành), `G/W/P` (hành trình kết giao 4 bước), `名` (dấu tích V16), cửa hàng, rương, mạch tài nguyên và lửa trại hồi phục.
2. **Đấu pháp:** đội hình hành động theo Tốc độ; người chơi có sáu nhóm hành động chiến đấu gồm đánh thường, kỹ năng, tuyệt kỹ, phòng thủ, hợp kích và chiến thuật. Kẻ địch có các vai trò/đạo thức khác nhau; giao chiến có thể xuất hiện biến cố như Huyết Nguyệt, Linh Triều Dâng hoặc Cổ Trận Hộ Vực.
3. **Nhận phần thưởng:** tu vi, linh thạch, vật liệu, vật phẩm hỗ trợ và trang bị; thắng thủ lĩnh hoặc tinh anh còn mở lựa chọn Đạo Ấn.
4. **Qua tầng và qua hồi:** hạ thủ lĩnh tầng để mở cổng xoáy `🌀` sang tầng tiếp theo. Ở tầng cuối mỗi hồi (tầng 7, 14, 21…), cổng chỉ mở khi đã hoàn tất 3 manh mối chính truyện, bước kết giao đồng hành, nhiệm vụ cá nhân và xử lý Mảnh Thiên Danh của hồi đó.

### Kết quả rà soát và tinh chỉnh cân bằng

- Độ khó tăng theo khu vực/tuần (Tuần 7 nền khoảng **HP ×3,40, Công ×2,57, Thủ ×2,32** trước hệ số tầng và tinh anh), cộng dồn áp lực theo thời gian tối đa **+50%**.
- **Cân bằng khởi hành đơn độc:** vì luật cốt truyện bắt đầu với đúng 1 nhân vật chính, hệ số quái và số lượng quái mỗi trận được điều chỉnh theo quy mô đội (`1–2` quái khi đi một mình), đồng thời bổ sung trợ lực *Độc Hành Hộ Đạo* cho các nhân vật thiên hỗ trợ/phòng ngự (Liễu Nguyệt, Tạ Vân Chi, Thạch Cương) khi đội chỉ có 1 người để cả 5 nhân vật chính đều chơi được ở Hồi I.
- **Mê Trận Ký Tự & Dị Tượng:** sau khi thu đủ 3 manh mối chính truyện của hồi hiện tại, các điểm `S` còn lại trên các tầng tiếp theo tự chuyển thành Dị Tượng roguelike (16% mở Mê Trận Ký Tự, còn lại là sự kiện ngẫu nhiên).

## Cấu trúc mã nguồn

| Tệp / Thư mục | Vai trò |
|---|---|
| `index.html` | Khung HTML gọn nhẹ (~13 KB), tải toàn bộ CSS ngoài và script `defer` không chặn render |
| `src/core/` & `src/styles/` | Lõi game engine, bản đồ 2.5D, chiến đấu, chiến dịch V12 & stylesheet đã tách gọn khỏi `index.html` |
| `src/data/story-registry.js` | Nguồn dữ liệu chung cho 7 hồi, 5 kết cục thế giới, ảnh Boss `.webp`, bộ icon SVG và đường dẫn âm thanh `.ogg` |
| `src/modules/` | Các ES Module thuần dùng chung cho Vite và kiểm thử (`combat-engine.js`, `map-renderer.js`, `ui-components.js`, `game-loop.js`) |
| `thien-danh-v16.js` / `thien-danh-expanded.js` | Hệ thống cốt truyện nền V12, mở rộng V16, 20 nhiệm vụ cá nhân, 14 cảnh hội thoại và chuỗi kết giao 4 bước |
| `progressive-party.js` | Quy tắc bắt đầu với một nhân vật và giao diện theo dõi quan hệ đồng hành |
| `dialogue-ui.js` | Giao diện Visual Novel lược bỏ Người dẫn chuyện, chân dung vẽ tay nhân vật chính + NPC 512px và lồng tiếng 3 tầng |
| `codex.js` | Bách khoa thuật ngữ cốt truyện có thể bấm trực tiếp trong hội thoại và từ màn hình chính |
| `cutscene.js` / `cinema-v22.js` | Cutscene điện ảnh 3 hồi 2.39:1 (tuyệt kỹ & **Đột Phá Đại Cảnh Giới** cho đủ 6 cảnh giới với hoạt cảnh riêng, xem lại được trong Tu Vi), cận cảnh mắt, VFX khớp Đạo Pháp, bỏ qua (`Esc`), Nhật ký (`L`) & Giảm chuyển động |
| `story-rules.js` | Các quy tắc nhất quán cốt truyện đăng ký qua State Bus `HHL_HOOKS` |
| `gameplay-update-v20.js` | Tự đánh thông minh & phím tắt `1–6`, La bàn Đạo Lộ BFS, dự báo Khắc chế/Tứ Tượng, túi đồ tự mặc & Toast thành tựu |
| `presentation-v21.css` / `presentation-v21.js` | Hệ thống trình bày *Hắc Sơn Mặc Ngọc*: nền 7 bí cảnh vẽ tay WebP, hạt khí quyển Canvas 2D, chân dung & sprite Boss `.webp` |
| `audio-studio-v21.js` | *Thiên Âm Cổ Vận*: hồi âm stereo hall reverb, Cổ Cầm/Đàn Tranh Karplus-Strong, Sáo Trúc, Trống Chiến & 4 stinger `.ogg` rời |
| `dao-evolution-v22.js` / `dao-evolution-v22.css` | Tiến Hóa Đạo Pháp: nén trọn **14 tầng tiến hóa** của 5 nhân vật vào **6 Đại Cảnh Giới** (*Luyện Khí → Đăng Thiên*, 54 tầng tu vi) |
| `src/data/dao-tang-data.js` | **Bách Khoa Công Pháp V26**: **15 Đạo** (5 Đạo Căn Nguyên + 10 Đạo Tự Do), **75 bộ công pháp** chia đúng **4 bậc Hoàng · Huyền · Địa · Thiên** (bậc nào cũng lên được Chứng Đạo 6/6, bậc càng cao càng nhiều dòng buff phụ & hiệu lực nội tại mạnh hơn), bảng tỉ lệ rơi từ Rương/Quái/Boss & **375 điều kiện thực chiến đặc hữu** |
| `dao-tang-engine-v24.js` / `dao-tang-ui-v24.js` / `dao-tang-v24.css` | **Động cơ & Giao diện Đạo Tạng V26**: khởi đầu **0 công pháp** (phải mở Rương `C`, Bảo Khố, hạ Quái/Boss hoặc thỉnh Bí Các để nhặt), lên cấp 100% qua **Kinh nghiệm chiến đấu + Điều kiện thực chiến đặc hữu** (không có nút bấm tu luyện), **Đạo Phụ lắp trực tiếp từ bí tịch Đạo Tự Do đã nhặt** để kích hoạt Đạo Cộng Minh |
| `hhl-config.js` / `hhl-hooks.js` | Nguồn cấu hình duy nhất (5 nhân vật, 6 Đại Cảnh Giới / 14 tầng, 15 Đạo / 75 Công Pháp, `SAVE_VERSION = 26`) và State Bus `window.HHL_HOOKS` |
| `hhl-platform-v22.js` | Save Versioning + `migrateSave` (tương thích V9/V16/V21/V22/V24/V25 → V26), tự động sao lưu trước khi ghi đè, `validateState`, Seed PRNG, giới hạn 8 voice, lazy-load WebP & Telemetry |
| `hhl-ux-v22.js` | Audio Gate, Onboarding 4 bước, Gợi ý ngữ cảnh, Progressive Disclosure, Tổng kết hành trình, Đạo Căn Điện, Cài đặt (BGM/SFX/Giọng đọc), Xuất/Nhập JSON & Mã Save (`HHL26.` / `HHL25.` / `HHL24.` / `HHL22.`), Error Boundary |
| `hhl-memories-v23.js` | **Hồi Ức Phân Cảnh** (xem lại cảnh VN đã mở), bản đồ nhánh lựa chọn & 5 kết cục thế giới, cùng **8 Thành Tựu Ẩn** thưởng Đạo Căn |
| `sw.js` / `manifest.webmanifest` | PWA chơi Offline (chỉ precache màn hình tiêu đề + Hồi I; các biome, sprite Boss & stinger sau tải lười theo nhu cầu) |
| `assets/` | Kho tài nguyên tối ưu: `icons/` (PWA 192/512 PNG + 15 SVG cảnh giới/kỹ năng/pháp bảo), `sprites/` (4 Boss `.webp`), `bg/` (8 nền `.webp`), `portraits/` (8 chân dung `.webp`), `audio/` (4 stinger `.ogg`) |
| `scripts/sim-balance.mjs` & `tests/` | Mô phỏng cân bằng tự động 5 nhân vật × 6 Đại Cảnh Giới (`npm run sim:balance`), 19 unit test (`npm test`) & Playwright E2E |
| `docs/POWER_CURVE.md` / `ARCHITECTURE.md` / `CONTRIBUTING.md` | Bảng cân bằng 6 Đại Cảnh Giới, kiến trúc hệ thống và hướng dẫn đóng góp |
| `story.md` | Hồ sơ cốt truyện, thế giới, nhân vật và các kết thúc |

### Kiểm thử & Chạy cục bộ

- Chạy trực tiếp không cần build: mở `index.html` qua máy chủ tĩnh bất kỳ (tương thích 100% GitHub Pages).
- Kiểm tra cú pháp + unit test + mô phỏng cân bằng 6 Đại Cảnh Giới: `npm test` (hoặc riêng `npm run sim:balance`).

## Đóng góp và báo lỗi

Khi báo lỗi, hãy ghi lại:
- Các bước ngay trước khi lỗi xuất hiện.
- Khu vực/tầng và nhân vật đang sử dụng.
- Ảnh chụp màn hình hoặc thông báo lỗi trong Console (nếu có).

Ưu tiên sửa lỗi gameplay và tính nhất quán của cốt truyện trước khi thêm hệ thống lớn mới.
