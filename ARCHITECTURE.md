# Kiến Trúc Hệ Thống — Hồng Hoang Lộ (V22)

Tài liệu mô tả cấu trúc module, thứ tự nạp script, hệ thống **6 Đại Cảnh Giới nén trọn 14 tầng tiến hóa**, luồng dữ liệu Save/Load V22 và State Bus `window.HHL_HOOKS`.

---

## 1. Sơ Đồ Kiến Trúc Module

```mermaid
flowchart TD
  HTML["index.html (Core Engine: Map, Combat, 6 Realms / 54 Cult Levels, UI Shell)"]
  CFG["hhl-config.js (Single Source of Truth: 5 Heroes, 6 Realms / 14 Evo Layers, SAVE_VERSION=22)"]
  HOOKS["hhl-hooks.js (Central Prioritized State Bus: window.HHL_HOOKS)"]
  V16["thien-danh-v16.js (V12 Campaign + V16 Chronicles & Core Invariants)"]
  V15["thien-danh-expanded.js (20 Companion Quests, 4-Step Recruitment, 14 Scenes)"]
  VN["dialogue-ui.js (Zero-Narrator VN Stage, Painted Hero Portraits + 512px NPC Studio, 3-Tier Vietnamese TTS)"]
  CODEX["codex.js (Archive & Lore Browser)"]
  RULES["story-rules.js (Story Invariants via HHL_HOOKS)"]
  V20["gameplay-update-v20.js (Smart Auto-Battle, BFS Compass, Element Preview)"]
  AUD["audio-studio-v21.js (Thiên Âm Cổ Vận: Karplus-Strong Guqin/Flute/Drum & 7 Biome Soundscapes)"]
  PRES["presentation-v21.js + .css (Painted WebP Art, Biome Particles, SVG Icons)"]
  DAO["dao-evolution-v22.js + .css (6 Đại Cảnh Giới compressing all 14 Evolution Layers)"]
  CIN["cinema-v22.js (3-Act 2.39:1 Cutscenes, Skip Esc, Cutscene Log L & Reduced Motion)"]
  PLAT["hhl-platform-v22.js (migrateSave, validateState, Seed PRNG, 8-Voice Audio Cap, Lazy WebP Assets, Telemetry)"]
  UX["hhl-ux-v22.js (Audio Gate, Onboarding, Progressive UI, Run Summary, Dao Can, Settings, JSON Backup, Error Boundary)"]
  SW["sw.js + manifest.webmanifest (Offline PWA Cache)"]

  HTML --> CFG --> HOOKS --> V16 --> V15 --> VN --> CODEX --> RULES --> V20 --> AUD --> PRES --> DAO --> CIN --> PLAT --> UX
  PLAT -.-> SW
```

---

## 2. Thứ Tự Nạp Non-Blocking (`defer`)

Toàn bộ script mở rộng ở cuối `index.html` dùng `defer` để tải song song không chặn render ban đầu, đồng thời vẫn thực thi tuần tự chính xác trước `DOMContentLoaded`:

1. `hhl-config.js` → `hhl-hooks.js`
2. `thien-danh-v16.js` → `thien-danh-expanded.js` → `dialogue-ui.js` → `codex.js` → `story-rules.js`
3. `gameplay-update-v20.js` → `audio-studio-v21.js` → `presentation-v21.js`
4. `dao-evolution-v22.js` → `cinema-v22.js`
5. `hhl-platform-v22.js` → `hhl-ux-v22.js`

> **Lưu ý về tiến hóa:** Toàn bộ 14 tầng tiến hóa Đạo Pháp của 5 nhân vật đều được nén trọn vào **6 Đại Cảnh Giới** (`Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần → Đăng Thiên`, tổng `54` tầng tu vi) theo mốc Tiểu Cảnh Giới (`Sơ kỳ T1` · `Trung kỳ T4` · `Hậu kỳ T7`).

---

