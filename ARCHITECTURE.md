# Kiến Trúc Hệ Thống — Hồng Hoang Lộ (V23)

Tài liệu mô tả cấu trúc tách module khỏi monolith `index.html` (~769 KB → ~13 KB), hệ thống **6 Đại Cảnh Giới nén trọn 14 tầng tiến hóa**, kho tài nguyên mở rộng (`assets/`), luồng Save/Load + Mã Save V22/V23 và State Bus `window.HHL_HOOKS`.

---

## 1. Cấu Trúc Thư Mục & Sơ Đồ Module

```mermaid
flowchart TD
  HTML["index.html (~13 KB Semantic Shell)"]
  CSS["src/styles/ (core-base.css, core-ui.css, ui-polish.css) + presentation-v21.css + dao-evolution-v22.css"]
  CORE["src/core/ (engine-core.js, campaign-v12.js, core-patches.js, han-phong-sword.js, boot-guards.js)"]
  DATA["hhl-config.js + hhl-hooks.js + src/data/story-registry.js"]
  STORY["thien-danh-v16.js -> thien-danh-expanded.js -> dialogue-ui.js -> codex.js -> story-rules.js"]
  PRES["gameplay-update-v20.js -> audio-studio-v21.js -> presentation-v21.js"]
  DAO["dao-evolution-v22.js (6 Realms / 14 Layers) -> cinema-v22.js"]
  PLAT["hhl-platform-v22.js -> hhl-ux-v22.js -> hhl-memories-v23.js"]
  SW["sw.js (Title + Ch.1 Precache, Lazy Biomes/Sprites/Audio)"]

  HTML --> CSS
  HTML --> CORE --> DATA --> STORY --> PRES --> DAO --> PLAT
  PLAT -.-> SW
```

- **`index.html` (~13 KB)**: Khung DOM thuần, tải toàn bộ CSS ngoài theo đúng thứ tự cascade và nạp tuần tự toàn bộ JS bằng thuộc tính `defer` (không chặn hiển thị đầu trang).
- **`src/core/`**: Tách sạch phần lõi khỏi `index.html` (`engine-core.js`, `campaign-v12.js`, `core-patches.js`, `han-phong-sword.js`, `boot-guards.js`).
- **`src/styles/`**: Tách toàn bộ stylesheet gốc (`core-base.css`, `core-ui.css`, `ui-polish.css`).
- **`src/data/story-registry.js`**: Nguồn dữ liệu chung cho 7 hồi, 5 kết cục thế giới, ảnh Boss `.webp`, bộ icon SVG và đường dẫn audio stinger `.ogg`.
- **`src/modules/`**: Các ES Module thuần dùng chung cho kiểm thử và Vite (`combat-engine.js`, `map-renderer.js`, `ui-components.js`, `game-loop.js`).
- **`assets/`**:
  - `assets/icons/`: Icon ứng dụng PWA (`icon-192.png`, `icon-512.png`) + 15 SVG cổ phong (`realms/`, `skills/`, `gear/`).
  - `assets/sprites/`: 4 sprite Boss chiến đấu vẽ tay `.webp` (`boss-moc-yeu.webp`, `boss-huyet-long.webp`, `boss-co-de.webp`, `boss-thien-khac.webp`).
  - `assets/bg/` & `assets/portraits/`: 8 tranh nền bí cảnh/tiêu đề `.webp` + 8 chân dung `.webp`.
  - `assets/audio/`: 4 đoạn âm thanh acoustic nén nhẹ `.ogg` (đột phá, tuyệt kỹ, chuyển hồi, chiến thắng) có fallback Web Audio.

---

## 2. Luồng Dữ Liệu Save / Load, Auto-Backup & Mã Save

```mermaid
sequenceDiagram
  participant User
  participant UX as hhl-ux-v22.js
  participant Platform as hhl-platform-v22.js
  participant Core as src/core/engine-core.js

  User->>UX: Tiếp tục / Nhập JSON / Dán Mã Save (HHL22...)
  UX->>Platform: Kiểm tra checksum & migrateSave(raw) -> SAVE_VERSION=22
  Platform->>Platform: Nén cult.lv cũ (>54) về chuẩn 6 Đại Cảnh Giới (1..54)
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

- `npm run lint:syntax` — Kiểm tra cú pháp toàn bộ 24 tệp JS.
- `npm run test:unit` — Kiểm tra save migration/integrity/Save Code, `HHL_HOOKS`, `HHLDaoV22` (6 Đại Cảnh Giới / 14 tầng tiến hóa), `HHL_MEMORIES`, và kiểm chứng sự tồn tại của mọi asset `.webp`/`.png`/`.svg`/`.ogg`.
- `npm run sim:balance` — Chạy [scripts/sim-balance.mjs](scripts/sim-balance.mjs) mô phỏng sức mạnh 5 nhân vật × 6 Đại Cảnh Giới so với ngưỡng Boss TTK và trần DPS trong [docs/POWER_CURVE.md](docs/POWER_CURVE.md).
- `npm run test:e2e` — Kiểm thử trình duyệt Playwright.
