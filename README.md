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

1. **Khám phá tầng:** di chuyển trên bản đồ, chọn các điểm Dị Tượng, cửa hàng, rương, mạch tài nguyên và điểm hồi phục.
2. **Đấu pháp:** đội hình hành động theo Tốc độ; người chơi có sáu nhóm hành động chiến đấu gồm đánh thường, kỹ năng, tuyệt kỹ, phòng thủ, hợp kích và chiến thuật. Kẻ địch có các vai trò/đạo thức khác nhau; giao chiến có thể xuất hiện biến cố như Huyết Nguyệt, Linh Triều Dâng hoặc Cổ Trận Hộ Vực.
3. **Nhận phần thưởng:** tu vi, linh thạch, vật liệu, trang bị/vật phẩm; thắng thủ lĩnh, tinh anh hoặc mốc tầng nhất định còn mở lựa chọn Đạo Ấn.
4. **Chọn đường đi:** sau chiến thắng, người chơi chọn trực tiếp **1 trong 4 phòng** để dịch chuyển. Khi thủ lĩnh còn sống, một lựa chọn dẫn tới mục tiêu chiến đấu; ba lựa chọn còn lại ưu tiên các loại phòng khác nhau. Khi đã hạ thủ lĩnh, một lựa chọn là cổng sang tầng tiếp theo.

### Kết quả rà soát bằng mã nguồn

- Game **không chỉ có chiến đấu làm bước đệm**: sau mỗi trận thắng có phần thưởng và lựa chọn tuyến đường; hệ thống chiến đấu có tốc độ lượt, sáu hành động, vai trò địch, biến cố trận đấu và lựa chọn Đạo Ấn.
- Độ khó tăng theo khu vực/tuần. Riêng hệ số tăng trưởng theo tuần ở Tuần 7 là khoảng **HP ×3,40, Công ×2,57, Thủ ×2,32** trước các hệ số riêng của tầng, nhóm quái và tinh anh.
- Điểm dễ gây “tăng áp lực chồng áp lực” là hệ số theo thời gian tồn tại của lượt chơi cộng dồn lên tăng trưởng theo tuần và hệ số tinh anh. Mình đã hạ trần cộng thêm này từ **+65% xuống +50%**; đợt quái theo thời gian, tốc độ địch và tỷ lệ tinh anh vẫn được giữ để game không mất độ khó.
- Tỷ lệ tinh anh vẫn có thể tăng tới **48%** theo thời gian; vì vậy đây vẫn là một vòng chơi thiên về áp lực cao, không phải chế độ thư giãn.

*Ghi chú kiểm thử: phần cân bằng ở đây là rà soát công thức và luồng sự kiện trong mã nguồn. Chưa có lượt chơi trình duyệt tự động đủ dài để khẳng định mọi nhịp độ đều cân bằng; cần tiếp tục đối chiếu với dữ liệu chơi thực tế.*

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