## 3. Luồng Dữ Liệu Save / Load & Toàn Vẹn Trạng Thái (V22)

```mermaid
sequenceDiagram
  participant User
  participant UX as hhl-ux-v22.js
  participant Platform as hhl-platform-v22.js
  participant Core as index.html (S)

  User->>UX: Nhấn "Tiếp tục" hoặc Nhập JSON
  UX->>Platform: v9GetSave() -> migrateSave(raw)
  Platform->>Platform: Nâng cấp V9..V21 -> SAVE_VERSION=22 & chuẩn hóa cult.lv về 1..54
  Platform->>Platform: validateState(game, { repair: true })
  alt Lỗi nghiêm trọng (fatal)
    Platform-->>User: Hiện hộp thoại Lỗi Toàn Vẹn + Chặn vào game + Cho Xuất JSON
  else Hợp lệ (hoặc đã tự sửa cảnh báo nhẹ)
    Platform->>Core: Khôi phục S, Seed HUD, Lazy WebP Assets hồi hiện tại
    Platform->>UX: Emit HHL_HOOKS('afterLoad')
  end
```

---

## 4. Danh Sách Sự Kiện `window.HHL_HOOKS`

| Sự kiện | Thời điểm kích hoạt | Payload chính |
|---|---|---|
| `beforeMove` | Trước khi di chuyển 1 ô (có thể hủy qua `ctx.cancelled = true`) | `{ state, dx, dy, fromX, fromY }` |
| `afterMove` | Sau khi đổi tọa độ thành công | `{ state, fromX, fromY, toX, toY }` |
| `beforeSave` | Trước khi làm sạch & ghi `V9_SAVE` xuống `localStorage` | `{ key, save }` |
| `afterMigrateSave` | Sau khi `migrateSave()` nâng cấp bản lưu | `{ save, fromVersion, toVersion }` |
| `afterValidateState` | Sau khi `validateState()` kiểm tra bất biến | `{ state, result }` |
| `beforeLoad` / `afterLoad` | Trước/sau khi khôi phục run từ bản lưu | `{ save/state, validation }` |
| `onRunStart` | Khi khởi tạo hành trình mới (sau khi gắn Seed) | `{ state, seed, protagonist }` |
| `onFloorEnter` / `onChapterChange` | Khi lên tầng / chuyển khu vực (kích hoạt lazy-load WebP hồi mới) | `{ state, floor / from, to }` |
| `onBattleStart` / `onBattleEnd` | Khi bắt đầu / kết thúc chiến đấu | `{ state, combat / won }` |
| `onAudioUnlocked` | Khi người chơi bấm mở khóa âm thanh | `{ unlocked: true }` |
| `onError` | Khi một hook hoặc runtime gặp lỗi | `{ source, error }` |

---

## 5. Module Hóa Dài Hạn (`src/modules/` + Vite)

- Các tiện ích thuần túy đã được tách thành ES Modules chuẩn dưới [`src/modules/`](src/modules/):
  - `src/modules/combat-engine.js`: công thức sát thương, ngũ hành tương khắc, đường cong 6 Đại Cảnh Giới (`realmCurveMultiplier`), hệ số 14 tầng tiến hóa (`evoLayerCurveMultiplier`), `createSideEffectGuard`.
  - `src/modules/map-renderer.js`: Seed PRNG (`hashSeed`, `mulberry32`) và thuật toán BFS tìm đường ngắn nhất.
  - `src/modules/ui-components.js`: định dạng thời lượng, escape HTML, tính thưởng Đạo Căn.
  - `src/modules/game-loop.js`: `createHookBus` và bộ sắp xếp thứ tự lượt theo tốc độ.
- Repo duy trì **song song hai chế độ**:
  - **Chạy trực tiếp trên GitHub Pages** không cần bước build (mở thẳng `index.html`).
  - **Phát triển hiện đại với Vite + Playwright** (`npm run dev`, `npm run build`, `npm test`, `npm run test:e2e`).
