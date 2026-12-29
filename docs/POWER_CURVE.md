# Power Curve & Balance Benchmark — Hồng Hoang Lộ (14 Đại Cảnh Giới)

Tài liệu chuẩn hóa đường cong sức mạnh (DPS / Effective HP / Utility / Boss TTK) cho **5 nhân vật** xuyên suốt **14 Đại Cảnh Giới × 9 Tiểu Cảnh Giới (126 tầng tu vi)**. Mọi kỹ năng, cơ chế Đạo Pháp hoặc trang bị mới phải đối chiếu bảng này để tránh tạo build thống trị tuyệt đối hoặc build phế.

---

## 1. Nguyên Tắc Cân Bằng Cốt Lõi

1. **80–90% giá trị Đại Cảnh Giới đến từ chiều sâu cơ chế**, chỉ 10–20% từ chỉ số nền (`HP`, `Công`, `Thủ`, `Tốc`).
2. **Chống vòng lặp vô hạn (Rule 8.4)**:
   - Mọi hiệu ứng phản kích / dẫn truyền / Ngự Kiếm / Nhân Quả / Hồi Âm Tiếp Ứng đều bị khóa bởi `_inDaoSideEffect` + giới hạn `oncePerRound` hoặc `oncePerTurn`.
   - Sát thương chắn của Thạch Cương (*Lời Thề Mở*) giới hạn tối đa **15% Max HP/vòng** (để không bất tử hóa cả đội).
   - *Phản Chấn* của Liễu Nguyệt (từ Độ Kiếp) và *Kiếp Hỏa / Lô Suy* của Diệm Linh tạo chi phí đánh đổi thực sự nếu spam quá đà.
3. **Target Boss TTK (Time-to-Kill)**:
   - Tầng 7–21 (Hồi I–III): **5–8 vòng** với đội hình chuẩn.
   - Tầng 28–42 (Hồi IV–VI): **7–11 vòng** (yêu cầu tận dụng cơ chế Đạo Pháp + tương khắc).
   - Tầng 49 (Thiên Khắc): **10–14 vòng** (kiểm tra phối hợp toàn đội 5 người).

---

## 2. Đường Cong Hệ Số Chuẩn Theo 14 Đại Cảnh Giới

| Tier | Đại Cảnh Giới | Tầng Tu Vi | Hệ Số Sức Mạnh Chuẩn | Boss TTK Mục Tiêu | Mốc Cơ Chế Chính |
|---:|---|---:|---:|---:|---|
| 0 | **Luyện Khí** | 1–9 | `1.00×` | 5–6 vòng | Mở cơ chế căn nguyên & tài nguyên riêng |
| 1 | **Trúc Cơ** | 10–18 | `1.27×` | 5–7 vòng | Đọc sơ hở / Chuyển thế / Phân loại tài nguyên |
| 2 | **Kim Đan** | 19–27 | `1.56×` | 6–7 vòng | Chuỗi liên hoàn 2 bước / Hợp thức / Phản ứng |
| 3 | **Nguyên Anh** | 28–36 | `1.88×` | 6–8 vòng | Kiếm Phổ / Hồi Hải / Pháp Thân / Song Cực / Dự Nét |
| 4 | **Hóa Thần** | 37–45 | `2.23×` | 7–8 vòng | Phân giải hiệu ứng / Biến chất / Điều khiển mục tiêu |
| 5 | **Đăng Thiên** | 46–54 | `2.60×` | 7–9 vòng | Mở Vực chiến trường (Kiếm Vực / Mạng Hồi Âm / Hỏa Vực / Trấn Vực) |
| 6 | **Hợp Thể** | 55–63 | `2.99×` | 8–9 vòng | Tương tác chéo giữa 2 đồng đội |
| 7 | **Đại Thừa** | 64–72 | `3.41×` | 8–10 vòng | Hồi lưu tài nguyên / Thiên Thư kế thừa |
| 8 | **Độ Kiếp** | 73–81 | `3.85×` | 9–11 vòng | Lớp rủi ro Kiếp (Kiếm Kiếp / Phản Chấn / Sơn Băng / Kiếp Hỏa) |
| 9 | **Chân Tiên** | 82–90 | `4.31×` | 9–11 vòng | Phân thân / Nghịch Lưu / Tự chủ vai trò |
| 10 | **Kim Tiên** | 91–99 | `4.80×` | 10–12 vòng | Văn ấn tương sinh / Chuyển tướng đội hình |
| 11 | **Thái Ất** | 100–108 | `5.31×` | 10–12 vòng | Phản ứng điều kiện Nhân Quả / Phân nhánh thông minh |
| 12 | **Đại La** | 109–117 | `5.84×` | 11–13 vòng | Cấu trúc đa tầng / Đa tuyến toàn đội |
| 13 | **Hỗn Nguyên** | 118–126 | `6.40×` | 11–14 vòng | Hợp nhất Đại Phổ / Vô Danh Kiếm Đạo / Toàn cục |

