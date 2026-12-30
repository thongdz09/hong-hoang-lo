# Kiến Trúc Hệ Thống — Hồng Hoang Lộ (V24)

Tài liệu mô tả cấu trúc tách module khỏi monolith `index.html` (~769 KB → ~13 KB), hệ thống **6 Đại Cảnh Giới nén trọn 14 tầng tiến hóa**, **Hệ thống Công Pháp & Đạo Tạng V24 (15 Đạo · 75 Bộ Công Pháp · 450 Mốc · 50 Tổ Hợp Cộng Minh)**, kho tài nguyên mở rộng (`assets/`), luồng Save/Load + Mã Save V24 (`HHL24.` / `HHL22.`) và State Bus `window.HHL_HOOKS`.

---

## 1. Cấu Trúc Thư Mục & Sơ Đồ Module

```mermaid
flowchart TD
  HTML["index.html (~13 KB Semantic Shell)"]
  CSS["src/styles/ + presentation-v21.css + dao-evolution-v22.css + dao-tang-v24.css"]
  CORE["src/core/ (engine-core.js, campaign-v12.js, core-patches.js, han-phong-sword.js, boot-guards.js)"]
  DATA["hhl-config.js + hhl-hooks.js + src/data/story-registry.js + src/data/dao-tang-data.js"]
  STORY["thien-danh-v16.js -> thien-danh-expanded.js -> dialogue-ui.js -> codex.js -> story-rules.js"]
  PRES["gameplay-update-v20.js -> audio-studio-v21.js -> presentation-v21.js"]
  DAO["dao-evolution-v22.js (6 Realms / 14 Layers) -> cinema-v22.js -> dao-tang-engine-v24.js -> dao-tang-ui-v24.js"]
  PLAT["hhl-platform-v22.js -> hhl-ux-v22.js -> hhl-memories-v23.js"]
  SW["sw.js (Title + Ch.1 Precache, Lazy Biomes/Sprites/Audio)"]

  HTML --> CSS
  HTML --> CORE --> DATA --> STORY --> PRES --> DAO --> PLAT
  PLAT -.-> SW
```

- **`index.html` (~13 KB)**: Khung DOM thuần, tải toàn bộ CSS ngoài theo đúng thứ tự cascade và nạp tuần tự toàn bộ JS bằng thuộc tính `defer` (không chặn hiển thị đầu trang).
- **`src/core/`**: Tách sạch phần lõi khỏi `index.html` (`engine-core.js`, `campaign-v12.js`, `core-patches.js`, `han-phong-sword.js`, `boot-guards.js`).
- **`src/data/dao-tang-data.js`**: Bách khoa dữ liệu V24 lưu theo ID cố định: 15 Đạo (5 Đạo Căn Nguyên + 10 Đạo Tự Do), 75 bộ công pháp, 450 mốc cấp, 50 tổ hợp Đạo Cộng Minh và 10 cộng hưởng đội hình.
- **`dao-tang-engine-v24.js` & `dao-tang-ui-v24.js`**:
  - Quy tắc trang bị chống cộng dồn: Chủ Kinh 100% + 2 Phụ Chương 35% (nội tại mốc 2/4/6) + Đạo Phụ Chủ Kinh 55% (Cộng Minh 1..5, trần Đạo Giả cấp 5) + 1 Phụ Chương đạo phụ 20% (mốc 2/4).
  - Áp dụng chỉ số có trần (`STAT_CAPS`) trực tiếp trong `calcStats` / `affv` và chạy hiệu ứng thực chiến với khóa chống vòng lặp vô hạn (`depth === 0`, giới hạn `1/vòng`, `1/trận`).
  - Cổng đột phá Tu Vi ↔ Chủ Kinh song hành (bảo toàn 100% XP nếu chưa đủ cấp Chủ Kinh, tự động đột phá ngay khi nâng cấp Chủ Kinh tại Đạo Tạng).
- **`assets/`**: Icon PWA (`icon-192.png`, `icon-512.png`), 15 SVG cổ phong (`realms/`, `skills/`, `gear/`), 4 sprite Boss `.webp`, 8 tranh nền `.webp`, 8 chân dung `.webp` và 4 audio stinger `.ogg`.

---

## 2. Luồng Dữ Liệu Save / Load, Auto-Backup & Mã Save

```mermaid
sequenceDiagram
  participant User
  participant UX as hhl-ux-v22.js
  participant Platform as hhl-platform-v22.js
  participant DaoTang as dao-tang-engine-v24.js
  participant Core as src/core/engine-core.js

  User->>UX: Tiếp tục / Nhập JSON / Dán Mã Save (HHL24 / HHL22)
  UX->>Platform: Kiểm tra checksum & migrateSave(raw) -> SAVE_VERSION=24
  Platform->>Platform: Nén cult.lv cũ (>54) về chuẩn 6 Đại Cảnh Giới (1..54)
  Platform->>DaoTang: Khởi tạo & đồng bộ S.daoTang theo cảnh giới hiện có (không mất tiến độ cũ)
  Platform->>Platform: validateState(game, { repair: true })
  alt Lỗi nghiêm trọng (fatal)
    Platform-->>User: Chặn vào game + Đề xuất Khôi phục sao lưu tự động / Xuất JSON
  else Hợp lệ
    Platform->>Core: Khôi phục S, Seed HUD & Lazy WebP hồi hiện tại
    Platform->>UX: Emit HHL_HOOKS('afterLoad')
  end
```

---

## 3. Hồi Ức Phân Cảnh & Thành Tựu Ẩn (`hhl-memories-v23.js`)

- Lưu bền vững qua nhiều lần chơi trong `localStorage` (`hhl_memories_v23`).
- Tự động ghi nhận các cảnh Visual Novel đã mở để **xem lại trực tiếp trên sân khấu VN** (`HHLTalk.show`), theo dõi 5 kết cục thế giới & nhánh Thiên Danh, kèm **8 Thành Tựu Ẩn** thưởng điểm Đạo Căn.

---

## 4. Kiểm Thử Tự Động & Mô Phỏng Cân Bằng

- `npm run lint:syntax` — Kiểm tra cú pháp toàn bộ 27 tệp JS.
- `npm run test:unit` — Chạy 16 unit test kiểm tra save migration/integrity/Save Code (`HHL24.` & `HHL22.`), `HHL_HOOKS`, `HHLDaoV22`, `HHL_MEMORIES`, và toàn bộ `HHL_DAOTANG` V24 (15 Đạo · 75 Công Pháp · 450 mốc · 50 Cộng Minh · trần chỉ số · trần Đạo Phụ cấp 5 · cổng đột phá Tu Vi · khóa chống vòng lặp chiến đấu).
- `npm run sim:balance` — Chạy [scripts/sim-balance.mjs](scripts/sim-balance.mjs) mô phỏng sức mạnh 5 nhân vật × 6 Đại Cảnh Giới so với ngưỡng Boss TTK và trần DPS trong [docs/POWER_CURVE.md](docs/POWER_CURVE.md).
- `npm run test:e2e` — Kiểm thử trình duyệt Playwright.
