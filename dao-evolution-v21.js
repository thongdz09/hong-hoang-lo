/* Hồng Hoang Lộ V21 — Hệ Thống Tiến Hóa Đạo Pháp · 14 Đại Cảnh Giới + 9 Tiểu Cảnh Giới
 * Thiết kế lại toàn bộ bản sắc chiến đấu cho 5 nhân vật:
 *  - Hàn Phong: Thanh Liên Kiếm Đạo (Kiếm Ý Luân Hồi · Truy/Phá/Hộ · Kiếm Nhãn · Kiếm Phổ · Kiếm Vực · Vô Danh Kiếm Phổ)
 *  - Liễu Nguyệt: Thủy Nguyệt Y Đạo (Bình Hồi Âm · 4 loại Âm · Song Bình Hợp Âm · Mạng Hồi Âm · Phản Chấn · Nghịch Lưu · Đại Phổ)
 *  - Thạch Cương: Trấn Nhạc Thể Đạo (Lời Thề Mở · Sơn Thế · Tam Thức · Khí Huyết Tích Áp · Pháp Thân · Sơn Băng · Đại Đạo Hộ Trận)
 *  - Diệm Linh: Xích Viêm Pháp Đạo (Tam Muội Tân Lô · Nhiệt Lượng & Áp Suất · Song Cực · Bạo Viêm/Thiêu Mạch/Hồi Lô · Hỏa Vực · Kiếp Hỏa · Đại Công Thức)
 *  - Tạ Vân Chi: Cửu Cung Trận Đạo (Cửu Cung 3→9 Cung · Trận Văn · Thiên Cơ & Dự Nét · Dời/Chuyển/Tách Nét · Phân Nhánh · Đại Trận)
 */
