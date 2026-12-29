# Hướng Dẫn Đóng Góp — Hồng Hoang Lộ

Cảm ơn bạn quan tâm đóng góp cho **Hồng Hoang Lộ · Thiên Danh Biến**! Tài liệu này hướng dẫn cách chạy cục bộ, quy ước mã nguồn và quy trình kiểm thử trước khi mở Pull Request.

---

## 1. Chạy Dự Án Cục Bộ

### Cách nhanh nhất (Không cần cài npm)
```bash
python3 -m http.server 8770 --bind 127.0.0.1
# Mở trình duyệt tại http://127.0.0.1:8770/index.html
```

### Dùng Vite (HMR) & Playwright E2E
```bash
npm install
npm run dev        # Chạy dev server tại http://127.0.0.1:8770
npm test           # Kiểm tra cú pháp JS + chạy unit test Node
npm run test:e2e   # Chạy kịch bản Playwright E2E tự động
```

---

## 2. Quy Ước Code & Kiến Trúc

1. **Nguồn dữ liệu duy nhất**: Mọi hằng số về danh sách 5 nhân vật, giới hạn 14 Đại Cảnh Giới (126 tầng), 7 mảnh Thiên Danh và `SAVE_VERSION` phải đọc từ [`hhl-config.js`](hhl-config.js) (`window.HHL_CONFIG`).
2. **Ưu tiên `window.HHL_HOOKS`**: Khi bổ sung quy tắc mới (di chuyển, lưu, tải, kết thúc trận), hãy đăng ký qua `HHL_HOOKS.register(event, id, fn, priority)` thay vì ghi đè trực tiếp biến toàn cục.
3. **Bắt buộc giữ tương thích Save V22**: Mọi trường dữ liệu mới thêm vào `S` phải có giá trị mặc định trong `migrateSave()` và kiểm tra hợp lệ trong `validateState()` tại [`hhl-platform-v22.js`](hhl-platform-v22.js).
4. **Cốt truyện không dùng "Người dẫn chuyện"**: Mọi cảnh truyện mới phải viết bằng hội thoại nhân vật (`.v15-dialogue-line` / `v12Say`); ghi chú cơ chế đặt vào `v12Hint` (`data-vn-hint="1"`).
5. **Cân bằng Đạo Pháp**: Đối chiếu mọi điều chỉnh sát thương/khiên/hồi phục với [`docs/POWER_CURVE.md`](docs/POWER_CURVE.md) và đảm bảo chống vòng lặp vô hạn (`oncePerRound` / `_inDaoSideEffect`).

---

## 3. Checklist Trước Khi Mở Pull Request

- [ ] `npm run lint:syntax` vượt qua 100% không lỗi.
- [ ] `npm run test:unit` vượt qua tất cả unit test.
- [ ] Kiểm thử trực tiếp trên trình duyệt với bản lưu trắng (0 `console.error` / 0 `pageerror`).
- [ ] Không phá vỡ khả năng mở trực tiếp `index.html` trên GitHub Pages và chế độ offline (`sw.js`).
- [ ] Cập nhật `ARCHITECTURE.md` hoặc `docs/POWER_CURVE.md` nếu thay đổi kiến trúc hoặc cân bằng.
