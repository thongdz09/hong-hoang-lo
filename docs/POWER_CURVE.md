# Power Curve & Balance Benchmark — Hồng Hoang Lộ (6 Đại Cảnh Giới · Nén 14 Tầng Tiến Hóa)

Tài liệu chuẩn hóa đường cong sức mạnh (DPS / Effective HP / Utility / Boss TTK) cho **5 nhân vật** xuyên suốt **6 Đại Cảnh Giới × 9 Tiểu Cảnh Giới (54 tầng tu vi)** — nén nguyên vẹn toàn bộ **14 tầng tiến hóa Đạo Pháp** vào 6 Đại Cảnh Giới từ **Luyện Khí → Đăng Thiên** (không tồn tại cảnh giới vượt quá Đăng Thiên).

> **Quy ước cốt lõi:** Khi thiết kế nhắc tới *"14 tầng tiến hóa"*, đó là **14 tầng cơ chế Đạo Pháp được nén trọn trong 6 Đại Cảnh Giới** theo các mốc Tiểu Cảnh Giới (`Sơ kỳ T1` · `Trung kỳ T4` · `Hậu kỳ T7`).

---

## 1. Nguyên Tắc Cân Bằng Cốt Lõi

1. **80–90% giá trị đột phá đến từ chiều sâu cơ chế Đạo Pháp**, chỉ 10–20% từ chỉ số nền (`HP`, `Công`, `Thủ`, `Tốc`).
2. **Chống vòng lặp vô hạn (Rule 8.4)**:
   - Mọi hiệu ứng phản kích / dẫn truyền / Ngự Kiếm / Nhân Quả / Hồi Âm Tiếp Ứng đều bị khóa chống đệ quy + giới hạn `oncePerRound` hoặc `oncePerTurn`.
   - Sát thương chắn của Thạch Cương (*Lời Thề Mở*) giới hạn tối đa **15% Max HP/vòng** (tránh bất tử hóa cả đội).
   - *Phản Chấn* của Liễu Nguyệt và *Kiếp Hỏa / Lô Suy* của Diệm Linh tạo chi phí đánh đổi thực sự nếu lặp chiêu quá đà.
3. **Target Boss TTK (Time-to-Kill)**:
   - Tầng 7–21 (Hồi I–III · Luyện Khí → Kim Đan): **5–8 vòng** với đội hình chuẩn.
   - Tầng 28–42 (Hồi IV–VI · Nguyên Anh → Hóa Thần): **7–11 vòng** (yêu cầu tận dụng cơ chế Đạo Pháp + tương khắc).
   - Tầng 49 (Thiên Khắc · Đăng Thiên): **10–14 vòng** (kiểm tra phối hợp toàn đội 5 người).

---

## 2. Đường Cong Hệ Số Chuẩn Theo 6 Đại Cảnh Giới (Nén Trọn 14 Tầng Tiến Hóa)

| Tier | Đại Cảnh Giới | Tầng Tu Vi | Tầng Tiến Hóa Nén (14 tầng) | Hệ Số Sức Mạnh Chuẩn | Boss TTK Mục Tiêu | Mốc Cơ Chế Chính (Sơ kỳ T1 / Trung kỳ T4 / Hậu kỳ T7) |
|---:|---|---:|---|---:|---:|---|
| 0 | **Luyện Khí** | 1–9 | Tầng 1 (`[0]`) | `1.00×` | 5–6 vòng | **T1**: Nhập Đạo Căn Nguyên — mở tài nguyên & cơ chế lõi |
| 1 | **Trúc Cơ** | 10–18 | Tầng 2–3 (`[1, 2]`) | `1.45×` | 5–7 vòng | **T1**: Đọc sơ hở / Phân loại · **T4**: Liên hoàn 2 bước / Hợp thức |
| 2 | **Kim Đan** | 19–27 | Tầng 4–5 (`[3, 4]`) | `2.05×` | 6–8 vòng | **T1**: Kiếm Phổ / Hồi Hải / Pháp Thân · **T4**: Phân giải / Biến chất |
| 3 | **Nguyên Anh** | 28–36 | Tầng 6–8 (`[5, 6, 7]`) | `2.82×` | 7–9 vòng | **T1**: Mở Vực chiến trường · **T4**: Tương tác đồng hành · **T7**: Hồi lưu tài nguyên / Thiên Thư |
| 4 | **Hóa Thần** | 37–45 | Tầng 9–11 (`[8, 9, 10]`) | `3.75×` | 8–11 vòng | **T1**: Lớp rủi ro Kiếp (Kiếm Kiếp / Phản Chấn / Kiếp Hỏa) · **T4**: Phân thân / Nghịch Lưu · **T7**: Văn ấn tương sinh |
| 5 | **Đăng Thiên** | 46–54 | Tầng 12–14 (`[11, 12, 13]`) | `4.85×` | 10–14 vòng | **T1**: Phản ứng Nhân Quả · **T4**: Cấu trúc đa tầng · **T7**: Hợp nhất Đại Phổ / Vô Danh Đại Đạo |