(() => {
  'use strict';
  if (window.__HHL_DAO_V21__) return;
  window.__HHL_DAO_V21__ = true;

  /* --------------------------------------------------------------------------
   * 1. Catalog 14 Đại Cảnh Giới & 9 Tiểu Cảnh Giới cho cả 5 nhân vật
   * ------------------------------------------------------------------------*/
  const REALM_NAMES = [
    'Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Đăng Thiên',
    'Hợp Thể', 'Đại Thừa', 'Độ Kiếp', 'Chân Tiên', 'Kim Tiên', 'Thái Ất', 'Đại La', 'Hỗn Nguyên'
  ];

  const STAGE_MEANINGS = [
    'Tầng 1 · Khai mở cơ chế của đại cảnh giới mới',
    'Tầng 2 · Tăng hiệu suất vận hành cơ chế (+10% hiệu lực)',
    'Tầng 3 · Mở tương tác phụ đầu tiên trong tiểu cảnh giới',
    'Tầng 4 · Tăng khả năng phối hợp tài nguyên & đồng đội',
    'Tầng 5 · Mở cách vận dụng mới cho cơ chế căn nguyên',
    'Tầng 6 · Cải thiện kiểm soát & tiết kiệm tài nguyên',
    'Tầng 7 · Mở biến thể chiến thuật nâng cao',
    'Tầng 8 · Cộng hưởng sâu với cơ chế của cảnh giới trước',
    'Tầng 9 · Viên mãn đại cảnh giới · Sẵn sàng đột phá'
  ];

  const PHASE_GROUPS = [
    { name: 'Giai đoạn 1 · Luyện Khí – Kim Đan', range: [0, 2], desc: 'Học cơ chế căn nguyên, kiểm soát tài nguyên đặc trưng và bước đầu tạo tổ hợp.' },
    { name: 'Giai đoạn 2 · Nguyên Anh – Đăng Thiên', range: [3, 5], desc: 'Lưu trữ công thức, biến đổi cơ chế, mở vùng ảnh hưởng và liên kết chiến trường.' },
    { name: 'Giai đoạn 3 · Hợp Thể – Độ Kiếp', range: [6, 8], desc: 'Tương tác sâu với đồng đội, thích ứng pha Boss và làm chủ cơ chế rủi ro Kiếp Nạn.' },
    { name: 'Giai đoạn 4 · Chân Tiên – Hỗn Nguyên', range: [9, 13], desc: 'Kiến tạo chuỗi phản ứng chiến thuật và hợp nhất toàn bộ Đạo Pháp thành hệ thống tối thượng.' }
  ];

  const HERO_DAO_DATA = {
    'Hàn Phong': {
      path: 'Thanh Liên Kiếm Đạo',
      coreName: 'Kiếm Ý Luân Hồi',
      coreDesc: 'Tích Kiếm Ý dựng ba thanh kiếm Truy · Phá · Hộ. Thay vì chỉ cộng chỉ số, mỗi thanh tiêu hao độc lập để khai thác Kiếm Nhãn, nối chuỗi Kiếm Thức, dựng Kiếm Phổ, mở Kiếm Vực và kiến tạo Vô Danh Kiếm Phổ.',
      builds: [
        { id: 'truy', name: 'Kiếm Phổ Thiên Truy Sát', desc: 'Ưu tiên Truy Kiếm & Phá Mệnh: tăng 18% sát thương truy kích Tử Môn, khởi trận sẵn 1 Truy Văn từ Kim Tiên.' },
        { id: 'ho', name: 'Kiếm Phổ Thiên Hộ Đạo', desc: 'Ưu tiên Hộ Kiếm & Thủ Phản: Hộ Kiếm cấp thêm 8% Linh Thuẫn bảo hộ và phản kích tích thêm Kiếm Ý.' }
      ],
      realms: [
        { name: 'Kiếm Ý Sơ Khai', kai: 'Tam Kiếm Sơ Khai · Kiếm Thức Khắc Ấn', desc: 'Đủ 3 Kiếm Ý triệu hồi 3 thanh kiếm [Truy · Phá · Hộ]. Dùng từng thanh độc lập không mất ngay thức tỉnh.' },
        { name: 'Kiếm Tâm Khai Nhãn', kai: 'Kiếm Nhãn · Kiếm Ý Dẫn Đạo', desc: 'Nhận diện sơ hở Hư Môn / Động Môn / Tử Môn trên địch. Khai thác đúng thức hoàn 1 Kiếm Ý (1 lần/vòng).' },
        { name: 'Tam Kiếm Hợp Thức', kai: 'Kiếm Thức Liên Hoàn · Lưu Thức', desc: 'Nối Truy→Phá (Trảm Hư +10% xuyên giáp), Phá→Truy (Phá Mệnh +30% ST), Hộ→Truy (Thủ Phản). Lưu chuỗi để tái triển.' },
        { name: 'Vạn Kiếm Tùy Tâm', kai: 'Kiếm Phổ 3 Vị Trí · Ngự Kiếm', desc: 'Chuyển đổi giữa 3 Kiếm Phổ đã khai ngộ và đặt 1 thanh kiếm vào trạng thái Ngự Kiếm tự phản ứng (1 lần/vòng).' },
        { name: 'Kiếm Tâm Thiên Nhãn', kai: 'Kiếm Ý Phản Giải · Kiếm Ý Đồng Bộ', desc: 'Phá Kiếm phá khiên & rút buff địch; Truy Kiếm đánh dấu địch vừa hồi máu; đòn thứ 3 kế thừa hiệu ứng 2 thức trước.' },
        { name: 'Thiên Kiếm Kiếm Vực', kai: 'Kiếm Vực 3 Quy Tắc · Đổi Thức', desc: 'Triển khai Kiếm Vực ưu tiên Truy / Phá / Hộ và tự thích ứng đổi quy tắc khi Boss chuyển pha.' },
        { name: 'Nhân Kiếm Đồng Hành', kai: 'Nhân Kiếm Hợp Nhất · Song Đạo Kiếm Phổ', desc: 'Liên kết Hợp Kiếm 2 vòng với đồng đội: Liễu Nguyệt (Chiến Âm), Thạch Cương (Hộ hai chiều), Diệm Linh (kích Hỏa Ấn), Vân Chi (dự đoán Phá).' },
        { name: 'Kiếm Ý Hồi Lưu', kai: 'Vạn Kiếm Quy Vị · Kiếm Tàn', desc: 'Mỗi kiếm đã dùng để lại Kiếm Tàn (tối đa 3). Đủ 3 Kiếm Tàn được chọn: Triệu hồi kiếm, Hợp nhất kiếm kích, hoặc lập Ngự Kiếm.' },
        { name: 'Kiếm Kiếp Vô Danh', kai: 'Kiếm Kiếp · Kiếm Kiếp Phản Chứng', desc: 'Lặp cùng một Kiếm Thức 3 lần gây Kiếm Kiếp (địch kháng/phản). Đổi chuỗi vượt thử thách nhận Kiếp Ấn (giữ kiếm & khuếch đại chuỗi).' },
        { name: 'Vô Tướng Kiếm Thân', kai: 'Song Thân Kiếm Thuật', desc: 'Triệu hồi Kiếm Thân phụ (Truy / Phá / Hộ) tự hỗ trợ một lần mỗi vòng song song với Kiếm Thân chính.' },
        { name: 'Kiếm Đạo Tự Thành', kai: 'Kiếm Văn · Kiếm Văn Tương Sinh', desc: 'Hoàn thành chuỗi sinh Truy/Phá/Hộ Văn; ghép hai văn khác loại thành Trảm Hư / Phòng Thế / Thủ Phản Văn.' },
        { name: 'Nhất Kiếm Nhân Quả', kai: 'Nhân Quả Kiếm Ấn', desc: 'Gắn ấn phản ứng theo hành động địch (tấn công → Truy, dựng khiên → Phá, đánh người được bảo vệ → Hộ; 1 lần/vòng).' },
        { name: 'Vạn Kiếm Quy Tông', kai: 'Kiếm Trận Đa Tầng', desc: 'Vận hành đồng thời 3 lớp Tiền tuyến (Phá) · Truy sát (Truy) · Hộ đạo (Hộ) tự đồng bộ mục tiêu ưu tiên.' },
        { name: 'Vô Danh Kiếm Đạo', kai: 'Vô Danh Kiếm Phổ Tối Thượng', desc: 'Thiết lập Kiếm Phổ tối thượng [Mở → Biến → Kết] + Điều kiện phản ứng + Hợp Đạo đồng đội.' }
      ]
    },
    'Liễu Nguyệt': {
      path: 'Thủy Nguyệt Y Đạo',
      coreName: 'Thủy Nguyệt Hồi Âm',
      coreDesc: 'Dùng Bình Hồi Âm ghi lại hành động đồng đội (sát thương, hồi phục, khiên, buff) rồi tái hiện, kết hợp hai Hồi Âm, dẫn truyền qua Mạng Hồi Âm và dựng Đại Phổ ký ức chiến đấu cho toàn đội.',
      builds: [
        { id: 'chien', name: 'Hồi Âm Thiên Chiến Đấu', desc: 'Tăng hiệu suất lưu Chiến Âm lên 45% và thêm 10% xuyên giáp khi tái hiện Chiến Âm.' },
        { id: 'hoiphuc', name: 'Hồi Âm Thiên Hồi Phục', desc: 'Sinh Âm & Hộ Âm giảm thêm 8 Phản Chấn và chuyển 20% hồi dư thành Linh Thuẫn toàn đội.' }
      ],
      realms: [
        { name: 'Nhất Bình Lưu Âm', kai: 'Bình Hồi Âm · Âm Chất · Dư Âm', desc: '1 ô lưu giữ hành động (Đánh/Kỹ năng 35%, Tuyệt kỹ 20%, Bảo hộ/Hồi 40%). Giải phóng tạo Dư Âm (tối đa 2 tầng) tăng hiệu lực ghi kế tiếp.' },
        { name: 'Thủy Nguyệt Phân Âm', kai: '4 Loại Hồi Âm · Âm Phổ · Âm Phân', desc: 'Phân loại Chiến / Sinh / Hộ / Phúc Âm; chọn chế độ ghi ưu tiên và đổi mục tiêu mới khi giải phóng.' },
        { name: 'Song Bình Hợp Âm', kai: 'Song Bình · Kết Hợp 2 Hồi Âm · Âm Dẫn', desc: 'Mở ô thứ 2 để hợp thành Hồi Âm phức hợp: Chiến+Sinh (hút hồi 15%), Chiến+Hộ (kèm khiên), Sinh+Hộ (+25% khiên), Phúc+Chiến (+10% ST).' },
        { name: 'Vạn Linh Hồi Hải', kai: 'Hồi Âm Dẫn Truyền · 3 Vị Trí Hồi Hải', desc: 'Mở ô thứ 3, kết nối Hồi Âm giữa nhiều đồng đội để dẫn truyền hiệu ứng phụ sang đợt giải phóng.' },
        { name: 'Hồi Âm Chiếu Thế', kai: 'Hồi Âm Biến Chất · Âm Cảnh', desc: 'Đổi dạng Tập Trung ↔ Phân Tán cho mọi Hồi Âm; đồng đội <30% HP tự mở cảnh báo Âm Cảnh ưu tiên Sinh/Hộ Âm.' },
        { name: 'Vạn Linh Đồng Âm', kai: 'Mạng Hồi Âm · Hồi Âm Điều Kiện', desc: 'Gắn 3 điểm neo đồng đội tự ghi nhận Hồi Âm khi thỏa điều kiện (kết liễu / đỡ tuyệt kỹ / nổ Hỏa Ấn; 1 lần/vòng).' },
        { name: 'Song Hồn Hồi Âm', kai: 'Đồng Âm Hợp Hồn · Tiếp Ứng 2 Lớp', desc: 'Đặt chuỗi phản ứng nối tiếp: khi đồng đội trúng đòn mạnh lập tức kích Hộ Âm rồi nối Sinh Âm (1 chuỗi/vòng).' },
        { name: 'Hồi Âm Thiên Thư', kai: 'Hồi Âm Kế Thừa · Tu Sửa Thiên Thư', desc: 'Lưu công thức Hồi Âm thành công sang trận sau với 60% hiệu lực ngay từ Vòng 1.' },
        { name: 'Vô Thường Hồi Kiếp', kai: 'Hồi Âm Phản Chấn · Tịnh Bình', desc: 'Tái hiện nhiều tích Phản Chấn (0–100). Dùng Sinh Âm hoặc Tịnh Bình (xóa 1 Hồi Âm cũ giảm 25 Phản Chấn) để giữ bình ổn định.' },
        { name: 'Hồi Thiên Nghịch Lưu', kai: 'Nghịch Lưu · Nghịch Âm · Tách Nghịch', desc: 'Ghi trạng thái bất lợi (Thiêu Đốt / Suy Yếu / Lộ Sơ Hở) để thanh tẩy thành khiên hoặc phản ngược lên địch.' },
        { name: 'Vạn Tượng Hồi Sinh', kai: 'Vạn Tượng · Hồi Âm Chuyển Tướng', desc: 'Giải phóng Hồi Âm cấp cộng hưởng đúng vai trò: Hàn Phong (+Kiếm Ý), Thạch Cương (+Sơn Thế), Diệm Linh (+Nhiệt), Vân Chi (+Thiên Cơ).' },
        { name: 'Hồi Âm Đồng Quy', kai: 'Chuỗi 3 Bước · Hồi Âm Phân Nhánh', desc: 'Nếu mục tiêu đã bị hạ trước khi giải phóng, Chiến Âm tự chuyển nhánh thành Phúc Âm tăng Công toàn đội.' },
        { name: 'Vạn Linh Hồi Hải', kai: 'Mạng 3 Tuyến Công · Hộ · Sinh', desc: 'Mở 3 đường truyền liên kết đồng thời giữa các điểm neo (mỗi tuyến 1 lần/chu kỳ).' },
        { name: 'Vạn Linh Đồng Tâm', kai: 'Hồi Âm Đại Phổ · Thủy Nguyệt Luân Sinh', desc: 'Hợp nhất toàn bộ thành Đại Phổ [Mở → Trung gian → Kết] kèm điều kiện chuyển nhánh và bảo hộ khẩn cấp <25% HP.' }
      ]
    },
    'Thạch Cương': {
      path: 'Trấn Nhạc Thể Đạo',
      coreName: 'Trấn Nhạc Bất Động · Lời Thề Mở',
      coreDesc: 'Mạnh lên nhờ ngăn chặn tổn thất bằng Lời Thề Mở (chuyển sát thương đồng đội sang mình), tích Sơn Thế & Khí Huyết Tích Áp, triệu hồi Trấn Nhạc Pháp Thân và kiến tạo Đại Đạo Hộ Trận.',
      builds: [
        { id: 'hapthu', name: 'Pháp Thân Thiên Hấp Thụ', desc: 'Tăng giới hạn chuyển sát thương Lời Thề thêm +5% và hiệu quả Linh Thuẫn Trấn Sơn +20%.' },
        { id: 'phankich', name: 'Pháp Thân Thiên Phản Kích', desc: 'Phản Chấn Thế & Phản Sơn tăng +25% sát thương phản chuyển và tích thêm 5 Sơn Thế mỗi lần phản đòn.' }
      ],
      realms: [
        { name: 'Trấn Sơn Khai Mạch', kai: 'Lời Thề Mở · Sơn Thế (0–100)', desc: 'Liên kết bảo hộ đồng đội 2 vòng (chuyển 20% đơn thể / 10% diện rộng). Ngăn sát thương tích Sơn Thế để dùng Trấn Sơn / Phản Sơn / Khai Sơn.' },
        { name: 'Sơn Mạch Hộ Thể', kai: 'Tam Thức Hộ Đạo · Chuyển Thế', desc: 'Chuyển tự do 1 lần/lượt (tốn 10 Sơn Thế) giữa Bất Động Thế (-15% ST), Phản Chấn Thế (phản 25%), Khai Sơn Thế (+15% ST & phá 10% giáp).' },
        { name: 'Khí Huyết Tụ Sơn', kai: 'Khí Huyết Sơn Hà · Tích Áp', desc: 'Tách Sơn Thế và Khí Huyết (ghi nhận lượng sát thương đã ngăn chặn). Chuyển hóa thành Ngưng Thuẫn (30), Phản Chấn (40), Phá Thế (50).' },
        { name: 'Trấn Nhạc Pháp Thân', kai: 'Pháp Thân Thừa Áp · Tam Sơn Hình Thái', desc: 'Triệu hồi Pháp Thân chứa tối đa 25% HP tối đa thành Áp Lực. Chọn Hộ Sơn / Trấn Sơn / Phản Sơn để xả khiên hoặc phản kích.' },
        { name: 'Sơn Hà Trấn Vực', kai: 'Định Vị Trấn Vực · Cộng Hưởng', desc: 'Chọn vị trí mỗi vòng: Sơn Môn (hộ người yếu), Sơn Tâm (giảm diện rộng), Sơn Cước (phản đơn thể). Đồng đội tấn công cộng Sơn Thế.' },
        { name: 'Sơn Hà Đại Trận', kai: '3 Điểm Neo · Tam Sơn Tương Sinh', desc: 'Vận hành 3 điểm neo Bảo hộ · Hấp thụ · Phản kích, tự điều chỉnh một điểm neo khi Boss đổi pha.' },
        { name: 'Sơn Nhạc Đồng Tâm', kai: 'Đồng Tâm 2 Liên Kết · Sơn Hà Chuyển Mạch', desc: 'Bảo hộ tối đa 2 đồng đội phân bổ tỷ lệ và chuyển 50% khiên dư sang đồng đội đang nguy hiểm (1 lần/vòng).' },
        { name: 'Bất Động Sơn Tâm', kai: 'Hộ Pháp Phản Ứng · Bất Động Hộ Tâm', desc: 'Chọn loại đòn Boss ưu tiên đối phó (Xuyên giáp / Diện rộng / Liên kích); đoán trúng giảm mạnh sát thương & tăng Áp Lực.' },
        { name: 'Sơn Hà Kiếp Nạn', kai: 'Sơn Băng Kiếp · Vượt Kiếp Ấn', desc: 'Áp Lực 50–80% vào Chấn Động (+phản, -khiên); >80% vào Sơn Băng cần xả ngay. Xử lý đúng 3 lần nhận Kiếp Ấn miễn bất ổn.' },
        { name: 'Vạn Sơn Quy Tâm', kai: 'Vạn Sơn Chiếu Ứng · Trấn Sơn Luân Chuyển', desc: 'Quyền bảo hộ tự luân chuyển sang đồng đội HP thấp nhất hoặc chịu áp lực lớn nhất.' },
        { name: 'Sơn Hà Vạn Trọng', kai: 'Tam Tầng Phòng Ngự · Trọng Sơn Chuyển Áp', desc: 'Tích 3 lớp Sơn (Khiên) · Hà (Giảm ST) · Nhạc (Chuyển ST); vỡ một lớp chuyển 20% sang lớp còn lại.' },
        { name: 'Sơn Hà Nhân Quả', kai: 'Nhân Quả Trấn Sơn · Hộ Đạo Nhân Quả', desc: 'Đánh dấu kẻ tấn công người được bảo hộ; khi nó đánh tiếp sẽ bị phản kích, phá thế và hoàn Sơn Thế (1 lần/vòng).' },
        { name: 'Trấn Nhạc Thiên Địa', kai: 'Thiên Địa Trấn Vực · Địa Mạch Cộng Hưởng', desc: 'Cả 3 điểm neo vận hành trọn vẹn trong vòng ban cho toàn đội lớp khiên Địa Mạch 4% HP Thạch Cương.' },
        { name: 'Trấn Nhạc Bất Động', kai: 'Đại Đạo Hộ Trận · 3 Quy Luật', desc: 'Chọn 1 quy luật tối thượng trước trận: Sơn Hà Đồng Tồn / Vạn Sơn Bất Động / Sơn Băng Phản Thiên.' }
      ]
    },
    'Diệm Linh': {
      path: 'Xích Viêm Pháp Đạo',
      coreName: 'Tam Muội Tân Lô · Xích Viêm Tuần Hoàn',
      coreDesc: 'Vận hành lò luyện nội tại với hai tài nguyên độc lập: Nhiệt Lượng (0–100) và Áp Suất (0–100), kết hợp Hỏa Ấn (0–3) để điều chế Bạo Viêm, Thiêu Mạch, Hồi Lô, dựng Hỏa Vực và chủ động khai Kiếp Hỏa.',
      builds: [
        { id: 'bungno', name: 'Tâm Lô Thiên Bùng Nổ', desc: 'Tụ Hỏa tăng thêm +5 Áp Suất, Bạo Viêm & Dẫn Kiếp gây thêm +20% sát thương kích nổ.' },
        { id: 'tuanhoan', name: 'Tâm Lô Thiên Tuần Hoàn', desc: 'Hồi Lô & Lô Vực tăng +30% Linh Thuẫn và giảm một nửa bất lợi Lô Suy sau Kiếp Hỏa.' }
      ],
      realms: [
        { name: 'Tâm Lô Sơ Khai', kai: 'Linh Hỏa Tâm Lô · Nhiệt & Áp · Hỏa Ấn', desc: 'Mở 2 thanh Nhiệt Lượng (55/100) & Áp Suất (30/100) cùng Hỏa Ấn (tối đa 3 tầng). Điều khiển Nén Lô (-10 Nhiệt, +20 Áp) và Xả Hỏa.' },
        { name: 'Song Cực Điều Lô', kai: 'Tụ Hỏa · Tán Hỏa · Điều Lô Liên Tục', desc: 'Đổi chế độ Tụ Hỏa (xuyên 10% giáp, nổ mạnh) ↔ Tán Hỏa (-15 Áp, lan Hỏa Ấn & 40% sát thương sang địch kề bên).' },
        { name: 'Tam Muội Phản Ứng', kai: 'Bạo Viêm · Thiêu Mạch · Hồi Lô · Hỏa Phổ', desc: 'Kích 3 phản ứng từ Hỏa Ấn theo Nhiệt/Áp: Bạo Viêm (nổ tức thời), Thiêu Mạch (đốt sâu), Hồi Lô (hấp thụ ấn hồi Nhiệt + khiên).' },
        { name: 'Cửu Chuyển Luyện Hỏa', kai: 'Tuần Hoàn Cửu Chuyển · Công Thức Lưu Trữ', desc: 'Lưu 2 công thức 3 bước (Phần Thiên đánh Boss · Hồi Nguyên đánh đàn) điều hướng dòng nhiệt tối ưu.' },
        { name: 'Linh Hỏa Hóa Vực', kai: 'Xích Vực · Viêm Vực · Lô Vực · Biến Thiên', desc: 'Dựng 1 trong 3 Hỏa Vực tăng tốc tích Hỏa Ấn & khuếch đại phản ứng; được đổi Vực 1 lần/vòng khi Boss đổi pha.' },
        { name: 'Tam Muội Chân Hỏa', kai: 'Thiên · Địa · Nhân Hỏa · Lưu Hỏa', desc: 'Tuyệt kỹ kết hợp hai tầng Chân Hỏa liên tiếp và có thể Lưu Hỏa giữ 1 tầng qua lượt sau.' },
        { name: 'Thiên Địa Đồng Lô', kai: 'Lô Mạch Liên Kết · Chất Xúc Tác', desc: 'Liên kết xúc tác đồng đội: Hàn Phong (Phá Kiếm nổ Hỏa Ấn), Liễu Nguyệt (Hỏa→Hồi), Thạch Cương (ổn định Áp), Vân Chi (căn thời điểm).' },
        { name: 'Vạn Lô Quy Nhất', kai: 'Lò Mô-đun (2/4) · Phản Ứng Nén Hỏa / Hồi Lưu', desc: 'Trang bị 2 mô-đun (Tụ Hỏa / Phân Hỏa / Hồi Nguyên / Khống Áp Lô) mở phản ứng hợp thể riêng.' },
        { name: 'Cửu Kiếp Hỏa Lô', kai: 'Kiếp Hỏa Chủ Động · Dẫn / Tản / Hồi Kiếp', desc: 'Khi Nhiệt=100 & Áp≥75, chọn Hạ Nhiệt ổn định hoặc Khai Kiếp Hỏa (Dẫn Kiếp Boss / Tản Kiếp toàn sân / Hồi Kiếp hộ đội), sau đó 1 lượt Lô Suy.' },
        { name: 'Hỏa Nguyên Bất Diệt', kai: 'Lưu Trữ Hỏa Nguyên (0–3) · Phản Chuyển', desc: 'Vận hành đúng chu kỳ kết tinh Hỏa Nguyên giúp duy trì Hỏa Vực hoặc hoàn trả tài nguyên khi địch chết sớm.' },
        { name: 'Vạn Hỏa Hóa Tướng', kai: 'Thiên · Địa · Nhân Hỏa Tướng', desc: 'Chọn Hỏa Tướng chủ đạo hỗ trợ 1 đòn/phản ứng phụ mỗi vòng khi kích hoạt đúng điều kiện.' },
        { name: 'Tam Muội Vô Cực', kai: 'Vô Cực Hỏa Phổ · Phân Nhánh', desc: 'Lập chuỗi 3 phản ứng; nếu mục tiêu đã chết, tự chuyển nhánh phần dư thành Hồi Nguyên bảo hộ đội.' },
        { name: 'Hỏa Vực Thiên Địa', kai: '3 Tầng Ngoại Viêm · Nội Viêm · Tâm Lô', desc: 'Chọn thứ tự kích hoạt 3 tầng Hỏa Vực và đổi 1 tầng mỗi chu kỳ theo trạng thái Boss.' },
        { name: 'Tam Muội Tân Lô', kai: 'Đại Công Thức · Phần Thiên Luân Hỏa', desc: 'Hợp nhất toàn bộ lò luyện thành Đại Công Thức tự lập trình: Tích nhiệt → Nén áp → Vực → Phản ứng → Xử lý Kiếp Hỏa.' }
      ]
    },
    'Tạ Vân Chi': {
      path: 'Cửu Cung Trận Đạo',
      coreName: 'Cửu Cung Thiên Đồ · Tam Thiên Khả Năng',
      coreDesc: 'Dựng Cửu Cung Trận Đồ (3→9 cung), tích Trận Văn từ hành động đúng cửa của đồng đội, dùng Thiên Cơ dự đoán Thiên Đồ và chủ động Dời Nét · Chuyển Nét · Tách Nét bẻ gãy thế công của Boss.',
      builds: [
        { id: 'dudoan', name: 'Thiên Đồ Thiên Dự Đoán', desc: 'Dự Nét trúng nhận thêm +6 Thiên Cơ và giảm 5 Thiên Cơ cho mọi lần Can Thiệp.' },
        { id: 'dieuphoi', name: 'Cửu Cung Thiên Điều Phối', desc: 'Mở thêm 1 Cung cộng hưởng sớm hơn và Trận Văn Cộng Minh tăng +15% hiệu lực.' }
      ],
      realms: [
        { name: 'Cửu Cung Sơ Đồ', kai: 'Tam Môn Thiên · Địa · Nhân · Trận Văn', desc: 'Chọn 2/3 cửa: Thiên (+8% Công), Địa (-8% ST nhận), Nhân (+8 Tốc & hỗ trợ Đạo Thuật). Hành động khớp cửa tích Trận Văn mở Cộng Minh.' },
        { name: 'Thiên Cơ Dự Nét', kai: 'Thiên Đồ · Dự Nét · Sai Nét', desc: 'Đọc trước ý định & mục tiêu địch. Đánh dấu Dự Nét đúng nhận +8 Thiên Cơ & +1 Trận Văn; đoán sai có thể hiệu chỉnh bằng Thiên Cơ.' },
        { name: 'Thiên Cơ Can Thiệp', kai: 'Dời Nét (25) · Chuyển Nét (30) · Tách Nét (40) · Nét Lưu', desc: 'Can thiệp trực tiếp: Dời Nét làm chậm địch, Chuyển Nét đổi mục tiêu & giảm 25% ST, Tách Nét giảm 35% diện rộng. Lưu tối đa 3 Nét (-5 TC/nét).' },
        { name: 'Tam Thiên Phân Nhánh', kai: '2 Nhánh Tương Lai · Dự Phòng Trận Đồ', desc: 'Đọc đồng thời 2 nhánh hành động Boss và gài sẵn 1 phương án tự phản ứng (Đơn thể → Chuyển Nét / Diện rộng → Tách Nét).' },
        { name: 'Cửu Cung Thiên Diễn', kai: '9 Cung · Trận Môn Liên Kết', desc: 'Mở đủ 9 Cung (Thiên·Địa·Nhân·Phong·Lôi·Thủy·Sơn·Ảnh·Hư), chọn 3 cung tạo liên kết cộng hưởng (Thiên+Lôi, Địa+Sơn, Phong+Hư, Thủy+Nhân).' },
        { name: 'Thiên Đồ Định Mệnh', kai: 'Trận Pháp Điều Kiện · 2 Lớp Thiên Đồ', desc: 'Duy trì đồng thời lớp dự đoán Công và Thủ; bật cảnh báo thời cơ vàng cho cả đội.' },
        { name: 'Thiên Nhân Hợp Trận', kai: 'Gắn Đồng Đội Vào Cung · Hoán Cung', desc: 'Gắn Hàn Phong (Thiên), Liễu Nguyệt (Thủy), Thạch Cương (Địa), Diệm Linh (Hỏa/Lôi) tạo Trận Mạch Đồng Bộ.' },
        { name: 'Thiên Diễn Vô Tận', kai: 'Chuỗi 3 Điều Kiện · Tự Điều Chỉnh', desc: 'Đặt tối đa 3 điều kiện phản ứng; điều kiện không xảy ra không tiêu hao Thiên Cơ.' },
        { name: 'Thiên Đồ Nghịch Mệnh', kai: 'Xử Lý Xác Suất · Nghịch Thiên Khôi Phục', desc: 'Đối phó Boss Nghịch Mệnh bằng phân tích xác suất; dự đoán lệch vẫn giữ lại 1 Trận Văn để xoay trận.' },
        { name: 'Thiên La Trận Vực', kai: '4 Điểm Neo Luân Chuyển', desc: 'Triển khai 4 điểm Khởi Trận → Dẫn Đạo → Khóa Thế → Kết Trận truyền năng lượng tuần hoàn toàn sân.' },
        { name: 'Nhân Quả Thiên Đồ', kai: 'Nhân Quả Trận Văn · Đảo Chuyển', desc: 'Hoàn tất chuỗi hành động đồng đội (Phá giáp / Hộ đội / Hồi Âm) khuếch đại đòn kết liễu.' },
        { name: 'Vô Cực Thiên Diễn', kai: '3 Nhánh Song Hành · Nhánh Chồng Lên Nhau', desc: 'Duy trì 3 nhánh Công · Thủ · Biến; khi hai điều kiện trùng khớp, gộp thành phản công kèm giảm sát thương.' },
        { name: 'Cửu Cung Vạn Tượng', kai: 'Mạng 5 Cung · Trận Đồ Tiến Hóa', desc: 'Mở rộng lên 5 Cung tương sinh hoạt động cùng lúc, tự xoay 1 kết nối khi Boss đổi pha.' },
        { name: 'Cửu Cung Thiên Đồ', kai: 'Đại Trận · Thiên Địa Nhân Tam Tài', desc: 'Kiến tạo Đại Trận hoàn chỉnh: Quy luật mở → 3 Quy luật vận hành → 2 Nhánh dự đoán → Kết trận giải phóng toàn bộ Trận Văn.' }
      ]
    }
  };

  /* --------------------------------------------------------------------------
   * 2. State Helpers & Persistent Build Configuration
   * ------------------------------------------------------------------------*/
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const heroTier = h => (typeof cultInfo === 'function' ? cultInfo(h?.lv || 1).tier : 0);
  const heroStage = h => (typeof cultInfo === 'function' ? cultInfo(h?.lv || 1).stage : 1);

  function ensureConfig(h) {
    if (!h) return {};
    if (!h.daoConfig) h.daoConfig = {};
    const c = h.daoConfig;
    const data = HERO_DAO_DATA[h.n];
    if (!c.build && data) c.build = data.builds[0].id;
    if (h.n === 'Hàn Phong') {
      if (!Array.isArray(c.swordSlots) || c.swordSlots.length !== 3) c.swordSlots = ['truy', 'pha', 'ho'];
      if (!c.manual) c.manual = 'phaMenh'; // tramHu | phaMenh | thuPhan
      if (!c.domainRule) c.domainRule = 'pha';
      if (!c.subClone) c.subClone = 'ho';
      if (!c.supremeSeq) c.supremeSeq = ['pha', 'truy', 'ho'];
    } else if (h.n === 'Liễu Nguyệt') {
      if (!c.recordMode) c.recordMode = 'auto'; // auto | tinh | chien | ho
      if (!c.castForm) c.castForm = 'focus'; // focus | spread
      if (!c.savedTemplate) c.savedTemplate = null; // Đại Thừa Thiên Thư persisted template
      if (!c.greatScore) c.greatScore = ['chien', 'ho', 'sinh'];
    } else if (h.n === 'Thạch Cương') {
      if (!c.startStance) c.startStance = 'batDong'; // batDong | phanChan | khaiSon
      if (!c.avatarForm) c.avatarForm = 'hoSon'; // hoSon | tranSon | phanSon
      if (!c.domainPos) c.domainPos = 'sonMon'; // sonMon | sonTam | sonCuoc
      if (!c.supremeLaw) c.supremeLaw = 'dongTon'; // dongTon | batDong | phanThien
    } else if (h.n === 'Diệm Linh') {
      if (!c.furnaceMode) c.furnaceMode = 'tuHoa'; // tuHoa | tanHoa
      if (!c.fireDomain) c.fireDomain = 'xichVuc'; // xichVuc | viemVuc | loVuc
      if (!Array.isArray(c.modules) || c.modules.length !== 2) c.modules = ['tuHoaLo', 'khongApLo'];
      if (!c.avatarSpirit) c.avatarSpirit = 'thienHoa'; // thienHoa | diaHoa | nhanHoa
      if (!c.recipePreset) c.recipePreset = 'phanThien'; // phanThien | hoiNguyen
    } else if (h.n === 'Tạ Vân Chi') {
      if (!Array.isArray(c.gates) || c.gates.length < 2) c.gates = ['thien', 'nhan'];
      if (!c.branchPlan) c.branchPlan = 'auto'; // auto | single | aoe
      if (!c.supremeFormation) c.supremeFormation = 'tamTai';
    }
    return c;
  }

  function ensureDaoBattle(h) {
    if (!h) return {};
    const st = typeof initCult === 'function' ? initCult(h) : (h.cult = h.cult || {});
    if (!st.v21) st.v21 = createFreshBattleState(h);
    return st.v21;
  }

  function createFreshBattleState(h) {
    const cfg = ensureConfig(h);
    const tier = heroTier(h);
    const base = {
      roundFlags: {}, // anti-infinite-loop per-round guard map
      turnFlags: {}
    };
    if (h.n === 'Hàn Phong') {
      Object.assign(base, {
        blades: [], // active awakened blades ['truy','pha','ho']
        selectedForm: cfg.swordSlots?.[0] || 'truy',
        lastForm: null,
        lastChain: null, // 'tramHu' | 'phaMenh' | 'thuPhan'
        savedChain: null,
        consecutiveForm: null,
        consecutiveCount: 0,
        nguKiem: null, // 'truy' | 'pha' | 'ho' | null
        domainRule: cfg.domainRule || 'pha',
        allyLink: null,
        allyLinkTurns: 0,
        remnants: 0, // Kiếm Tàn 0..3
        tribulationActive: false,
        tribulationSeal: false, // Kiếp Ấn (max 1/battle)
        tribulationUsed: false,
        subClone: cfg.subClone || 'ho',
        swordRunes: (tier >= 10 && cfg.build === 'truy') ? ['truy'] : [],
        karmaCond: tier >= 11 ? 'attack' : null, // attack | ward | allyHit
        karmaForm: 'truy',
        comboStepCount: 0
      });
    } else if (h.n === 'Liễu Nguyệt') {
      const inherited = (tier >= 7 && cfg.savedTemplate) ? [{ ...cfg.savedTemplate, potency: Math.round((cfg.savedTemplate.potency || 40) * 0.6), inherited: true }] : [];
      Object.assign(base, {
        echoes: inherited, // [{type:'chien'|'sinh'|'ho'|'phuc'|'nghich', power, source, label}]
        duAm: 0, // 0..2
        recordMode: cfg.recordMode || 'auto',
        castForm: cfg.castForm || 'focus',
        recoil: 0, // Phản Chấn 0..100 (tier >= 8)
        relayArmed: tier >= 6,
        debuffEcho: null,
        anchors: []
      });
    } else if (h.n === 'Thạch Cương') {
      Object.assign(base, {
        sonThe: 20, // 0..100
        khiHuyet: 0, // Tích Áp (tier >= 2)
        oathAlly: null, // hero name
        oathAlly2: null, // tier >= 6
        oathTurns: 0,
        transferredRound: 0,
        stance: cfg.startStance || 'batDong', // batDong | phanChan | khaiSon
        stanceSwitchedTurn: false,
        avatarPressure: 0, // Áp Lực Pháp Thân (tier >= 3)
        avatarForm: cfg.avatarForm || 'hoSon',
        avatarPaused: false,
        sonBangHandled: 0,
        tribulationSeal: false,
        domainPos: cfg.domainPos || 'sonMon',
        predictType: 'aoe', // pierce | aoe | multi
        defenseLayers: { son: 1, ha: 1, nhac: 1 },
        karmaFoe: null,
        supremeLaw: cfg.supremeLaw || 'dongTon',
        supremeUsed: false
      });
    } else if (h.n === 'Diệm Linh') {
      Object.assign(base, {
        heat: 55, // Nhiệt Lượng 0..100
        pressure: 30, // Áp Suất 0..100
        mode: cfg.furnaceMode || 'tuHoa', // tuHoa | tanHoa
        fireDomain: cfg.fireDomain || 'xichVuc', // xichVuc | viemVuc | loVuc
        storedFire: null, // Lưu Hỏa (tier >= 5)
        catalystAlly: null,
        kiepHoaActive: false,
        kiepHoaMode: 'danKiep', // danKiep | tanKiep | hoiKiep
        loSuyTurns: 0,
        hoaNguyen: tier >= 9 ? 1 : 0, // 0..3
        avatarSpirit: cfg.avatarSpirit || 'thienHoa',
        lastReaction: null,
        domainOrder: ['ngoai', 'noi', 'tam'],
        recipePreset: cfg.recipePreset || 'phanThien'
      });
    } else if (h.n === 'Tạ Vân Chi') {
      Object.assign(base, {
        thienCo: 25, // 0..100
        gates: [...(cfg.gates || ['thien', 'nhan'])].slice(0, tier >= 12 ? 5 : tier >= 4 ? 3 : 2),
        tranVan: 0, // 0..6
        netLuu: 0, // 0..3
        predictedFoeIdx: -1,
        predictedIntent: null,
        branchPlan: cfg.branchPlan || 'auto',
        redirectTarget: null,
        splitAoeArmed: false,
        delayUsedRound: -1,
        nodeProgress: 0 // 0..3 (Khởi -> Dẫn -> Khóa -> Kết)
      });
    }
    return base;
  }

  function oncePerRound(d, key) {
    const r = (typeof C !== 'undefined' && C) ? C.round : 0;
    if (!d.roundFlags) d.roundFlags = {};
    const full = key + '@' + r;
    if (d.roundFlags[full]) return false;
    d.roundFlags[full] = true;
    return true;
  }

  function oncePerTurn(d, key) {
    if (!d.turnFlags) d.turnFlags = {};
    if (d.turnFlags[key]) return false;
    d.turnFlags[key] = true;
    return true;
  }

  function stageMultiplier(h) {
    const st = heroStage(h);
    return 1 + (st >= 2 ? 0.06 : 0) + (st >= 6 ? 0.05 : 0) + (st === 9 ? 0.06 : 0);
  }

  /* --------------------------------------------------------------------------
   * 3. Enemy Tactical Readouts (Kiếm Nhãn Sơ Hở & Thiên Đồ Forecast)
   * ------------------------------------------------------------------------*/
  function getEnemyFlaw(f) {
    if (!f || f.hp <= 0) return null;
    if (f.primed || f.intent === 'charge' || f.intent === 'aoe') {
      return { id: 'dong', label: 'Động Môn', color: '#ffae57', hint: 'Phá Kiếm → trì hoãn & phá thế' };
    }
    if (f.hp / Math.max(1, f.max) <= 0.45) {
      return { id: 'tu', label: 'Tử Môn', color: '#ff6f7a', hint: 'Truy Kiếm → +25% sát thương' };
    }
    if ((f.ward || 0) > 0 || f.def >= 12 || f.doctrine === 'guardian') {
      return { id: 'hu', label: 'Hư Môn', color: '#78d8ff', hint: 'Phá Kiếm → bỏ qua thêm 15% Thủ' };
    }
    return { id: 'hu', label: 'Hư Môn', color: '#78d8ff', hint: 'Phá Kiếm → xuyên giáp / Hộ Kiếm → hộ đội' };
  }

  function getEnemySecondaryBranch(f) {
    if (!f || f.hp <= 0) return null;
    if (f.intent === 'charge' || f.intent === 'aoe') return 'Đơn thể cường kích (30%)';
    if (f.boss) return 'Yêu pháp diện rộng (35%)';
    if (f.doctrine === 'guardian') return 'Dựng Linh Thuẫn (30%)';
    if (f.doctrine === 'shaman') return 'Hồi sinh lực đồng bọn (35%)';
    return 'Đòn quét (25%)';
  }

  /* --------------------------------------------------------------------------
   * 4. Core Hero Dao Execution Helpers (No Infinite Loops!)
   * ------------------------------------------------------------------------*/
  let _inDaoSideEffect = false;
  function runGuarded(fn) {
    if (_inDaoSideEffect) return;
    _inDaoSideEffect = true;
    try { return fn(); }
    catch (err) { console.warn('[DaoV21]', err); }
    finally { _inDaoSideEffect = false; }
  }

  function partyHas(name) {
    return (typeof S !== 'undefined' && S?.party) ? S.party.find(x => x && x.n === name && x.cur > 0) : null;
  }

  // --- Liễu Nguyệt: Record ally action into Bình Hồi Âm ---
  function recordEchoForLieuNguyet(type, rawPower, sourceName, actionKind) {
    const ln = partyHas('Liễu Nguyệt');
    if (!ln || !C || C.over) return;
    const d = ensureDaoBattle(ln);
    const tier = heroTier(ln);
    const cfg = ensureConfig(ln);
    if (tier >= 8 && d.recoil >= 90) return; // Phản Chấn lock!

    // Respect recording mode filter when set explicitly
    if (d.recordMode === 'tinh' && type !== 'sinh') return;
    if (d.recordMode === 'chien' && type !== 'chien') return;
    if (d.recordMode === 'ho' && type !== 'ho') return;

    const effTable = { basic: 0.35, skill: 0.35, ult: 0.20, guard: 0.40, heal: 0.40 };
    let ratio = effTable[actionKind] || 0.35;
    if (type === 'chien' && cfg.build === 'chien') ratio = Math.max(ratio, 0.45);
    ratio *= (1 + (d.duAm || 0) * 0.12) * stageMultiplier(ln);
    if (tier >= 8 && d.recoil >= 30 && d.recoil < 60) ratio *= 0.95;

    const power = Math.max(12, Math.round(rawPower * ratio));
    const maxSlots = tier >= 3 ? 3 : tier >= 2 ? 2 : 1;
    const labels = { chien: 'Chiến Âm', sinh: 'Sinh Âm', ho: 'Hộ Âm', phuc: 'Phúc Âm', nghich: 'Nghịch Âm' };
    const entry = { type, power, source: sourceName || 'Đội hình', label: labels[type] || 'Hồi Âm' };

    if (d.echoes.length >= maxSlots) d.echoes.shift();
    d.echoes.push(entry);
    if (d.duAm > 0) d.duAm = Math.max(0, d.duAm - 1);
    if (tier >= 7) cfg.savedTemplate = { type, power, source: entry.source, label: entry.label };
  }

  // --- Liễu Nguyệt: Release Echo (Single or Song Bình Fusion) ---
  function releaseLieuEcho(h, fuseTwo = false) {
    if (!C || C.over || !h || h.n !== 'Liễu Nguyệt') return false;
    const d = ensureDaoBattle(h);
    const tier = heroTier(h);
    const cfg = ensureConfig(h);
    if (!d.echoes.length) { msg('Bình Hồi Âm đang trống · Hãy để đồng đội hành động để lưu Âm.'); return false; }
    if (!oncePerTurn(d, 'echoRelease')) { msg('Mỗi lượt chỉ giải phóng Bình Hồi Âm một lần.'); return false; }

    const primary = d.echoes.shift();
    const secondary = (fuseTwo && tier >= 2 && d.echoes.length) ? d.echoes.shift() : null;
    const spread = tier >= 4 && d.castForm === 'spread';
    const livingFoes = C.foes.filter(alive);
    const livingAllies = S.party.filter(x => x.cur > 0);
    const lowAlly = livingAllies.slice().sort((a, b) => a.cur / a.max - b.cur / b.max)[0] || h;

    runGuarded(() => {
      let mainType = primary.type;
      // Thái Ất (T11): Hồi Âm Phân Nhánh — if Chiến Âm has no living foe, convert to Phúc Âm!
      if (mainType === 'chien' && !livingFoes.length && tier >= 11) mainType = 'phuc';

      const mult = (tier >= 8 && d.recoil >= 30) ? (d.recoil >= 60 ? 0.88 : 0.95) : 1;
      const val = Math.max(12, Math.round(primary.power * mult));

      if (mainType === 'chien' && livingFoes.length) {
        const targets = spread ? livingFoes : [livingFoes.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0]];
        const perDmg = Math.max(10, Math.round(val * (spread ? 0.65 : 1) * (cfg.build === 'chien' ? 1.12 : 1)));
        targets.forEach(f => dmgFoe(f, perDmg, 'crit'));
        banner('THỦY NGUYỆT · CHIẾN ÂM TÁI HIỆN');
        msg(`Liễu Nguyệt giải phóng Chiến Âm (${primary.source}): gây ${perDmg} sát thương lên ${targets.length} mục tiêu.`);
        if (secondary?.type === 'sinh') {
          const healAmt = Math.max(10, Math.round(perDmg * 0.15 * targets.length));
          lowAlly.cur = Math.min(lowAlly.max, lowAlly.cur + healAmt);
          pop('h', S.party.indexOf(lowAlly), '+' + healAmt, 'heal');
          msg(`Song Bình Hợp Âm (Chiến+Sinh): chuyển hóa hồi ${healAmt} Sinh lực cho ${lowAlly.n}.`);
        } else if (secondary?.type === 'ho') {
          const sh = Math.max(12, Math.round(lowAlly.max * 0.10));
          initCult(lowAlly).shield += sh;
          pop('h', S.party.indexOf(lowAlly), '+' + sh + ' khiên', 'heal');
          msg(`Song Bình Hợp Âm (Chiến+Hộ): cấp ${sh} Linh Thuẫn cho ${lowAlly.n}.`);
        } else if (secondary?.type === 'phuc') {
          if (!C.teamBuff) C.teamBuff = { turns: 2, damage: 0.10, guard: 0.04, spd: 4 };
          else C.teamBuff.damage = Math.min(0.45, (C.teamBuff.damage || 0) + 0.10);
          msg('Song Bình Hợp Âm (Phúc+Chiến): toàn đội tăng thêm 10% sát thương!');
        }
      } else if (mainType === 'sinh') {
        const targets = spread ? livingAllies : [lowAlly];
        const perHeal = Math.max(14, Math.round(val * (spread ? 0.65 : 1)));
        let totalActual = 0;
        targets.forEach(a => {
          const before = a.cur;
          a.cur = Math.min(a.max, a.cur + perHeal);
          const got = a.cur - before;
          totalActual += got;
          const over = Math.max(0, perHeal - got);
          if (over > 0 && cfg.build === 'hoiphuc') initCult(a).shield += Math.round(over * 0.20);
          pop('h', S.party.indexOf(a), '+' + perHeal, 'heal');
        });
        if (tier >= 8) d.recoil = Math.max(0, d.recoil - (cfg.build === 'hoiphuc' ? 24 : 18));
        banner('THỦY NGUYỆT · SINH ÂM HỒI NGUYÊN');
        msg(`Liễu Nguyệt giải phóng Sinh Âm: chữa trị ${perHeal} Sinh lực cho ${spread ? 'toàn đội' : lowAlly.n}.`);
        if (secondary?.type === 'ho') {
          const sh = Math.max(10, Math.round(Math.max(perHeal, totalActual) * 0.25));
          initCult(lowAlly).shield += sh;
          msg(`Song Bình Hợp Âm (Sinh+Hộ): tạo thêm ${sh} Linh Thuẫn cho ${lowAlly.n}.`);
        }
      } else if (mainType === 'ho') {
        const targets = spread ? livingAllies : [lowAlly];
        const perSh = Math.max(14, Math.round(val * (spread ? 0.60 : 1)));
        targets.forEach(a => {
          initCult(a).shield += perSh;
          pop('h', S.party.indexOf(a), '+' + perSh + ' khiên', 'heal');
        });
        if (tier >= 8 && cfg.build === 'hoiphuc') d.recoil = Math.max(0, d.recoil - 10);
        banner('THỦY NGUYỆT · HỘ ÂM KẾT GIỚI');
        msg(`Liễu Nguyệt giải phóng Hộ Âm: tạo ${perSh} Linh Thuẫn bảo hộ.`);
      } else if (mainType === 'nghich') {
        // Chân Tiên (T9): Nghịch Âm — cleanse + shield + reflect debuff to foe
        const sh = Math.max(16, Math.round(lowAlly.max * 0.10));
        initCult(lowAlly).shield += sh;
        if (livingFoes.length) {
          const foe = livingFoes[0];
          foe.weak = Math.max(foe.weak || 0, 2);
          foe.vuln = Math.max(foe.vuln || 0, 1);
        }
        banner('HỒI THIÊN · NGHỊCH ÂM PHẢN CHUYỂN');
        msg(`Nghịch Lưu thanh tẩy bất lợi thành ${sh} Linh Thuẫn và phản ngược Suy Yếu lên địch!`);
      } else {
        // Phúc Âm
        if (!C.teamBuff) C.teamBuff = { turns: 2, damage: 0.14, guard: 0.08, spd: 6 };
        else { C.teamBuff.turns = Math.max(C.teamBuff.turns, 2); C.teamBuff.damage = Math.min(0.45, (C.teamBuff.damage || 0) + 0.10); }
        banner('THỦY NGUYỆT · PHÚC ÂM CỘNG MINH');
        msg('Liễu Nguyệt giải phóng Phúc Âm: toàn đội tăng Công và Thủ trong 2 lượt!');
      }

      // Dư Âm + Phản Chấn
      d.duAm = Math.min(2, (d.duAm || 0) + 1);
      if (tier >= 8 && mainType !== 'sinh') d.recoil = Math.min(100, (d.recoil || 0) + (secondary ? 22 : 14));

      // Kim Tiên (T10): Vạn Tượng Chuyển Tướng (max 1x/round)
      if (tier >= 10 && oncePerRound(d, 'vanTuong')) {
        S.party.filter(a => a.cur > 0 && a !== h).forEach(ally => {
          const ad = ensureDaoBattle(ally);
          if (ally.n === 'Hàn Phong') {
            const hc = initCult(ally);
            hc.swordStacks = Math.min(3, (hc.swordStacks || 0) + 1);
          } else if (ally.n === 'Thạch Cương') {
            ad.sonThe = Math.min(100, (ad.sonThe || 0) + 15);
          } else if (ally.n === 'Diệm Linh') {
            ad.heat = Math.min(100, (ad.heat || 0) + 12);
          } else if (ally.n === 'Tạ Vân Chi') {
            ad.thienCo = Math.min(100, (ad.thienCo || 0) + 12);
          }
        });
        msg('Vạn Tượng Hồi Sinh: Hồi Âm chuyển tướng tiếp sức cho toàn đội!');
      }
      sfx('heal');
      paint();
    });
    return true;
  }

  // --- Thạch Cương: Sơn Thế / Khí Huyết / Pháp Thân actions ---
  function useThachCuongMethod(h, kind) {
    if (!C || C.over || !h || h.n !== 'Thạch Cương') return false;
    const d = ensureDaoBattle(h);
    const tier = heroTier(h);
    const cfg = ensureConfig(h);

    if (kind === 'stance') {
      if (tier < 1) return false;
      if (d.stanceSwitchedTurn) { msg('Mỗi lượt chỉ đổi tư thế một lần.'); return false; }
      if (d.sonThe < 10) { msg('Cần 10 Sơn Thế để Chuyển Thế.'); return false; }
      const order = ['batDong', 'phanChan', 'khaiSon'];
      d.stance = order[(order.indexOf(d.stance) + 1) % order.length];
      d.sonThe -= 10;
      d.stanceSwitchedTurn = true;
      const names = { batDong: 'Bất Động Thế (-15% ST, +5% chuyển hộ)', phanChan: 'Phản Chấn Thế (phản 25% ST)', khaiSon: 'Khai Sơn Thế (+15% ST & phá giáp)' };
      banner('CHUYỂN THẾ · ' + names[d.stance].split(' (')[0].toUpperCase());
      msg(`Thạch Cương chuyển sang ${names[d.stance]}.`);
      sfx('ui'); paint(); return true;
    }

    if (kind === 'tranSon') {
      const cost = 25;
      if (d.sonThe < cost && d.khiHuyet < 30) { msg('Cần 25 Sơn Thế hoặc 30 Khí Huyết để dùng Trấn Sơn / Ngưng Thuẫn.'); return false; }
      if (!oncePerTurn(d, 'tcMethod')) { msg('Đã vận dụng Đạo pháp Trấn Nhạc trong lượt này.'); return false; }
      if (d.khiHuyet >= 30 && tier >= 2) d.khiHuyet -= 30; else d.sonThe -= cost;
      const bonus = cfg.build === 'hapthu' ? 1.2 : 1;
      const sh = Math.round(h.max * 0.12 * bonus * stageMultiplier(h));
      initCult(h).shield += sh;
      const ally = d.oathAlly ? S.party.find(x => x.n === d.oathAlly && x.cur > 0) : null;
      if (ally && ally !== h) initCult(ally).shield += Math.round(sh * 0.65);
      // Sơn Băng relief
      if (tier >= 8 && d.avatarPressure >= 50) {
        d.avatarPressure = Math.max(0, d.avatarPressure - Math.round(h.max * 0.12));
        d.sonBangHandled++;
        if (d.sonBangHandled >= 3 && !d.tribulationSeal) { d.tribulationSeal = true; msg('Vượt Kiếp: Thạch Cương ngưng tụ Kiếp Ấn!'); }
      }
      banner('TRẤN SƠN · NGƯNG THUẪN');
      msg(`Thạch Cương ngưng tụ ${sh} Linh Thuẫn${ally ? ` và chia hộ cho ${ally.n}` : ''}.`);
      sfx('heal'); paint(); return true;
    }

    if (kind === 'phanSon') {
      const cost = 30;
      if (d.sonThe < cost && d.khiHuyet < 40 && d.avatarPressure < 20) { msg('Cần 30 Sơn Thế, 40 Khí Huyết hoặc Áp Lực Pháp Thân để Phản Sơn.'); return false; }
      if (!oncePerTurn(d, 'tcMethod')) { msg('Đã vận dụng Đạo pháp Trấn Nhạc trong lượt này.'); return false; }
      const target = C.foes.filter(alive).sort((a, b) => a.hp - b.hp)[0];
      if (!target) return false;
      let dmg = Math.round((h.def * 1.4 + h.atk * 0.75) * (cfg.build === 'phankich' ? 1.25 : 1));
      if (tier >= 3 && d.avatarPressure >= 20) {
        dmg += Math.round(d.avatarPressure * 1.15);
        const wasBang = d.avatarPressure >= h.max * 0.20;
        d.avatarPressure = 0;
        if (tier >= 8 && wasBang) {
          d.sonBangHandled++;
          if (d.sonBangHandled >= 3 && !d.tribulationSeal) { d.tribulationSeal = true; msg('Vượt Kiếp: Thạch Cương nhận Kiếp Ấn!'); }
        }
      } else if (tier >= 2 && d.khiHuyet >= 40) {
        dmg = Math.max(dmg, Math.round(d.khiHuyet * 1.2));
        d.khiHuyet -= 40;
      } else {
        d.sonThe -= cost;
      }
      runGuarded(() => {
        if (tier >= 13 && d.supremeLaw === 'phanThien') {
          C.foes.filter(alive).forEach(f => dmgFoe(f, Math.round(dmg * 0.9), 'crit'));
          banner('SƠN BĂNG PHẢN THIÊN');
          msg(`Pháp Thân giải phóng toàn bộ Áp Lực, chấn kích toàn sân ${Math.round(dmg * 0.9)} sát thương!`);
        } else {
          dmgFoe(target, dmg, 'crit');
          banner('PHẢN SƠN · KHÍ HUYẾT PHẢN CHẤN');
          msg(`Thạch Cương phản chấn ${dmg} sát thương lên ${target.n}!`);
        }
      });
      sfx('brk'); paint(); return true;
    }

    if (kind === 'khaiSon') {
      const cost = 35;
      if (d.sonThe < cost && d.khiHuyet < 50) { msg('Cần 35 Sơn Thế hoặc 50 Khí Huyết để Khai Sơn Phá Thế.'); return false; }
      if (!oncePerTurn(d, 'tcMethod')) { msg('Đã vận dụng Đạo pháp Trấn Nhạc trong lượt này.'); return false; }
      const target = C.foes.filter(alive).find(f => f.primed || f.intent === 'charge') || C.foes.filter(alive)[0];
      if (!target) return false;
      if (tier >= 2 && d.khiHuyet >= 50) d.khiHuyet -= 50; else d.sonThe -= cost;
      const mult = d.stance === 'khaiSon' ? 1.25 : 1;
      const dmg = Math.round((h.atk * 1.15 + h.def * 0.8) * mult);
      runGuarded(() => {
        dmgFoe(target, dmg, 'crit');
        target.tough = Math.max(0, (target.tough || 1) - 2);
        target.vuln = Math.max(target.vuln || 0, 2);
        if (target.tough === 0) { target.stun = true; target.tough = target.maxT || 3; target.primed = false; }
        banner('KHAI SƠN · PHÁ THẾ');
        msg(`Thạch Cương đánh vỡ thế ${target.n}, gây ${dmg} sát thương xuyên giáp!`);
      });
      sfx('crit'); paint(); return true;
    }

    if (kind === 'oath') {
      const allies = S.party.filter(x => x.cur > 0 && x !== h);
      if (!allies.length) {
        d.oathAlly = h.n; d.oathTurns = 2;
        initCult(h).shield += Math.round(h.max * 0.08);
        msg('Độc hành Lời Thề Mở: Thạch Cương củng cố Sơn Mạch tự hộ thân 2 vòng.');
        sfx('ui'); paint(); return true;
      }
      const idx = allies.findIndex(a => a.n === d.oathAlly);
      const next = allies[(idx + 1) % allies.length];
      d.oathAlly = next.n;
      d.oathTurns = 2;
      if (tier >= 6 && allies.length > 1) d.oathAlly2 = allies[(idx + 2) % allies.length].n;
      banner('LỜI THỀ MỞ · BẢO HỘ ' + next.n.toUpperCase());
      msg(`Thạch Cương lập Lời Thề Mở bảo hộ ${next.n}${d.oathAlly2 ? ' & ' + d.oathAlly2 : ''} trong 2 vòng.`);
      sfx('ui'); paint(); return true;
    }
    return false;
  }

  // --- Diệm Linh: Tâm Lô Controls (Nén Lô, Xả Hỏa, Song Cực, Hỏa Vực, Kiếp Hỏa) ---
  function useDiemLinhFurnace(h, kind) {
    if (!C || C.over || !h || h.n !== 'Diệm Linh') return false;
    const d = ensureDaoBattle(h);
    const tier = heroTier(h);
    const cfg = ensureConfig(h);

    if (kind === 'toggleMode') {
      if (tier < 1) return false;
      if (!oncePerTurn(d, 'dlMode')) { msg('Đã điều chỉnh Song Cực Điều Lô trong lượt này.'); return false; }
      d.mode = d.mode === 'tuHoa' ? 'tanHoa' : 'tuHoa';
      if (d.mode === 'tuHoa') {
        d.heat = clamp(d.heat - 10, 0, 100);
        d.pressure = clamp(d.pressure + (cfg.build === 'bungno' ? 25 : 20), 0, 100);
        msg('Song Cực · Tụ Hỏa: nén 10 Nhiệt thành Áp Suất, đòn kế tiếp xuyên thêm 10% Thủ và nổ Hỏa Ấn mạnh hơn!');
      } else {
        d.pressure = clamp(d.pressure - 15, 0, 100);
        msg('Song Cực · Tán Hỏa: xả 15 Áp Suất để lan rộng Hỏa Ấn và 40% sát thương sang địch kề bên!');
      }
      sfx('ui'); paint(); return true;
    }

    if (kind === 'nenLo') {
      if (!oncePerTurn(d, 'dlFurnace')) { msg('Mỗi lượt chỉ điều lò một lần.'); return false; }
      if (d.heat < 10) { msg('Không đủ Nhiệt Lượng (cần ≥10) để Nén Lô.'); return false; }
      d.heat = clamp(d.heat - 10, 0, 100);
      d.pressure = clamp(d.pressure + (cfg.build === 'bungno' ? 24 : 20), 0, 100);
      banner('TÂM LÔ · NÉN ÁP');
      msg(`Diệm Linh Nén Lô: Nhiệt ${d.heat}/100 · Áp Suất ${d.pressure}/100.`);
      sfx('skill'); paint(); return true;
    }

    if (kind === 'xaHoa') {
      if (!oncePerTurn(d, 'dlFurnace')) { msg('Mỗi lượt chỉ xả phản ứng lò một lần.'); return false; }
      const marked = C.foes.filter(f => alive(f) && (f.fireMark || 0) > 0);
      if (!marked.length) { msg('Chưa có kẻ địch mang Hỏa Ấn · Hãy dùng kỹ năng Hỏa đặt ấn trước.'); return false; }

      // Determine Tam Muội reaction based on Pressure & Heat!
      let reaction = 'baoViem';
      if (tier >= 2) {
        if (d.pressure >= 55) reaction = 'baoViem';
        else if (d.pressure < 40) reaction = 'hoiLo';
        else reaction = 'thieuMach';
      }

      runGuarded(() => {
        const domainMult = (tier >= 4 && d.fireDomain === 'xichVuc') ? 1.22 : 1;
        const buildBurst = cfg.build === 'bungno' ? 1.20 : 1;
        const buildCycle = cfg.build === 'tuanhoan' ? 1.30 : 1;

        if (reaction === 'baoViem') {
          d.heat = clamp(d.heat - 25, 0, 100);
          d.pressure = clamp(d.pressure - 20, 0, 100);
          marked.forEach(f => {
            const stacks = f.fireMark || 1;
            f.fireMark = 0;
            const burst = Math.round(h.atk * (0.45 + stacks * 0.28) * domainMult * buildBurst * stageMultiplier(h));
            dmgFoe(f, burst, 'crit');
          });
          d.lastReaction = 'Bạo Viêm';
          banner('TAM MUỘI · BẠO VIÊM KÍCH NỔ');
          msg(`Xả Hỏa · Bạo Viêm kích nổ toàn bộ Hỏa Ấn trên ${marked.length} mục tiêu!`);
          sfx('crit');
        } else if (reaction === 'thieuMach') {
          d.heat = clamp(d.heat - 15, 0, 100);
          marked.forEach(f => {
            f.burn = Math.max(f.burn || 0, 3);
            const tick = Math.round(h.atk * (0.28 + (f.fireMark || 1) * 0.14));
            dmgFoe(f, tick, '');
          });
          d.lastReaction = 'Thiêu Mạch';
          banner('TAM MUỘI · THIÊU MẠCH');
          msg(`Thiêu Mạch đốt sâu ${marked.length} mục tiêu (3 lượt Thiêu Đốt) mà vẫn giữ nguyên Hỏa Ấn!`);
          sfx('skill');
        } else {
          // Hồi Lô: absorb marks for Heat + Team Shield + EN
          let totalMarks = 0;
          marked.forEach(f => { totalMarks += (f.fireMark || 0); f.fireMark = 0; });
          d.heat = clamp(d.heat + totalMarks * 12, 0, 100);
          h.en = Math.min(100, h.en + totalMarks * 8);
          const sh = Math.round(h.max * (0.06 + totalMarks * 0.03) * buildCycle);
          S.party.filter(a => a.cur > 0).forEach(a => { initCult(a).shield += sh; pop('h', S.party.indexOf(a), '+' + sh + ' khiên', 'heal'); });
          d.lastReaction = 'Hồi Lô';
          banner('TAM MUỘI · HỒI LÔ HỘ ĐỘI');
          msg(`Hồi Lô hấp thụ ${totalMarks} Hỏa Ấn: hồi Nhiệt, +${totalMarks * 8} Linh lực và cấp ${sh} Linh Thuẫn cho cả đội!`);
          sfx('heal');
        }
        // Chân Tiên (T9): proper cycle crystallizes Hỏa Nguyên (0..3)
        if (tier >= 9 && d.hoaNguyen < 3) {
          d.hoaNguyen++;
          msg(`Hỏa Nguyên Bất Diệt: kết tinh 1 tầng Hỏa Nguyên (${d.hoaNguyen}/3).`);
        }
      });
      paint(); return true;
    }

    if (kind === 'kiepHoa') {
      if (tier < 8) return false;
      if (d.heat < 100 || d.pressure < 75) { msg('Cần Nhiệt Lượng 100 và Áp Suất ≥75 để khai Kiếp Hỏa!'); return false; }
      d.kiepHoaActive = true;
      d.heat = 40; d.pressure = 25;
      d.loSuyTurns = cfg.build === 'tuanhoan' ? 0 : 1;
      const foes = C.foes.filter(alive);
      runGuarded(() => {
        if (d.kiepHoaMode === 'danKiep' && foes.length) {
          const boss = foes.find(f => f.boss) || foes[0];
          const burst = Math.round(h.atk * 2.1 * (cfg.build === 'bungno' ? 1.2 : 1));
          dmgFoe(boss, burst, 'crit');
          banner('CỬU KIẾP HỎA LÔ · DẪN KIẾP');
          msg(`Kiếp Hỏa · Dẫn Kiếp giáng ${burst} sát thương hủy diệt lên ${boss.n}!`);
        } else if (d.kiepHoaMode === 'tanKiep' && foes.length) {
          const burst = Math.round(h.atk * 1.25);
          foes.forEach(f => dmgFoe(f, burst, 'crit'));
          banner('CỬU KIẾP HỎA LÔ · TẢN KIẾP');
          msg(`Kiếp Hỏa · Tản Kiếp quét ${burst} sát thương lên toàn bộ yêu thú!`);
        } else {
          const sh = Math.round(h.max * 0.28);
          S.party.filter(a => a.cur > 0).forEach(a => { initCult(a).shield += sh; });
          banner('CỬU KIẾP HỎA LÔ · HỒI KIẾP');
          msg(`Kiếp Hỏa · Hồi Kiếp chuyển nhiệt dư thành ${sh} Linh Thuẫn cho toàn đội!`);
        }
      });
      d.kiepHoaActive = false;
      sfx('ult'); paint(); return true;
    }

    if (kind === 'cycleDomain') {
      if (tier < 4) return false;
      if (!oncePerRound(d, 'dlDomain')) { msg('Mỗi vòng chỉ đổi Hỏa Vực một lần.'); return false; }
      const list = ['xichVuc', 'viemVuc', 'loVuc'];
      d.fireDomain = list[(list.indexOf(d.fireDomain) + 1) % list.length];
      const names = { xichVuc: 'Xích Vực (+22% nổ Hỏa Ấn)', viemVuc: 'Viêm Vực (Thiêu Đốt liên tục)', loVuc: 'Lô Vực (chuyển Nhiệt thành Linh Thuẫn & EN)' };
      banner('HỎA VỰC BIẾN THIÊN · ' + names[d.fireDomain].split(' (')[0].toUpperCase());
      msg('Diệm Linh chuyển sang ' + names[d.fireDomain] + '.');
      sfx('ui'); paint(); return true;
    }
    return false;
  }

  // --- Tạ Vân Chi: Thiên Đồ Dự Nét & Tam Nét Can Thiệp ---
  function useVanChiAction(h, kind) {
    if (!C || C.over || !h || h.n !== 'Tạ Vân Chi') return false;
    const d = ensureDaoBattle(h);
    const tier = heroTier(h);
    const cfg = ensureConfig(h);
    const discount = (d.netLuu || 0) * 5 + (cfg.build === 'dudoan' ? 5 : 0);

    if (kind === 'cycleGates') {
      const pool = tier >= 4 ? ['thien', 'dia', 'nhan', 'phong', 'loi', 'thuy', 'son', 'anh', 'hu'] : ['thien', 'dia', 'nhan'];
      const maxG = tier >= 12 ? 5 : tier >= 4 ? 3 : 2;
      const first = d.gates[0] || 'thien';
      const nextStart = (pool.indexOf(first) + 1) % pool.length;
      const next = [];
      for (let k = 0; k < maxG; k++) next.push(pool[(nextStart + k) % pool.length]);
      d.gates = next;
      const labels = { thien: 'Thiên', dia: 'Địa', nhan: 'Nhân', phong: 'Phong', loi: 'Lôi', thuy: 'Thủy', son: 'Sơn', anh: 'Ảnh', hu: 'Hư' };
      msg('Cửu Cung Trận Đồ chuyển cung: ' + d.gates.map(g => labels[g] || g).join(' · ') + '.');
      sfx('ui'); paint(); return true;
    }

    if (kind === 'duNet') {
      if (tier < 1) return false;
      if (!oncePerRound(d, 'vcDuNet')) { msg('Đã đánh dấu Dự Nét Thiên Đồ trong vòng này.'); return false; }
      const foe = C.foes.filter(alive).find(f => f.boss || f.intent === 'charge' || f.intent === 'aoe') || C.foes.filter(alive)[0];
      if (!foe) return false;
      d.predictedFoeIdx = C.foes.indexOf(foe);
      d.predictedIntent = foe.intent || 'strike';
      const gain = cfg.build === 'dudoan' ? 14 : 8;
      d.thienCo = clamp(d.thienCo + gain, 0, 100);
      d.tranVan = Math.min(6, (d.tranVan || 0) + 1);
      banner('THIÊN ĐỒ · DỰ NÉT');
      msg(`Tạ Vân Chi đánh dấu ý định của ${foe.n}: nhận +${gain} Thiên Cơ & +1 Trận Văn!`);
      sfx('ui'); paint(); return true;
    }

    if (kind === 'doiNet') {
      const cost = Math.max(10, 25 - discount);
      if (tier < 2 || d.thienCo < cost) { msg(`Cần ${cost} Thiên Cơ để Dời Nét.`); return false; }
      const foe = C.foes.filter(alive).find(f => !f.stun && (f.primed || f.intent === 'charge' || f.boss)) || C.foes.filter(alive).find(f => !f.stun);
      if (!foe) return false;
      d.thienCo -= cost;
      d.netLuu = Math.min(3, (d.netLuu || 0) + 1);
      // Push enemy to the back of current queue + disrupt charge if primed
      const qIdx = (C.q || []).indexOf(foe);
      if (qIdx > C.qi) { C.q.splice(qIdx, 1); C.q.push(foe); }
      if (foe.primed) { foe.primed = false; foe.intent = 'strike'; }
      foe.weak = Math.max(foe.weak || 0, 1);
      banner('THIÊN CƠ · DỜI NÉT');
      msg(`Tạ Vân Chi Dời Nét: đẩy lùi lượt của ${foe.n} về cuối vòng và làm suy yếu đòn đánh!`);
      sfx('skill'); renderTurns(); paint(); return true;
    }

    if (kind === 'chuyenNet') {
      const cost = Math.max(12, 30 - discount);
      if (tier < 2 || d.thienCo < cost) { msg(`Cần ${cost} Thiên Cơ để Chuyển Nét.`); return false; }
      d.thienCo -= cost;
      d.netLuu = Math.min(3, (d.netLuu || 0) + 1);
      const tank = S.party.find(a => a.cur > 0 && a.r === 'Thể Tu') || S.party.filter(a => a.cur > 0).sort((a, b) => b.cur - a.cur)[0];
      d.redirectTarget = tank?.n || h.n;
      banner('THIÊN CƠ · CHUYỂN NÉT');
      msg(`Tạ Vân Chi Chuyển Nét: đòn đơn thể kế tiếp chuyển hướng sang ${d.redirectTarget} và giảm 25% sát thương!`);
      sfx('skill'); paint(); return true;
    }

    if (kind === 'tachNet') {
      const cost = Math.max(15, 40 - discount);
      if (tier < 2 || d.thienCo < cost) { msg(`Cần ${cost} Thiên Cơ để Tách Nét.`); return false; }
      d.thienCo -= cost;
      d.netLuu = Math.min(3, (d.netLuu || 0) + 1);
      d.splitAoeArmed = true;
      S.party.filter(a => a.cur > 0).forEach(a => { initCult(a).shield += Math.round(a.max * 0.06); });
      banner('THIÊN CƠ · TÁCH NÉT');
      msg('Tạ Vân Chi Tách Nét: phân tán 35% sát thương đòn diện rộng kế tiếp và cấp khiên toàn đội!');
      sfx('skill'); paint(); return true;
    }
    return false;
  }

  // --- Hàn Phong: Sword Form / Kiếm Phổ / Ngự Kiếm / Quy Vị controls ---
  function useHanPhongAction(h, kind, val) {
    if (!C || C.over || !h || h.n !== 'Hàn Phong') return false;
    const d = ensureDaoBattle(h);
    const tier = heroTier(h);

    if (kind === 'selectForm') {
      if (!['truy', 'pha', 'ho'].includes(val)) return false;
      d.selectedForm = val;
      const names = { truy: 'Truy Kiếm (Truy sát · Tử Môn +25%)', pha: 'Phá Kiếm (Xuyên 15% Thủ · Phá khiên/tụ lực)', ho: 'Hộ Kiếm (Tạo khiên & Phản kích)' };
      msg('Hàn Phong chuyển ấn: ' + names[val]);
      sfx('ui'); paint(); return true;
    }

    if (kind === 'nguKiem') {
      if (tier < 3) return false;
      if (!d.blades.length) { msg('Cần có thanh kiếm đang thức tỉnh để đặt Ngự Kiếm.'); return false; }
      const blade = d.blades.includes(d.selectedForm) ? d.selectedForm : d.blades[0];
      d.blades.splice(d.blades.indexOf(blade), 1);
      d.nguKiem = blade;
      const lbl = { truy: 'Ngự Kiếm Truy (tự truy kích mục tiêu đánh dấu)', pha: 'Ngự Kiếm Phá (tự chém địch đang tụ lực)', ho: 'Ngự Kiếm Hộ (tự bảo vệ đồng đội bị đánh)' }[blade];
      banner('NGỰ KIẾM · ĐÃ BỐ TRÍ');
      msg('Hàn Phong đặt 1 thanh kiếm vào ' + lbl + '.');
      sfx('skill'); paint(); return true;
    }

    if (kind === 'replayChain') {
      if (tier < 2 || !d.savedChain) { msg('Chưa có chuỗi Kiếm Thức được Lưu Thức.'); return false; }
      if (!oncePerTurn(d, 'hpReplay')) { msg('Mỗi lượt chỉ tái triển Lưu Thức một lần.'); return false; }
      const target = C.foes.filter(alive).sort((a, b) => a.hp / a.max - b.hp / b.max)[0];
      if (!target) return false;
      if ((C.sp || 0) < 1 && (initCult(h).swordStacks || 0) < 1) { msg('Cần 1 Điểm Đạo Thuật hoặc 1 Kiếm Ý để tái triển Lưu Thức.'); return false; }
      if ((initCult(h).swordStacks || 0) >= 1) initCult(h).swordStacks--;
      else C.sp = Math.max(0, C.sp - 1);
      const chainLabel = { tramHu: 'Trảm Hư (Truy→Phá)', phaMenh: 'Phá Mệnh (Phá→Truy)', thuPhan: 'Thủ Phản (Hộ→Truy)' }[d.savedChain] || 'Liên Hoàn';
      const dmg = Math.round(h.atk * 1.18 * stageMultiplier(h));
      runGuarded(() => {
        dmgFoe(target, dmg, 'crit');
        if (d.savedChain === 'tramHu') target.vuln = Math.max(target.vuln || 0, 2);
        if (d.savedChain === 'thuPhan') initCult(h).shield += Math.round(h.max * 0.08);
        banner('LƯU THỨC · ' + chainLabel.toUpperCase());
        msg(`Hàn Phong tái triển ${chainLabel}, gây ${dmg} sát thương lên ${target.n}!`);
      });
      sfx('crit'); paint(); return true;
    }

    if (kind === 'quyVi') {
      if (tier < 7 || d.remnants < 3) { msg('Cần đủ 3 Kiếm Tàn để Vạn Kiếm Quy Vị.'); return false; }
      d.remnants = 0;
      const target = C.foes.filter(alive)[0];
      runGuarded(() => {
        if (target) {
          const dmg = Math.round(h.atk * 1.55);
          dmgFoe(target, dmg, 'crit');
          banner('VẠN KIẾM QUY VỊ · HỢP NHẤT KIẾM TÀN');
          msg(`Ba đạo Kiếm Tàn hợp nhất giáng ${dmg} sát thương lên ${target.n} và hồi 1 thanh kiếm!`);
        }
        d.blades.push(d.selectedForm || 'truy');
      });
      sfx('ult'); paint(); return true;
    }

    if (kind === 'cycleDomain') {
      if (tier < 5) return false;
      const order = ['truy', 'pha', 'ho'];
      d.domainRule = order[(order.indexOf(d.domainRule) + 1) % order.length];
      const lbl = { truy: 'Kiếm Vực · Truy (ưu tiên kẻ bị đánh dấu)', pha: 'Kiếm Vực · Phá (ưu tiên khiên & tụ lực)', ho: 'Kiếm Vực · Hộ (ưu tiên bảo hộ đồng đội)' }[d.domainRule];
      banner('KIẾM VỰC ĐỔI THỨC');
      msg('Hàn Phong chuyển sang ' + lbl + '.');
      sfx('ui'); paint(); return true;
    }
    return false;
  }

  /* --------------------------------------------------------------------------
   * 5. Combat Lifecycle Hooks (Integrate seamlessly into index.html engine)
   * ------------------------------------------------------------------------*/
  function installCombatHooks() {
    // Replace CULT_MILESTONES with all 14 realms so every existing screen sees 14 realms!
    if (Array.isArray(CULT_MILESTONES)) {
      CULT_MILESTONES.length = 0;
      const roleMap = { 'Hàn Phong': 'Kiếm Tu', 'Liễu Nguyệt': 'Y Tu', 'Thạch Cương': 'Thể Tu', 'Diệm Linh': 'Pháp Tu', 'Tạ Vân Chi': 'Trận Tu' };
      for (let i = 0; i < 14; i++) {
        const theme = {}, roles = {};
        for (const [heroName, role] of Object.entries(roleMap)) {
          const rm = HERO_DAO_DATA[heroName].realms[i];
          theme[role] = rm.name;
          roles[role] = `${rm.kai}: ${rm.desc}`;
        }
        CULT_MILESTONES.push({ realm: REALM_NAMES[i], name: `Đại Cảnh Giới ${i + 1}`, theme, roles });
      }
    }

    // Update ROLE_KITS with new 14-realm core philosophies
    if (typeof ROLE_KITS === 'object' && ROLE_KITS) {
      const map = [['Hàn Phong', 'Kiếm Tu'], ['Liễu Nguyệt', 'Y Tu'], ['Thạch Cương', 'Thể Tu'], ['Diệm Linh', 'Pháp Tu'], ['Tạ Vân Chi', 'Trận Tu']];
      map.forEach(([n, r]) => {
        const d = HERO_DAO_DATA[n];
        ROLE_KITS[r] = { main: d.coreName, core: d.coreDesc, subs: d.realms.map(rm => [rm.name + ' · ' + rm.kai, rm.desc]) };
      });
    }

    // Hook resetCultivationBattle
    if (typeof resetCultivationBattle === 'function') {
      const baseReset = resetCultivationBattle;
      resetCultivationBattle = function () {
        const out = baseReset.apply(this, arguments);
        (S?.party || []).forEach(h => {
          const st = initCult(h);
          st.v21 = createFreshBattleState(h);
          // Thạch Cương auto-binds Lời Thề Mở to most fragile ally on battle start
          if (h.n === 'Thạch Cương') {
            const allies = S.party.filter(x => x !== h && x.cur > 0).sort((a, b) => a.max - b.max);
            st.v21.oathAlly = allies[0]?.n || h.n;
            if (heroTier(h) >= 6 && allies[1]) st.v21.oathAlly2 = allies[1].n;
            st.v21.oathTurns = 2;
          }
          // Hàn Phong auto-links Hợp Kiếm at Tier 6+
          if (h.n === 'Hàn Phong' && heroTier(h) >= 6) {
            const partner = S.party.find(x => x !== h && x.cur > 0);
            if (partner) { st.v21.allyLink = partner.n; st.v21.allyLinkTurns = 2; }
          }
          // Diệm Linh auto-links catalyst at Tier 6+
          if (h.n === 'Diệm Linh' && heroTier(h) >= 6) {
            const partner = S.party.find(x => x !== h && x.cur > 0);
            if (partner) st.v21.catalystAlly = partner.n;
          }
        });
        return out;
      };
    }

    // Hook onCultRoundStart
    if (typeof onCultRoundStart === 'function') {
      const baseRound = onCultRoundStart;
      onCultRoundStart = function () {
        const out = baseRound.apply(this, arguments);
        if (!C || !S) return out;
        S.party.forEach(h => {
          if (!h || h.cur <= 0) return;
          const d = ensureDaoBattle(h);
          const tier = heroTier(h);
          d.turnFlags = {};
          if (h.n === 'Thạch Cương') {
            d.transferredRound = 0;
            d.avatarPaused = false;
            if (d.oathTurns > 0) d.oathTurns--;
            if (d.oathTurns <= 0) {
              // Chân Tiên (T9): auto-rotate oath to lowest HP ally
              const allies = S.party.filter(x => x !== h && x.cur > 0).sort((a, b) => (a.cur / a.max) - (b.cur / b.max));
              d.oathAlly = allies[0]?.n || h.n;
              d.oathTurns = 2;
            }
            // Đại La (T12): Địa Mạch Cộng Hưởng
            if (tier >= 12 && d.sonThe >= 30 && oncePerRound(d, 'diaMach')) {
              const sh = Math.round(h.max * 0.04);
              S.party.filter(x => x.cur > 0).forEach(x => { initCult(x).shield += sh; });
            }
          }
          if (h.n === 'Diệm Linh') {
            if (d.loSuyTurns > 0) d.loSuyTurns--;
            // Hóa Thần (T4): Hỏa Vực passive tick
            if (tier >= 4) {
              if (d.fireDomain === 'viemVuc') {
                C.foes.filter(f => alive(f) && (f.fireMark || 0) > 0).forEach(f => { f.burn = Math.max(f.burn || 0, 1); });
              } else if (d.fireDomain === 'loVuc' && d.heat >= 20) {
                d.heat -= 10;
                const sh = Math.round(h.max * 0.06);
                initCult(h).shield += sh;
                h.en = Math.min(100, h.en + 8);
              }
            }
          }
          if (h.n === 'Tạ Vân Chi') {
            // Apply active Cửu Cung gates baseline buffs cleanly without stacking unboundedly
            const hasThien = d.gates.includes('thien');
            const hasDia = d.gates.includes('dia');
            const hasNhan = d.gates.includes('nhan');
            const dmgB = hasThien ? 0.08 : 0;
            const grdB = hasDia ? 0.08 : 0;
            const spdB = hasNhan ? 8 : 0;
            if (dmgB || grdB || spdB) {
              if (!C.teamBuff) C.teamBuff = { turns: 1, damage: dmgB, guard: grdB, spd: spdB };
              else {
                C.teamBuff.damage = Math.max(C.teamBuff.damage || 0, dmgB);
                C.teamBuff.guard = Math.max(C.teamBuff.guard || 0, grdB);
                C.teamBuff.spd = Math.max(C.teamBuff.spd || 0, spdB);
              }
            }
            if (hasNhan && C.round % 2 === 0 && (C.sp || 0) < 5) C.sp++;
            // Thiên Đồ: passive +5 Thiên Cơ/round
            d.thienCo = clamp((d.thienCo || 0) + 5, 0, 100);
          }
          if (h.n === 'Hàn Phong') {
            if (d.allyLinkTurns > 0) d.allyLinkTurns--;
          }
        });
        return out;
      };
    }

    // Hook bossPhase for Phase-Change Reactive Dao Triggers!
    if (typeof bossPhase === 'function') {
      const baseBossPhase = bossPhase;
      bossPhase = function (f) {
        const before = f?.phase || 1;
        const out = baseBossPhase.apply(this, arguments);
        if (f && f.boss && (f.phase || 1) > before && S?.party) {
          S.party.forEach(h => {
            if (!h || h.cur <= 0) return;
            const d = ensureDaoBattle(h), tier = heroTier(h);
            if (h.n === 'Hàn Phong' && tier >= 5) {
              d.domainRule = 'pha';
              if (tier >= 13) d.remnants = Math.min(3, (d.remnants || 0) + 1);
              msg('Kiếm Vực Đổi Thức: Boss chuyển pha, Hàn Phong tự chuyển quy tắc Kiếm Vực sang Phá!');
            }
            if (h.n === 'Diệm Linh' && tier >= 4) {
              d.fireDomain = f.phase >= 3 ? 'loVuc' : 'xichVuc';
              msg('Hỏa Vực Biến Thiên: Diệm Linh tự điều chỉnh Hỏa Vực đối phó pha mới của Boss!');
            }
            if (h.n === 'Thạch Cương' && tier >= 5) {
              d.domainPos = 'sonTam';
              msg('Trấn Vực Phản Ứng: Thạch Cương chuyển trọng tâm sang Sơn Tâm chống diện rộng!');
            }
            if (h.n === 'Tạ Vân Chi' && tier >= 12) {
              d.thienCo = clamp((d.thienCo || 0) + 15, 0, 100);
              msg('Trận Đồ Tiến Hóa: Tạ Vân Chi thu thêm 15 Thiên Cơ khi Boss chuyển pha!');
            }
          });
        }
        return out;
      };
    }

    // Hook afterCultHit (Hàn Phong Kiếm Thức · Kiếm Nhãn · Liên Hoàn, Diệm Linh Hỏa Ấn · Nhiệt/Áp, Liễu Nguyệt Chiến Âm, Vân Chi Trận Văn)
    if (typeof afterCultHit === 'function') {
      const baseAfterHit = afterCultHit;
      afterCultHit = function (h, f, wasAlive, dmg, eff, cr, isFreeTrioHit) {
        const out = baseAfterHit.apply(this, arguments);
        if (!C || !h || !f) return out;
        const d = ensureDaoBattle(h);
        const tier = heroTier(h);
        const cfg = ensureConfig(h);

        // --- Record Chiến Âm for Liễu Nguyệt (guarded against recursion!) ---
        if (!_inDaoSideEffect && dmg > 0) {
          recordEchoForLieuNguyet('chien', dmg, h.n, h._cultSkill || 'basic');
        }

        // --- Tạ Vân Chi Thiên Môn Trận Văn ---
        const vc = partyHas('Tạ Vân Chi');
        if (vc && !_inDaoSideEffect && dmg > 0) {
          const vd = ensureDaoBattle(vc);
          if (vd.gates.includes('thien') && oncePerRound(vd, 'tvThien')) {
            vd.tranVan = Math.min(6, (vd.tranVan || 0) + 1);
            if (vd.tranVan >= 3 && oncePerRound(vd, 'tvBurst')) {
              vd.tranVan -= 3;
              runGuarded(() => {
                const live = C.foes.filter(alive);
                const burst = Math.round(vc.atk * (ensureConfig(vc).build === 'dieuphoi' ? 0.55 : 0.42));
                live.forEach(x => dmgFoe(x, burst, 'crit'));
                banner('CỬU CUNG · TRẬN VĂN CỘNG MINH');
                msg(`Trận Văn đủ 3 tầng: Cửu Cung Cộng Minh gây ${burst} sát thương lên toàn bộ yêu thú!`);
              });
            }
          }
        }

        // --- Thạch Cương Sơn Vực Cộng Hưởng (T4+) ---
        const tc = partyHas('Thạch Cương');
        if (tc && h !== tc && heroTier(tc) >= 4 && !_inDaoSideEffect) {
          const td = ensureDaoBattle(tc);
          if (oncePerRound(td, 'svRes_' + h.n)) td.sonThe = clamp((td.sonThe || 0) + 5, 0, 100);
        }

        // --- Hàn Phong: Kiếm Thức · Kiếm Nhãn · Kiếm Thức Liên Hoàn · Kiếm Tàn · Kiếm Kiếp ---
        if (h.n === 'Hàn Phong' && !_inDaoSideEffect) {
          const hc = initCult(h);
          // Populate 3 distinct sword slots when awakening triggers!
          if (hc.swordAwakened && !d.blades.length && (hc.swordStacks || 0) >= 3) {
            d.blades = [...(cfg.swordSlots || ['truy', 'pha', 'ho'])];
          }
          // When spending a sword form on skill/basic while blades exist
          if (d.blades.length && oncePerTurn(d, 'hpBladeSpend')) {
            const form = d.blades.includes(d.selectedForm) ? d.selectedForm : d.blades[0];
            const flaw = getEnemyFlaw(f);
            // Kiếm Kiếp check (T8+)
            if (tier >= 8) {
              if (d.consecutiveForm === form) d.consecutiveCount++;
              else {
                if (d.tribulationActive && !d.tribulationSeal) {
                  d.tribulationSeal = true;
                  d.tribulationActive = false;
                  banner('KIẾM KIẾP PHẢN CHỨNG · NHẬN KIẾP ẤN');
                  msg('Hàn Phong đổi chuỗi phá Kiếm Kiếp, ngưng tụ 1 Kiếp Ấn (giữ kiếm & khuếch đại chuỗi kế)!');
                }
                d.consecutiveForm = form; d.consecutiveCount = 1;
              }
              if (d.consecutiveCount >= 3) {
                d.tribulationActive = true;
                msg('⚠ Kiếm Kiếp xuất hiện: lặp cùng một Kiếm Thức quá nhiều khiến địch cảnh giác! Hãy đổi Kiếm Thức.');
              }
            }

            // Consume blade (unless Kiếp Ấn preserves it once!)
            if (d.tribulationSeal && !d.tribulationUsed) {
              d.tribulationUsed = true;
              msg('Kiếp Ấn giữ nguyên thanh kiếm không bị tiêu hao!');
            } else {
              d.blades.splice(d.blades.indexOf(form), 1);
              if (tier >= 7) d.remnants = Math.min(3, (d.remnants || 0) + 1);
            }

            runGuarded(() => {
              let flawMatched = false;
              // Base Kiếm Thức + Kiếm Nhãn exploitation (T1+)
              if (form === 'truy') {
                let extra = Math.round(dmg * (cfg.build === 'truy' ? 0.22 : 0.14));
                if (tier >= 1 && flaw?.id === 'tu') {
                  flawMatched = true;
                  extra += Math.round(dmg * 0.25);
                  msg('Kiếm Nhãn · Tử Môn: Truy Kiếm gây thêm +25% sát thương kết liễu!');
                }
                if (alive(f) && extra > 0) dmgFoe(f, extra, 'crit');
                // Hợp Kiếm với Diệm Linh (T6+)
                if (tier >= 6 && d.allyLink === 'Diệm Linh' && alive(f) && (f.fireMark || 0) > 0) {
                  const ignite = Math.round(h.atk * 0.45);
                  f.fireMark = Math.max(0, f.fireMark - 1);
                  dmgFoe(f, ignite, 'crit');
                  msg(`Hợp Kiếm · Kiếm Hỏa: Truy Kiếm kích nổ Hỏa Ấn gây thêm ${ignite} sát thương!`);
                }
              } else if (form === 'pha') {
                if (alive(f)) {
                  // Hóa Thần (T4): strip shield & delay charge
                  if ((f.ward || 0) > 0) {
                    const stripped = Math.min(f.ward, Math.round(h.atk * 1.1));
                    f.ward -= stripped;
                    msg(`Phá Kiếm phá vỡ ${stripped} Linh Thuẫn của ${f.n}!`);
                  }
                  if (tier >= 1 && (flaw?.id === 'hu' || flaw?.id === 'dong')) {
                    flawMatched = true;
                    const penDmg = Math.round(dmg * 0.18);
                    dmgFoe(f, penDmg, 'crit');
                    if (flaw.id === 'dong') {
                      f.primed = false;
                      const qi = (C.q || []).indexOf(f);
                      if (qi > C.qi) { C.q.splice(qi, 1); C.q.push(f); }
                      msg(`Kiếm Nhãn · Động Môn: Phá Kiếm trì hoãn thế tụ lực của ${f.n}!`);
                    } else {
                      f.vuln = Math.max(f.vuln || 0, 2);
                      msg(`Kiếm Nhãn · Hư Môn: Phá Kiếm xuyên thêm 15% Phòng ngự của ${f.n}!`);
                    }
                  }
                }
              } else if (form === 'ho') {
                flawMatched = tier >= 1 && !!flaw;
                const low = lowest();
                const sh = Math.round(h.max * (cfg.build === 'ho' ? 0.14 : 0.09));
                initCult(h).shield += sh;
                if (low && low !== h) initCult(low).shield += sh;
                msg(`Hộ Kiếm hộ đạo: tạo ${sh} Linh Thuẫn bảo vệ ${low && low !== h ? low.n + ' & ' : ''}Hàn Phong!`);
              }

              // Kiếm Ý Dẫn Đạo (T1+): refund 1 Kiếm Ý once/round on flaw match
              if (tier >= 1 && flawMatched && oncePerRound(d, 'hpRefund')) {
                hc.swordStacks = Math.min(tier >= 3 ? 99 : 3, (hc.swordStacks || 0) + 1);
                msg('Kiếm Ý Dẫn Đạo: khai thác đúng sơ hở, hoàn lại 1 tầng Kiếm Ý!');
              }

              // Kim Đan (T2+): Kiếm Thức Liên Hoàn
              if (tier >= 2 && d.lastForm && d.lastForm !== form) {
                const pair = d.lastForm + '->' + form;
                if (pair === 'truy->pha') {
                  d.lastChain = 'tramHu'; d.savedChain = 'tramHu';
                  if (alive(f)) { f.vuln = Math.max(f.vuln || 0, 2); dmgFoe(f, Math.round(dmg * 0.20), 'crit'); }
                  banner('LIÊN HOÀN · TRẢM HƯ');
                  msg('Kiếm Thức Liên Hoàn [Truy→Phá · Trảm Hư]: đánh dấu sơ hở & xuyên thêm 10% Phòng ngự!');
                } else if (pair === 'pha->truy') {
                  d.lastChain = 'phaMenh'; d.savedChain = 'phaMenh';
                  if (alive(f)) dmgFoe(f, Math.round(dmg * 0.30), 'crit');
                  banner('LIÊN HOÀN · PHÁ MỆNH');
                  msg('Kiếm Thức Liên Hoàn [Phá→Truy · Phá Mệnh]: truy kích gây thêm 30% sát thương!');
                } else if (pair === 'ho->truy') {
                  d.lastChain = 'thuPhan'; d.savedChain = 'thuPhan';
                  if (alive(f)) dmgFoe(f, Math.round(h.atk * 0.55), 'crit');
                  banner('LIÊN HOÀN · THỦ PHẢN');
                  msg('Kiếm Thức Liên Hoàn [Hộ→Truy · Thủ Phản]: phản kích truy trảm tức thì!');
                }
                if (tier >= 10 && d.swordRunes.length < 3) {
                  d.swordRunes.push(form);
                }
              }
              d.lastForm = form;

              // Chân Tiên (T9+): Song Thân Kiếm Thuật assistant strike (1x/round)
              if (tier >= 9 && oncePerRound(d, 'hpSubClone') && alive(f)) {
                const subDmg = Math.round(h.atk * 0.42);
                if (d.subClone === 'ho') initCult(h).shield += Math.round(h.max * 0.08);
                else dmgFoe(f, subDmg, 'crit');
                msg(`Vô Tướng Kiếm Thân phụ (${d.subClone.toUpperCase()}) phối hợp xuất kích!`);
              }
            });
          }
        }

        // --- Diệm Linh: Nhiệt Lượng, Áp Suất, Hỏa Ấn, Tán Hỏa Splash ---
        if (h.n === 'Diệm Linh' && !_inDaoSideEffect) {
          const isSkill = h._cultSkill === 'skill' || h._cultSkill === 'ult';
          if (oncePerTurn(d, 'dlHeatGain')) {
            if (d.loSuyTurns <= 0) {
              d.heat = clamp(d.heat + (isSkill ? 18 : 8), 0, 100);
              d.pressure = clamp(d.pressure + (isSkill ? 5 : 0), 0, 100);
            }
          }
          // Apply Hỏa Ấn (max 3) on any fire attack
          if (alive(f)) {
            const gain = (tier >= 4 && d.fireDomain === 'xichVuc') ? 2 : 1;
            f.fireMark = Math.min(3, (f.fireMark || 0) + gain);
          }
          // Trúc Cơ (T1+): Tán Hỏa splash 40% to neighbor
          if (tier >= 1 && d.mode === 'tanHoa' && oncePerTurn(d, 'dlSplash')) {
            const other = C.foes.find(x => alive(x) && x !== f);
            if (other) {
              runGuarded(() => {
                const sp = Math.max(8, Math.round(dmg * 0.40));
                dmgFoe(other, sp, '');
                other.fireMark = Math.min(3, (other.fireMark || 0) + 1);
                msg(`Tán Hỏa lan ${sp} sát thương & +1 Hỏa Ấn sang ${other.n}!`);
              });
            }
          }
          // Kim Tiên (T10+): Hỏa Tướng auto-follow-up (1x/round)
          if (tier >= 10 && oncePerRound(d, 'dlAvatar')) {
            runGuarded(() => {
              if (d.avatarSpirit === 'thienHoa' && alive(f)) {
                dmgFoe(f, Math.round(h.atk * 0.40), 'crit');
                msg('Thiên Hỏa Tướng cộng hưởng giáng thêm hỏa kích!');
              } else if (d.avatarSpirit === 'diaHoa' && alive(f)) {
                f.burn = Math.max(f.burn || 0, 2);
                msg('Địa Hỏa Tướng kéo dài Thiêu Đốt lên mục tiêu!');
              } else {
                const low = lowest();
                if (low) { initCult(low).shield += Math.round(h.max * 0.08); msg(`Nhân Hỏa Tướng hấp thụ nhiệt dư hộ thuẫn cho ${low.n}!`); }
              }
            });
          }
        }

        return out;
      };
    }

    // Hook heal() so Liễu Nguyệt records Sinh Âm & Tạ Vân Chi Nhân Môn gains Trận Văn
    if (typeof heal === 'function') {
      const baseHeal = heal;
      heal = function (t, m, source) {
        const before = t ? t.cur : 0;
        const out = baseHeal.apply(this, arguments);
        if (C && t && !_inDaoSideEffect) {
          const gained = Math.max(10, (t.cur || 0) - before);
          recordEchoForLieuNguyet('sinh', gained, source?.n || 'Chữa trị', 'heal');
          const vc = partyHas('Tạ Vân Chi');
          if (vc) {
            const vd = ensureDaoBattle(vc);
            if (vd.gates.includes('nhan') && oncePerRound(vd, 'tvNhan')) {
              vd.tranVan = Math.min(6, (vd.tranVan || 0) + 1);
            }
          }
        }
        return out;
      };
    }

    // Hook cultIncomingDamage for Thạch Cương Lời Thề Mở, Tam Thức, Pháp Thân, Tạ Vân Chi Tách/Chuyển Nét, Hàn Phong Ngự Kiếm Hộ!
    if (typeof cultIncomingDamage === 'function') {
      const baseIncoming = cultIncomingDamage;
      cultIncomingDamage = function (h, f, dAmt, guarded, big) {
        let amt = dAmt;
        if (!C || !h || amt <= 0) return baseIncoming.apply(this, arguments);

        // 1. Tạ Vân Chi: Tách Nét (AoE -35%) & Chuyển Nét (-25%)
        const vc = partyHas('Tạ Vân Chi');
        if (vc) {
          const vd = ensureDaoBattle(vc);
          if (big && vd.splitAoeArmed) {
            vd.splitAoeArmed = false;
            amt = Math.round(amt * 0.65);
            msg('Tách Nét phân tán 35% sát thương diện rộng!');
          } else if (!big && vd.redirectTarget === h.n) {
            vd.redirectTarget = null;
            amt = Math.round(amt * 0.75);
            msg(`Chuyển Nét giảm 25% sát thương dồn về ${h.n}!`);
          }
        }

        // 2. Hàn Phong: Ngự Kiếm Hộ (T3+) auto-shield threatened ally once/round
        const hp = partyHas('Hàn Phong');
        if (hp) {
          const hd = ensureDaoBattle(hp);
          if (hd.nguKiem === 'ho' && oncePerRound(hd, 'nguKiemTrigger')) {
            hd.nguKiem = null;
            const sh = Math.round(hp.max * 0.14);
            initCult(h).shield += sh;
            banner('NGỰ KIẾM · HỘ ĐẠO');
            msg(`Ngự Kiếm Hộ tự động chắn trước ${h.n}, tạo ${sh} Linh Thuẫn!`);
          }
        }

        // 3. Thạch Cương: Lời Thề Mở interception + Tam Thức + Pháp Thân + Trấn Vực
        const tc = partyHas('Thạch Cương');
        if (tc) {
          const td = ensureDaoBattle(tc);
          const tt = heroTier(tc);
          const tcfg = ensureConfig(tc);

          // Trấn Vực Sơn Tâm reduces AoE for entire party (T4+)
          if (tt >= 4 && big && td.domainPos === 'sonTam') {
            amt = Math.round(amt * 0.85);
          }

          if (h === tc) {
            // Own stance reduction
            if (tt >= 1 && td.stance === 'batDong') amt = Math.round(amt * 0.85);
            else if (tt >= 1 && td.stance === 'phanChan') amt = Math.round(amt * 0.92);
            if (guarded) td.sonThe = clamp((td.sonThe || 0) + 8, 0, 100);
            if (f?.primed || big) td.sonThe = clamp((td.sonThe || 0) + 15, 0, 100);
          } else if (td.oathTurns > 0 && (td.oathAlly === h.n || td.oathAlly2 === h.n)) {
            // Lời Thề Mở: transfer 20% single / 10% AoE (capped at 15% of Thạch Cương max HP/round)
            const cap = Math.round(tc.max * 0.15);
            const room = Math.max(0, cap - (td.transferredRound || 0));
            const pct = (big ? 0.10 : 0.20) + (tt >= 1 && td.stance === 'batDong' ? 0.05 : 0) + (tcfg.build === 'hapthu' ? 0.05 : 0);
            const transfer = Math.min(room, Math.round(amt * pct));
            if (transfer > 0) {
              amt -= transfer;
              td.transferredRound = (td.transferredRound || 0) + transfer;
              td.sonThe = clamp((td.sonThe || 0) + 10, 0, 100);
              if (tt >= 2) td.khiHuyet = Math.min(200, (td.khiHuyet || 0) + transfer);
              // Nguyên Anh (T3+): Pháp Thân Thừa Áp absorbs transferred damage!
              const maxPress = Math.round(tc.max * 0.25);
              if (tt >= 3 && !td.avatarPaused && (td.avatarPressure || 0) < maxPress) {
                const stored = Math.min(transfer, maxPress - td.avatarPressure);
                td.avatarPressure += stored;
                const rem = transfer - stored;
                if (rem > 0) tc.cur = Math.max(1, tc.cur - Math.round(rem * 0.5));
                if (tt >= 8 && td.avatarPressure >= maxPress * 0.8) {
                  msg('⚠ Áp Lực Pháp Thân chạm ngưỡng Sơn Băng (>80%)! Hãy dùng Trấn Sơn hoặc Phản Sơn để xả áp.');
                }
              } else {
                tc.cur = Math.max(1, tc.cur - Math.round(transfer * 0.55));
              }
              if (tt >= 11 && f) td.karmaFoe = f.n;
              msg(`Lời Thề Mở: Thạch Cương gánh thay ${transfer} sát thương cho ${h.n} (+10 Sơn Thế).`);
            }
          }
        }

        const beforeShield = initCult(h).shield || 0;
        const finalDmg = baseIncoming.call(this, h, f, amt, guarded, big);
        const shieldUsed = Math.max(0, beforeShield - (initCult(h).shield || 0));
        if (shieldUsed > 0) {
          if (h.n === 'Thạch Cương') {
            const td = ensureDaoBattle(h);
            td.sonThe = clamp((td.sonThe || 0) + 5, 0, 100);
            if (heroTier(h) >= 2) td.khiHuyet = Math.min(200, (td.khiHuyet || 0) + shieldUsed);
          }
          if (!_inDaoSideEffect) recordEchoForLieuNguyet('ho', shieldUsed, h.n, 'guard');
        }
        return finalDmg;
      };
    }

    // Hook afterCultIncoming for Phản Chấn Thế, Liễu Nguyệt Song Hồn Tiếp Ứng, Hàn Phong Nhân Quả Kiếm Ấn!
    if (typeof afterCultIncoming === 'function') {
      const baseAfterInc = afterCultIncoming;
      afterCultIncoming = function (h, f, dAmt, guarded, raw) {
        const out = baseAfterInc.apply(this, arguments);
        if (!C || !h || _inDaoSideEffect) return out;

        // Thạch Cương Phản Chấn Thế counter + Địa Môn Trận Văn
        if (h.n === 'Thạch Cương' && f && alive(f)) {
          const td = ensureDaoBattle(h);
          if (heroTier(h) >= 1 && td.stance === 'phanChan' && dAmt > 0 && oncePerRound(td, 'tcPhanChan')) {
            const ret = Math.max(10, Math.round(dAmt * (ensureConfig(h).build === 'phankich' ? 0.35 : 0.25)));
            runGuarded(() => { dmgFoe(f, ret, 'crit'); msg(`Phản Chấn Thế trả ${ret} sát thương về ${f.n}!`); });
            td.sonThe = clamp((td.sonThe || 0) + (ensureConfig(h).build === 'phankich' ? 12 : 7), 0, 100);
          }
        }

        // Liễu Nguyệt: Song Hồn Tiếp Ứng (T6+) reactive shield + heal when ally drops below 45% HP!
        const ln = partyHas('Liễu Nguyệt');
        if (ln && h.cur > 0 && h.cur / h.max < 0.45 && heroTier(ln) >= 6) {
          const ld = ensureDaoBattle(ln);
          if (ld.relayArmed && oncePerRound(ld, 'lnRelay')) {
            const sh = Math.round(ln.max * 0.09);
            const hl = Math.round(ln.max * 0.08);
            initCult(h).shield += sh;
            h.cur = Math.min(h.max, h.cur + hl);
            pop('h', S.party.indexOf(h), '+' + hl, 'heal');
            banner('SONG HỒN TIẾP ỨNG');
            msg(`Song Hồn Hồi Âm kịp thời bảo vệ ${h.n}: +${sh} khiên & hồi ${hl} Sinh lực!`);
          }
        }

        // Tạ Vân Chi Địa Môn Trận Văn
        const vc = partyHas('Tạ Vân Chi');
        if (vc && (guarded || dAmt > 0)) {
          const vd = ensureDaoBattle(vc);
          if (vd.gates.includes('dia') && oncePerRound(vd, 'tvDia')) {
            vd.tranVan = Math.min(6, (vd.tranVan || 0) + 1);
          }
        }

        // Hàn Phong: Thái Ất Nhân Quả Kiếm Ấn (T11+)
        const hp = partyHas('Hàn Phong');
        if (hp && f && alive(f) && heroTier(hp) >= 11) {
          const hd = ensureDaoBattle(hp);
          if (oncePerRound(hd, 'hpKarma')) {
            runGuarded(() => {
              const kDmg = Math.round(hp.atk * 0.52);
              dmgFoe(f, kDmg, 'crit');
              msg(`Nhân Quả Kiếm Ấn kích hoạt: Hàn Phong phản trảm ${f.n} gây ${kDmg} sát thương!`);
            });
          }
        }
        return out;
      };
    }

    // Hook cultStatusLabel so every hero card shows their live signature Dao resources!
    if (typeof cultStatusLabel === 'function') {
      const baseLabel = cultStatusLabel;
      cultStatusLabel = function (h) {
        if (!h || !HERO_DAO_DATA[h.n]) return baseLabel.apply(this, arguments);
        const d = ensureDaoBattle(h), tier = heroTier(h);
        if (h.n === 'Hàn Phong') {
          const st = initCult(h);
          const blades = d.blades.length ? d.blades.map(b => ({ truy: 'Truy', pha: 'Phá', ho: 'Hộ' }[b])).join('·') : `Tụ ${st.swordStacks || 0}/3`;
          const extra = [
            d.nguKiem ? `Ngự:${d.nguKiem.toUpperCase()}` : '',
            tier >= 7 && d.remnants ? `Tàn ${d.remnants}/3` : '',
            d.tribulationSeal ? 'Kiếp Ấn' : ''
          ].filter(Boolean).join(' · ');
          return `Kiếm Ý [${blades}]${extra ? ' · ' + extra : ''}`;
        }
        if (h.n === 'Liễu Nguyệt') {
          const maxS = tier >= 3 ? 3 : tier >= 2 ? 2 : 1;
          const tags = d.echoes.length ? d.echoes.map(e => e.label.replace(' Âm', '')).join('+') : 'Trống';
          return `Bình ${d.echoes.length}/${maxS} [${tags}] · Dư Âm ${d.duAm}/2${tier >= 8 ? ` · Chấn ${d.recoil}` : ''}`;
        }
        if (h.n === 'Thạch Cương') {
          const stName = { batDong: 'Bất Động', phanChan: 'Phản Chấn', khaiSon: 'Khai Sơn' }[d.stance] || 'Bất Động';
          return `Sơn Thế ${d.sonThe}/100 · ${stName}${tier >= 2 ? ` · Khí ${d.khiHuyet}` : ''}${d.oathAlly ? ` · Hộ ${d.oathAlly}` : ''}`;
        }
        if (h.n === 'Diệm Linh') {
          const mName = d.mode === 'tuHoa' ? 'Tụ Hỏa' : 'Tán Hỏa';
          return `🔥Nhiệt ${d.heat} · ⚙Áp ${d.pressure} · ${mName}${tier >= 9 ? ` · Nguyên ${d.hoaNguyen}/3` : ''}`;
        }
        if (h.n === 'Tạ Vân Chi') {
          const gMap = { thien: 'Thiên', dia: 'Địa', nhan: 'Nhân', phong: 'Phong', loi: 'Lôi', thuy: 'Thủy', son: 'Sơn', anh: 'Ảnh', hu: 'Hư' };
          return `✦Thiên Cơ ${d.thienCo} · Văn ${d.tranVan}/3 · [${d.gates.map(g => gMap[g] || g).join('·')}]`;
        }
        return baseLabel.apply(this, arguments);
      };
    }

    // Hook heroTurn to clear per-turn Dao flags on turn entry
    if (typeof heroTurn === 'function') {
      const baseHeroTurn = heroTurn;
      heroTurn = async function (h) {
        if (h && HERO_DAO_DATA[h.n]) {
          const d = ensureDaoBattle(h);
          d.turnFlags = {};
          if (h.n === 'Thạch Cương') d.stanceSwitchedTurn = false;
        }
        return baseHeroTurn.apply(this, arguments);
      };
    }
  }

  /* --------------------------------------------------------------------------
   * 6. Live In-Battle Đạo Pháp Control Bar (#v21-dao-bar) + Enemy Readout Chips
   * ------------------------------------------------------------------------*/
  function injectStyles() {
    if (document.getElementById('v21-dao-style')) return;
    const st = document.createElement('style');
    st.id = 'v21-dao-style';
    st.textContent = `
      #v21-dao-bar{
        display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;
        padding:6px 10px;border-radius:10px;
        background:linear-gradient(135deg,rgba(28,23,16,.96),rgba(15,18,22,.96));
        border:1px solid rgba(214,175,98,.48);box-shadow:inset 0 1px 0 rgba(255,235,190,.12);
        font-size:11px;color:#efe0be;
      }
      #v21-dao-bar[hidden]{display:none!important}
      .v21-dao-info{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0}
      .v21-dao-badge{
        display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;
        background:rgba(214,175,98,.14);border:1px solid rgba(214,175,98,.42);
        font-weight:700;color:#ffe6aa;white-space:nowrap;
      }
      .v21-dao-meter{
        display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:7px;
        background:rgba(10,12,15,.72);border:1px solid rgba(255,255,255,.12);font-variant-numeric:tabular-nums;
      }
      .v21-dao-meter i{display:inline-block;width:44px;height:6px;border-radius:4px;background:#1a1d22;overflow:hidden;position:relative}
      .v21-dao-meter i b{display:block;height:100%;border-radius:4px;transition:width .2s ease}
      .v21-dao-actions{display:flex;align-items:center;flex-wrap:wrap;gap:5px}
      .v21-dao-btn{
        padding:4px 9px;min-height:28px;border-radius:7px;font:700 11px/1.2 system-ui,sans-serif;
        background:linear-gradient(180deg,#2e2518,#191510);border:1px solid #967742;color:#f7e4b5;
        cursor:pointer;transition:transform .12s,border-color .15s,background .15s;
      }
      .v21-dao-btn:hover:not(:disabled){border-color:#ffd778;transform:translateY(-1px)}
      .v21-dao-btn.active{background:linear-gradient(180deg,#4c3817,#291e0b);border-color:#ffd574;color:#fff5cf;box-shadow:0 0 10px rgba(255,213,116,.3)}
      .v21-dao-btn.alert{background:linear-gradient(180deg,#6e2518,#3b120b);border-color:#ff9366;color:#ffe6d6;animation:v21Pulse 1.4s ease-in-out infinite}
      .v21-dao-btn:disabled{opacity:.42;cursor:not-allowed}
      @keyframes v21Pulse{0%,100%{box-shadow:0 0 6px rgba(255,130,80,.35)}50%{box-shadow:0 0 14px rgba(255,160,90,.75)}}
      .v21-foe-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin:2px 0 0;min-height:14px}
      .v21-foe-chip{
        padding:1px 5px;border-radius:99px;font:700 9px/1.25 system-ui,sans-serif;
        background:rgba(12,14,18,.84);border:1px solid rgba(255,255,255,.25);color:#f3e4c2;white-space:nowrap;
      }
      .v21-realm-stage{margin:8px 0;padding:8px 10px;border-radius:8px;background:rgba(24,20,14,.85);border:1px solid rgba(214,175,98,.35)}
      .v21-build-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin:8px 0}
      .v21-build-card{
        text-align:left;padding:9px 10px;border-radius:9px;cursor:pointer;
        background:linear-gradient(135deg,#1d1914,#121418);border:1px solid #635138;color:#ead9b6;
      }
      .v21-build-card.sel{border-color:#ffd574;background:linear-gradient(135deg,#332714,#1a1712);box-shadow:0 0 0 1px rgba(255,213,116,.35)}
      .v21-build-card b{display:block;color:#ffe7ad;margin-bottom:3px;font-size:12px}
      .v21-phase-head{margin:10px 0 4px;padding:4px 8px;border-left:3px solid #d5ab59;background:rgba(213,171,89,.08);font-size:11px;font-weight:700;color:#f3d48a}
      .v21-config-strip{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
    `;
    document.head.appendChild(st);
  }

  function ensureDaoBar() {
    let bar = document.getElementById('v21-dao-bar');
    if (bar && bar.isConnected) return bar;
    const acts = document.querySelector('#battle .acts');
    if (!acts) return null;
    bar = document.createElement('div');
    bar.id = 'v21-dao-bar';
    bar.hidden = true;
    acts.before(bar);
    return bar;
  }

  function mkMeter(label, val, max, color) {
    const pct = clamp(Math.round((val / Math.max(1, max)) * 100), 0, 100);
    return `<span class="v21-dao-meter">${label} <b>${Math.round(val)}/${max}</b><i><b style="width:${pct}%;background:${color}"></b></i></span>`;
  }

  function renderBattleDaoUI() {
    const bar = ensureDaoBar();
    if (!bar) return;
    if (typeof C === 'undefined' || !C || C.over || !S?.party) {
      bar.hidden = true;
      return;
    }

    // 1. Render enemy Dao readout chips (Kiếm Nhãn Sơ Hở, Hỏa Ấn, Dự Nét)
    const hasHan = !!partyHas('Hàn Phong');
    const hanTier = hasHan ? heroTier(partyHas('Hàn Phong')) : -1;
    const hasDiem = !!partyHas('Diệm Linh');
    const vc = partyHas('Tạ Vân Chi');
    const vcTier = vc ? heroTier(vc) : -1;
    const vd = vc ? ensureDaoBattle(vc) : null;

    const foesHost = document.getElementById('foes');
    if (foesHost) {
      C.foes.forEach((f, idx) => {
        const card = foesHost.children[idx];
        if (!card) return;
        let row = card.querySelector('.v21-foe-tags');
        if (!row) {
          row = document.createElement('div');
          row.className = 'v21-foe-tags';
          const stEl = card.querySelector('.st');
          if (stEl) stEl.after(row); else card.appendChild(row);
        }
        row.innerHTML = '';
        if (f.hp <= 0) return;
        if (hasHan && hanTier >= 1) {
          const flaw = getEnemyFlaw(f);
          if (flaw) {
            const chip = document.createElement('span');
            chip.className = 'v21-foe-chip';
            chip.style.borderColor = flaw.color;
            chip.style.color = flaw.color;
            chip.title = flaw.hint;
            chip.textContent = '👁 ' + flaw.label;
            row.appendChild(chip);
          }
        }
        if (hasDiem && (f.fireMark || 0) > 0) {
          const chip = document.createElement('span');
          chip.className = 'v21-foe-chip';
          chip.style.borderColor = '#ff7b3b';
          chip.style.color = '#ffbe7d';
          chip.textContent = `🔥 Hỏa Ấn ${f.fireMark}/3`;
          row.appendChild(chip);
        }
        if (vc && vcTier >= 1 && vd && vd.predictedFoeIdx === idx) {
          const chip = document.createElement('span');
          chip.className = 'v21-foe-chip';
          chip.style.borderColor = '#b49cff';
          chip.style.color = '#e0d4ff';
          chip.textContent = vcTier >= 3 ? `🔮 Dự Nét · Nhánh phụ: ${getEnemySecondaryBranch(f)}` : '🔮 Đã Dự Nét';
          row.appendChild(chip);
        }
      });
    }

    // 2. Render acting hero's live Đạo Pháp interactive bar
    const h = C.cur || S.party.find(x => x.cur > 0);
    if (!h || !HERO_DAO_DATA[h.n]) { bar.hidden = true; return; }
    bar.hidden = false;
    const d = ensureDaoBattle(h), tier = heroTier(h), canClick = !!(C.res && C.cur === h && !C.tmode && !C.htmode);
    const info = document.createElement('div');
    info.className = 'v21-dao-info';
    const actions = document.createElement('div');
    actions.className = 'v21-dao-actions';

    const addBtn = (label, title, onClick, opts = {}) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'v21-dao-btn' + (opts.active ? ' active' : '') + (opts.alert ? ' alert' : '');
      b.textContent = label;
      b.title = title;
      b.disabled = !canClick || !!opts.disabled;
      b.onclick = onClick;
      actions.appendChild(b);
    };

    if (h.n === 'Hàn Phong') {
      const st = initCult(h);
      const bladeTxt = d.blades.length ? d.blades.map(b => ({ truy: 'Truy', pha: 'Phá', ho: 'Hộ' }[b])).join(' · ') : `Đang tụ ${st.swordStacks || 0}/3`;
      info.innerHTML = `<span class="v21-dao-badge">⚔ ${HERO_DAO_DATA[h.n].coreName}</span>` +
        `<span class="v21-dao-meter">Kiếm: <b>${bladeTxt}</b></span>` +
        (d.nguKiem ? `<span class="v21-dao-meter">Ngự Kiếm: <b>${d.nguKiem.toUpperCase()}</b></span>` : '') +
        (tier >= 7 ? `<span class="v21-dao-meter">Kiếm Tàn: <b>${d.remnants}/3</b></span>` : '') +
        (d.tribulationActive ? `<span class="v21-dao-meter" style="border-color:#ff7b61;color:#ffb4a2">⚠ Kiếm Kiếp: hãy đổi thức!</span>` : '');

      [['truy', '⚔ Truy', 'Truy Kiếm: sát thương truy kích & Tử Môn'],
       ['pha', '◈ Phá', 'Phá Kiếm: xuyên 15% Thủ, phá khiên & Động Môn'],
       ['ho', '🛡 Hộ', 'Hộ Kiếm: tạo Linh Thuẫn bảo hộ đồng đội']].forEach(([k, lbl, tip]) => {
        addBtn(lbl, tip, () => useHanPhongAction(h, 'selectForm', k), { active: d.selectedForm === k });
      });
      if (tier >= 2 && d.savedChain) addBtn('📜 Lưu Thức', 'Tái triển chuỗi Kiếm Thức đã lưu', () => useHanPhongAction(h, 'replayChain'));
      if (tier >= 3 && d.blades.length) addBtn('✦ Ngự Kiếm', 'Đặt 1 thanh kiếm tự phản ứng trong vòng', () => useHanPhongAction(h, 'nguKiem'));
      if (tier >= 5) addBtn(`☯ Vực:${d.domainRule.toUpperCase()}`, 'Đổi quy tắc Kiếm Vực', () => useHanPhongAction(h, 'cycleDomain'));
      if (tier >= 7 && d.remnants >= 3) addBtn('⚡ Quy Vị (3 Tàn)', 'Hợp nhất 3 Kiếm Tàn thành kiếm kích & hồi kiếm', () => useHanPhongAction(h, 'quyVi'), { alert: true });
    } else if (h.n === 'Liễu Nguyệt') {
      const maxS = tier >= 3 ? 3 : tier >= 2 ? 2 : 1;
      const slotsHtml = d.echoes.length ? d.echoes.map(e => `${e.label}(${e.power})`).join(' + ') : 'Chờ ghi âm…';
      info.innerHTML = `<span class="v21-dao-badge">🏺 Thủy Nguyệt Hồi Âm</span>` +
        `<span class="v21-dao-meter">Bình ${d.echoes.length}/${maxS}: <b>${slotsHtml}</b></span>` +
        `<span class="v21-dao-meter">Dư Âm: <b>${d.duAm}/2</b></span>` +
        (tier >= 8 ? mkMeter('Phản Chấn', d.recoil, 100, d.recoil >= 60 ? '#ff6f61' : '#7ac8ff') : '');

      addBtn('🏺 Giải Phóng Âm', 'Tái hiện Hồi Âm đầu tiên trong bình (không mất lượt)', () => releaseLieuEcho(h, false), { disabled: !d.echoes.length, alert: d.echoes.length > 0 });
      if (tier >= 2) addBtn('✦ Song Bình Hợp Âm', 'Kết hợp 2 Hồi Âm thành hiệu ứng phức hợp', () => releaseLieuEcho(h, true), { disabled: d.echoes.length < 2 });
      if (tier >= 1) {
        const mLbl = { auto: 'Ghi: Tự do', tinh: 'Ghi: Tịnh Âm', chien: 'Ghi: Chiến Âm', ho: 'Ghi: Hộ Âm' }[d.recordMode];
        addBtn(mLbl, 'Đổi chế độ ưu tiên ghi Âm Phổ', () => {
          const arr = ['auto', 'tinh', 'chien', 'ho'];
          d.recordMode = arr[(arr.indexOf(d.recordMode) + 1) % arr.length];
          sfx('ui'); paint();
        });
      }
      if (tier >= 4) {
        addBtn(d.castForm === 'focus' ? '◎ Tập Trung' : '❖ Phân Tán', 'Hồi Âm Biến Chất: đổi đơn thể ↔ toàn sân', () => {
          d.castForm = d.castForm === 'focus' ? 'spread' : 'focus';
          sfx('ui'); paint();
        });
      }
      if (tier >= 8 && d.recoil >= 25 && d.echoes.length) {
        addBtn('💧 Tịnh Bình (-25 Chấn)', 'Xóa 1 Hồi Âm cũ để ổn định Phản Chấn', () => {
          d.echoes.shift(); d.recoil = Math.max(0, d.recoil - 25);
          msg('Tịnh Bình xóa 1 Hồi Âm cũ, giảm 25 Phản Chấn.'); sfx('heal'); paint();
        }, { alert: d.recoil >= 60 });
      }
    } else if (h.n === 'Thạch Cương') {
      const stLbl = { batDong: 'Bất Động', phanChan: 'Phản Chấn', khaiSon: 'Khai Sơn' }[d.stance];
      info.innerHTML = `<span class="v21-dao-badge">⛰ Trấn Nhạc Thể Đạo</span>` +
        mkMeter('Sơn Thế', d.sonThe, 100, '#e6b85c') +
        (tier >= 2 ? `<span class="v21-dao-meter">Khí Huyết: <b>${d.khiHuyet}</b></span>` : '') +
        (tier >= 3 ? mkMeter('Áp Pháp Thân', d.avatarPressure, Math.round(h.max * 0.25), d.avatarPressure >= h.max * 0.20 ? '#ff6f52' : '#d69c57') : '') +
        `<span class="v21-dao-meter">Thế: <b>${stLbl}</b> · Hộ: <b>${d.oathAlly || h.n}</b></span>`;

      addBtn('🛡 Trấn Sơn', 'Tạo Linh Thuẫn cho bản thân & người được bảo hộ (25 Sơn Thế / 30 Khí)', () => useThachCuongMethod(h, 'tranSon'), { disabled: d.sonThe < 25 && d.khiHuyet < 30 });
      addBtn('⚡ Phản Sơn', 'Xả Sơn Thế / Khí Huyết / Áp Lực Pháp Thân thành đòn phản chấn', () => useThachCuongMethod(h, 'phanSon'), { disabled: d.sonThe < 30 && d.khiHuyet < 40 && d.avatarPressure < 20, alert: tier >= 8 && d.avatarPressure >= h.max * 0.20 });
      addBtn('⛰ Khai Sơn', 'Đánh phá thế & xuyên giáp địch (35 Sơn Thế / 50 Khí)', () => useThachCuongMethod(h, 'khaiSon'), { disabled: d.sonThe < 35 && d.khiHuyet < 50 });
      if (tier >= 1) addBtn(`↻ Đổi Thế (${stLbl})`, 'Chuyển giữa Bất Động / Phản Chấn / Khai Sơn (10 Sơn Thế)', () => useThachCuongMethod(h, 'stance'), { disabled: d.stanceSwitchedTurn || d.sonThe < 10 });
      addBtn('🤝 Lời Thề', 'Đổi đồng đội được bảo hộ bởi Lời Thề Mở', () => useThachCuongMethod(h, 'oath'));
    } else if (h.n === 'Diệm Linh') {
      const rxHint = tier >= 2 ? (d.pressure >= 55 ? 'Bạo Viêm' : d.pressure < 40 ? 'Hồi Lô' : 'Thiêu Mạch') : 'Nổ Hỏa Ấn';
      const hasMarks = C.foes.some(f => alive(f) && (f.fireMark || 0) > 0);
      info.innerHTML = `<span class="v21-dao-badge">🔥 Tam Muội Tân Lô</span>` +
        mkMeter('🔥 Nhiệt', d.heat, 100, '#ff6d38') +
        mkMeter('⚙ Áp', d.pressure, 100, '#ffb84d') +
        (tier >= 9 ? `<span class="v21-dao-meter">Hỏa Nguyên: <b>${d.hoaNguyen}/3</b></span>` : '') +
        (d.loSuyTurns > 0 ? `<span class="v21-dao-meter" style="color:#ffb09c">Lô Suy (${d.loSuyTurns})</span>` : '');

      addBtn('⚙ Nén Lô', '-10 Nhiệt → +20 Áp Suất chuẩn bị Bạo Viêm', () => useDiemLinhFurnace(h, 'nenLo'), { disabled: d.heat < 10 });
      addBtn(`💥 Xả Hỏa (${rxHint})`, 'Kích hoạt phản ứng Tam Muội lên kẻ mang Hỏa Ấn', () => useDiemLinhFurnace(h, 'xaHoa'), { disabled: !hasMarks, alert: hasMarks && d.pressure >= 55 });
      if (tier >= 1) addBtn(d.mode === 'tuHoa' ? '◉ Tụ Hỏa' : '◌ Tán Hỏa', 'Song Cực Điều Lô: Tụ Hỏa (xuyên giáp) ↔ Tán Hỏa (lan Hỏa Ấn)', () => useDiemLinhFurnace(h, 'toggleMode'), { active: true });
      if (tier >= 4) addBtn(`☯ ${d.fireDomain === 'xichVuc' ? 'Xích Vực' : d.fireDomain === 'viemVuc' ? 'Viêm Vực' : 'Lô Vực'}`, 'Hỏa Vực Biến Thiên (1 lần/vòng)', () => useDiemLinhFurnace(h, 'cycleDomain'));
      if (tier >= 8 && d.heat >= 100 && d.pressure >= 75) addBtn('☄ KHAI KIẾP HỎA', 'Chủ động khai Cửu Kiếp Hỏa Lô!', () => useDiemLinhFurnace(h, 'kiepHoa'), { alert: true });
    } else if (h.n === 'Tạ Vân Chi') {
      const gLbl = { thien: 'Thiên', dia: 'Địa', nhan: 'Nhân', phong: 'Phong', loi: 'Lôi', thuy: 'Thủy', son: 'Sơn', anh: 'Ảnh', hu: 'Hư' };
      info.innerHTML = `<span class="v21-dao-badge">✦ Cửu Cung Thiên Đồ</span>` +
        mkMeter('Thiên Cơ', d.thienCo, 100, '#a991ff') +
        `<span class="v21-dao-meter">Trận Văn: <b>${d.tranVan}/3</b></span>` +
        `<span class="v21-dao-meter">Cung: <b>${d.gates.map(g => gLbl[g] || g).join('·')}</b></span>` +
        (tier >= 2 ? `<span class="v21-dao-meter">Nét Lưu: <b>${d.netLuu}/3</b></span>` : '');

      addBtn('☯ Đổi Cung', 'Xoay các cửa Cửu Cung đang triển khai', () => useVanChiAction(h, 'cycleGates'));
      if (tier >= 1) addBtn('🔮 Dự Nét (+TC)', 'Đánh dấu ý định địch trên Thiên Đồ để thu Thiên Cơ & Trận Văn', () => useVanChiAction(h, 'duNet'));
      if (tier >= 2) {
        const disc = (d.netLuu || 0) * 5 + (ensureConfig(h).build === 'dudoan' ? 5 : 0);
        addBtn(`⏳ Dời Nét (${Math.max(10, 25 - disc)})`, 'Đẩy lùi lượt địch & phá tụ lực', () => useVanChiAction(h, 'doiNet'), { disabled: d.thienCo < Math.max(10, 25 - disc) });
        addBtn(`⇄ Chuyển Nét (${Math.max(12, 30 - disc)})`, 'Chuyển đòn đơn thể sang đồng đội cứng cáp & -25% ST', () => useVanChiAction(h, 'chuyenNet'), { disabled: d.thienCo < Math.max(12, 30 - disc) });
        addBtn(`❖ Tách Nét (${Math.max(15, 40 - disc)})`, 'Giảm 35% sát thương diện rộng kế tiếp + khiên toàn đội', () => useVanChiAction(h, 'tachNet'), { disabled: d.thienCo < Math.max(15, 40 - disc) });
      }
    }

    bar.replaceChildren(info, actions);
  }

  /* --------------------------------------------------------------------------
   * 7. Upgraded 14-Realm Hồ Sơ Đạo Pháp & OpenCultivation UI
   * ------------------------------------------------------------------------*/
  function installCharacterPanels() {
    if (typeof openCharacterDetails === 'function') {
      const baseDetails = openCharacterDetails;
      openCharacterDetails = function (h) {
        const dao = HERO_DAO_DATA[h?.n];
        if (!dao) return baseDetails.apply(this, arguments);
        const info = cultInfo(h.lv), stat = calcStats(h, h.eq), cfg = ensureConfig(h), d = ensureDaoBattle(h);
        const nodes = [];

        nodes.push(P_('p', `${h.n} · ${h.r} · ${dao.path} · Cơ chế căn nguyên: ${dao.coreName}`, 'sm'));
        const statCard = P_('div', undefined, 'cult-char-card');
        statCard.innerHTML = `<b>${info.label}</b><br>Công ${stat.atk} · Thủ ${stat.def} · Máu ${h.cur}/${stat.hp} · Tốc ${stat.spd}<br>Linh thức ${h.xp}/${need(h.lv)} · ${info.phase}` +
          (typeof characterCritStatsMarkup === 'function' ? characterCritStatsMarkup(h) : '');
        nodes.push(statCard);

        // 9 Tiểu Cảnh Giới tracker
        const stBox = P_('div', undefined, 'v21-realm-stage');
        stBox.innerHTML = `<b>◎ Tiểu Cảnh Giới hiện tại (${info.stage}/9 · ${info.realm})</b>` +
          `<div class="sm">${STAGE_MEANINGS[clamp(info.stage - 1, 0, 8)]}</div>` +
          `<div class="sm" style="margin-top:4px;color:#d6c096"><b>Trạng thái chiến đấu:</b> ${cultStatusLabel(h)}</div>`;
        nodes.push(stBox);

        // Hướng Khai Ngộ selector (2 distinct playstyles)
        nodes.push(P_('div', '✦ HƯỚNG KHAI NGỘ (ĐẠO ẤN XÂY DỰNG RIÊNG)', 'v21-phase-head'));
        const bRow = P_('div', undefined, 'v21-build-row');
        dao.builds.forEach(b => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'v21-build-card' + (cfg.build === b.id ? ' sel' : '');
          btn.innerHTML = `<b>${cfg.build === b.id ? '★ ' : '○ '}${b.name}</b><div class="sm">${b.desc}</div>`;
          btn.onclick = () => {
            cfg.build = b.id;
            if (typeof v9SaveHub === 'function' && !C) v9SaveHub();
            openCharacterDetails(h);
          };
          bRow.appendChild(btn);
        });
        nodes.push(bRow);

        // Pre-battle Hero Dao Config strip
        const cfgStrip = P_('div', undefined, 'v21-config-strip');
        if (h.n === 'Hàn Phong') {
          const presets = [
            [['truy', 'pha', 'ho'], 'Kiếm Ấn: Truy · Phá · Hộ'],
            [['pha', 'truy', 'truy'], 'Kiếm Ấn: Phá · Truy · Truy (Phá Mệnh)'],
            [['ho', 'truy', 'pha'], 'Kiếm Ấn: Hộ · Truy · Phá (Thủ Phản)']
          ];
          presets.forEach(([seq, lbl]) => {
            const active = JSON.stringify(cfg.swordSlots) === JSON.stringify(seq);
            const bt = BTN((active ? '✓ ' : '') + lbl, () => { cfg.swordSlots = [...seq]; openCharacterDetails(h); });
            cfgStrip.appendChild(bt);
          });
        } else if (h.n === 'Thạch Cương') {
          [['batDong', 'Khởi trận: Bất Động Thế'], ['phanChan', 'Khởi trận: Phản Chấn Thế'], ['khaiSon', 'Khởi trận: Khai Sơn Thế']].forEach(([id, lbl]) => {
            cfgStrip.appendChild(BTN((cfg.startStance === id ? '✓ ' : '') + lbl, () => { cfg.startStance = id; openCharacterDetails(h); }));
          });
        } else if (h.n === 'Diệm Linh') {
          [['tuHoa', 'Lò khởi đầu: Tụ Hỏa'], ['tanHoa', 'Lò khởi đầu: Tán Hỏa']].forEach(([id, lbl]) => {
            cfgStrip.appendChild(BTN((cfg.furnaceMode === id ? '✓ ' : '') + lbl, () => { cfg.furnaceMode = id; openCharacterDetails(h); }));
          });
        } else if (h.n === 'Liễu Nguyệt') {
          [['auto', 'Ghi: Tự do'], ['tinh', 'Ưu tiên Sinh Âm'], ['chien', 'Ưu tiên Chiến Âm'], ['ho', 'Ưu tiên Hộ Âm']].forEach(([id, lbl]) => {
            cfgStrip.appendChild(BTN((cfg.recordMode === id ? '✓ ' : '') + lbl, () => { cfg.recordMode = id; openCharacterDetails(h); }));
          });
        } else if (h.n === 'Tạ Vân Chi') {
          [[['thien', 'nhan'], 'Mở trận: Thiên · Nhân'], [['dia', 'nhan'], 'Mở trận: Địa · Nhân'], [['thien', 'dia'], 'Mở trận: Thiên · Địa']].forEach(([g, lbl]) => {
            const active = cfg.gates[0] === g[0] && cfg.gates[1] === g[1];
            cfgStrip.appendChild(BTN((active ? '✓ ' : '') + lbl, () => { cfg.gates = [...g]; openCharacterDetails(h); }));
          });
        }
        if (cfgStrip.childNodes.length) {
          nodes.push(P_('div', '⚙ THIẾT LẬP KHỞI TRẬN ĐẠO PHÁP', 'v21-phase-head'));
          nodes.push(cfgStrip);
        }

        // Full 14 Đại Cảnh Giới roadmap grouped into 4 Giai đoạn!
        PHASE_GROUPS.forEach(pg => {
          nodes.push(P_('div', `${pg.name} — ${pg.desc}`, 'v21-phase-head'));
          for (let i = pg.range[0]; i <= pg.range[1]; i++) {
            const rm = dao.realms[i];
            const unlocked = info.tier >= i;
            const card = P_('section', undefined, 'cult-milestone' + (unlocked ? ' unlocked' : ''));
            card.innerHTML = `<div class="cult-ms-top"><b>${i + 1}. ${REALM_NAMES[i]} · ${rm.name}</b><span class="cult-ms-state">${unlocked ? 'ĐÃ KHAI NGỘ' : 'CHƯA ĐỘT PHÁ'}</span></div>` +
              `<div class="sm"><b style="color:#f5d896">${rm.kai}</b> — ${rm.desc}</div>`;
            nodes.push(card);
          }
        });

        openPanel(`HỒ SƠ ĐẠO PHÁP · ${h.n.toUpperCase()} (14 ĐẠI CẢNH GIỚI)`, nodes, [{ l: 'Đóng', f: closePanel }]);
      };
    }

    // Update openCultivation summary button to jump straight to 14-realm Hero Hồ Sơ
    if (typeof openCultivation === 'function') {
      const baseOpenCult = openCultivation;
      openCultivation = function () {
        const out = baseOpenCult.apply(this, arguments);
        try {
          const pbody = document.getElementById('pbody');
          if (pbody && S?.party?.length) {
            const note = pbody.querySelector('p.sm');
            if (note) {
              note.textContent = '14 ĐẠI CẢNH GIỚI · 9 TIỂU CẢNH GIỚI: Mỗi lần đột phá mở rộng cơ chế căn nguyên thay vì chỉ tăng chỉ số. Nhấn vào tên từng nhân vật để chọn Hướng Khai Ngộ và thiết lập Đạo Pháp khởi trận.';
            }
            const quickBar = P_('div', undefined, 'v21-config-strip');
            S.party.forEach(h => {
              quickBar.appendChild(BTN(`✦ Hồ Sơ Đạo Pháp · ${h.n} (${cultShort(h)})`, () => openCharacterDetails(h)));
            });
            pbody.prepend(quickBar);
          }
        } catch (_) {}
        return out;
      };
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Smart Auto-Battle Dao Integration & Snapshot API for Cutscenes
   * ------------------------------------------------------------------------*/
  function autoPrepareTurn(h) {
    if (!h || !C || C.over || !HERO_DAO_DATA[h.n]) return;
    const d = ensureDaoBattle(h), tier = heroTier(h);
    const foes = C.foes.filter(alive);
    if (!foes.length) return;
    if (h.n === 'Hàn Phong') {
      const target = foes.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0];
      const flaw = getEnemyFlaw(target);
      if (tier >= 7 && d.remnants >= 3) { useHanPhongAction(h, 'quyVi'); return; }
      if (d.tribulationActive) {
        const alt = ['truy', 'pha', 'ho'].find(x => x !== d.consecutiveForm) || 'pha';
        d.selectedForm = alt;
      } else if (flaw?.id === 'tu') {
        d.selectedForm = 'truy';
      } else if (flaw?.id === 'dong' || flaw?.id === 'hu') {
        d.selectedForm = 'pha';
      }
    } else if (h.n === 'Liễu Nguyệt') {
      if (tier >= 8 && d.recoil >= 65 && d.echoes.length) {
        d.echoes.shift(); d.recoil = Math.max(0, d.recoil - 25);
      } else if (tier >= 2 && d.echoes.length >= 2) {
        releaseLieuEcho(h, true);
      } else if (d.echoes.length >= 1) {
        releaseLieuEcho(h, false);
      }
    } else if (h.n === 'Thạch Cương') {
      if (tier >= 8 && d.avatarPressure >= h.max * 0.20) useThachCuongMethod(h, 'phanSon');
      else if (d.sonThe >= 35 && foes.some(f => f.primed || f.intent === 'charge')) useThachCuongMethod(h, 'khaiSon');
      else if (d.sonThe >= 25 && h.cur / h.max < 0.7) useThachCuongMethod(h, 'tranSon');
    } else if (h.n === 'Diệm Linh') {
      const hasMarks = foes.some(f => (f.fireMark || 0) >= 2);
      if (tier >= 8 && d.heat >= 100 && d.pressure >= 75) useDiemLinhFurnace(h, 'kiepHoa');
      else if (hasMarks && d.pressure >= 55) useDiemLinhFurnace(h, 'xaHoa');
      else if (d.heat >= 45 && d.pressure < 55) useDiemLinhFurnace(h, 'nenLo');
    } else if (h.n === 'Tạ Vân Chi') {
      if (tier >= 1 && oncePerRound(d, 'autoVcDuNet')) useVanChiAction(h, 'duNet');
      if (tier >= 2 && foes.some(f => f.primed || f.intent === 'aoe') && d.thienCo >= 40) useVanChiAction(h, 'tachNet');
      else if (tier >= 2 && foes.some(f => f.intent === 'charge') && d.thienCo >= 25) useVanChiAction(h, 'doiNet');
    }
  }

  function getHeroDaoSnapshot(h) {
    if (!h) return null;
    const d = ensureDaoBattle(h), tier = heroTier(h), cfg = ensureConfig(h);
    const data = HERO_DAO_DATA[h.n];
    const realm = data?.realms?.[tier];
    return {
      hero: h.n,
      tier,
      stage: heroStage(h),
      realmName: REALM_NAMES[tier] || 'Luyện Khí',
      kaiName: realm?.kai || data?.coreName || '',
      build: cfg.build,
      state: d
    };
  }

  function boot() {
    injectStyles();
    installCombatHooks();
    installCharacterPanels();
    if (typeof paint === 'function') {
      const basePaint = paint;
      paint = function () {
        const out = basePaint.apply(this, arguments);
        try { renderBattleDaoUI(); } catch (e) { console.warn('[DaoV21] render:', e); }
        return out;
      };
    }
    window.HHL_DAO_V21 = {
      REALM_NAMES,
      STAGE_MEANINGS,
      HERO_DAO_DATA,
      getHeroDaoSnapshot,
      autoPrepareTurn,
      ensureDaoBattle,
      ensureConfig,
      getEnemyFlaw,
      useHanPhongAction,
      releaseLieuEcho,
      useThachCuongMethod,
      useDiemLinhFurnace,
      useVanChiAction
    };
    console.info('Hồng Hoang Lộ V21 · Hệ Thống Tiến Hóa Đạo Pháp 14 Đại Cảnh Giới đã nạp.');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
