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

## Cấu trúc mã nguồn

| Tệp | Vai trò |
|---|---|
| `index.html` | Trang game, giao diện nền, logic chính, bản đồ, chiến đấu, menu và lưu trữ |
| `thien-danh-v16.js` | Hệ thống cốt truyện và gameplay Thiên Danh V16 |
| `thien-danh-expanded.js` | Nội dung và cơ chế mở rộng của các tuyến truyện |
| `narrative.js` | Tiến trình chính truyện, ký ức nhân vật, nhân chứng, chiêu mộ và nhật ký |
| `progressive-party.js` | Quy tắc bắt đầu với một nhân vật và chiêu mộ đồng hành theo hành trình |
| `dialogue-ui.js` | Giao diện hội thoại và điều khiển giọng đọc |
| `codex.js` | Tra cứu thuật ngữ cốt truyện trong hội thoại |
| `cutscene.js` | Lớp hiệu ứng điện ảnh cho các cảnh chuyển tiếp |
| `story-rules.js` | Các quy tắc nhất quán bổ sung theo hồ sơ cốt truyện |
| `story.md` | Hồ sơ cốt truyện, thế giới, nhân vật và các kết thúc |
| `cot-truyen.patch` | Patch gốc từ hồ sơ người dùng; dùng để đối chiếu, không áp lại trực tiếp vì hunk nhắm tới snapshot `index.html` cũ |

### Lưu ý về thứ tự tải script

Các script được nạp ở cuối `index.html` theo thứ tự phụ thuộc hiện tại. `story-rules.js` phải được nạp sau cùng vì nó bọc một số hàm của engine và các hệ thống cốt truyện. Không tự ý đổi thứ tự nếu chưa kiểm tra các phụ thuộc.

## Đóng góp và báo lỗi

Khi báo lỗi, hãy ghi lại:
- Các bước ngay trước khi lỗi xuất hiện.
- Khu vực/tầng và nhân vật đang sử dụng.
- Ảnh chụp màn hình hoặc thông báo lỗi trong Console (nếu có).

Ưu tiên sửa lỗi gameplay và tính nhất quán của cốt truyện trước khi thêm hệ thống lớn mới.