---

## 3. Hồ Sơ Cân Bằng Theo Từng Nhân Vật (Luyện Khí → Nguyên Anh → Đăng Thiên)

| Nhân Vật | Vai Trò | Luyện Khí (T1–9) | Nguyên Anh (T28–36 · Tầng 6–8) | Đăng Thiên (T46–54 · Tầng 12–14) | Trần Cân Bằng (Guardrail) |
|---|---|---|---|---|---|
| **Hàn Phong** | Kiếm Tu · Burst / Phá Thế | `62 DPS / 270 EHP / Tam Kiếm Sơ Khai` | `210 DPS / 740 EHP / Kiếm Vực + Hợp Kiếm + Kiếm Tàn` | `460 DPS / 1650 EHP / Nhân Quả + Đa Tầng + Vô Danh Kiếm Phổ` | Hoàn Kiếm Ý tối đa **1×/vòng**; Ngự Kiếm tối đa **1×/vòng** |
| **Liễu Nguyệt** | Y Tu · Hồi Âm / Hỗ Trợ | `28 DPS / 255 EHP / Bình Hồi Âm 40%` | `110 DPS / 700 EHP / Mạng 3 Điểm Neo + Thiên Thư` | `250 DPS / 1580 EHP / Nghịch Lưu + Hồi Âm Đại Phổ` | Tái hiện Tuyệt kỹ trần **20%**; Phản Chấn phạt từ mốc **30 / 60 / 90** |
| **Thạch Cương** | Thể Tu · Chắn / Phản Chấn | `36 DPS / 380 EHP / Sơn Thế + Chắn 20%` | `135 DPS / 1080 EHP / Trấn Vực + Pháp Thân + Hộ Trận` | `305 DPS / 2450 EHP / Bất Động Đại Đạo` | Trần sát thương chuyển tối đa **15% Max HP/vòng**; Chuyển Thế tốn 10 Sơn Thế |
| **Diệm Linh** | Pháp Tu · Nhiệt & Áp / AoE | `58 DPS / 240 EHP / 40% Tán Hỏa` | `220 DPS / 660 EHP / Hỏa Vực + Bạo Viêm` | `495 DPS / 1480 EHP / Tam Muội Đại Lô` | Quá áp kích hoạt *Kiếp Hỏa* & *Lô Suy*; tối đa 3 Hỏa Ấn |
| **Tạ Vân Chi** | Trận Tu · Điều Phối / Tốc | `42 DPS / 260 EHP / 2 Cung + Dự Nét` | `155 DPS / 710 EHP / 3–5 Cung + Can Thiệp` | `345 DPS / 1620 EHP / Cửu Cung Hoàn Vũ` | Mỗi lượt tối đa **1 lần Can Thiệp**; Trận Văn tối đa 6 tầng |

---

## 4. Quy Trình Kiểm Tra Cân Bằng Khi Thêm Nội Dung Mới

1. Chạy `npm test` để xác minh `realmCurveMultiplier` (6 Đại Cảnh Giới) và giới hạn tài nguyên (`MAX_REALMS = 6`, `MAX_CULT_LEVEL = 54`, `TOTAL_EVO_LAYERS = 14`) trong `tests/unit/platform-v22.test.mjs`.
2. Kiểm tra dữ liệu cục bộ từ `HHL_TELEMETRY.getSummary()` (tầng rơi rụng `floorDropoff`, tỷ lệ chọn Đạo Ấn `daoBuilds`, kẻ địch gây thua nhiều nhất `defeatCauses`).
3. Không để bất kỳ nhân vật đơn lẻ nào vượt quá **+20% DPS chuẩn** cùng bậc nếu không có chi phí rủi ro tương ứng (Nhiệt/Áp, Phản Chấn, Kiếm Kiếp).