---

## 3. Hồ Sơ Cân Bằng Theo Từng Nhân Vật (Mốc Chuẩn Luyện Khí → Đăng Thiên → Hỗn Nguyên)

| Nhân Vật | Vai Trò | Luyện Khí (DPS / EHP / Util) | Đăng Thiên (DPS / EHP / Util) | Hỗn Nguyên (DPS / EHP / Util) | Trần Cân Bằng (Guardrail) |
|---|---|---|---|---|---|
| **Hàn Phong** | Kiếm Tu · Burst / Phá Thế | `62 / 270 / +15% phá giáp` | `185 / 690 / Kiếm Vực 3 luật` | `460 / 1650 / Vô Danh Kiếm Phổ` | Hoàn Kiếm Ý tối đa **1×/vòng**; Ngự Kiếm tối đa **1×/vòng** |
| **Liễu Nguyệt** | Y Tu · Hồi Âm / Hỗ Trợ | `28 / 255 / 40% Hồi Âm` | `95 / 660 / Mạng 3 điểm neo` | `250 / 1580 / Hồi Âm Đại Phổ` | Tái hiện Tuyệt kỹ trần **20%**; Phản Chấn phạt từ mốc **30 / 60 / 90** |
| **Thạch Cương** | Thể Tu · Chắn / Phản Chấn | `36 / 380 / Chắn 20% đơn` | `118 / 1020 / Trấn Vực + Pháp Thân` | `305 / 2450 / Đại Đạo Hộ Trận` | Trần sát thương chuyển tối đa **15% Max HP/vòng**; Chuyển Thế tốn 10 Sơn Thế |
| **Diệm Linh** | Pháp Tu · Nhiệt & Áp / AoE | `58 / 240 / 40% Tán Hỏa` | `198 / 610 / Hỏa Vực + Bạo Viêm` | `495 / 1480 / Tam Muội Đại Lô` | Quá áp kích hoạt *Kiếp Hỏa* & *Lô Suy*; tối đa 3 Hỏa Ấn |
| **Tạ Vân Chi** | Trận Tu · Điều Phối / Tốc | `42 / 260 / 2 Cung + Dự Nét` | `135 / 670 / 3–5 Cung + Can Thiệp` | `345 / 1620 / Cửu Cung Hoàn Vũ` | Mỗi lượt tối đa **1 lần Can Thiệp**; Trận Văn tối đa 6 tầng |

---

## 4. Quy Trình Kiểm Tra Cân Bằng Khi Thêm Nội Dung Mới

1. Chạy `npm test` để xác minh `realmCurveMultiplier` và giới hạn tài nguyên trong `tests/unit/platform-v22.test.mjs`.
2. Kiểm tra dữ liệu cục bộ từ `HHL_TELEMETRY.getSummary()` (tầng rơi rụng `floorDropoff`, tỷ lệ chọn build `daoBuilds`, kẻ địch gây thua nhiều nhất `defeatCauses`).
3. Không để bất kỳ nhân vật đơn lẻ nào vượt quá **+20% DPS chuẩn** cùng bậc nếu không có chi phí rủi ro tương ứng (Nhiệt/Áp, Phản Chấn, Kiếm Kiếp).
