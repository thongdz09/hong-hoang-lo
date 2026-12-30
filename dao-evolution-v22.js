/* ============================================================================
 * Hồng Hoang Lộ · V22 — HỆ THỐNG TIẾN HÓA ĐẠO PHÁP (6 ĐẠI CẢNH GIỚI · NÉN TRỌN 14 TẦNG)
 * Kiến trúc theo triết lý mới:
 *   • Nén toàn bộ 14 tầng tiến hóa vào 6 Đại Cảnh Giới: Luyện Khí · Trúc Cơ · Kim Đan ·
 *     Nguyên Anh · Hóa Thần · Đăng Thiên — KHÔNG XÓA BẤT KỲ CƠ CHẾ NÀO!
 *   • Mỗi nhân vật có 1 cơ chế căn nguyên duy nhất; các tầng mở lần lượt theo
 *     Đại Cảnh Giới & Tiểu Cảnh Giới (Sơ kỳ T1 · Trung kỳ T4 · Hậu kỳ T7).
 *   • 80–90% giá trị đột phá đến từ Khai Ngộ · Diễn Sinh · Hỗ Trợ · Đạo Ấn · Tuyệt Học.
 *   • Giới hạn chống vòng lặp vô hạn (mỗi vòng 1 lần phản ứng/hoàn trả, trần tích trữ).
 *   • Tương thích 100% chế độ Độc Hành, Đội Hình 5 người, Tự Đánh V20 và Bản Lưu V9.
 * ========================================================================== */
(() => {
  'use strict';

  if (window.__HHL_DAO_EVOLUTION_V22) return;
  window.__HHL_DAO_EVOLUTION_V22 = true;

  const REALM_NAMES = ['Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Đăng Thiên'];

  // Nén không mất dữ liệu toàn bộ 14 tầng tiến hóa vào 6 Đại Cảnh Giới
  const SIX_REALM_BUCKETS = [
    { tier: 0, realm: 'Luyện Khí',  title: 'Nhập Đạo Căn Nguyên',            evoIndices: [0] },
    { tier: 1, realm: 'Trúc Cơ',    title: 'Đọc Thế & Liên Hoàn Hợp Thức',   evoIndices: [1, 2] },
    { tier: 2, realm: 'Kim Đan',    title: 'Tàng Phổ & Khai Vực Biến Hóa',   evoIndices: [3, 4] },
    { tier: 3, realm: 'Nguyên Anh', title: 'Đại Trận · Đồng Hành & Hồi Lưu', evoIndices: [5, 6, 7] },
    { tier: 4, realm: 'Hóa Thần',   title: 'Độ Kiếp · Pháp Thân & Tự Thành', evoIndices: [8, 9, 10] },
    { tier: 5, realm: 'Đăng Thiên', title: 'Nhân Quả · Đa Tầng & Đại Đạo',   evoIndices: [11, 12, 13] }
  ];

  // Ánh xạ 14 tầng gốc (0..13) vào (tier 0..5, stage 1|4|7) — không bỏ sót bất kỳ tầng nào
  const EVO_UNLOCK_MAP = [
    { tier: 0, stage: 1, phaseLabel: 'Sơ kỳ · T1',  shortPhase: 'Sơ kỳ' },  // 0
    { tier: 1, stage: 1, phaseLabel: 'Sơ kỳ · T1',  shortPhase: 'Sơ kỳ' },  // 1
    { tier: 1, stage: 4, phaseLabel: 'Trung kỳ · T4', shortPhase: 'Trung kỳ' }, // 2
    { tier: 2, stage: 1, phaseLabel: 'Sơ kỳ · T1',  shortPhase: 'Sơ kỳ' },  // 3
    { tier: 2, stage: 4, phaseLabel: 'Trung kỳ · T4', shortPhase: 'Trung kỳ' }, // 4
    { tier: 3, stage: 1, phaseLabel: 'Sơ kỳ · T1',  shortPhase: 'Sơ kỳ' },  // 5
    { tier: 3, stage: 4, phaseLabel: 'Trung kỳ · T4', shortPhase: 'Trung kỳ' }, // 6
    { tier: 3, stage: 7, phaseLabel: 'Hậu kỳ · T7',  shortPhase: 'Hậu kỳ' }, // 7
    { tier: 4, stage: 1, phaseLabel: 'Sơ kỳ · T1',  shortPhase: 'Sơ kỳ' },  // 8
    { tier: 4, stage: 4, phaseLabel: 'Trung kỳ · T4', shortPhase: 'Trung kỳ' }, // 9
    { tier: 4, stage: 7, phaseLabel: 'Hậu kỳ · T7',  shortPhase: 'Hậu kỳ' }, // 10
    { tier: 5, stage: 1, phaseLabel: 'Sơ kỳ · T1',  shortPhase: 'Sơ kỳ' },  // 11
    { tier: 5, stage: 4, phaseLabel: 'Trung kỳ · T4', shortPhase: 'Trung kỳ' }, // 12
    { tier: 5, stage: 7, phaseLabel: 'Hậu kỳ · T7',  shortPhase: 'Hậu kỳ' }  // 13
  ];

  const STAGE9_NOTES = [
    'Tầng 1 (Sơ kỳ): Khai mở tầng cơ chế thứ nhất của đại cảnh giới',
    'Tầng 4 (Trung kỳ): Khai mở tầng cơ chế nén thứ hai & tương tác sâu',
    'Tầng 7 (Hậu kỳ): Khai mở tầng cơ chế nén thứ ba & hoàn thiện trận hệ',
    'Tầng 9 (Viên mãn): Viên mãn đại cảnh giới — sẵn sàng đột phá'
  ];

  /* --------------------------------------------------------------------------
   * 1. COMPLETE 14-LAYER DAO EVOLUTION REGISTRY (5 HEROES × 14 LAYERS → 6 REALMS)
   * ------------------------------------------------------------------------*/
  const DAO_PATHS = {
    'Hàn Phong': {
      sigil: '劍',
      title: 'Thanh Liên Kiếm Đạo',
      rootName: 'Kiếm Ý Luân Hồi',
      accent: '#5cf4b8',
      rgb: '92,244,184',
      rootSummary: 'Tích lũy Kiếm Ý thức tỉnh 3 thanh kiếm khắc Truy / Phá / Hộ Kiếm Thức, đọc sơ hở Kiếm Nhãn, ghép chuỗi Liên Hoàn, xây Kiếm Phổ, lập Kiếm Vực và tự kiến tạo Vô Danh Kiếm Phổ.',
      daoAn: [
        { id: 'truy_sat', name: 'Đạo Ấn · Truy Mệnh', desc: 'Truy Kiếm gây thêm +15% sát thương lên mục tiêu dưới 60% HP và nhận +1 Kiếm Ý khi kết liễu.' },
        { id: 'pha_the',  name: 'Đạo Ấn · Phá Hư',    desc: 'Phá Kiếm bỏ qua thêm 10% Phòng ngự và phá thêm 1 tầng Thế với mục tiêu đang tụ lực hoặc có Khiên.' },
        { id: 'ho_kiem',  name: 'Đạo Ấn · Tĩnh Hộ',   desc: 'Hộ Kiếm tạo thêm 8% HP Linh Thuẫn và tăng 25% sát thương đòn phản kích Thủ Phản.' }
      ],
      realms: [
        { name: 'Kiếm Ý Sơ Khai', khaiNgo: 'Tam Kiếm Sơ Khai: Tích Kiếm Ý khi gây sát thương, đủ 3 tầng thức tỉnh 3 thanh kiếm phía sau.', dienSinh: 'Kiếm Thức Khắc Ấn: Khắc 3 kiếm thức Truy (truy sát) · Phá (phá giáp/thế) · Hộ (bảo hộ/phản kích).', hoTro: 'Chỉ thanh kiếm được sử dụng mới biến mất sau khi xuất chiêu, không mất toàn bộ thức tỉnh.', tuyetHoc: 'Tam Kiếm Quy Vị: Tự do chọn thứ tự xuất Truy / Phá / Hộ.' },
        { name: 'Kiếm Tâm Khai Nhãn', khaiNgo: 'Kiếm Nhãn: Nhận diện sơ hở Hư Môn (phòng ngự), Động Môn (tụ lực), Tử Môn (máu thấp) trên mọi kẻ địch.', dienSinh: 'Khai thác sơ hở: Phá đánh Hư Môn +15% xuyên giáp, đánh Động Môn trì hoãn hành động; Truy đánh Tử Môn +25% sát thương; Hộ bảo vệ đồng đội.', hoTro: 'Kiếm Ý Dẫn Đạo: Khai thác đúng sơ hở hoàn lại 1 Kiếm Ý (tối đa 1 lần/vòng).' },
        { name: 'Tam Kiếm Hợp Thức', khaiNgo: 'Kiếm Thức Liên Hoàn: Thứ tự 2 kiếm thức tạo hiệu ứng mới — Truy→Phá (Trảm Hư +10% xuyên giáp), Phá→Truy (Phá Mệnh +30% ST), Hộ→Truy (Thủ Phản phản kích).', dienSinh: 'Lưu Thức: Ghi lại 1 chuỗi kiếm đã thành công để tái sử dụng nhanh ở lượt sau.', hoTro: 'Trả thêm 1 Kiếm Ý để lặp lại chuỗi đã lưu hoặc đổi chuỗi mới ứng biến.', tuyetHoc: 'Liên Hoàn Kiếm Thức: Mở hệ thống ghép chuỗi chiến thuật.' },
        { name: 'Vạn Kiếm Tùy Tâm', khaiNgo: 'Kiếm Phổ: Xây dựng cuốn Kiếm Phổ gồm 3 vị trí chuỗi kiếm đã khai ngộ.', dienSinh: 'Kiếm Phổ Luân Chuyển: Kích hoạt nhanh 1 Kiếm Phổ phù hợp tình huống (Phá Mệnh / Trảm Hư / Thủ Phản).', hoTro: 'Ngự Kiếm: Đặt 1 thanh kiếm chưa dùng vào trạng thái tự phản ứng theo điều kiện (1 lần/vòng).', tuyetHoc: 'Kiếm Phổ · Ngự Kiếm Quyết' },
        { name: 'Kiếm Tâm Thiên Nhãn', khaiNgo: 'Kiếm Tâm Phân Tích: Đọc cấu trúc chiến đấu của Boss (khiên, buff, tụ lực, hồi phục, phản đòn).', dienSinh: 'Kiếm Ý Phản Giải: Phá Kiếm phá 35% khiên/giảm buff/ngắt tụ lực; Truy Kiếm đánh dấu kẻ vừa hồi phục; Hộ Kiếm bảo hộ trước phản đòn.', hoTro: 'Kiếm Ý Đồng Bộ: Dùng đủ 3 kiếm thức trong chuỗi, thanh kiếm thứ 3 mang theo hiệu quả của 2 thanh trước.' },
        { name: 'Thiên Kiếm Kiếm Vực', khaiNgo: 'Kiếm Vực: Mở vùng kiếm trận toàn sân vận hành theo 3 quy tắc Truy / Phá / Hộ.', dienSinh: 'Mỗi quy tắc định hướng phản ứng của kiếm trận trước sự kiện chiến đấu.', hoTro: 'Kiếm Vực Đổi Thức: Khi Boss chuyển pha, đổi ngay quy tắc Kiếm Vực để thích ứng.', tuyetHoc: 'Thiên Kiếm Kiếm Vực: Giáng Thiên Kiếm mỗi chu kỳ 3 kiếm thức.' },
        { name: 'Nhân Kiếm Đồng Hành', khaiNgo: 'Nhân Kiếm Hợp Nhất: Liên kết Hợp Kiếm với 1 đồng đội trong 2 vòng.', dienSinh: 'Tương tác: Liễu Nguyệt (lưu Chiến Âm) · Thạch Cương (bảo hộ 2 chiều) · Diệm Linh (kích nổ Hỏa Ấn) · Tạ Vân Chi (Phá Kiếm theo dự đoán).', hoTro: 'Song Đạo Kiếm Phổ: Kiếm Phổ lưu thêm hiệu ứng cộng hưởng từ đồng đội Hợp Kiếm.' },
        { name: 'Kiếm Ý Hồi Lưu', khaiNgo: 'Vạn Kiếm Quy Vị: Mỗi thanh kiếm đã dùng để lại 1 Kiếm Tàn (tối đa 3).', dienSinh: 'Đủ 3 Kiếm Tàn được chọn: triệu hồi lại 1 Kiếm Thức, hợp nhất thành 1 kiếm kích mạnh hoặc tái lập Ngự Kiếm.', hoTro: 'Kiếm Phổ Biến Thức: Kiếm thức thứ 3 tự phân nhánh theo kết quả 2 kiếm thức đầu.' },
        { name: 'Kiếm Kiếp Vô Danh', khaiNgo: 'Kiếm Kiếp: Lặp lại cùng một Kiếm Thức quá 3 lần khiến Boss thích ứng (tăng giáp trước Truy, phản kích Phá, dồn ép khi Hộ).', dienSinh: 'Kiếm Kiếp Phản Chứng: Thay đổi chuỗi kiếm vượt thử thách để nhận 1 Kiếp Ấn chính mỗi trận.', hoTro: 'Kiếp Ấn dùng để giữ lại 1 thanh kiếm sau tiêu hao, cường hóa chuỗi hoặc tái triển khai Kiếm Vực.', tuyetHoc: 'Kiếp Ấn · Phá Kiếp Trảm' },
        { name: 'Vô Tướng Kiếm Thân', khaiNgo: 'Kiếm Thân Vô Tướng: Hóa sinh Kiếm Thân Truy / Phá / Hộ từ Kiếm Phổ.', dienSinh: 'Song Thân Kiếm Thuật: Điều khiển 1 Kiếm Thân chính, Kiếm Thân phụ tự hỗ trợ theo quy tắc (1 lần/vòng).', hoTro: 'Song thân phối hợp công–thủ trong cùng một chu kỳ chiến đấu.' },
        { name: 'Kiếm Đạo Tự Thành', khaiNgo: 'Kiếm Ý Không Cần Kiếm: Kết thúc chuỗi đúng điều kiện tạo Kiếm Văn (Truy Văn / Phá Văn / Hộ Văn).', dienSinh: 'Kiếm Văn Tương Sinh: Ghép 2 Kiếm Văn khác loại thành Trảm Hư Văn, Phòng Thế Văn hoặc Thủ Phản Văn.', hoTro: 'Tự chọn giữ Kiếm Văn riêng lẻ hay hợp nhất cường hóa Kiếm Phổ kế tiếp.' },
        { name: 'Nhất Kiếm Nhân Quả', khaiNgo: 'Nhân Quả Kiếm Ấn: Gắn điều kiện phản ứng lên hành động Boss (đánh→Truy, dựng khiên→Phá, đánh người được hộ→Hộ).', dienSinh: 'Kiếm Ý Nhân Quả: Tự chọn cặp điều kiện và kiếm thức phản ứng.', hoTro: 'Giới hạn kích hoạt 1 lần mỗi vòng để giữ nhịp chiến thuật.' },
        { name: 'Vạn Kiếm Quy Tông', khaiNgo: 'Kiếm Trận Đa Tầng: Thiết lập đồng thời 3 lớp tiền tuyến (Phá) · truy sát (Truy) · hộ đạo (Hộ).', dienSinh: 'Địch trúng Phá Kiếm lập tức bị tầng truy sát ưu tiên khóa mục tiêu và khuếch đại sát thương.', hoTro: 'Cả 3 kiếm thức hợp nhất thành một cấu trúc chiến thuật hoàn chỉnh.' },
        { name: 'Vô Danh Kiếm Đạo', khaiNgo: 'Vô Danh Kiếm Phổ: Tự thiết kế Kiếm Phổ tối thượng gồm Mở đầu · Biến đổi · Kết thúc · Phản ứng · Hợp Đạo.', dienSinh: 'Mỗi trận trang bị 1 Kiếm Phổ tối thượng thích ứng hoàn hảo với Boss.', hoTro: 'Khi Boss đổi pha tự động kết tụ 1 Kiếm Tàn và kích hoạt Hợp Đạo.', tuyetHoc: 'Vô Danh Kiếm Phổ · Nhất Niệm Phá Thiên' }
      ]
    },

    'Liễu Nguyệt': {
      sigil: '月',
      title: 'Thủy Nguyệt Y Đạo',
      rootName: 'Thủy Nguyệt Hồi Âm',
      accent: '#7ce0ff',
      rgb: '124,224,255',
      rootSummary: 'Vận dụng Bình Hồi Âm lưu giữ hành động của đồng đội (Chiến / Sinh / Hộ / Phúc Âm), kết hợp Song Bình, dẫn truyền mạng lưới Vạn Linh và kiểm soát Phản Chấn thành Hồi Âm Đại Phổ.',
      daoAn: [
        { id: 'tinh_am',  name: 'Đạo Ấn · Tịnh Thủy',  desc: 'Hiệu suất lưu Sinh Âm & Hộ Âm +10%; giải phóng Sinh Âm giảm thêm 5 Phản Chấn.' },
        { id: 'chien_am', name: 'Đạo Ấn · Trầm Nguyệt', desc: 'Hiệu suất lưu Chiến Âm +10%; Chiến Âm tái hiện tăng 20% sát thương và làm suy yếu địch.' },
        { id: 'mang_am',  name: 'Đạo Ấn · Vạn Linh',   desc: 'Hồi Âm kết hợp tăng 15% hiệu quả phụ và khởi đầu trận với 1 tầng Dư Âm.' }
      ],
      realms: [
        { name: 'Nhất Bình Lưu Âm', khaiNgo: 'Bình Hồi Âm: 1 ô lưu trữ dấu vết hành động đồng đội (sát thương, hồi phục, Linh Thuẫn, buff).', dienSinh: 'Âm Chất: Đánh thường/Kỹ năng lưu 35%, Tuyệt kỹ 20%, Bảo hộ/Hồi phục 40%. Chủ động chọn lưu hay bỏ qua.', hoTro: 'Dư Âm: Giải phóng Hồi Âm để lại Dư Âm tăng hiệu suất lần ghi tiếp theo (tối đa 2 tầng).', tuyetHoc: 'Giải Phóng Hồi Âm: Tái hiện hành động đã ghi.' },
        { name: 'Thủy Nguyệt Phân Âm', khaiNgo: 'Phân Biệt Hồi Âm: Chia thành 4 loại — Chiến Âm (ST), Sinh Âm (hồi HP), Hộ Âm (khiên), Phúc Âm (buff).', dienSinh: 'Âm Phổ: Chọn chế độ ghi ưu tiên (Tịnh Âm / Chiến Âm / Hộ Âm).', hoTro: 'Âm Phân: Khi tái hiện được chọn mục tiêu mới phù hợp thay vì cố định mục tiêu cũ.' },
        { name: 'Song Bình Hợp Âm', khaiNgo: 'Song Bình: Mở 2 ô lưu trữ độc lập và cho phép ghép 2 Hồi Âm thành Hồi Âm phức hợp.', dienSinh: 'Chiến+Sinh (ST + hồi 15%), Chiến+Hộ (ST + khiên), Sinh+Hộ (hồi + 25% khiên), Phúc+Chiến (ST + buff 10%).', hoTro: 'Âm Dẫn: Chọn Hồi Âm chính (mục tiêu & hiệu ứng chủ đạo) và Hồi Âm phụ (hiệu ứng đi kèm).', tuyetHoc: 'Song Bình Hợp Âm: Khai mở công thức ghép âm.' },
        { name: 'Vạn Linh Hồi Hải', khaiNgo: 'Vạn Linh Hồi Hải: Kết nối Hồi Âm giữa nhiều đồng đội qua cơ chế Dẫn Truyền.', dienSinh: 'Mở ô thứ 3, lưu chuỗi tối đa 3 hành động thuộc nhiều nhân vật khác nhau.', hoTro: 'Giải phóng 1 Hồi Âm có thể dẫn truyền thêm một phần hiệu quả từ các ô kề bên.', tuyetHoc: 'Tam Bình Hồi Hải' },
        { name: 'Hồi Âm Chiếu Thế', khaiNgo: 'Chiếu Thế: Biến đổi phương thức tái hiện Hồi Âm theo hoàn cảnh trận đấu.', dienSinh: 'Hồi Âm Biến Chất: Chọn Tập Trung (đơn thể mạnh) hoặc Phân Tán (đa mục tiêu) cho cả 4 loại âm.', hoTro: 'Âm Cảnh: Khi đồng đội dưới 30% HP, ưu tiên hiển thị cứu nguy Sinh Âm / Hộ Âm.' },
        { name: 'Vạn Linh Đồng Âm', khaiNgo: 'Mạng Hồi Âm: Thiết lập 3 đồng đội làm điểm neo Chiến / Hộ / Phúc Âm.', dienSinh: 'Hồi Âm Điều Kiện: Tự động ghi nhận khi điểm neo thực hiện đúng điều kiện (tối đa 1 lần/vòng).', hoTro: 'Liên Kết Hồi Hải: Truyền Hồi Âm giữa các điểm neo bảo vệ đồng đội nguy kịch.', tuyetHoc: 'Mạng Lưới Vạn Linh Đồng Âm' },
        { name: 'Song Hồn Hồi Âm', khaiNgo: 'Đồng Âm Hợp Hồn: Đặt Hồi Âm thứ 2 chờ kích hoạt nối tiếp sau Hồi Âm thứ 1.', dienSinh: 'Hồi Âm Tiếp Ứng: Đồng đội chịu đòn mạnh → tự động bật Hộ Âm rồi nối Sinh Âm theo thứ tự (tối đa 2 lớp).', hoTro: 'Người chơi chủ động chọn thứ tự và mức ưu tiên mục tiêu.' },
        { name: 'Hồi Âm Thiên Thư', khaiNgo: 'Hồi Âm Thiên Thư: Lưu công thức Hồi Âm thành công vào trang Thiên Thư mang sang trận sau.', dienSinh: 'Hồi Âm Kế Thừa: Mở trận đã có sẵn bản sao Hồi Âm lưu trữ với 60% hiệu quả.', hoTro: 'Tu Sửa Thiên Thư: Chỉnh mục tiêu ưu tiên hoặc hiệu ứng phụ giữa các trận.' },
        { name: 'Vô Thường Hồi Kiếp', khaiNgo: 'Hồi Âm Vô Thường: Mỗi lần tái hiện tích lũy Hồi Âm Phản Chấn (0–100).', dienSinh: 'Ngưỡng Phản Chấn: 0–29 an toàn · 30–59 giảm 5% · 60–89 biến đổi · 90–100 khóa ghi mới.', hoTro: 'Tịnh Bình: Chủ động xóa 1 Hồi Âm cũ để giảm ngay 25 Phản Chấn (hoặc dùng Sinh Âm thanh tịnh).', tuyetHoc: 'Tịnh Bình Hóa Kiếp' },
        { name: 'Hồi Thiên Nghịch Lưu', khaiNgo: 'Nghịch Lưu: Ghi nhận trạng thái bất lợi đồng đội vừa chịu (Thiêu Đốt, Giảm Công/Thủ/Tốc) vào bình.', dienSinh: 'Nghịch Âm: Thanh tẩy bất lợi khỏi đồng đội, chuyển thành hồi phục/khiên hoặc trả ngược lên kẻ địch.', hoTro: 'Tách Nghịch: Chia 50% thanh tẩy + 50% phản ngược trong cùng lần giải phóng.' },
        { name: 'Vạn Tượng Hồi Sinh', khaiNgo: 'Vạn Tượng: Tái hiện Hồi Âm biến hóa theo vai trò người tiếp nhận.', dienSinh: 'Hồi Âm Chuyển Tướng: Hàn Phong nhận truy kích, Thạch Cương nhận phản kích, Tạ Vân Chi nhận Thiên Cơ, Diệm Linh nhận Nhiệt ổn định.', hoTro: 'Chọn hướng Tấn Công / Phòng Thủ / Hỗ Trợ khi giải phóng.' },
        { name: 'Hồi Âm Đồng Quy', khaiNgo: 'Đồng Quy: Thiết lập chuỗi Hồi Âm 3 bước có thứ tự (Chiến → Hộ → Sinh).', dienSinh: 'Hồi Âm Phân Nhánh: Nếu mục tiêu đã gục, Chiến Âm tự chuyển thành Phúc Âm buff Công cho đội.', hoTro: 'Không bao giờ lãng phí Hồi Âm khi diễn biến trận thay đổi đột ngột.' },
        { name: 'Vạn Linh Hồi Hải', khaiNgo: 'Vạn Linh Liên Kết: Nâng Mạng Hồi Âm thành 3 tuyến truyền tải Công kích · Bảo hộ · Hồi phục.', dienSinh: 'Hồi Âm Đa Tuyến: Chiến Âm Hàn Phong truyền sang Diệm Linh kích Hỏa Ấn rồi hồi về Liễu Nguyệt tạo Sinh Âm (1 lần/chu kỳ).', hoTro: 'Phối hợp khép kín giữa 3 nhân vật trong cùng đội hình.' },
        { name: 'Vạn Linh Đồng Tâm', khaiNgo: 'Vạn Linh Đồng Tâm: Hợp nhất thành Hồi Âm Đại Phổ (Mở đầu · Trung gian · Kết thúc · Chuyển nhánh · Bảo hộ).', dienSinh: 'Tự chuyển Chiến Âm sang Phúc Âm khi sạch địch; ưu tiên Hộ Âm nếu đồng đội dưới 25% HP.', hoTro: 'Mỗi trận trang bị 1 Hồi Âm Đại Phổ định hình nhịp hỗ trợ toàn đội.', tuyetHoc: 'Đại Phổ · Thủy Nguyệt Luân Sinh' }
      ]
    },

    'Thạch Cương': {
      sigil: '山',
      title: 'Trấn Nhạc Thể Đạo',
      rootName: 'Trấn Nhạc Bất Động · Lời Thề Mở',
      accent: '#e5b85c',
      rgb: '229,184,92',
      rootSummary: 'Mạnh lên nhờ NGĂN CHẶN tổn thất: lập Lời Thề Mở gánh sát thương cho đồng đội, tích Sơn Thế & Khí Huyết (Tích Áp), chuyển Tam Thức Hộ Đạo, triệu hồi Trấn Nhạc Pháp Thân và kiểm soát Sơn Băng.',
      daoAn: [
        { id: 'bat_dong',  name: 'Đạo Ấn · Bất Động',  desc: 'Hạn mức chuyển sát thương Lời Thề tăng lên 20% HP tối đa; Bất Động Thế tích thêm +4 Sơn Thế khi đỡ.' },
        { id: 'phan_chan', name: 'Đạo Ấn · Phản Nhạc', desc: 'Phản Chấn Thế phản thêm 12% sát thương hấp thụ; Khí Huyết Phản Chấn giảm 5 điểm tiêu hao.' },
        { id: 'khai_son',  name: 'Đạo Ấn · Phá Nhạc',  desc: 'Khai Sơn Thế xuyên thêm 10% Phòng ngự và tăng 15% sát thương đòn Phá Thế.' }
      ],
      realms: [
        { name: 'Trấn Sơn Khai Mạch', khaiNgo: 'Lời Thề Mở: Liên kết 1 đồng đội (2 vòng), chuyển 20% ST đơn thể / 10% ST diện rộng sang Thạch Cương (trần 15% HP tối đa/vòng).', dienSinh: 'Sơn Thế (0–100): Tích khi ngăn tổn thất (+10 chuyển ST, +8 Hộ Thể, +5 khiên hấp thụ, +20 cứu chí mạng, +15 đỡ tụ lực).', hoTro: 'Dùng Sơn Thế thi triển Trấn Sơn (khiên), Phản Sơn (phản kích) hoặc Khai Sơn (phá thế).', tuyetHoc: 'Lời Thề Mở · Tam Thức Sơn Thế' },
        { name: 'Sơn Mạch Hộ Thể', khaiNgo: 'Tam Thức Hộ Đạo: 3 tư thế chiến đấu — Bất Động Thế (-15% ST, +5% chuyển ST), Phản Chấn Thế (-8% ST, phản 25%), Khai Sơn Thế (+15% ST, xuyên 10% Thủ).', dienSinh: 'Chuyển Thế: Đổi tư thế miễn phí lượt (1 lần/lượt, tốn 10 Sơn Thế).', hoTro: 'Lựa chọn tư thế theo nhịp công kích của kẻ địch.' },
        { name: 'Khí Huyết Tụ Sơn', khaiNgo: 'Khí Huyết Sơn Hà: Tách tài nguyên thành Sơn Thế (bảo hộ) và Khí Huyết / Tích Áp (tổng tổn thất đã ngăn chặn).', dienSinh: 'Chuyển hóa Khí Huyết: Ngưng Thuẫn (30 → khiên 12% HP), Phản Chấn (40 → 80% ST hấp thụ), Phá Thế (50 → xuyên 20% Thủ).', hoTro: 'Khí Huyết Phản Chấn: Đỡ đòn thành công được phản kích ngay (1 lần/vòng).', tuyetHoc: 'Khí Huyết Chuyển Hóa' },
        { name: 'Trấn Nhạc Pháp Thân', khaiNgo: 'Pháp Thân Trấn Nhạc: Triệu hồi Pháp Thân núi non phía sau gánh và lưu trữ Áp Lực (tối đa 25% HP tối đa).', dienSinh: 'Pháp Thân Thừa Áp: Giữ Áp Lực hộ đội, giải phóng phản kích hoặc chuyển thành Linh Thuẫn cho người được thề.', hoTro: 'Tam Sơn Pháp Thân: Chọn hình thái Hộ Sơn / Trấn Sơn / Phản Sơn đầu lượt.', tuyetHoc: 'Trấn Nhạc Pháp Thân' },
        { name: 'Sơn Hà Trấn Vực', khaiNgo: 'Trấn Nhạc Vực: Vùng bảo hộ toàn đội với 3 vị trí — Sơn Môn (hộ người chịu ST cao nhất), Sơn Tâm (giảm ST diện rộng), Sơn Cước (phản kích đơn thể).', dienSinh: 'Định Vị Trấn Vực: Chọn 1 vị trí đạt hiệu lực tối đa trước mỗi vòng.', hoTro: 'Sơn Vực Cộng Hưởng: Đồng đội được bảo vệ ra đòn sẽ hồi Sơn Thế cho Thạch Cương.' },
        { name: 'Sơn Hà Đại Trận', khaiNgo: 'Đại Trận Trấn Nhạc: Thiết lập đồng thời 3 điểm neo Bảo hộ · Hấp thụ · Phản kích.', dienSinh: 'Tam Sơn Tương Sinh: Luân chuyển áp lực giữa 3 điểm neo; đổi chỗ 2 điểm neo mỗi vòng.', hoTro: 'Trấn Vực Phản Ứng: Khi Boss đổi pha, 1 điểm neo tự đổi vai trò theo điều kiện cài sẵn.', tuyetHoc: 'Đại Trận Trấn Nhạc' },
        { name: 'Sơn Nhạc Đồng Tâm', khaiNgo: 'Đồng Tâm Hộ Đạo: Lời Thề Mở liên kết cùng lúc 2 đồng đội, tự phân bổ tỷ lệ bảo hộ (20/10 hoặc 15/15).', dienSinh: 'Phân Sơn: Chuyển áp lực giữa 2 liên kết khi một đồng đội bị dồn sát thương.', hoTro: 'Sơn Hà Chuyển Mạch: Chuyển 50% khiên còn dư từ đồng đội này sang đồng đội nguy cấp (1 lần/vòng).' },
        { name: 'Bất Động Sơn Tâm', khaiNgo: 'Sơn Tâm Bất Động: Đọc 3 loại đòn đánh của Boss — Xuyên giáp · Diện rộng · Liên kích.', dienSinh: 'Hộ Pháp Phản Ứng: Chọn trước 1 loại đòn đánh; đoán đúng tăng mạnh giảm ST, Sơn Thế và Áp Lực.', hoTro: 'Bất Động Hộ Tâm: Dùng Bất Động Thế lưu 1 điểm phòng hộ chặn bớt đòn nặng vòng sau.' },
        { name: 'Sơn Hà Kiếp Nạn', khaiNgo: 'Sơn Băng Kiếp: Áp Lực Pháp Thân chia 3 trạng thái — Ổn định (<50%), Chấn Động (50–80%, phản mạnh/khiên giảm), Sơn Băng (>80%, khóa tích áp).', dienSinh: 'Phải chủ động xả áp thành phản kích, khiên hoặc tán vào Trấn Vực nếu không Pháp Thân ngừng hấp thụ 1 lượt.', hoTro: 'Vượt Kiếp: Xử lý Sơn Băng đúng cách 3 lần nhận Kiếp Ấn vượt ngưỡng an toàn 1 lần.', tuyetHoc: 'Sơn Băng Hóa Kiếp' },
        { name: 'Vạn Sơn Quy Tâm', khaiNgo: 'Vạn Sơn Chiếu Ứng: Mở rộng điểm neo sang toàn đội, phân phối áp lực giữa các điểm neo.', dienSinh: 'Trấn Sơn Luân Chuyển: Tự chuyển quyền bảo hộ theo điều kiện (HP thấp nhất / chịu ST cao nhất / nhiều bất lợi nhất).', hoTro: 'Không còn phụ thuộc vào 1 người được bảo hộ cố định.' },
        { name: 'Sơn Hà Vạn Trọng', khaiNgo: 'Vạn Trọng Sơn Hà: Pháp Thân tích 3 lớp phòng hộ riêng — Lớp Sơn (khiên), Lớp Hà (giảm ST), Lớp Nhạc (chuyển ST).', dienSinh: 'Tam Tầng Phòng Ngự: Xuyên giáp khắc Sơn, diện rộng khắc Hà, liên kích khắc Nhạc — buộc xây phòng thủ theo Boss.', hoTro: 'Trọng Sơn Chuyển Áp: 1 lớp vỡ sẽ chuyển 20% giá trị còn lại sang lớp kế.' },
        { name: 'Sơn Hà Nhân Quả', khaiNgo: 'Nhân Quả Trấn Sơn: Ghi nhận dấu nhân quả lên kẻ địch vừa bị ngăn đòn.', dienSinh: 'Hộ Đạo Nhân Quả: Địch đánh lại người được hộ sẽ bị phản kích, hoàn Sơn Thế và chuyển thành Phá Thế (1 lần/vòng).', hoTro: 'Cài 1 điều kiện phản ứng trước mỗi vòng.' },
        { name: 'Trấn Nhạc Thiên Địa', khaiNgo: 'Thiên Địa Trấn Vực: Biến toàn sân thành 4 khu vực quy luật Sơn Môn · Sơn Tâm · Sơn Cước · Sơn Hà.', dienSinh: 'Đại Trận Biến Thế: Linh hoạt chuyển điểm neo giữa Phản kích và Hấp thụ theo pha của Boss.', hoTro: 'Địa Mạch Cộng Hưởng: Cả 3 điểm neo hoạt động đúng chức năng tặng toàn đội khiên 4% HP tối đa (1 lần/vòng).' },
        { name: 'Trấn Nhạc Bất Động', khaiNgo: 'Đại Đạo Hộ Trận: Hợp nhất toàn bộ Sơn Thế, Khí Huyết, Pháp Thân và Trấn Vực.', dienSinh: 'Chọn 1 trong 3 Đại Quy Luật đầu trận: Sơn Hà Đồng Tồn (chia sẻ hộ trận), Vạn Sơn Bất Động (hấp thụ→phản diện rộng), Sơn Băng Phản Thiên (xả toàn bộ áp lực).', hoTro: 'Thay đổi triệt để cách cả đội hình gánh và phản chuyển sát thương.', tuyetHoc: 'Đại Đạo Hộ Trận · Trấn Nhạc Bất Động' }
      ]
    },

    'Diệm Linh': {
      sigil: '炎',
      title: 'Xích Viêm Pháp Đạo',
      rootName: 'Tam Muội Tân Lô · Xích Viêm Tuần Hoàn',
      accent: '#ff7b3b',
      rgb: '255,123,59',
      rootSummary: 'Vận hành lò luyện nội tại với 2 tài nguyên tách biệt Nhiệt lượng & Áp suất, đặt Hỏa Ấn (tối đa 3 tầng), điều tiết Tụ/Tán Hỏa để tạo phản ứng Bạo Viêm / Thiêu Mạch / Hồi Lô và chủ động khai Kiếp Hỏa.',
      daoAn: [
        { id: 'tu_hoa',  name: 'Đạo Ấn · Phần Tâm',  desc: 'Tụ Hỏa tăng thêm +4 Áp suất; phản ứng Bạo Viêm gây thêm 18% sát thương đơn mục tiêu.' },
        { id: 'tan_hoa', name: 'Đạo Ấn · Viêm Hải',  desc: 'Tán Hỏa tăng sát thương lan lên 55%; Thiêu Mạch kéo dài thêm 1 lượt Thiêu Đốt.' },
        { id: 'hoi_lo',  name: 'Đạo Ấn · Dưỡng Đan', desc: 'Hồi Lô tạo thêm 10% HP Linh Thuẫn và giảm bất lợi Lô Suy sau Kiếp Hỏa.' }
      ],
      realms: [
        { name: 'Tâm Lô Sơ Khai', khaiNgo: 'Linh Hỏa Tâm Lô: Hai tài nguyên tách biệt — Nhiệt lượng (0–100) và Áp suất (0–100). Đánh thường +8/0, Hỏa Vân +18/+5, Tụ Hỏa +10/+12, Nén Lô -10/+20, Xả Hỏa -25/-20.', dienSinh: 'Hỏa Ấn (tối đa 3 tầng): Pháp thuật đánh trúng đặt Hỏa Ấn; chọn giữ ấn, kích nổ hoặc hấp thụ hồi nhiệt.', hoTro: 'Đặt nền móng chu kỳ luyện hỏa nhiều công đoạn.', tuyetHoc: 'Tâm Lô Điều Nhiệt · Hỏa Ấn' },
        { name: 'Song Cực Điều Lô', khaiNgo: 'Song Cực: Điều tiết lò giữa Tụ Hỏa (nén áp suất, xuyên thêm 10% Thủ, kích nổ mạnh hơn) và Tán Hỏa (giảm áp suất, lan Hỏa Ấn & 40% ST sang địch kề).', dienSinh: 'Điều Lô Liên Tục: Đổi tự do giữa Tụ Hỏa và Tán Hỏa để mở công thức cho lượt kế tiếp.', hoTro: 'Đơn thể xuyên phá hoặc diện rộng lan ấn tùy thế trận.' },
        { name: 'Tam Muội Phản Ứng', khaiNgo: 'Tam Muội Hỏa Phản: Ba phản ứng từ Hỏa Ấn — Bạo Viêm (áp cao: nổ tức thời), Thiêu Mạch (nhiệt ổn: DoT sâu), Hồi Lô (áp thấp: hồi năng lượng & khiên).', dienSinh: 'Phản Ứng Hai Giai Đoạn: Thiêu Mạch → Bạo Viêm tăng 35% sát thương nổ; Bạo Viêm → Hồi Lô thu hồi nhiệt dư.', hoTro: 'Hỏa Phổ: Lưu 3 công thức phản ứng ưu tiên.', tuyetHoc: 'Tam Muội Hỏa Phản' },
        { name: 'Cửu Chuyển Luyện Hỏa', khaiNgo: 'Cửu Chuyển Linh Lô: Mỗi lượt điều hướng nhiệt lượng vào Áp suất, Hỏa Ấn hoặc Pháp thuật.', dienSinh: 'Tuần Hoàn Cửu Chuyển: Lập chuỗi vận hành 3 bước (Phần Thiên: Tụ→Nén→Bạo Viêm; Hồi Nguyên: Tán→Hấp Thu→Hồi Lô).', hoTro: 'Lưu 2 công thức (1 đánh Boss, 1 đánh quái đông).', tuyetHoc: 'Cửu Chuyển Chu Kỳ' },
        { name: 'Linh Hỏa Hóa Vực', khaiNgo: 'Hỏa Vực: Biến sân đấu thành Xích Vực (nổ diện rộng), Viêm Vực (Thiêu Đốt liên tục) hoặc Lô Vực (chuyển nhiệt thành khiên & linh lực).', dienSinh: 'Hỏa Ấn tích nhanh hơn và phản ứng Hỏa được khuếch đại trong Hỏa Vực.', hoTro: 'Hỏa Vực Biến Thiên: Đổi loại Hỏa Vực 1 lần/vòng khi Boss đổi pha.' },
        { name: 'Tam Muội Chân Hỏa', khaiNgo: 'Tam Muội Chân Hỏa: Nâng cấp thành 3 tầng Thiên Hỏa (bùng nổ) · Địa Hỏa (kéo dài) · Nhân Hỏa (chuyển hóa phục hồi).', dienSinh: 'Tam Muội Hợp Lô: Kích hoạt 2 phản ứng liên tiếp trong cùng một lần giải phóng.', hoTro: 'Lưu Hỏa: Giữ lại 1 tầng linh hỏa qua lượt chờ đồng đội phối hợp.', tuyetHoc: 'Tam Muội Hợp Lô' },
        { name: 'Thiên Địa Đồng Lô', khaiNgo: 'Thiên Địa Cộng Lô: Liên kết đồng đội làm chất xúc tác — Hàn Phong (Phá Kiếm kích Hỏa Ấn), Liễu Nguyệt (ST Hỏa hồi máu), Thạch Cương (đỡ đòn ổn định lò), Tạ Vân Chi (điều thời điểm xả).', dienSinh: 'Lô Mạch Liên Kết: Chọn 1 chất xúc tác chính; mở Song Mạch thêm chất thứ 2 (hiệu lực 70%).', hoTro: 'Biến lò luyện thành động cơ tương tác cả đội hình.' },
        { name: 'Vạn Lô Quy Nhất', khaiNgo: 'Vạn Lô Thiên Biến: Cấu trúc mô-đun chọn 2 trong 4 bộ phận — Tụ Hỏa Lô · Phân Hỏa Lô · Hồi Nguyên Lô · Khống Áp Lô.', dienSinh: 'Mô-đun Phản Ứng: Ghép mô-đun mở công thức mới (Nén Hỏa đơn thể hoặc Hồi Lưu lan ấn + hồi phục).', hoTro: 'Thay đổi mô-đun trước trận Boss kế tiếp.' },
        { name: 'Cửu Kiếp Hỏa Lô', khaiNgo: 'Hỏa Lô Độ Kiếp: Khi Nhiệt = 100 và Áp suất ≥ 75, chọn Hạ nhiệt ổn định HOẶC chủ động khai Kiếp Hỏa!', dienSinh: 'Kiếp Hỏa Khống Chế: Dẫn Kiếp (dồn Boss), Tản Kiếp (quét toàn sân) hoặc Hồi Kiếp (tạo bảo hộ đội). Sau đó Lô Suy 1 lượt.', hoTro: 'Biến rủi ro Quá Tải thành đòn đánh mạo hiểm có tính toán.', tuyetHoc: 'Cửu Kiếp Hỏa Lô · Kiếp Hỏa' },
        { name: 'Hỏa Nguyên Bất Diệt', khaiNgo: 'Hỏa Nguyên (tối đa 3 tầng): Sản phẩm ổn định từ việc vận hành lò đúng chu kỳ.', dienSinh: 'Dùng Hỏa Nguyên kéo dài Hỏa Vực, xả phản ứng miễn tích lại nhiệt hoặc ổn định trước Kiếp Hỏa.', hoTro: 'Hỏa Nguyên Phản Chuyển: Phản ứng hụt do mục tiêu chết sớm vẫn hoàn lại thành Hỏa Nguyên.' },
        { name: 'Vạn Hỏa Hóa Tướng', khaiNgo: 'Hỏa Tướng: Trạng thái lò hóa thành Thiên Hỏa Tướng (công) · Địa Hỏa Tướng (thiêu) · Nhân Hỏa Tướng (hồi).', dienSinh: 'Hỏa Tướng Tương Sinh: Địa đánh dấu → Thiên kích nổ → Nhân thu nhiệt dư (1 hành động phụ/điều kiện).', hoTro: 'Chọn 1 Hỏa Tướng chủ đạo trước trận.' },
        { name: 'Tam Muội Vô Cực', khaiNgo: 'Vô Cực Hỏa Phổ: Lập chuỗi động 3 phản ứng Chuẩn bị → Chuyển hóa → Giải phóng.', dienSinh: 'Hỏa Phổ Phân Nhánh: Boss còn sống nối Bạo Viêm; Boss đã gục tự chuyển thành Hồi Nguyên.', hoTro: 'Linh Hỏa Tự Điều: Đặt quy tắc ưu tiên nhưng người chơi vẫn xác nhận giải phóng.' },
        { name: 'Hỏa Vực Thiên Địa', khaiNgo: 'Hỏa Vực Phân Tầng: Sắp xếp thứ tự 3 tầng Ngoại Viêm (tích ấn) · Nội Viêm (phản ứng) · Tâm Lô (điều nhiệt áp).', dienSinh: 'Chọn trình tự kích hoạt phù hợp từng pha chiến đấu.', hoTro: 'Chuyển Vực: Đổi 1 tầng mỗi chu kỳ theo trạng thái phòng thủ/diện rộng của Boss.' },
        { name: 'Tam Muội Tân Lô', khaiNgo: 'Tam Muội Tân Lô Hoàn Chỉnh: Lập trình Đại Công Thức gồm tích nhiệt · nén áp · Hỏa Vực · phản ứng chủ đạo · kết thúc · xử lý quá tải.', dienSinh: 'Lưu nhiều preset Đại Công Thức, chọn 1 trước mỗi trận.', hoTro: 'Tự kiến tạo quy trình pháp thuật hoàn chỉnh theo phong cách người chơi.', tuyetHoc: 'Đại Công Thức · Phần Thiên Luân Hỏa' }
      ]
    },

    'Tạ Vân Chi': {
      sigil: '卦',
      title: 'Cửu Cung Trận Đạo',
      rootName: 'Cửu Cung Thiên Đồ · Tam Thiên Khả Năng',
      accent: '#b794f6',
      rgb: '183,148,246',
      rootSummary: 'Kiến tạo quy luật chiến trường: dựng Trận Môn / Cửu Cung, tích Trận Văn từ hành động đồng đội, đọc ý định kẻ địch bằng Thiên Đồ (Dự Nét) và can thiệp dòng thời gian bằng Thiên Cơ (Dời / Chuyển / Tách Nét).',
      daoAn: [
        { id: 'thien_do', name: 'Đạo Ấn · Minh Giám', desc: 'Dự Nét chính xác nhận thêm +4 Thiên Cơ; các chiêu Dời / Chuyển / Tách Nét giảm 4 Thiên Cơ tiêu hao.' },
        { id: 'cuu_cung', name: 'Đạo Ấn · Bố Trận',   desc: 'Hiệu quả Trận Môn tăng thêm 25% và tích Trận Văn nhanh hơn khi đồng đội hành động đúng cửa.' },
        { id: 'thien_co', name: 'Đạo Ấn · Định Mệnh', desc: 'Nhánh Tương Lai hoặc Can Thiệp thành công tạo thêm 6% HP Linh Thuẫn toàn đội và hồi 1 SP (1 lần/2 vòng).' }
      ],
      realms: [
        { name: 'Cửu Cung Sơ Đồ', khaiNgo: 'Cửu Cung Trận Đồ: Chọn 2 trong 3 cửa — Thiên Môn (+8% Công), Địa Môn (-8% ST nhận), Nhân Môn (+8 Tốc & hỗ trợ Đạo Thuật).', dienSinh: 'Trận Văn (0–3): Đồng đội hành động đúng cửa trận (tấn công/đỡ đòn/hồi phục) sẽ tích Trận Văn.', hoTro: 'Đủ 3 Trận Văn giải phóng Cửu Cung Cộng Minh toàn sân (tối đa 1 lần/vòng).', tuyetHoc: 'Tam Môn Khai Trận · Trận Văn' },
        { name: 'Thiên Cơ Dự Nét', khaiNgo: 'Thiên Đồ: Nhìn rõ ý định hành động, loại kỹ năng và mục tiêu sắp bị kẻ địch tấn công.', dienSinh: 'Dự Nét: Đánh dấu hành động địch trên Thiên Đồ; hoàn thành dự đoán nhận +8 Thiên Cơ (khớp chính xác nhận thêm 1 Trận Văn).', hoTro: 'Sai Nét: Dùng 5 Thiên Cơ cập nhật lại dự đoán để tránh may rủi.' },
        { name: 'Thiên Cơ Can Thiệp', khaiNgo: 'Tam Nét Cải Biến: Dùng Thiên Cơ can thiệp — Dời Nét (25: trì hoãn địch), Chuyển Nét (30: đổi mục tiêu đơn thể + giảm 25% ST), Tách Nét (40: giảm 35% ST diện rộng).', dienSinh: 'Nét Lưu (tối đa 3): Mỗi lần can thiệp chính xác lưu 1 Nét giúp giảm 5 Thiên Cơ cho lần kế.', hoTro: 'Giới hạn 1 can thiệp lớn mỗi vòng.', tuyetHoc: 'Tam Nét Cải Biến' },
        { name: 'Tam Thiên Phân Nhánh', khaiNgo: 'Tam Thiên Khả Năng: Đọc cùng lúc 2 nhánh khả năng sắp tới của Boss.', dienSinh: 'Nhánh Tương Lai: Đánh dấu trước 1 nhánh (đơn thể → Chuyển Nét; diện rộng → Tách Nét) để trận pháp tự ứng phó khi Boss ra chiêu.', hoTro: 'Dự Phòng Trận Đồ: Lưu 1 phương án sẵn sàng mỗi vòng.', tuyetHoc: 'Tam Thiên Phân Nhánh' },
        { name: 'Cửu Cung Thiên Diễn', khaiNgo: 'Cửu Cung Thiên Diễn: Mở đủ 9 vị trí — Nhất Thiên, Nhị Địa, Tam Nhân, Tứ Phong, Ngũ Lôi, Lục Thủy, Thất Sơn, Bát Ảnh, Cửu Hư (chọn 3 cung/trận).', dienSinh: 'Trận Môn Liên Kết: Thiên+Lôi (phản kích thêm), Địa+Sơn (khiên), Phong+Hư (phá thế+trì hoãn), Thủy+Nhân (hồi+đẩy lượt).', hoTro: 'Trận Đồ Thay Đổi: Đổi 1 cung neo khi trận chiến sang pha mới.' },
        { name: 'Thiên Đồ Định Mệnh', khaiNgo: 'Thiên Đồ Định Mệnh: Thiết lập quy tắc phối hợp đội hình (gợi ý & kích hoạt nhanh khi Boss tụ lực/phân pha).', dienSinh: 'Đồng đội hành động đúng nhịp Thiên Đồ nhận khuếch đại sát thương và hoàn trả Thiên Cơ.', hoTro: 'Mở rộng điều phối nhiều nhánh mà không chơi hộ người chơi.', tuyetHoc: 'Thiên Đồ Định Mệnh' },
        { name: 'Cửu Cung Cộng Minh', khaiNgo: 'Trận Hồn Đồng Bộ: Gán từng đồng đội vào 1 cửa trận để khuếch đại cơ chế gốc của họ.', dienSinh: 'Đồng đội tại đúng cung nhận cộng hưởng (Kiếm Tu tăng xuyên giáp, Thể Tu tăng Sơn Thế, Pháp Tu tăng áp ổn định, Y Tu tăng hiệu suất âm).', hoTro: 'Tái bố trí vị trí cung khi đổi nhịp chiến thuật.' },
        { name: 'Thiên Cơ Lập Phổ', khaiNgo: 'Thiên Cơ Lập Phổ: Thiết lập kịch bản chiến thuật tối đa 3 điều kiện phản ứng.', dienSinh: 'Kịch bản tự kích hoạt cảnh báo & hiệu ứng bổ trợ khi gặp đúng trạng thái Boss.', hoTro: 'Lưu kịch bản chiến đấu cho các trận Thủ Lĩnh kế tiếp.' },
        { name: 'Thiên Kiếp Bất Định', khaiNgo: 'Thiên Kiếp Xác Suất: Boss bắt đầu có nhánh ý định nhiễu loạn; Dự Nét cần cân nhắc xác suất & rủi ro.', dienSinh: 'Vượt nhiễu bằng Nét Lưu chính xác 2 lần nhận Thiên Cơ Kiếp Ấn (miễn phí 1 lần Can Thiệp).', hoTro: 'Giảm rủi ro khi đoán lệch nhờ Sai Nét tinh luyện.', tuyetHoc: 'Thiên Cơ Kiếp Ấn' },
        { name: 'Thiên La Tứ Tượng', khaiNgo: 'Thiên La Tứ Điểm Neo: Mở rộng trận đồ thành 4 điểm neo liên kết Công · Thủ · Tốc · Phá.', dienSinh: 'Mỗi điểm neo truyền năng lượng Trận Văn sang điểm neo kề bên khi kích hoạt.', hoTro: 'Tăng gấp đôi phạm vi bao phủ của Cửu Cung Trận.' },
        { name: 'Nhân Quả Trận Văn', khaiNgo: 'Nhân Quả Trận Văn: Biến dấu can thiệp thành Trận Văn Nhân Quả khắc lên Boss.', dienSinh: 'Boss lặp lại kiểu đòn vừa bị can thiệp sẽ tự chịu phản chấn trận quang và giảm 1 tầng Thế.', hoTro: 'Khóa dần các chiêu thức nguy hiểm nhất của Boss.' },
        { name: 'Tam Thiên Quy Nhất', khaiNgo: 'Tam Thiên Quy Nhất: Đọc và chuẩn bị cùng lúc 3 nhánh tương lai cho cả đội.', dienSinh: 'Khi nhánh chính kích hoạt, 2 nhánh phụ tự chuyển hóa thành Thiên Cơ và Linh Thuẫn.', hoTro: 'Làm chủ hoàn toàn nhịp hành động trên thanh tốc độ.' },
        { name: 'Ngũ Cung Liên Hoàn', khaiNgo: 'Ngũ Cung Liên Hoàn: Vận hành mạng lưới 5 cung liên kết cùng lúc trên chiến trường.', dienSinh: 'Mỗi lần Cửu Cung Cộng Minh đánh thức hiệu ứng của cả 5 cung liên kết (1 lần/chu kỳ).', hoTro: 'Tạo cấu trúc trận pháp đa tầng toàn diện.' },
        { name: 'Cửu Cung Thiên Đồ', khaiNgo: 'Cửu Cung Thiên Đồ Đại Trận: Hợp nhất toàn bộ 9 Cung, Thiên Cơ, Trận Văn và Tam Thiên Khả Năng.', dienSinh: 'Mở Đại Trận thiết lập luật sân đấu: ưu tiên Can Thiệp, đẩy lượt đồng đội và cộng minh toàn đội.', hoTro: 'Mỗi trận chọn 1 bản thiết kế Đại Trận tối thượng.', tuyetHoc: 'Đại Trận · Cửu Cung Thiên Đồ' }
      ]
    }
  };

  /* --------------------------------------------------------------------------
   * 2. STATE INITIALIZATION & SAFE SERIALIZATION HELPERS (NO CIRCULAR REFS!)
   * ------------------------------------------------------------------------*/
  const SWORD_META = {
    truy: { n: 'Truy Kiếm', short: 'Truy', col: '#5cf4b8', desc: 'Truy sát & kết liễu (+25% ST lên Tử Môn)' },
    pha:  { n: 'Phá Kiếm',  short: 'Phá',  col: '#ffcf66', desc: 'Phá phòng ngự & phá thế (+15% xuyên Hư Môn, ngắt Động Môn)' },
    ho:   { n: 'Hộ Kiếm',   short: 'Hộ',   col: '#7de6ff', desc: 'Tạo Linh Thuẫn bảo hộ đồng đội & chuẩn bị phản kích' }
  };

  const ECHO_META = {
    chien: { n: 'Chiến Âm', short: 'Chiến', cls: 'chien', col: '#ff7e66' },
    sinh:  { n: 'Sinh Âm',  short: 'Sinh',  cls: 'sinh',  col: '#69e5a8' },
    ho:    { n: 'Hộ Âm',    short: 'Hộ',    cls: 'ho_am', col: '#70c6ff' },
    phuc:  { n: 'Phúc Âm',  short: 'Phúc',  cls: 'phuc',  col: '#f0c665' }
  };

  const STANCE_META = {
    bat_dong:  { n: 'Bất Động Thế',  short: 'Bất Động',  col: '#e5b85c', desc: 'Giảm 15% ST, tăng chuyển ST Lời Thề, tích Sơn Thế' },
    phan_chan: { n: 'Phản Chấn Thế', short: 'Phản Chấn', col: '#ff965a', desc: 'Giảm 8% ST, phản 25% ST thực tế nhận vào' },
    khai_son:  { n: 'Khai Sơn Thế',  short: 'Khai Sơn',  col: '#ffd978', desc: 'Tăng 15% ST, xuyên 10% Phòng ngự địch' }
  };

  const GATE_META = {
    thien: { n: 'Thiên Môn', short: 'Thiên', desc: '+8% Công toàn đội · tích Trận Văn khi tấn công' },
    dia:   { n: 'Địa Môn',   short: 'Địa',   desc: '-8% ST nhận · tích Trận Văn khi đỡ đòn' },
    nhan:  { n: 'Nhân Môn',  short: 'Nhân',  desc: '+8 Tốc & hỗ trợ Đạo Thuật · tích Trận Văn khi hồi/đẩy lượt' }
  };

  const PALACE9 = [
    { id: 'thien', n: 'Nhất Thiên', desc: '+10% Công' },
    { id: 'dia',   n: 'Nhị Địa',    desc: '-10% ST nhận' },
    { id: 'nhan',  n: 'Tam Nhân',   desc: '+10 Tốc' },
    { id: 'phong', n: 'Tứ Phong',   desc: 'Phá thế +1 khi khắc/chí mạng' },
    { id: 'loi',   n: 'Ngũ Lôi',    desc: 'Phản kích lôi quang' },
    { id: 'thuy',  n: 'Lục Thủy',   desc: 'Hồi phục +12%' },
    { id: 'son',   n: 'Thất Sơn',   desc: 'Linh Thuẫn đầu vòng' },
    { id: 'anh',   n: 'Bát Ảnh',    desc: 'Tăng hiệu lực Phân Nhánh' },
    { id: 'hu',    n: 'Cửu Hư',     desc: 'Giảm 5 Thiên Cơ can thiệp' }
  ];

  const OVEN_MODULES = [
    { id: 'tu_hoa_lo',    n: 'Tụ Hỏa Lô',    desc: 'Tăng hiệu quả tích nhiệt & +15% ST đơn thể' },
    { id: 'phan_hoa_lo',  n: 'Phân Hỏa Lô',  desc: 'Mở rộng Hỏa Vực & tăng sát thương lan' },
    { id: 'hoi_nguyen_lo',n: 'Hồi Nguyên Lô',desc: 'Hồi Lô tạo thêm khiên & hồi HP nhỏ cho đội' },
    { id: 'khong_ap_lo',  n: 'Khống Áp Lô',  desc: 'Kiểm soát Áp suất & giảm tác hại Lô Suy' }
  ];

  function realmTierOf(h) {
    if (!h) return 0;
    try {
      const lv = Math.max(1, Math.min(54, Number(h.lv) || 1));
      return Math.min(5, Math.floor((lv - 1) / 9));
    } catch (e) { return 0; }
  }
  function stageOf(h) {
    if (!h) return 1;
    try {
      const lv = Math.max(1, Math.min(54, Number(h.lv) || 1));
      return ((lv - 1) % 9) + 1;
    } catch (e) { return 1; }
  }
  function hasEvo(h, evoIdx) {
    const req = EVO_UNLOCK_MAP[evoIdx];
    if (!req) return false;
    const t = realmTierOf(h), st = stageOf(h);
    return t > req.tier || (t === req.tier && st >= req.stage);
  }
  function evoRankOf(h) {
    let rank = 0;
    for (let i = 0; i < EVO_UNLOCK_MAP.length; i++) {
      if (hasEvo(h, i)) rank = i;
    }
    return rank;
  }
  // tierOf trả về bậc tiến hóa hiệu dụng (0..13) đã nén vào 6 Đại Cảnh Giới để giữ nguyên 100% cơ chế!
  function tierOf(h) { return evoRankOf(h); }

  function ensureDao(h) {
    if (!h) return null;
    const path = DAO_PATHS[h.n];
    if (!h.dao22 || typeof h.dao22 !== 'object') h.dao22 = {};
    const d = h.dao22;
    if (!d.selectedAn && path) d.selectedAn = path.daoAn[0].id;
    // Persistent build preferences per hero (all primitives/arrays of strings -> JSON safe)
    if (h.n === 'Hàn Phong') {
      if (!Array.isArray(d.swordCarving) || d.swordCarving.length !== 3) d.swordCarving = ['truy', 'pha', 'ho'];
      if (!Array.isArray(d.swordManual) || d.swordManual.length !== 3) {
        d.swordManual = [
          { name: 'Trảm Hư Phổ', seq: ['truy', 'pha'] },
          { name: 'Phá Mệnh Phổ', seq: ['pha', 'truy'] },
          { name: 'Thủ Phản Phổ', seq: ['ho', 'truy'] }
        ];
      }
      if (!d.ultPreset) d.ultPreset = { open: 'pha', mid: 'truy', finish: 'ho' };
    } else if (h.n === 'Liễu Nguyệt') {
      if (!d.recordMode) d.recordMode = 'auto';
      if (!d.replayMode) d.replayMode = 'focus';
      if (d.savedPage === undefined) d.savedPage = null;
    } else if (h.n === 'Thạch Cương') {
      if (!d.defaultStance) d.defaultStance = 'bat_dong';
      if (!d.finalLaw) d.finalLaw = 'son_ha_dong_ton';
    } else if (h.n === 'Diệm Linh') {
      if (!Array.isArray(d.modules) || d.modules.length !== 2) d.modules = ['tu_hoa_lo', 'khong_ap_lo'];
      if (!d.fireDomainPref) d.fireDomainPref = 'xich_vuc';
    } else if (h.n === 'Tạ Vân Chi') {
      if (!Array.isArray(d.gates) || d.gates.length !== 2) d.gates = ['thien', 'dia'];
      if (!Array.isArray(d.palaces) || d.palaces.length !== 3) d.palaces = ['thien', 'dia', 'nhan'];
    }
    if (!d.b || typeof d.b !== 'object') d.b = freshBattleState(h, d);
    return d;
  }

  function freshBattleState(h, d) {
    const tier = tierOf(h);
    if (h.n === 'Hàn Phong') {
      const carve = (d && Array.isArray(d.swordCarving)) ? d.swordCarving : ['truy', 'pha', 'ho'];
      return {
        swords: carve.map(f => ({ form: f, ready: true })),
        activeForm: carve[0] || 'truy',
        lastForm: '',
        chainSteps: 0,
        lastChainName: '',
        savedChain: null,
        nguKiem: '',
        nguKiemRound: -1,
        refundRound: -1,
        thuPhanRound: -1,
        swordDomain: tier >= 5 ? 'truy' : '',
        domainSwapRound: -1,
        hopKiemAlly: '',
        hopKiemRounds: 0,
        kiemTan: 0,
        repeatForm: '',
        repeatCount: 0,
        bossAdaptedForm: '',
        kiepAn: 0,
        kiepAnEarned: false,
        subKiemThan: tier >= 9 ? 'ho' : '',
        subKiemThanRound: -1,
        kiemVan: [],
        nhanQuaCond: tier >= 11 ? 'attack' : '',
        nhanQuaForm: 'truy',
        nhanQuaRound: -1,
        lastCinemaTag: ''
      };
    }
    if (h.n === 'Liễu Nguyệt') {
      const initSlots = [];
      if (tier >= 7 && d && d.savedPage) {
        initSlots.push({ ...d.savedPage, value: Math.round((d.savedPage.value || 40) * 0.6), inherited: true });
      }
      return {
        echoSlots: initSlots,
        recordMode: (d && d.recordMode) || 'auto',
        replayMode: (d && d.replayMode) || 'focus',
        duAm: d && d.selectedAn === 'mang_am' ? 1 : 0,
        phanChan: 0,
        nghichAm: '',
        releaseRound: -1,
        anchorRound: -1,
        chainTrap: tier >= 6 ? 'auto_shield' : '',
        chainTrapRound: -1,
        lastCinemaTag: ''
      };
    }
    if (h.n === 'Thạch Cương') {
      return {
        oathAlly: '',
        oathAlly2: '',
        oathRounds: 0,
        transferRoundAmt: 0,
        sonThe: 20,
        khiHuyet: 0,
        stance: (d && d.defaultStance) || 'bat_dong',
        stanceSwitchRound: -1,
        spendRound: -1,
        counterRound: -1,
        phapThanPressure: 0,
        phapThanForm: 'ho_son',
        phapThanPaused: false,
        tranVucPos: tier >= 4 ? 'son_mon' : '',
        predictAtk: 'aoe',
        sonBangCleared: 0,
        kiepAn: 0,
        finalLaw: (d && d.finalLaw) || 'son_ha_dong_ton',
        lastCinemaTag: ''
      };
    }
    if (h.n === 'Diệm Linh') {
      return {
        heat: 30,
        pressure: 15,
        mode: 'none', // 'tu' | 'tan' | 'none'
        freeOpRound: -1,
        lastReaction: '',
        fireDomain: tier >= 4 ? ((d && d.fireDomainPref) || 'xich_vuc') : '',
        domainSwapRound: -1,
        catalystAlly: '',
        kiepHoaActive: false,
        kiepHoaMode: '', // 'dan' | 'tan' | 'hoi'
        loSuy: 0,
        hoaNguyen: 0,
        hoaTuong: tier >= 10 ? 'thien' : '',
        lastCinemaTag: ''
      };
    }
    if (h.n === 'Tạ Vân Chi') {
      return {
        thienCo: 20,
        gates: (d && Array.isArray(d.gates)) ? d.gates.slice(0, 2) : ['thien', 'dia'],
        palaces: (d && Array.isArray(d.palaces)) ? d.palaces.slice(0, 3) : ['thien', 'dia', 'nhan'],
        tranVan: 0,
        resRound: -1,
        predFoeIdx: -1,
        predIntent: '',
        netLuu: 0,
        interveneRound: -1,
        branchArmed: tier >= 3 ? 'aoe' : '', // 'single' | 'aoe'
        branchRound: -1,
        anRewardRound: -10,
        kiepAn: 0,
        predHits: 0,
        lastCinemaTag: ''
      };
    }
    return { lastCinemaTag: '' };
  }

  function echoCapacity(h) {
    const t = tierOf(h);
    return t >= 3 ? 3 : t >= 2 ? 2 : 1;
  }

  function weakPointOf(f) {
    if (!f || f.hp <= 0) return null;
    if (f.primed || f.intent === 'charge') return { id: 'dong', name: 'Động Môn', cls: 'dong', counter: 'pha' };
    if (f.hp / Math.max(1, f.max) <= 0.45) return { id: 'tu', name: 'Tử Môn', cls: 'tu', counter: 'truy' };
    return { id: 'hu', name: 'Hư Môn', cls: 'hu', counter: 'pha' };
  }

  function heroByName(name) {
    if (!name || typeof S === 'undefined' || !S || !Array.isArray(S.party)) return null;
    return S.party.find(u => u && u.n === name && u.cur > 0) || null;
  }

  function partyHas(name) {
    return !!heroByName(name);
  }

  function isSolo() {
    return !!(typeof S !== 'undefined' && S && Array.isArray(S.party) && S.party.filter(x => x && x.cur > 0).length <= 1);
  }

  function setCinemaTag(h, text) {
    if (!h) return;
    const d = ensureDao(h);
    if (d && d.b) d.b.lastCinemaTag = String(text || '');
  }

  function toast(kicker, title, detail) {
    try {
      if (window.HHLv20 && typeof window.HHLv20.showToast === 'function') {
        window.HHLv20.showToast(kicker, title, detail);
        return;
      }
    } catch (e) {}
    if (typeof banner === 'function') banner(title);
  }

  /* --------------------------------------------------------------------------
   * 3. CORE COMBAT MECHANICS FOR ALL 5 HEROES
   * ------------------------------------------------------------------------*/

  // --- Helper: Liễu Nguyệt records an ally action into Bình Hồi Âm ---
  function recordEchoForLieu(type, value, sourceHero, actKind) {
    const lieu = heroByName('Liễu Nguyệt');
    if (!lieu || !C || C.over || C.inCombo) return;
    const d = ensureDao(lieu), b = d.b, tier = tierOf(lieu);
    if (b.phanChan >= 90) return; // Độ Kiếp: Phản Chấn ≥ 90 khóa ghi mới
    const effBase = actKind === 'ult' ? 0.20 : (type === 'sinh' || type === 'ho') ? 0.40 : 0.35;
    let eff = effBase + (b.duAm || 0) * 0.08;
    if (d.selectedAn === 'tinh_am' && (type === 'sinh' || type === 'ho')) eff += 0.10;
    if (d.selectedAn === 'chien_am' && type === 'chien') eff += 0.10;
    if (b.recordMode === 'sinh' && type === 'sinh') eff += 0.08;
    if (b.recordMode === 'chien' && type === 'chien') eff += 0.08;
    if (b.recordMode === 'ho' && type === 'ho') eff += 0.08;

    const storedVal = Math.max(12, Math.round(Math.max(1, value) * eff));
    const entry = {
      type,
      value: storedVal,
      sourceName: sourceHero ? sourceHero.n : 'Đồng đội',
      eff: Math.round(eff * 100)
    };
    const cap = echoCapacity(lieu);
    // Respect recording mode priority if slots are full
    if (b.echoSlots.length >= cap) {
      if (b.recordMode !== 'auto' && type !== b.recordMode && b.echoSlots.some(x => x.type === b.recordMode)) {
        return; // Don't overwrite prioritized type with non-priority echo
      }
      b.echoSlots.shift();
    }
    b.echoSlots.push(entry);
    if (b.duAm > 0) b.duAm = Math.max(0, b.duAm - 1);
    if (tier >= 7) d.savedPage = { type, value: storedVal, sourceName: entry.sourceName, eff: entry.eff };
  }

  // --- Helper: Release Liễu Nguyệt Echo (1 slot or Song Bình combine!) ---
  function releaseLieuEcho(combine = false) {
    const lieu = heroByName('Liễu Nguyệt');
    if (!lieu || !C || C.over) return false;
    const d = ensureDao(lieu), b = d.b, tier = tierOf(lieu);
    if (!b.echoSlots.length) {
      if (typeof msg === 'function') msg('Bình Hồi Âm đang trống. Hãy chờ đồng đội hành động để lưu âm.');
      return false;
    }
    if (b.releaseRound === C.round) {
      if (typeof msg === 'function') msg('Đã giải phóng Bình Hồi Âm trong vòng này (giới hạn 1 lần/vòng).');
      return false;
    }
    b.releaseRound = C.round;
    const main = b.echoSlots.shift();
    const sub = (combine && tier >= 2 && b.echoSlots.length) ? b.echoSlots.shift() : null;

    // Phản Chấn modifier at Độ Kiếp+
    let powerMult = 1;
    if (tier >= 8 && b.phanChan >= 30 && b.phanChan < 60) powerMult = 0.95;
    if (tier >= 8 && b.phanChan >= 60 && Math.random() < 0.35) {
      // Unstable mutation: shifts slightly
      powerMult = 1.08;
      if (typeof msg === 'function') msg('Hồi Âm Phản Chấn cao khiến âm sắc biến dị nhẹ!');
    }
    const spread = tier >= 4 && b.replayMode === 'spread';
    const val = Math.max(15, Math.round(main.value * powerMult));
    const subBonus = sub ? (d.selectedAn === 'mang_am' ? 1.15 : 1) : 0;

    let label = ECHO_META[main.type]?.n || 'Hồi Âm';
    if (sub) label += ' + ' + (ECHO_META[sub.type]?.n || 'Phụ Âm');
    setCinemaTag(lieu, `BÌNH HỒI ÂM · ${label.toUpperCase()}`);

    const foes = C.foes.filter(alive);
    const allies = S.party.filter(x => x && x.cur > 0);
    const lowAlly = allies.slice().sort((a, c) => a.cur / a.max - c.cur / c.max)[0] || lieu;

    if (main.type === 'chien') {
      const dmgVal = Math.round(val * (d.selectedAn === 'chien_am' ? 1.2 : 1));
      if (!foes.length) {
        // Thái Ất+ Hồi Âm Phân Nhánh: fallback to Phúc Âm
        if (typeof setTeamFormationBuff === 'function') setTeamFormationBuff({ turns: 2, damage: 0.14, guard: 0.06, spd: 6 });
        if (typeof msg === 'function') msg('Hồi Âm Phân Nhánh: không còn địch, Chiến Âm hóa thành Phúc Âm tăng Công đội hình!');
      } else if (spread) {
        const each = Math.max(10, Math.round(dmgVal * 0.62));
        foes.forEach(f => { dmgFoe(f, each, 'crit'); if (d.selectedAn === 'chien_am') f.weak = Math.max(f.weak || 0, 1); });
        if (typeof msg === 'function') msg(`Chiến Âm Phân Tán tái hiện công kích từ ${main.sourceName}, gây ${each} sát thương lên toàn địch!`);
      } else {
        const target = foes.slice().sort((a, c) => a.hp / a.max - c.hp / c.max)[0];
        dmgFoe(target, dmgVal, 'crit');
        if (d.selectedAn === 'chien_am') target.weak = Math.max(target.weak || 0, 1);
        if (typeof msg === 'function') msg(`Chiến Âm tái hiện công kích từ ${main.sourceName}, đánh ${dmgVal} sát thương vào ${target.n}!`);
      }
      if (sub && sub.type === 'sinh') {
        const hAmt = Math.max(10, Math.round(dmgVal * 0.18 * subBonus));
        lowAlly.cur = Math.min(lowAlly.max, lowAlly.cur + hAmt);
        pop('h', S.party.indexOf(lowAlly), '+' + hAmt, 'heal');
        msg(`Song Bình Hợp Âm (Chiến+Sinh): chuyển hóa sát thương hồi ${hAmt} HP cho ${lowAlly.n}.`);
      } else if (sub && sub.type === 'ho') {
        const sh = Math.max(12, Math.round((sub.value + dmgVal * 0.2) * subBonus));
        initCult(lowAlly).shield += sh;
        pop('h', S.party.indexOf(lowAlly), '+' + sh, 'heal');
        msg(`Song Bình Hợp Âm (Chiến+Hộ): cấp ${sh} Linh Thuẫn cho ${lowAlly.n}.`);
      } else if (sub && sub.type === 'phuc') {
        if (typeof setTeamFormationBuff === 'function') setTeamFormationBuff({ turns: 2, damage: 0.15, guard: 0.06, spd: 6 });
        msg('Song Bình Hợp Âm (Chiến+Phúc): tăng sát thương đồng đội lượt kế!');
      }
    } else if (main.type === 'sinh') {
      if (spread) {
        const each = Math.max(10, Math.round(val * 0.65));
        allies.forEach(a => { a.cur = Math.min(a.max, a.cur + each); pop('h', S.party.indexOf(a), '+' + each, 'heal'); });
        msg(`Sinh Âm Phân Tán hồi ${each} HP cho toàn đội!`);
      } else {
        lowAlly.cur = Math.min(lowAlly.max, lowAlly.cur + val);
        pop('h', S.party.indexOf(lowAlly), '+' + val, 'heal');
        msg(`Sinh Âm tái hiện chữa trị, hồi ${val} HP cho ${lowAlly.n}!`);
      }
      if (sub && sub.type === 'ho') {
        const sh = Math.max(12, Math.round(val * 0.30 * subBonus));
        initCult(lowAlly).shield += sh;
        msg(`Song Bình Hợp Âm (Sinh+Hộ): tạo thêm ${sh} Linh Thuẫn cho ${lowAlly.n}.`);
      } else if (sub && sub.type === 'chien' && foes.length) {
        const extra = Math.max(10, Math.round(sub.value * 0.75 * subBonus));
        dmgFoe(foes[0], extra, 'crit');
        msg(`Song Bình Hợp Âm (Sinh+Chiến): phản xạ thủy kiếm gây ${extra} sát thương.`);
      }
      if (tier >= 8) b.phanChan = Math.max(0, b.phanChan - (d.selectedAn === 'tinh_am' ? 20 : 15));
    } else if (main.type === 'ho') {
      if (spread) {
        const each = Math.max(10, Math.round(val * 0.6));
        allies.forEach(a => { initCult(a).shield += each; pop('h', S.party.indexOf(a), '+' + each, 'heal'); });
        msg(`Hộ Âm Diện Rộng cấp ${each} Linh Thuẫn cho toàn đội!`);
      } else {
        initCult(lowAlly).shield += val;
        pop('h', S.party.indexOf(lowAlly), '+' + val, 'heal');
        msg(`Hộ Âm tái tạo ${val} Linh Thuẫn bảo vệ ${lowAlly.n}!`);
      }
      if (sub && sub.type === 'sinh') {
        const hAmt = Math.max(10, Math.round(sub.value * 0.7 * subBonus));
        lowAlly.cur = Math.min(lowAlly.max, lowAlly.cur + hAmt);
        msg(`Song Bình Hợp Âm (Hộ+Sinh): hồi thêm ${hAmt} HP cho ${lowAlly.n}.`);
      }
    } else {
      // Phúc Âm
      if (typeof setTeamFormationBuff === 'function') setTeamFormationBuff({ turns: 2, damage: 0.16, guard: 0.10, spd: 8 });
      msg('Phúc Âm tái hiện linh vận: tăng Công, Phòng và Tốc toàn đội!');
      if (sub && sub.type === 'chien' && foes.length) {
        const extra = Math.max(12, Math.round(sub.value * 0.85 * subBonus));
        dmgFoe(foes[0], extra, 'crit');
        msg(`Song Bình Hợp Âm (Phúc+Chiến): đánh kèm ${extra} sát thương.`);
      }
    }

    // Kim Tiên+ Vạn Tượng Chuyển Tướng: recipient role micro-bonus
    if (tier >= 10) {
      const han = heroByName('Hàn Phong');
      const van = heroByName('Tạ Vân Chi');
      if (han) { const hb = ensureDao(han).b; hb.kiemTan = Math.min(3, (hb.kiemTan || 0) + 1); }
      if (van) { const vb = ensureDao(van).b; vb.thienCo = Math.min(100, (vb.thienCo || 0) + 8); }
    }

    // Dư Âm & Phản Chấn
    b.duAm = Math.min(2, (b.duAm || 0) + 1);
    if (tier >= 8 && main.type !== 'sinh') b.phanChan = Math.min(100, (b.phanChan || 0) + (sub ? 22 : 14));
    if (typeof banner === 'function') banner(`THỦY NGUYỆT HỒI ÂM · ${label.toUpperCase()}`);
    if (typeof sfx === 'function') sfx(main.type === 'chien' ? 'skill' : 'heal');
    if (typeof paint === 'function') paint();
    return true;
  }

  // --- Helper: Tạ Vân Chi Trận Văn & Cộng Minh ---
  function gainVanTranVan(reason) {
    const van = heroByName('Tạ Vân Chi');
    if (!van || !C || C.over || C.inCombo) return;
    const d = ensureDao(van), b = d.b;
    const mult = d.selectedAn === 'cuu_cung' ? 1 : 1;
    b.tranVan = Math.min(3, (b.tranVan || 0) + mult);
    b.thienCo = Math.min(100, (b.thienCo || 0) + 5);
    if (b.tranVan >= 3 && b.resRound !== C.round) {
      b.tranVan = 0;
      b.resRound = C.round;
      const foes = C.foes.filter(alive);
      if (foes.length) {
        const dmg = Math.max(12, Math.round(van.atk * (0.42 + tierOf(van) * 0.04)));
        foes.forEach(f => dmgFoe(f, dmg, 'crit'));
        if (typeof banner === 'function') banner('CỬU CUNG CỘNG MINH · TRẬN VĂN KHAI');
        if (typeof msg === 'function') msg(`Trận Văn viên mãn (${reason}): Cửu Cung giáng ${dmg} trận quang lên toàn địch và hồi +10 Thiên Cơ!`);
        b.thienCo = Math.min(100, b.thienCo + 10);
        if (tierOf(van) >= 3 && C.sp < 5) C.sp++;
        if (typeof sfx === 'function') sfx('skill');
      }
    }
  }

  // --- Helper: Thạch Cương gain Sơn Thế ONLY when preventing loss ---
  function gainSonThe(tank, amount, why, preventedDmg = 0) {
    if (!tank || tank.cur <= 0) return;
    const d = ensureDao(tank), b = d.b, tier = tierOf(tank);
    const bonus = (d.selectedAn === 'bat_dong' && b.stance === 'bat_dong') ? 4 : 0;
    b.sonThe = Math.min(100, (b.sonThe || 0) + amount + bonus);
    if (tier >= 2 && preventedDmg > 0) {
      b.khiHuyet = Math.min(200, (b.khiHuyet || 0) + Math.round(preventedDmg * 0.55));
    }
    if (tier >= 3 && preventedDmg > 0 && !b.phapThanPaused) {
      const cap = Math.max(40, Math.round(tank.max * 0.25));
      b.phapThanPressure = Math.min(cap, (b.phapThanPressure || 0) + Math.round(preventedDmg * 0.45));
      const pct = b.phapThanPressure / cap;
      if (tier >= 8 && pct >= 0.80) {
        if (typeof msg === 'function') msg('⚠ Pháp Thân đạt ngưỡng SƠN BĂNG (>80% Áp Lực)! Hãy xả Áp Lực bằng Phản Chấn / Ngưng Thuẫn.');
      }
    }
    if (why && amount >= 10 && typeof msg === 'function') {
      msg(`${tank.n} ${why}: +${amount + bonus} Sơn Thế (${b.sonThe}/100)${tier >= 2 && preventedDmg > 0 ? ` · Khí Huyết ${b.khiHuyet}` : ''}.`);
    }
  }

  /* --------------------------------------------------------------------------
   * 4. FREE-ACTION / TACTICAL HANDLERS (CALLED FROM BATTLE DAO PANEL)
   * ------------------------------------------------------------------------*/
  function hanSelectForm(h, form) {
    const d = ensureDao(h), b = d.b;
    const slot = b.swords.find(s => s.form === form && s.ready);
    if (!slot && b.swords.some(s => s.ready)) {
      if (typeof msg === 'function') msg(`Thanh ${SWORD_META[form].n} đã xuất ra, hãy chọn thanh kiếm còn sẵn sàng.`);
      return;
    }
    b.activeForm = form;
    setCinemaTag(h, `${SWORD_META[form].n.toUpperCase()} · KIẾM THỨC SẴN SÀNG`);
    if (typeof sfx === 'function') sfx('tick');
    if (typeof paint === 'function') paint();
  }

  function hanSetNguKiem(h) {
    const d = ensureDao(h), b = d.b;
    if (tierOf(h) < 3) return;
    if (b.nguKiem) {
      b.nguKiem = '';
      msg('Thu hồi trạng thái Ngự Kiếm.');
    } else {
      b.nguKiem = b.activeForm || 'ho';
      msg(`Đặt ${SWORD_META[b.nguKiem].n} vào trạng thái Ngự Kiếm (tự phản ứng 1 lần/vòng).`);
    }
    if (typeof sfx === 'function') sfx('tick');
    paint();
  }

  function hanFuseKiemTan(h, mode) {
    const d = ensureDao(h), b = d.b;
    if (tierOf(h) < 7 || (b.kiemTan || 0) < 3) return;
    b.kiemTan = 0;
    if (mode === 'restore') {
      b.swords.forEach(s => { s.ready = true; });
      banner('VẠN KIẾM QUY VỊ · PHỤC KIẾM');
      msg('Hợp 3 Kiếm Tàn: triệu hồi lại toàn bộ 3 thanh Kiếm Thức!');
    } else {
      const foes = C.foes.filter(alive);
      if (foes.length) {
        const target = foes.slice().sort((a, c) => a.hp - c.hp)[0];
        const dmg = Math.max(20, Math.round(h.atk * 1.45));
        dmgFoe(target, dmg, 'crit');
        banner('VẠN KIẾM QUY VỊ · KIẾM TÀN HỢP KÍCH');
        msg(`Hợp 3 Kiếm Tàn thành nhất kiếm xuyên tâm, gây ${dmg} sát thương lên ${target.n}!`);
      }
    }
    if (typeof sfx === 'function') sfx('skill');
    paint();
  }

  function tankSwitchStance(h, stance) {
    const d = ensureDao(h), b = d.b;
    if (tierOf(h) < 1) return;
    if (b.stance === stance) return;
    if (b.stanceSwitchRound === C.round) {
      msg('Mỗi lượt chỉ Chuyển Thế một lần.');
      return;
    }
    if ((b.sonThe || 0) < 10) {
      msg('Cần 10 Sơn Thế để Chuyển Thế.');
      return;
    }
    b.sonThe -= 10;
    b.stance = stance;
    b.stanceSwitchRound = C.round;
    setCinemaTag(h, STANCE_META[stance].n.toUpperCase());
    banner(`CHUYỂN THẾ · ${STANCE_META[stance].n.toUpperCase()}`);
    msg(`${h.n} tiêu 10 Sơn Thế chuyển sang ${STANCE_META[stance].n}: ${STANCE_META[stance].desc}.`);
    if (typeof sfx === 'function') sfx('tick');
    paint();
  }

  function tankSpendSonThe(h, kind) {
    const d = ensureDao(h), b = d.b;
    if (b.spendRound === C.round) {
      msg('Đã vận dụng Sơn Thế trong vòng này.');
      return;
    }
    const cost = kind === 'tran' ? 25 : kind === 'phan' ? 30 : 35;
    if ((b.sonThe || 0) < cost) {
      msg(`Cần ${cost} Sơn Thế (hiện có ${b.sonThe}).`);
      return;
    }
    b.sonThe -= cost;
    b.spendRound = C.round;
    if (kind === 'tran') {
      const target = heroByName(b.oathAlly) || h;
      const sh = Math.round(h.max * 0.12);
      initCult(target).shield += sh;
      pop('h', S.party.indexOf(target), '+' + sh, 'heal');
      banner('TRẤN SƠN · NGƯNG THUẪN');
      msg(`${h.n} dùng 25 Sơn Thế tạo ${sh} Linh Thuẫn cho ${target.n}!`);
      setCinemaTag(h, 'TRẤN SƠN NGƯNG THUẪN');
      sfx('heal');
    } else if (kind === 'phan') {
      const foes = C.foes.filter(alive);
      if (foes.length) {
        const dmg = Math.round(h.def * 1.3 + h.atk * 0.55);
        foes.forEach(f => dmgFoe(f, Math.round(dmg * 0.65), 'crit'));
        banner('PHẢN SƠN · ĐỊA CHẤN');
        msg(`${h.n} dùng 30 Sơn Thế chấn sóng phản kích toàn địch!`);
        setCinemaTag(h, 'PHẢN SƠN CHẤN KÍCH');
        sfx('brk');
      }
    } else {
      const target = C.foes.filter(alive).sort((a, c) => (c.primed ? 1 : 0) - (a.primed ? 1 : 0) || c.hp - a.hp)[0];
      if (target) {
        const dmg = Math.round(h.atk * (d.selectedAn === 'khai_son' ? 1.15 : 0.95));
        dmgFoe(target, dmg, 'crit');
        target.tough = Math.max(0, (target.tough || 1) - 1);
        if (target.primed || target.intent === 'charge') {
          target.primed = false; target.intent = 'staggered'; target.stun = true;
          msg(`Khai Sơn phá tan thế tụ lực của ${target.n}!`);
        } else {
          msg(`${h.n} dùng 35 Sơn Thế thi triển Khai Sơn đánh vỡ thế ${target.n} (${dmg} ST)!`);
        }
        banner('KHAI SƠN · PHÁ THẾ');
        setCinemaTag(h, 'KHAI SƠN PHÁ THẾ');
        sfx('brk');
      }
    }
    paint();
  }

  function tankSpendKhiHuyet(h, kind) {
    const d = ensureDao(h), b = d.b, tier = tierOf(h);
    if (tier < 2) return;
    const cost = kind === 'thuan' ? 30 : kind === 'phan' ? (d.selectedAn === 'phan_chan' ? 35 : 40) : 50;
    if ((b.khiHuyet || 0) < cost) {
      msg(`Cần ${cost} Khí Huyết (hiện có ${b.khiHuyet}).`);
      return;
    }
    b.khiHuyet -= cost;
    // Also relieves Sơn Băng pressure!
    const cap = Math.max(40, Math.round(h.max * 0.25));
    const wasSonBang = tier >= 8 && b.phapThanPressure / cap >= 0.80;
    const pressureBonus = b.phapThanPressure || 0;
    b.phapThanPressure = Math.round(b.phapThanPressure * 0.35);
    if (wasSonBang) {
      b.sonBangCleared = (b.sonBangCleared || 0) + 1;
      if (b.sonBangCleared >= 3 && !b.kiepAn) {
        b.kiepAn = 1;
        banner('VƯỢT KIẾP · KIẾP ẤN TRẤN NHẠC');
        msg('Xử lý Sơn Băng đúng cách 3 lần: nhận Kiếp Ấn Trấn Nhạc!');
      }
    }

    if (kind === 'thuan') {
      const sh = Math.round(h.max * 0.12 + pressureBonus * 0.45);
      initCult(h).shield += sh;
      pop('h', S.party.indexOf(h), '+' + sh, 'heal');
      banner('KHÍ HUYẾT · NGƯNG THUẪN');
      msg(`Chuyển hóa Khí Huyết thành ${sh} Linh Thuẫn!`);
      sfx('heal');
    } else if (kind === 'phan') {
      const target = C.foes.filter(alive).sort((a, c) => c.atk - a.atk)[0];
      if (target) {
        const dmg = Math.max(25, Math.round(cost * 1.45 + pressureBonus * 0.8));
        dmgFoe(target, dmg, 'crit');
        banner('KHÍ HUYẾT · PHẢN CHẤN');
        msg(`Trả ngược ${dmg} sát thương hấp thụ thẳng vào ${target.n}!`);
        sfx('brk');
      }
    } else {
      const target = C.foes.filter(alive).sort((a, c) => c.def - a.def)[0];
      if (target) {
        const dmg = Math.max(30, Math.round(h.atk * 1.35 + pressureBonus * 0.6));
        dmgFoe(target, dmg, 'crit');
        target.vuln = Math.max(target.vuln || 0, 2);
        banner('KHÍ HUYẾT · PHÁ THẾ');
        msg(`Phá Thế xuyên 20% Phòng ngự, gây ${dmg} sát thương và làm ${target.n} Lộ sơ hở!`);
        sfx('crit');
      }
    }
    paint();
  }

  function tankToggleOath(h) {
    const d = ensureDao(h), b = d.b;
    const others = S.party.filter(x => x && x.cur > 0 && x !== h);
    if (!others.length) {
      b.oathAlly = h.n;
      b.oathRounds = 2;
      msg(`${h.n} lập Tự Thề Hộ Tâm (2 vòng): giảm 12% sát thương và tích Sơn Thế khi đỡ đòn.`);
      sfx('tick');
      paint();
      return;
    }
    const idx = others.findIndex(x => x.n === b.oathAlly);
    const next = others[(idx + 1) % others.length];
    b.oathAlly = next.n;
    b.oathRounds = 2;
    banner(`LỜI THỀ MỞ · HỘ ${next.n.toUpperCase()}`);
    msg(`${h.n} lập Lời Thề Mở bảo hộ ${next.n} trong 2 vòng (gánh 20% ST đơn / 10% ST diện rộng).`);
    sfx('tick');
    paint();
  }

  function diemOperateFurnace(h, op) {
    const d = ensureDao(h), b = d.b, tier = tierOf(h);
    if (b.loSuy > 0) {
      msg('Tâm Lô đang Lô Suy (hồi phục 1 lượt sau Kiếp Hỏa), tạm không thể điều lô.');
      return;
    }
    if (b.freeOpRound === C.round && op !== 'kiep_hoa') {
      msg('Đã điều tiết Tâm Lô trong vòng này (mỗi vòng 1 thao tác điều lô).');
      return;
    }
    if (op === 'tu') {
      b.freeOpRound = C.round;
      b.mode = 'tu';
      if (tier >= 1) {
        b.heat = Math.max(0, b.heat - 10);
        b.pressure = Math.min(100, b.pressure + 20 + (d.selectedAn === 'tu_hoa' ? 4 : 0));
      } else {
        b.heat = Math.min(100, b.heat + 10);
        b.pressure = Math.min(100, b.pressure + 12 + (d.selectedAn === 'tu_hoa' ? 4 : 0));
      }
      setCinemaTag(h, `TỤ HỎA NÉN LÔ · ÁP SUẤT ${b.pressure}%`);
      msg(`Tụ Hỏa: Nhiệt ${b.heat}/100 · Áp suất ${b.pressure}/100. Pháp thuật kế tiếp xuyên thêm 10% Phòng ngự!`);
      sfx('skill');
    } else if (op === 'tan') {
      b.freeOpRound = C.round;
      b.mode = 'tan';
      b.pressure = Math.max(0, b.pressure - 15);
      setCinemaTag(h, `TÁN HỎA VIÊM HẢI · NHIỆT ${b.heat}%`);
      msg(`Tán Hỏa: giảm 15 Áp suất (còn ${b.pressure}), pháp thuật kế tiếp lan Hỏa Ấn & 40% sát thương!`);
      sfx('skill');
    } else if (op === 'nen') {
      if (b.heat < 10) { msg('Cần ít nhất 10 Nhiệt lượng để Nén Lô.'); return; }
      b.freeOpRound = C.round;
      b.heat = Math.max(0, b.heat - 10);
      b.pressure = Math.min(100, b.pressure + 20);
      setCinemaTag(h, `NÉN LÔ TỤ ÁP · ${b.pressure}%`);
      msg(`Nén Lô: -10 Nhiệt (${b.heat}) → +20 Áp suất (${b.pressure})!`);
      sfx('tick');
    } else if (op === 'react') {
      const marked = C.foes.filter(f => alive(f) && (f.fireMark || 0) > 0);
      if (!marked.length) { msg('Chưa có kẻ địch nào mang Hỏa Ấn để kích phản ứng.'); return; }
      b.freeOpRound = C.round;
      triggerDiemReaction(h, marked);
    } else if (op === 'kiep_hoa') {
      if (tier < 8 || b.heat < 95 || b.pressure < 75) return;
      b.kiepHoaActive = true;
      b.kiepHoaMode = b.kiepHoaMode || 'dan';
      banner('CỬU KIẾP HỎA LÔ · KHAI KIẾP HỎA!');
      msg(`${h.n} chủ động khai Kiếp Hỏa! Kỹ năng/Tuyệt kỹ kế tiếp hóa thành phiên bản Kiếp Hỏa cực mạnh (sau đó Lô Suy 1 lượt).`);
      setCinemaTag(h, 'CỬU KIẾP HỎA LÔ · KIẾP HỎA BÙNG PHÁT');
      sfx('ult');
    }
    paint();
  }

  function triggerDiemReaction(h, markedFoes) {
    const d = ensureDao(h), b = d.b, tier = tierOf(h);
    const totalMarks = markedFoes.reduce((s, f) => s + (f.fireMark || 0), 0);
    // Choose reaction based on Heat & Pressure (Tam Muội Phản Ứng)
    if (b.pressure >= 50) {
      // BẠO VIÊM (High pressure explosion)
      const twoStage = tier >= 2 && b.lastReaction === 'thieu_mach';
      const anBonus = d.selectedAn === 'tu_hoa' ? 1.18 : 1;
      const modeBonus = b.mode === 'tu' ? 1.18 : 1;
      markedFoes.forEach(f => {
        const m = f.fireMark || 1;
        f.fireMark = 0;
        const dmg = Math.max(18, Math.round(h.atk * (0.42 + 0.24 * m) * (1 + b.pressure / 220) * (twoStage ? 1.35 : 1) * anBonus * modeBonus));
        dmgFoe(f, dmg, 'crit');
      });
      b.pressure = Math.max(0, b.pressure - 25);
      b.heat = Math.max(0, b.heat - 15);
      b.lastReaction = 'bao_viem';
      if (tier >= 9) b.hoaNguyen = Math.min(3, (b.hoaNguyen || 0) + 1);
      banner(twoStage ? 'HAI GIAI ĐOẠN · THIÊU MẠCH → BẠO VIÊM!' : 'TAM MUỘI · BẠO VIÊM KÍCH NỔ');
      msg(`Bạo Viêm kích nổ ${totalMarks} tầng Hỏa Ấn với Áp suất cao${twoStage ? ' (Chuỗi 2 giai đoạn +35% ST!)' : ''}!`);
      setCinemaTag(h, twoStage ? 'THIÊU MẠCH → BẠO VIÊM' : 'TAM MUỘI · BẠO VIÊM');
      sfx('brk');
    } else if (b.heat >= 40 && b.pressure >= 25) {
      // THIÊU MẠCH (Stable heat deep burn)
      const dur = d.selectedAn === 'tan_hoa' ? 4 : 3;
      markedFoes.forEach(f => {
        const m = f.fireMark || 1;
        f.burn = Math.max(f.burn || 0, dur);
        f.vuln = Math.max(f.vuln || 0, 2);
        const tick = Math.max(12, Math.round(h.atk * (0.28 + 0.12 * m)));
        dmgFoe(f, tick, '');
      });
      b.heat = Math.max(0, b.heat - 12);
      b.lastReaction = 'thieu_mach';
      banner('TAM MUỘI · THIÊU MẠCH');
      msg(`Thiêu Mạch thiêu đốt ${markedFoes.length} kẻ địch (${dur} lượt) và làm lộ sơ hở! Dùng Bạo Viêm kế tiếp để kích nổ +35%!`);
      setCinemaTag(h, 'TAM MUỘI · THIÊU MẠCH');
      sfx('skill');
    } else {
      // HỒI LÔ (Low pressure absorb & restore)
      markedFoes.forEach(f => { f.fireMark = Math.max(0, (f.fireMark || 0) - 1); });
      b.heat = Math.min(100, b.heat + 18 + totalMarks * 4);
      h.en = Math.min(100, (h.en || 0) + 15);
      const sh = Math.round(h.max * (d.selectedAn === 'hoi_lo' ? 0.16 : 0.10));
      initCult(h).shield += sh;
      pop('h', S.party.indexOf(h), '+' + sh, 'heal');
      b.lastReaction = 'hoi_lo';
      banner('TAM MUỘI · HỒI LÔ DƯỠNG ĐAN');
      msg(`Hồi Lô hấp thụ Hỏa Ấn: +${18 + totalMarks * 4} Nhiệt, +15 Linh lực và +${sh} Linh Thuẫn!`);
      setCinemaTag(h, 'TAM MUỘI · HỒI LÔ');
      sfx('heal');
    }
  }

  function vanPredictFoe(h) {
    const d = ensureDao(h), b = d.b;
    if (tierOf(h) < 1) return;
    const foes = C.foes.map((f, idx) => ({ f, idx })).filter(x => alive(x.f));
    if (!foes.length) return;
    // Cycle to next alive foe (prioritizing charging / boss first)
    const curPos = foes.findIndex(x => x.idx === b.predFoeIdx);
    const pick = curPos < 0
      ? (foes.find(x => x.f.intent === 'charge' || x.f.boss) || foes[0])
      : foes[(curPos + 1) % foes.length];
    b.predFoeIdx = pick.idx;
    b.predIntent = pick.f.intent || 'strike';
    const intentLabel = pick.f.intent === 'charge' ? 'Tụ lực' : pick.f.intent === 'aoe' ? 'Diện rộng' : pick.f.intent === 'sweep' ? 'Đòn quét' : pick.f.intent === 'support' ? 'Hồi máu' : pick.f.intent === 'ward' ? 'Dựng khiên' : 'Công kích';
    msg(`Thiên Đồ Dự Nét: đánh dấu ${pick.f.n} (${intentLabel}). Dự đoán đúng nhận +${d.selectedAn === 'thien_do' ? 12 : 8} Thiên Cơ & Trận Văn!`);
    setCinemaTag(h, `THIÊN ĐỒ DỰ NÉT · ${pick.f.n.toUpperCase()}`);
    sfx('tick');
    paint();
  }

  function vanIntervene(h, kind) {
    const d = ensureDao(h), b = d.b, tier = tierOf(h);
    if (tier < 2) return;
    if (b.interveneRound === C.round) {
      msg('Đã dùng Thiên Cơ Can Thiệp trong vòng này (1 lần/vòng).');
      return;
    }
    const baseCost = kind === 'doi' ? 25 : kind === 'chuyen' ? 30 : 40;
    const discount = (b.netLuu || 0) * 5 + (d.selectedAn === 'thien_do' ? 4 : 0) + (tier >= 4 && b.palaces.includes('hu') ? 5 : 0);
    const cost = b.kiepAn > 0 ? 0 : Math.max(10, baseCost - discount);
    if ((b.thienCo || 0) < cost) {
      msg(`Cần ${cost} Thiên Cơ (hiện có ${b.thienCo}).`);
      return;
    }
    const foes = C.foes.filter(alive);
    if (!foes.length) return;
    const target = (b.predFoeIdx >= 0 && alive(C.foes[b.predFoeIdx]))
      ? C.foes[b.predFoeIdx]
      : foes.slice().sort((a, c) => (c.primed || c.intent === 'charge' || c.intent === 'aoe' ? 1 : 0) - (a.primed || a.intent === 'charge' || a.intent === 'aoe' ? 1 : 0) || c.spd - a.spd)[0];

    if (b.kiepAn > 0 && cost === 0) {
      b.kiepAn--;
      msg('Tiêu thụ Thiên Cơ Kiếp Ấn: Can Thiệp miễn phí Thiên Cơ!');
    } else {
      b.thienCo -= cost;
    }
    b.interveneRound = C.round;
    b.netLuu = Math.min(3, (b.netLuu || 0) + 1);

    if (kind === 'doi') {
      // Dời Nét: delay enemy in turn queue + tough -1
      const at = C.q.indexOf(target);
      if (at > C.qi) { C.q.splice(at, 1); C.q.push(target); }
      target.tough = Math.max(0, (target.tough || 1) - 1);
      if (target.tough === 0) { target.stun = true; target.tough = target.maxT; }
      banner('THIÊN CƠ CAN THIỆP · DỜI NÉT');
      msg(`Dời Nét đẩy lùi ${target.n} xuống cuối vòng hành động và phá 1 tầng Thế (Nét Lưu ${b.netLuu}/3)!`);
      setCinemaTag(h, 'THIÊN CƠ · DỜI NÉT ĐẨY LƯỢT');
    } else if (kind === 'chuyen') {
      // Chuyển Nét: redirect single target onto Tank (or highest DEF ally) + -25% dmg
      const bestDef = heroByName('Thạch Cương') || S.party.filter(x => x && x.cur > 0).sort((a, c) => c.def - a.def)[0];
      target.intentTarget = bestDef;
      target._v22ChuyenNet = C.round;
      banner('THIÊN CƠ CAN THIỆP · CHUYỂN NÉT');
      msg(`Chuyển Nét dẫn hướng đòn đánh của ${target.n} sang ${bestDef.n} và giảm 25% sát thương!`);
      setCinemaTag(h, `THIÊN CƠ · CHUYỂN NÉT → ${bestDef.n.toUpperCase()}`);
    } else {
      // Tách Nét: disperse AoE -35% dmg
      target._v22TachNet = C.round;
      target.weak = Math.max(target.weak || 0, 1);
      banner('THIÊN CƠ CAN THIỆP · TÁCH NÉT');
      msg(`Tách Nét phân tán công kích diện rộng của ${target.n} (-35% sát thương toàn đội)!`);
      setCinemaTag(h, 'THIÊN CƠ · TÁCH NÉT PHÂN TÁN');
    }

    if (d.selectedAn === 'thien_co' && C.round - (b.anRewardRound || -10) >= 2) {
      b.anRewardRound = C.round;
      S.party.filter(x => x && x.cur > 0).forEach(x => { initCult(x).shield += Math.round(x.max * 0.06); });
      if (C.sp < 5) C.sp++;
      msg('Đạo Ấn Định Mệnh: toàn đội nhận 6% Linh Thuẫn và +1 Điểm Đạo Thuật!');
    }
    sfx('skill');
    renderTurns();
    paint();
  }

  function vanCycleGates(h) {
    const d = ensureDao(h), b = d.b;
    const combos = [['thien', 'dia'], ['thien', 'nhan'], ['dia', 'nhan']];
    const key = b.gates.slice().sort().join('|');
    const idx = combos.findIndex(c => c.slice().sort().join('|') === key);
    const next = combos[(idx + 1) % combos.length];
    b.gates = next.slice();
    d.gates = next.slice();
    msg(`Đổi Trận Môn sang: ${next.map(g => GATE_META[g].n).join(' + ')}.`);
    setCinemaTag(h, `CỬU CUNG · ${next.map(g => GATE_META[g].short.toUpperCase()).join(' + ')}`);
    sfx('tick');
    paint();
  }

  /* --------------------------------------------------------------------------
   * 5. QUICK TACTICAL DRAWER MODAL (FOR ADVANCED REALM MECHANICS)
   * ------------------------------------------------------------------------*/
  function openDaoTacticalSheet(h) {
    if (!h || !C || C.over || typeof openPanel !== 'function') return;
    const d = ensureDao(h), b = d.b, tier = tierOf(h), rTier = realmTierOf(h), path = DAO_PATHS[h.n];
    if (!path) return;
    const realmInfo = path.realms[tier] || path.realms[0];
    const phaseTag = EVO_UNLOCK_MAP[tier]?.shortPhase || 'Sơ kỳ';
    const nodes = [];
    nodes.push(P_('p', `${path.title} · ${REALM_NAMES[rTier]} (${phaseTag} · ${realmInfo.name}) — Thao tác Đạo Pháp không tiêu hao lượt chiến đấu.`, 'sm'));

    const grid = P_('div', undefined, 'v22-tac-grid');

    if (h.n === 'Hàn Phong') {
      // Kiếm Thức Khắc Ấn & Kiếm Phổ
      const box1 = P_('div', undefined, 'v22-tac-box');
      box1.innerHTML = `<h4>⚔ Ba Thanh Kiếm Thức & Liên Hoàn</h4><div class="sm">Chuỗi (Trúc Cơ Trung kỳ+): <b>Truy→Phá</b> (Trảm Hư +10% xuyên giáp) · <b>Phá→Truy</b> (Phá Mệnh +30% ST) · <b>Hộ→Truy</b> (Thủ Phản).<br>Kiếm vừa dùng: <b>${b.lastForm ? SWORD_META[b.lastForm].n : 'Chưa có'}</b> · Kiếm Tàn: <b>${b.kiemTan || 0}/3</b>${tier >= 8 ? ` · Kiếp Ấn: <b>${b.kiepAn || 0}/1</b>` : ''}</div>`;
      const row1 = P_('div', undefined, 'v22-tac-row');
      ['truy', 'pha', 'ho'].forEach(f => {
        const btn = BTN(SWORD_META[f].n, () => { hanSelectForm(h, f); closePanel(); });
        btn.className = 'v22-act-btn' + (b.activeForm === f ? ' active' : '');
        row1.appendChild(btn);
      });
      if (tier >= 3) {
        row1.appendChild(BTN(b.nguKiem ? `Thu Ngự Kiếm (${SWORD_META[b.nguKiem].short})` : 'Đặt Ngự Kiếm', () => { hanSetNguKiem(h); closePanel(); }));
      }
      if (tier >= 7 && b.kiemTan >= 3) {
        row1.appendChild(BTN('Hợp 3 Kiếm Tàn · Phục Kiếm', () => { hanFuseKiemTan(h, 'restore'); closePanel(); }));
        row1.appendChild(BTN('Hợp 3 Kiếm Tàn · Kiếm Kích', () => { hanFuseKiemTan(h, 'strike'); closePanel(); }));
      }
      box1.appendChild(row1);
      grid.appendChild(box1);

      if (tier >= 5) {
        const box2 = P_('div', undefined, 'v22-tac-box');
        box2.innerHTML = `<h4>✦ Kiếm Vực (Nguyên Anh Sơ kỳ+) & Hợp Kiếm (Nguyên Anh Trung kỳ+)</h4><div class="sm">Quy tắc Kiếm Vực đang mở: <b>${b.swordDomain ? SWORD_META[b.swordDomain].n : 'Chưa mở'}</b>${tier >= 6 ? ` · Đồng đội Hợp Kiếm: <b>${b.hopKiemAlly || 'Chưa chọn'}</b> (${b.hopKiemRounds || 0} vòng)` : ''}</div>`;
        const row2 = P_('div', undefined, 'v22-tac-row');
        ['truy', 'pha', 'ho'].forEach(r => {
          const bt = BTN('Vực ' + SWORD_META[r].short, () => { b.swordDomain = r; msg(`Kiếm Vực đổi sang quy tắc ${SWORD_META[r].n}!`); closePanel(); paint(); });
          bt.className = 'v22-act-btn' + (b.swordDomain === r ? ' active' : '');
          row2.appendChild(bt);
        });
        if (tier >= 6) {
          S.party.filter(x => x && x.cur > 0 && x !== h).forEach(ally => {
            const bt = BTN('Hợp Kiếm · ' + ally.n, () => { b.hopKiemAlly = ally.n; b.hopKiemRounds = 2; msg(`Nhân Kiếm Hợp Nhất cùng ${ally.n} (2 vòng)!`); closePanel(); paint(); });
            bt.className = 'v22-act-btn' + (b.hopKiemAlly === ally.n ? ' active' : '');
            row2.appendChild(bt);
          });
        }
        box2.appendChild(row2);
        grid.appendChild(box2);
      }
    } else if (h.n === 'Liễu Nguyệt') {
      const box1 = P_('div', undefined, 'v22-tac-box');
      const slotTxt = b.echoSlots.length
        ? b.echoSlots.map((e, i) => `${i + 1}. ${ECHO_META[e.type]?.n} (${e.value} · từ ${e.sourceName})`).join(' · ')
        : 'Bình đang trống';
      box1.innerHTML = `<h4>🌙 Bình Hồi Âm (${b.echoSlots.length}/${echoCapacity(h)}) · Dư Âm ${b.duAm}/2</h4><div class="sm">${slotTxt}${tier >= 8 ? `<br>Phản Chấn: <b>${b.phanChan}/100</b>` : ''}</div>`;
      const row1 = P_('div', undefined, 'v22-tac-row');
      row1.appendChild(BTN('Giải Phóng Hồi Âm', () => { releaseLieuEcho(false); closePanel(); }, !b.echoSlots.length || b.releaseRound === C.round));
      if (tier >= 2) {
        row1.appendChild(BTN('Song Bình Hợp Âm (Ghép 2)', () => { releaseLieuEcho(true); closePanel(); }, b.echoSlots.length < 2 || b.releaseRound === C.round));
      }
      if (tier >= 8 && b.echoSlots.length) {
        row1.appendChild(BTN('Tịnh Bình (-25 Phản Chấn)', () => { b.echoSlots.shift(); b.phanChan = Math.max(0, b.phanChan - 25); msg(`Tịnh Bình xóa 1 Hồi Âm cũ, Phản Chấn giảm còn ${b.phanChan}/100.`); closePanel(); paint(); }));
      }
      box1.appendChild(row1);
      grid.appendChild(box1);

      if (tier >= 1) {
        const box2 = P_('div', undefined, 'v22-tac-box');
        box2.innerHTML = `<h4>◎ Chế Độ Ghi Âm Phổ & Biến Chất</h4><div class="sm">Ưu tiên ghi: <b>${b.recordMode}</b> · Tái hiện: <b>${b.replayMode === 'spread' ? 'Phân Tán (Đa mục tiêu)' : 'Tập Trung (Đơn thể)'}</b></div>`;
        const row2 = P_('div', undefined, 'v22-tac-row');
        [['auto', 'Tự động'], ['sinh', 'Tịnh Âm'], ['chien', 'Chiến Âm'], ['ho', 'Hộ Âm']].forEach(([m, l]) => {
          const bt = BTN(l, () => { b.recordMode = m; d.recordMode = m; msg(`Âm Phổ chuyển chế độ ghi: ${l}.`); closePanel(); paint(); });
          bt.className = 'v22-act-btn' + (b.recordMode === m ? ' active' : '');
          row2.appendChild(bt);
        });
        if (tier >= 4) {
          const bt = BTN(b.replayMode === 'spread' ? 'Đổi → Tập Trung' : 'Đổi → Phân Tán', () => {
            b.replayMode = b.replayMode === 'spread' ? 'focus' : 'spread';
            d.replayMode = b.replayMode;
            msg(`Chiếu Thế đổi phương thức tái hiện: ${b.replayMode === 'spread' ? 'Phân Tán' : 'Tập Trung'}.`);
            closePanel(); paint();
          });
          row2.appendChild(bt);
        }
        box2.appendChild(row2);
        grid.appendChild(box2);
      }
    } else if (h.n === 'Thạch Cương') {
      const box1 = P_('div', undefined, 'v22-tac-box');
      const cap = Math.max(40, Math.round(h.max * 0.25));
      box1.innerHTML = `<h4>⛰ Sơn Thế ${b.sonThe}/100 · Khí Huyết ${b.khiHuyet} · Lời Thề: ${b.oathAlly || 'Chưa lập'}</h4><div class="sm">Tư thế hiện tại: <b>${STANCE_META[b.stance].n}</b>${tier >= 3 ? ` · Áp Lực Pháp Thân: <b>${b.phapThanPressure}/${cap}</b> (${Math.round(b.phapThanPressure / cap * 100)}%)` : ''}</div>`;
      const row1 = P_('div', undefined, 'v22-tac-row');
      row1.appendChild(BTN('Đổi Lời Thề Mở', () => { tankToggleOath(h); closePanel(); }));
      row1.appendChild(BTN('Trấn Sơn (25)', () => { tankSpendSonThe(h, 'tran'); closePanel(); }, b.sonThe < 25 || b.spendRound === C.round));
      row1.appendChild(BTN('Phản Sơn (30)', () => { tankSpendSonThe(h, 'phan'); closePanel(); }, b.sonThe < 30 || b.spendRound === C.round));
      row1.appendChild(BTN('Khai Sơn (35)', () => { tankSpendSonThe(h, 'khai'); closePanel(); }, b.sonThe < 35 || b.spendRound === C.round));
      box1.appendChild(row1);
      grid.appendChild(box1);

      if (tier >= 1) {
        const box2 = P_('div', undefined, 'v22-tac-box');
        box2.innerHTML = `<h4>◈ Tam Thức Hộ Đạo & Chuyển Hóa Khí Huyết</h4>`;
        const row2 = P_('div', undefined, 'v22-tac-row');
        ['bat_dong', 'phan_chan', 'khai_son'].forEach(st => {
          const bt = BTN(STANCE_META[st].short + ' (10)', () => { tankSwitchStance(h, st); closePanel(); }, b.stance === st || b.sonThe < 10 || b.stanceSwitchRound === C.round);
          bt.className = 'v22-act-btn' + (b.stance === st ? ' active' : '');
          row2.appendChild(bt);
        });
        if (tier >= 2) {
          row2.appendChild(BTN('Ngưng Thuẫn (30 KH)', () => { tankSpendKhiHuyet(h, 'thuan'); closePanel(); }, b.khiHuyet < 30));
          row2.appendChild(BTN('Phản Chấn (40 KH)', () => { tankSpendKhiHuyet(h, 'phan'); closePanel(); }, b.khiHuyet < 40));
          row2.appendChild(BTN('Phá Thế (50 KH)', () => { tankSpendKhiHuyet(h, 'pha'); closePanel(); }, b.khiHuyet < 50));
        }
        if (tier >= 4) {
          [['son_mon', 'Sơn Môn'], ['son_tam', 'Sơn Tâm'], ['son_cuoc', 'Sơn Cước']].forEach(([p, l]) => {
            const bt = BTN('Vực: ' + l, () => { b.tranVucPos = p; msg(`Định vị Trấn Nhạc Vực tại ${l}.`); closePanel(); paint(); });
            bt.className = 'v22-act-btn' + (b.tranVucPos === p ? ' active' : '');
            row2.appendChild(bt);
          });
        }
        box2.appendChild(row2);
        grid.appendChild(box2);
      }
    } else if (h.n === 'Diệm Linh') {
      const box1 = P_('div', undefined, 'v22-tac-box');
      box1.innerHTML = `<h4>🔥 Tâm Lô · Nhiệt lượng ${b.heat}/100 · Áp suất ${b.pressure}/100</h4><div class="sm">Phản ứng tự xác định theo Nhiệt & Áp: Áp ≥50 → <b>Bạo Viêm</b> · Nhiệt ≥40 → <b>Thiêu Mạch</b> · Áp thấp → <b>Hồi Lô</b>.${tier >= 9 ? ` · Hỏa Nguyên: <b>${b.hoaNguyen}/3</b>` : ''}</div>`;
      const row1 = P_('div', undefined, 'v22-tac-row');
      row1.appendChild(BTN('Tụ Hỏa (+Áp)', () => { diemOperateFurnace(h, 'tu'); closePanel(); }, b.freeOpRound === C.round));
      row1.appendChild(BTN('Tán Hỏa (Lan ấn)', () => { diemOperateFurnace(h, 'tan'); closePanel(); }, b.freeOpRound === C.round));
      row1.appendChild(BTN('Nén Lô (-10N/+20A)', () => { diemOperateFurnace(h, 'nen'); closePanel(); }, b.freeOpRound === C.round || b.heat < 10));
      row1.appendChild(BTN('Kích Phản Ứng Hỏa Ấn', () => { diemOperateFurnace(h, 'react'); closePanel(); }, b.freeOpRound === C.round));
      if (tier >= 8 && b.heat >= 95 && b.pressure >= 75) {
        const kb = BTN('✦ KHAI KIẾP HỎA!', () => { diemOperateFurnace(h, 'kiep_hoa'); closePanel(); });
        kb.className = 'v22-act-btn danger';
        row1.appendChild(kb);
      }
      box1.appendChild(row1);
      grid.appendChild(box1);

      if (tier >= 4) {
        const box2 = P_('div', undefined, 'v22-tac-box');
        box2.innerHTML = `<h4>✦ Hỏa Vực (Kim Đan Trung kỳ+) & Chất Xúc Tác (Nguyên Anh Trung kỳ+)</h4>`;
        const row2 = P_('div', undefined, 'v22-tac-row');
        [['xich_vuc', 'Xích Vực (Nổ)'], ['viem_vuc', 'Viêm Vực (Thiêu)'], ['lo_vuc', 'Lô Vực (Khiên)']].forEach(([v, l]) => {
          const bt = BTN(l, () => { b.fireDomain = v; d.fireDomainPref = v; msg(`Hỏa Vực chuyển thành ${l}!`); closePanel(); paint(); });
          bt.className = 'v22-act-btn' + (b.fireDomain === v ? ' active' : '');
          row2.appendChild(bt);
        });
        if (tier >= 6) {
          S.party.filter(x => x && x.cur > 0 && x !== h).forEach(ally => {
            const bt = BTN('Xúc tác · ' + ally.n, () => { b.catalystAlly = ally.n; msg(`Thiên Địa Đồng Lô liên kết chất xúc tác ${ally.n}!`); closePanel(); paint(); });
            bt.className = 'v22-act-btn' + (b.catalystAlly === ally.n ? ' active' : '');
            row2.appendChild(bt);
          });
        }
        box2.appendChild(row2);
        grid.appendChild(box2);
      }
    } else if (h.n === 'Tạ Vân Chi') {
      const box1 = P_('div', undefined, 'v22-tac-box');
      box1.innerHTML = `<h4>☯ Thiên Cơ ${b.thienCo}/100 · Trận Văn ${b.tranVan}/3 · Nét Lưu ${b.netLuu}/3</h4><div class="sm">Trận Môn: <b>${b.gates.map(g => GATE_META[g].n).join(' + ')}</b>${b.predFoeIdx >= 0 && C.foes[b.predFoeIdx] ? `<br>Đang Dự Nét: <b>${C.foes[b.predFoeIdx].n}</b>` : ''}</div>`;
      const row1 = P_('div', undefined, 'v22-tac-row');
      row1.appendChild(BTN('Đổi Cặp Trận Môn', () => { vanCycleGates(h); closePanel(); }));
      if (tier >= 1) row1.appendChild(BTN('Dự Nét Thiên Đồ', () => { vanPredictFoe(h); closePanel(); }));
      if (tier >= 2) {
        row1.appendChild(BTN('Dời Nét (Trì hoãn)', () => { vanIntervene(h, 'doi'); closePanel(); }, b.interveneRound === C.round));
        row1.appendChild(BTN('Chuyển Nét (Đổi đích)', () => { vanIntervene(h, 'chuyen'); closePanel(); }, b.interveneRound === C.round));
        row1.appendChild(BTN('Tách Nét (Giảm AoE)', () => { vanIntervene(h, 'tach'); closePanel(); }, b.interveneRound === C.round));
      }
      box1.appendChild(row1);
      grid.appendChild(box1);

      if (tier >= 3) {
        const box2 = P_('div', undefined, 'v22-tac-box');
        box2.innerHTML = `<h4>✦ Nhánh Tương Lai (Kim Đan Sơ kỳ+)</h4><div class="sm">Nhánh dự phòng đang gài: <b>${b.branchArmed === 'aoe' ? 'Địch diện rộng → Tách Nét' : 'Địch đơn thể → Chuyển Nét'}</b></div>`;
        const row2 = P_('div', undefined, 'v22-tac-row');
        row2.appendChild(BTN('Nhánh: Chặn Diện Rộng', () => { b.branchArmed = 'aoe'; msg('Gài Nhánh Tương Lai: tự kích Tách Nét trước đòn diện rộng.'); closePanel(); paint(); }));
        row2.appendChild(BTN('Nhánh: Chuyển Đơn Thể', () => { b.branchArmed = 'single'; msg('Gài Nhánh Tương Lai: tự kích Chuyển Nét trước đòn đơn thể.'); closePanel(); paint(); }));
        box2.appendChild(row2);
        grid.appendChild(box2);
      }
    }

    nodes.push(grid);
    openPanel(`ĐẠO PHÁP · ${h.n.toUpperCase()}`, nodes, [
      { l: '📜 Xem 6 Đại Cảnh Giới (14 tầng nén)', f: () => { closePanel(); openCharacterDetails(h); } },
      { l: 'Đóng · Tiếp tục chiến đấu', f: closePanel }
    ]);
  }

  /* --------------------------------------------------------------------------
   * 6. BATTLE DAO PANEL RENDERING & CARD CHIPS
   * ------------------------------------------------------------------------*/
  function ensureDaoPanel() {
    let el = document.getElementById('v22-dao-panel');
    if (el) return el;
    const acts = document.querySelector('#battle .acts');
    if (!acts) return null;
    el = document.createElement('section');
    el.id = 'v22-dao-panel';
    el.setAttribute('aria-label', 'Đạo Pháp Tiến Hóa của nhân vật đang hành động');
    acts.before(el);
    return el;
  }

  function renderDaoPanel() {
    const panel = ensureDaoPanel();
    if (!panel) return;
    if (typeof C === 'undefined' || !C || C.over || typeof S === 'undefined' || !S) {
      panel.hidden = true;
      return;
    }
    const h = C.cur || S.party.find(x => x && x.cur > 0) || S.party[0];
    if (!h || !DAO_PATHS[h.n]) {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    const path = DAO_PATHS[h.n], d = ensureDao(h), b = d.b, tier = tierOf(h), rTier = realmTierOf(h);
    const realm = path.realms[tier] || path.realms[0];
    const phaseTag = (typeof cultInfo === 'function' ? cultInfo(h.lv || 1).phase : '') || EVO_UNLOCK_MAP[tier]?.shortPhase || 'Sơ kỳ';
    const canAct = !!(C.res && C.cur === h && !C.tmode && !C.htmode && !S.open);

    panel.style.setProperty('--v22-accent', path.accent);
    panel.style.setProperty('--v22-rgb', path.rgb);

    // Build top row (Path identity + live meters)
    const top = document.createElement('div');
    top.className = 'v22-dao-top';

    const idBox = document.createElement('div');
    idBox.className = 'v22-dao-id';
    idBox.innerHTML = `<span class="v22-dao-sigil">${path.sigil}</span><div class="v22-dao-titles"><b>${path.title}</b><span class="v22-dao-realm">${REALM_NAMES[rTier]} ${phaseTag} · ${realm.name}</span></div>`;

    const meters = document.createElement('div');
    meters.className = 'v22-dao-meters';

    const actions = document.createElement('div');
    actions.className = 'v22-dao-actions';

    const addAct = (label, fn, opts = {}) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v22-act-btn' + (opts.active ? ' active' : '') + (opts.special ? ' special' : '') + (opts.danger ? ' danger' : '');
      btn.textContent = label;
      btn.disabled = !canAct || !!opts.disabled;
      if (opts.title) btn.title = opts.title;
      btn.onclick = fn;
      actions.appendChild(btn);
    };

    if (h.n === 'Hàn Phong') {
      const cs = initCult(h);
      const swHtml = b.swords.map(s => {
        const m = SWORD_META[s.form];
        const cls = `v22-slot ${s.form} ${s.ready ? 'ready' : 'spent'} ${b.activeForm === s.form ? 'selected' : ''}`;
        return `<span class="${cls}">${m.short}</span>`;
      }).join('');
      meters.innerHTML =
        `<span class="v22-pill accent">Kiếm Ý ${cs.swordStacks || 0}${tier >= 3 ? '' : '/3'}</span>` +
        `<span class="v22-slots" title="Ba thanh Kiếm Thức">${swHtml}</span>` +
        (b.lastForm && tier >= 2 ? `<span class="v22-pill">Chuỗi: ${SWORD_META[b.lastForm].short}→?</span>` : '') +
        (tier >= 7 ? `<span class="v22-pill">Kiếm Tàn ${b.kiemTan || 0}/3</span>` : '') +
        (tier >= 8 && b.bossAdaptedForm ? `<span class="v22-pill warn">Kiếp: Boss kháng ${SWORD_META[b.bossAdaptedForm].short}</span>` : '');

      ['truy', 'pha', 'ho'].forEach(f => {
        const ready = b.swords.some(s => s.form === f && s.ready);
        addAct(SWORD_META[f].n, () => hanSelectForm(h, f), {
          active: b.activeForm === f,
          disabled: !ready && b.swords.some(s => s.ready),
          title: SWORD_META[f].desc
        });
      });
      if (tier >= 3) {
        addAct(b.nguKiem ? `Ngự Kiếm: ${SWORD_META[b.nguKiem].short}` : 'Đặt Ngự Kiếm', () => hanSetNguKiem(h), { active: !!b.nguKiem });
      }
      if (tier >= 7 && b.kiemTan >= 3) {
        addAct('✦ Hợp 3 Kiếm Tàn', () => hanFuseKiemTan(h, 'strike'), { special: true });
      }
    } else if (h.n === 'Liễu Nguyệt') {
      const cap = echoCapacity(h);
      const slotHtml = b.echoSlots.length
        ? b.echoSlots.map(e => `<span class="v22-slot ${ECHO_META[e.type]?.cls || 'sinh'} ready">${ECHO_META[e.type]?.short} ${e.value}</span>`).join('')
        : `<span class="v22-slot spent">Bình trống (0/${cap})</span>`;
      meters.innerHTML =
        `<span class="v22-slots">${slotHtml}</span>` +
        `<span class="v22-pill">Dư Âm ${b.duAm || 0}/2</span>` +
        (tier >= 8 ? `<span class="v22-pill ${b.phanChan >= 60 ? 'warn' : ''}">Phản Chấn ${b.phanChan}/100</span>` : '');

      addAct('✦ Giải Phóng Hồi Âm', () => releaseLieuEcho(false), {
        special: b.echoSlots.length > 0,
        disabled: !b.echoSlots.length || b.releaseRound === C.round,
        title: 'Tái hiện Hồi Âm đầu tiên (1 lần/vòng, không mất lượt)'
      });
      if (tier >= 2) {
        addAct('Song Bình Hợp Âm', () => releaseLieuEcho(true), {
          special: b.echoSlots.length >= 2,
          disabled: b.echoSlots.length < 2 || b.releaseRound === C.round,
          title: 'Ghép 2 Hồi Âm thành hiệu ứng phức hợp'
        });
      }
      if (tier >= 1) {
        const modes = ['auto', 'sinh', 'chien', 'ho'];
        const labels = { auto: 'Ghi: Tự động', sinh: 'Ghi: Tịnh Âm', chien: 'Ghi: Chiến Âm', ho: 'Ghi: Hộ Âm' };
        addAct(labels[b.recordMode] || 'Ghi: Tự động', () => {
          const next = modes[(modes.indexOf(b.recordMode) + 1) % modes.length];
          b.recordMode = next; d.recordMode = next; sfx('tick'); paint();
        });
      }
    } else if (h.n === 'Thạch Cương') {
      const cap = Math.max(40, Math.round(h.max * 0.25));
      const pct = Math.min(100, Math.round((b.phapThanPressure || 0) / cap * 100));
      meters.innerHTML =
        `<span class="v22-minibar">Sơn Thế <b>${b.sonThe}</b><span class="v22-minibar-track"><i style="width:${b.sonThe}%;background:linear-gradient(90deg,#9c742b,#ffd978)"></i></span></span>` +
        (tier >= 2 ? `<span class="v22-pill accent">Khí Huyết ${b.khiHuyet}</span>` : '') +
        (tier >= 3 ? `<span class="v22-pill ${pct >= 80 ? 'warn' : ''}">Áp Lực ${pct}%</span>` : '') +
        `<span class="v22-pill">Thề: ${b.oathAlly || 'Chưa lập'}</span>`;

      addAct(b.oathAlly ? `Lời Thề: ${b.oathAlly}` : 'Lập Lời Thề Mở', () => tankToggleOath(h), { active: !!b.oathAlly });
      addAct('Trấn Sơn (25)', () => tankSpendSonThe(h, 'tran'), { disabled: b.sonThe < 25 || b.spendRound === C.round });
      addAct('Khai Sơn (35)', () => tankSpendSonThe(h, 'khai'), { disabled: b.sonThe < 35 || b.spendRound === C.round });
      if (tier >= 1) {
        const order = ['bat_dong', 'phan_chan', 'khai_son'];
        const nextSt = order[(order.indexOf(b.stance) + 1) % order.length];
        addAct(`Thế: ${STANCE_META[b.stance].short} ↻`, () => tankSwitchStance(h, nextSt), {
          active: true,
          disabled: b.sonThe < 10 || b.stanceSwitchRound === C.round,
          title: `Đổi sang ${STANCE_META[nextSt].n} (10 Sơn Thế)`
        });
      }
      if (tier >= 2 && b.khiHuyet >= 30) {
        addAct('✦ Phản Chấn KH', () => tankSpendKhiHuyet(h, b.khiHuyet >= 40 ? 'phan' : 'thuan'), { special: true });
      }
    } else if (h.n === 'Diệm Linh') {
      const marks = C.foes.reduce((s, f) => s + (alive(f) ? (f.fireMark || 0) : 0), 0);
      meters.innerHTML =
        `<span class="v22-minibar">Nhiệt <b>${b.heat}</b><span class="v22-minibar-track"><i style="width:${b.heat}%;background:linear-gradient(90deg,#c43a1a,#ff9b38)"></i></span></span>` +
        `<span class="v22-minibar">Áp <b>${b.pressure}</b><span class="v22-minibar-track"><i style="width:${b.pressure}%;background:linear-gradient(90deg,#b85214,#ffe27a)"></i></span></span>` +
        `<span class="v22-pill ${marks > 0 ? 'accent' : ''}">Hỏa Ấn: ${marks}</span>` +
        (b.loSuy > 0 ? `<span class="v22-pill warn">Lô Suy</span>` : '');

      addAct('Tụ Hỏa', () => diemOperateFurnace(h, 'tu'), { active: b.mode === 'tu', disabled: b.freeOpRound === C.round || b.loSuy > 0 });
      addAct('Tán Hỏa', () => diemOperateFurnace(h, 'tan'), { active: b.mode === 'tan', disabled: b.freeOpRound === C.round || b.loSuy > 0 });
      addAct('Nén Lô', () => diemOperateFurnace(h, 'nen'), { disabled: b.freeOpRound === C.round || b.heat < 10 || b.loSuy > 0 });
      const reactLabel = b.pressure >= 50 ? '✦ Bạo Viêm' : (b.heat >= 40 && b.pressure >= 25) ? '✦ Thiêu Mạch' : '✦ Hồi Lô';
      addAct(reactLabel, () => diemOperateFurnace(h, 'react'), { special: marks > 0, disabled: marks === 0 || b.freeOpRound === C.round || b.loSuy > 0 });
      if (tier >= 8 && b.heat >= 95 && b.pressure >= 75 && !b.kiepHoaActive) {
        addAct('🔥 KIẾP HỎA!', () => diemOperateFurnace(h, 'kiep_hoa'), { danger: true });
      }
    } else if (h.n === 'Tạ Vân Chi') {
      meters.innerHTML =
        `<span class="v22-minibar">Thiên Cơ <b>${b.thienCo}</b><span class="v22-minibar-track"><i style="width:${b.thienCo}%;background:linear-gradient(90deg,#6e4eb8,#d2b2ff)"></i></span></span>` +
        `<span class="v22-pill accent">Trận Văn ${b.tranVan}/3</span>` +
        `<span class="v22-pill">${b.gates.map(g => GATE_META[g].short).join(' + ')}</span>` +
        (tier >= 2 ? `<span class="v22-pill">Nét Lưu ${b.netLuu}/3</span>` : '');

      addAct(`Cửa: ${b.gates.map(g => GATE_META[g].short).join('+')} ↻`, () => vanCycleGates(h));
      if (tier >= 1) addAct('◎ Dự Nét', () => vanPredictFoe(h), { active: b.predFoeIdx >= 0 });
      if (tier >= 2) {
        addAct('Dời Nét', () => vanIntervene(h, 'doi'), { disabled: b.interveneRound === C.round || b.thienCo < 15 });
        addAct('Tách Nét', () => vanIntervene(h, 'tach'), { disabled: b.interveneRound === C.round || b.thienCo < 25 });
      }
    }

    // Always append "Đạo Pháp ▾" drawer button
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'v22-act-btn v22-act-more';
    moreBtn.textContent = '📜 Chi tiết Đạo Pháp';
    moreBtn.disabled = !canAct;
    moreBtn.onclick = () => openDaoTacticalSheet(h);
    actions.appendChild(moreBtn);

    top.append(idBox, meters);
    panel.replaceChildren(top, actions);
  }

  function renderCardTags() {
    if (typeof C === 'undefined' || !C || C.over || typeof S === 'undefined' || !S) return;
    const han = heroByName('Hàn Phong');
    const van = heroByName('Tạ Vân Chi');
    const tank = heroByName('Thạch Cương');
    const hanTier = han ? tierOf(han) : -1;
    const vanB = van ? ensureDao(van).b : null;
    const tankB = tank ? ensureDao(tank).b : null;

    // Enemy card mechanic chips
    const foesEl = document.getElementById('foes');
    if (foesEl && Array.isArray(C.foes)) {
      C.foes.forEach((f, idx) => {
        const card = foesEl.children[idx];
        if (!card) return;
        let row = card.querySelector('.v22-card-tags');
        if (!row) {
          row = document.createElement('div');
          row.className = 'v22-card-tags';
          const st = card.querySelector('.st');
          if (st) st.before(row);
          else card.appendChild(row);
        }
        row.innerHTML = '';
        if (f.hp <= 0) return;

        // Kiếm Nhãn weak point (visible when Hàn Phong in party & tier >= 1, or faint hint at tier 0)
        if (han && hanTier >= 0) {
          const wp = weakPointOf(f);
          if (wp) {
            const chip = document.createElement('span');
            chip.className = 'v22-tag ' + wp.cls;
            chip.textContent = (hanTier >= 1 ? '◉ ' : '◦ ') + wp.name;
            row.appendChild(chip);
          }
        }
        if ((f.fireMark || 0) > 0) {
          const fm = document.createElement('span');
          fm.className = 'v22-tag fire';
          fm.textContent = `🔥 Hỏa Ấn ×${f.fireMark}`;
          row.appendChild(fm);
        }
        if (vanB && vanB.predFoeIdx === idx) {
          const pr = document.createElement('span');
          pr.className = 'v22-tag pred';
          pr.textContent = '◎ Dự Nét';
          row.appendChild(pr);
        }
      });
    }

    // Hero card mechanic chips (Lời Thề / Hợp Kiếm)
    const partyEl = document.getElementById('party');
    if (partyEl && Array.isArray(S.party)) {
      S.party.forEach((h, idx) => {
        const card = partyEl.children[idx];
        if (!card) return;
        let row = card.querySelector('.v22-card-tags');
        if (!row) {
          row = document.createElement('div');
          row.className = 'v22-card-tags';
          const st = card.querySelector('.st');
          if (st) st.before(row);
          else card.appendChild(row);
        }
        row.innerHTML = '';
        if (h.cur <= 0) return;

        if (tankB && tankB.oathRounds > 0 && (tankB.oathAlly === h.n || tankB.oathAlly2 === h.n)) {
          const tag = document.createElement('span');
          tag.className = 'v22-tag oath';
          tag.textContent = '⛰ Lời Thề';
          row.appendChild(tag);
        }
        if (han) {
          const hb = ensureDao(han).b;
          if (hb.hopKiemRounds > 0 && hb.hopKiemAlly === h.n) {
            const tag = document.createElement('span');
            tag.className = 'v22-tag link';
            tag.textContent = '⚔ Hợp Kiếm';
            row.appendChild(tag);
          }
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 7. SMART AUTO-BATTLE INTEGRATION FOR DAO MECHANICS
   * ------------------------------------------------------------------------*/
  let lastAutoHeroRound = '';
  function autoDaoMicroDecision() {
    try {
      const autoBtn = document.getElementById('v20-auto-btn');
      if (!autoBtn || !autoBtn.classList.contains('on')) return;
      if (!C || C.over || !C.res || !C.cur) return;
      const h = C.cur;
      const key = `${C.round}:${h.n}:${C.qi}`;
      if (key === lastAutoHeroRound) return;
      lastAutoHeroRound = key;

      const d = ensureDao(h), b = d.b, tier = tierOf(h);
      if (h.n === 'Hàn Phong') {
        const foes = C.foes.filter(alive);
        const lowAlly = S.party.some(x => x && x.cur > 0 && x.cur / x.max < 0.35);
        let want = 'truy';
        if (lowAlly && b.swords.some(s => s.form === 'ho' && s.ready)) want = 'ho';
        else if (foes.some(f => f.primed || f.intent === 'charge' || f.ward > 0) && b.swords.some(s => s.form === 'pha' && s.ready)) want = 'pha';
        else if (b.lastForm === 'truy' && b.swords.some(s => s.form === 'pha' && s.ready)) want = 'pha';
        else if (b.lastForm === 'pha' && b.swords.some(s => s.form === 'truy' && s.ready)) want = 'truy';
        else {
          const firstReady = b.swords.find(s => s.ready);
          if (firstReady) want = firstReady.form;
        }
        if (tier >= 8 && b.bossAdaptedForm === want) {
          const alt = b.swords.find(s => s.ready && s.form !== want);
          if (alt) want = alt.form;
        }
        b.activeForm = want;
        if (tier >= 7 && b.kiemTan >= 3) hanFuseKiemTan(h, 'strike');
      } else if (h.n === 'Liễu Nguyệt') {
        if (b.echoSlots.length >= 2 && tier >= 2 && b.releaseRound !== C.round) releaseLieuEcho(true);
        else if (b.echoSlots.length >= 1 && b.releaseRound !== C.round) releaseLieuEcho(false);
      } else if (h.n === 'Thạch Cương') {
        if (!b.oathAlly || b.oathRounds <= 0) tankToggleOath(h);
        if (b.sonThe >= 35 && b.spendRound !== C.round && C.foes.some(f => alive(f) && (f.primed || f.intent === 'charge'))) {
          tankSpendSonThe(h, 'khai');
        } else if (b.sonThe >= 25 && b.spendRound !== C.round && h.cur / h.max < 0.65) {
          tankSpendSonThe(h, 'tran');
        }
        if (tier >= 2 && b.khiHuyet >= 40) tankSpendKhiHuyet(h, 'phan');
      } else if (h.n === 'Diệm Linh') {
        if (tier >= 8 && b.heat >= 95 && b.pressure >= 75 && !b.kiepHoaActive) {
          diemOperateFurnace(h, 'kiep_hoa');
        } else if (b.freeOpRound !== C.round && b.loSuy <= 0) {
          const marked = C.foes.filter(f => alive(f) && (f.fireMark || 0) >= 2);
          if (marked.length && b.pressure >= 50) diemOperateFurnace(h, 'react');
          else if (b.heat >= 45 && b.pressure < 50) diemOperateFurnace(h, 'nen');
          else diemOperateFurnace(h, C.foes.filter(alive).length >= 3 ? 'tan' : 'tu');
        }
      } else if (h.n === 'Tạ Vân Chi') {
        if (tier >= 1 && b.predFoeIdx < 0) vanPredictFoe(h);
        if (tier >= 2 && b.interveneRound !== C.round && b.thienCo >= 35) {
          const charging = C.foes.some(f => alive(f) && (f.intent === 'aoe' || f.primed));
          vanIntervene(h, charging ? 'tach' : 'doi');
        }
      }
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
   * 8. INSTALL COMBAT & LIFECYCLE HOOKS
   * ------------------------------------------------------------------------*/
  function installHooks() {
    // 8.1 resetCultivationBattle — init Dao battle states cleanly
    if (typeof resetCultivationBattle === 'function') {
      const baseReset = resetCultivationBattle;
      resetCultivationBattle = function () {
        const out = baseReset.apply(this, arguments);
        try {
          (S?.party || []).forEach(h => {
            const d = ensureDao(h);
            d.b = freshBattleState(h, d);
            // Auto-establish initial Lời Thề for Thạch Cương on first ally if in party
            if (h.n === 'Thạch Cương') {
              const ally = S.party.find(x => x && x !== h && x.cur > 0) || h;
              d.b.oathAlly = ally.n;
              d.b.oathRounds = 2;
            }
          });
          lastAutoHeroRound = '';
        } catch (e) { console.warn('[V22] resetCultivationBattle error:', e); }
        return out;
      };
    }

    // 8.2 onCultRoundStart — tick round caps, durations & domain effects
    if (typeof onCultRoundStart === 'function') {
      const baseRoundStart = onCultRoundStart;
      onCultRoundStart = function () {
        const out = baseRoundStart.apply(this, arguments);
        try {
          (S?.party || []).forEach(h => {
            if (!h || h.cur <= 0) return;
            const d = ensureDao(h), b = d.b, tier = tierOf(h);
            if (h.n === 'Hàn Phong') {
              // Refill spent swords if all 3 spent
              if (b.swords.every(s => !s.ready)) b.swords.forEach(s => { s.ready = true; });
              if (b.hopKiemRounds > 0) {
                b.hopKiemRounds--;
                if (b.hopKiemRounds <= 0) b.hopKiemAlly = '';
              }
            } else if (h.n === 'Thạch Cương') {
              b.transferRoundAmt = 0;
              b.phapThanPaused = false;
              if (b.oathRounds > 0) {
                b.oathRounds--;
                if (b.oathRounds <= 0) b.oathAlly = '';
              }
              if (tier >= 4 && b.tranVucPos === 'son_mon') {
                const low = S.party.filter(x => x && x.cur > 0).sort((a, c) => a.cur / a.max - c.cur / c.max)[0];
                if (low) initCult(low).shield += Math.round(h.max * 0.05);
              }
            } else if (h.n === 'Diệm Linh') {
              if (b.loSuy > 0) b.loSuy--;
              if (tier >= 4 && b.fireDomain === 'lo_vuc' && b.heat >= 15) {
                b.heat -= 10;
                const sh = Math.round(h.max * 0.06);
                S.party.filter(x => x && x.cur > 0).forEach(x => { initCult(x).shield += sh; });
              }
              if (tier >= 4 && b.fireDomain === 'viem_vuc') {
                C.foes.filter(alive).forEach(f => { f.burn = Math.max(f.burn || 0, 1); });
              }
            } else if (h.n === 'Tạ Vân Chi') {
              // Apply passive Trận Môn / Cửu Cung speed & buff
              const anMult = d.selectedAn === 'cuu_cung' ? 1.25 : 1;
              if (b.gates.includes('nhan')) {
                S.party.filter(x => x && x.cur > 0).forEach(x => {
                  const cs = initCult(x);
                  cs.tempSpd = Math.max(cs.tempSpd || 0, Math.round(8 * anMult));
                  cs.tempSpdTurns = Math.max(cs.tempSpdTurns || 0, 1);
                });
              }
              if (tier >= 4 && b.palaces.includes('son')) {
                S.party.filter(x => x && x.cur > 0).forEach(x => { initCult(x).shield += Math.round(x.max * 0.04); });
              }
              b.thienCo = Math.min(100, (b.thienCo || 0) + 6);
            }
          });
        } catch (e) { console.warn('[V22] onCultRoundStart error:', e); }
        return out;
      };
    }

    // 8.3 bossPhase — trigger Boss-phase Dao evolution adaptations!
    if (typeof bossPhase === 'function') {
      const baseBossPhase = bossPhase;
      bossPhase = function (f) {
        const before = f ? (f.phase || 1) : 1;
        const out = baseBossPhase.apply(this, arguments);
        try {
          if (f && f.boss && (f.phase || 1) > before) {
            const han = heroByName('Hàn Phong');
            if (han) {
              const hb = ensureDao(han).b, ht = tierOf(han);
              if (ht >= 5) {
                hb.swordDomain = 'pha';
                msg('Kiếm Vực Đổi Thức: Boss chuyển pha, Kiếm Vực chuyển sang Phá Kiếm để phá phòng thủ!');
              }
              if (ht >= 13) {
                hb.kiemTan = Math.min(3, (hb.kiemTan || 0) + 1);
                msg('Vô Danh Kiếm Phổ: Boss chuyển pha tự động kết tụ 1 Kiếm Tàn!');
              }
            }
            const tank = heroByName('Thạch Cương');
            if (tank && tierOf(tank) >= 5) {
              ensureDao(tank).b.tranVucPos = 'son_tam';
              msg('Trấn Vực Phản Ứng: Boss chuyển pha, điểm neo chuyển sang Sơn Tâm giảm sát thương diện rộng!');
            }
            const diem = heroByName('Diệm Linh');
            if (diem && tierOf(diem) >= 4) {
              ensureDao(diem).b.fireDomain = 'xich_vuc';
              msg('Hỏa Vực Biến Thiên: Boss chuyển pha, chuyển sang Xích Vực khuếch đại kích nổ Hỏa Ấn!');
            }
          }
        } catch (e) {}
        return out;
      };
    }

    // 8.4 hitFoe — core attack hooks for all 5 heroes!
    if (typeof hitFoe === 'function') {
      const baseHitFoe = hitFoe;
      hitFoe = function (f, h, m) {
        if (!h || !alive(f)) return baseHitFoe.apply(this, arguments);
        const beforeHp = f.hp;
        const d = ensureDao(h), b = d.b, tier = tierOf(h);
        let modM = m;

        try {
          // Tạ Vân Chi Thiên Môn passive +8% ATK (+10% with Bố Trận)
          const van = heroByName('Tạ Vân Chi');
          if (van) {
            const vd = ensureDao(van), vb = vd.b;
            if (vb.gates.includes('thien')) modM *= vd.selectedAn === 'cuu_cung' ? 1.10 : 1.08;
          }

          // HÀN PHONG — Kiếm Thức Khắc Ấn + Kiếm Nhãn + Kiếm Thức Liên Hoàn + Kiếm Kiếp
          if (h.n === 'Hàn Phong' && !h._swordChainResolving) {
            const form = b.activeForm || 'truy';
            const wp = weakPointOf(f);
            let matchedWP = false;

            // Đạo Ấn bonuses
            if (form === 'truy' && d.selectedAn === 'truy_sat' && f.hp / Math.max(1, f.max) <= 0.60) modM *= 1.15;
            if (form === 'pha' && d.selectedAn === 'pha_the') {
              modM *= 1.10;
              if (f.primed || f.intent === 'charge' || f.ward > 0) f.tough = Math.max(0, (f.tough || 1) - 1);
            }

            // Kiếm Nhãn (Trúc Cơ+, tier >= 1)
            if (tier >= 1 && wp) {
              if (wp.id === 'hu' && form === 'pha') {
                modM *= 1.15; matchedWP = true;
                setCinemaTag(h, 'KIẾM NHÃN · PHÁ HƯ MÔN (+15% XUYÊN)');
              } else if (wp.id === 'dong' && form === 'pha') {
                matchedWP = true;
                if (f.primed || f.intent === 'charge') {
                  f.primed = false; f.intent = 'staggered';
                  const at = C.q.indexOf(f); if (at > C.qi) { C.q.splice(at, 1); C.q.push(f); }
                  msg(`Kiếm Nhãn · Động Môn: Phá Kiếm trì hoãn hành động tụ lực của ${f.n}!`);
                }
                setCinemaTag(h, 'KIẾM NHÃN · PHÁ ĐỘNG MÔN');
              } else if (wp.id === 'tu' && form === 'truy') {
                modM *= 1.25; matchedWP = true;
                setCinemaTag(h, 'KIẾM NHÃN · TRUY TỬ MÔN (+25% ST)');
              } else if (form === 'ho') {
                matchedWP = true;
                const low = S.party.filter(x => x && x.cur > 0).sort((a, c) => a.cur / a.max - c.cur / c.max)[0] || h;
                const sh = Math.round(h.max * (d.selectedAn === 'ho_kiem' ? 0.16 : 0.09));
                initCult(low).shield += sh;
                pop('h', S.party.indexOf(low), '+' + sh, 'heal');
                msg(`Hộ Kiếm tạo ${sh} Linh Thuẫn bảo vệ ${low.n}!`);
                setCinemaTag(h, 'HỘ KIẾM · TĨNH HỘ ĐỒNG ĐỘI');
              }
              // Kiếm Ý Dẫn Đạo: refund 1 Kiếm Ý once/round
              if (matchedWP && b.refundRound !== C.round) {
                b.refundRound = C.round;
                const cs = initCult(h);
                cs.swordStacks = Math.min(tier >= 3 ? 99 : 3, (cs.swordStacks || 0) + 1);
                msg('Kiếm Ý Dẫn Đạo: khai thác đúng sơ hở hoàn lại +1 Kiếm Ý!');
              }
            }

            // Hóa Thần+ Kiếm Ý Phản Giải
            if (tier >= 4 && form === 'pha' && (f.ward || 0) > 0) {
              const cut = Math.round(f.ward * 0.35);
              f.ward = Math.max(0, f.ward - cut);
              msg(`Kiếm Ý Phản Giải: Phá Kiếm chém vỡ ${cut} Linh Thuẫn của ${f.n}!`);
            }

            // Kim Đan+ Kiếm Thức Liên Hoàn
            if (tier >= 2 && b.lastForm && b.lastForm !== form) {
              const pair = b.lastForm + '->' + form;
              if (pair === 'truy->pha') {
                modM *= 1.18;
                f.vuln = Math.max(f.vuln || 0, 2);
                b.lastChainName = 'Trảm Hư';
                banner('LIÊN HOÀN · TRẢM HƯ');
                msg('Kiếm Thức Liên Hoàn [Truy → Phá · Trảm Hư]: đánh vào sơ hở, xuyên thêm 10% Phòng ngự!');
                setCinemaTag(h, 'LIÊN HOÀN · TRẢM HƯ');
              } else if (pair === 'pha->truy') {
                modM *= 1.30;
                f.weak = Math.max(f.weak || 0, 1);
                b.lastChainName = 'Phá Mệnh';
                banner('LIÊN HOÀN · PHÁ MỆNH (+30% ST)');
                msg('Kiếm Thức Liên Hoàn [Phá → Truy · Phá Mệnh]: Truy Kiếm truy kích tăng 30% sát thương!');
                setCinemaTag(h, 'LIÊN HOÀN · PHÁ MỆNH');
              } else if (pair === 'ho->truy') {
                modM *= 1.20;
                b.lastChainName = 'Thủ Phản';
                banner('LIÊN HOÀN · THỦ PHẢN');
                msg('Kiếm Thức Liên Hoàn [Hộ → Truy · Thủ Phản]: chuyển thủ thành công sắc bén!');
                setCinemaTag(h, 'LIÊN HOÀN · THỦ PHẢN');
              }
              b.chainSteps = (b.chainSteps || 0) + 1;
              if (tier >= 10 && b.kiemVan.length < 2) b.kiemVan.push(form);
            }

            // Độ Kiếp+ Kiếm Kiếp (Boss adapts to repeated form ≥ 3)
            if (tier >= 8) {
              if (b.repeatForm === form) {
                b.repeatCount = (b.repeatCount || 0) + 1;
                if (b.repeatCount >= 3) {
                  b.bossAdaptedForm = form;
                  modM *= 0.80;
                  msg(`⚠ Kiếm Kiếp: lặp lại ${SWORD_META[form].n} quá nhiều, đối thủ thích ứng giảm 20% sát thương!`);
                }
              } else {
                if (b.bossAdaptedForm && b.bossAdaptedForm !== form && !b.kiepAnEarned) {
                  b.kiepAnEarned = true;
                  b.kiepAn = 1;
                  b.bossAdaptedForm = '';
                  banner('KIẾM KIẾP PHẢN CHỨNG · NHẬN KIẾP ẤN!');
                  msg('Đổi Kiếm Thức vượt qua thử thách Kiếm Kiếp: nhận 1 Kiếp Ấn!');
                }
                b.repeatForm = form;
                b.repeatCount = 1;
              }
            }

            // Consume ONLY the used sword slot (Luyện Khí core rule!)
            const usedSlot = b.swords.find(s => s.form === form && s.ready);
            if (usedSlot) {
              if (b.kiepAn > 0) {
                b.kiepAn--;
                msg('Kiếp Ấn giữ lại thanh kiếm sau khi thi triển!');
              } else {
                usedSlot.ready = false;
                if (tier >= 7) b.kiemTan = Math.min(3, (b.kiemTan || 0) + 1);
              }
              // Auto-advance activeForm to next ready sword (or reset when all 3 spent)
              const nextReady = b.swords.find(s => s.ready);
              if (nextReady) b.activeForm = nextReady.form;
              else {
                b.swords.forEach(s => { s.ready = true; });
                b.activeForm = b.swords[0].form;
              }
            }
            b.lastForm = form;
          }

          // THẠCH CƯƠNG — Khai Sơn Thế
          if (h.n === 'Thạch Cương' && b.stance === 'khai_son') {
            modM *= d.selectedAn === 'khai_son' ? 1.25 : 1.15;
            setCinemaTag(h, 'KHAI SƠN THẾ · PHÁ GIÁP');
          }

          // DIỆM LINH — Tụ Hỏa / Tán Hỏa / Kiếp Hỏa multipliers
          if (h.n === 'Diệm Linh') {
            if (b.mode === 'tu') modM *= 1.14;
            if (b.kiepHoaActive) modM *= 1.48;
            if (tier >= 7 && d.modules.includes('tu_hoa_lo') && h._cultAction !== 'aoe') modM *= 1.15;
          }
        } catch (e) { console.warn('[V22] pre-hitFoe error:', e); }

        const res = baseHitFoe.call(this, f, h, modM);

        try {
          const dealt = Math.max(0, beforeHp - Math.max(0, f.hp));

          // Record Chiến Âm for Liễu Nguyệt
          if (dealt > 0) {
            recordEchoForLieu('chien', dealt, h, h._cultSkill || 'basic');
          }

          // Tạ Vân Chi Thiên Môn Trận Văn
          const van = heroByName('Tạ Vân Chi');
          if (van && dealt > 0 && ensureDao(van).b.gates.includes('thien')) {
            gainVanTranVan('Thiên Môn');
          }

          // Thạch Cương Sơn Vực Cộng Hưởng (Hóa Thần+)
          const tank = heroByName('Thạch Cương');
          if (tank && tank !== h && tierOf(tank) >= 4 && dealt > 0) {
            gainSonThe(tank, 4, '', 0);
          }

          // HÀN PHONG post-hit: Truy Mệnh kill bonus + Hợp Kiếm synergy + Song Thân
          if (h.n === 'Hàn Phong' && !h._swordChainResolving) {
            if (beforeHp > 0 && f.hp <= 0 && d.selectedAn === 'truy_sat') {
              const cs = initCult(h);
              cs.swordStacks = Math.min(tier >= 3 ? 99 : 3, (cs.swordStacks || 0) + 1);
            }
            if (tier >= 6 && b.hopKiemAlly === 'Diệm Linh' && b.lastForm === 'pha' && (f.fireMark || 0) > 0 && alive(f)) {
              const diem = heroByName('Diệm Linh');
              if (diem) {
                const blast = Math.round(diem.atk * 0.45 * f.fireMark);
                f.fireMark = 0;
                dmgFoe(f, blast, 'crit');
                msg(`Hợp Kiếm · Kiếm Hỏa: Phá Kiếm kích nổ Hỏa Ấn gây thêm ${blast} sát thương!`);
              }
            }
            if (tier >= 9 && b.subKiemThanRound !== C.round && alive(f)) {
              b.subKiemThanRound = C.round;
              const subDmg = Math.round(h.atk * 0.35);
              dmgFoe(f, subDmg, 'crit');
              msg(`Song Thân Kiếm Thuật: Kiếm Thân phụ bổ sung ${subDmg} sát thương!`);
            }
          }

          // DIỆM LINH post-hit: Exact Nhiệt lượng & Áp suất table + Hỏa Ấn + Tán Hỏa splash + Kiếp Hỏa resolution
          if (h.n === 'Diệm Linh') {
            const sk = h._cultSkill || 'basic';
            if (sk === 'basic') {
              b.heat = Math.min(100, b.heat + 8);
              f.fireMark = Math.min(3, (f.fireMark || 0) + 1);
            } else if (sk === 'skill' && !h._v22DiemSkillApplied) {
              h._v22DiemSkillApplied = true;
              setTimeout(() => { h._v22DiemSkillApplied = false; }, 10);
              b.heat = Math.min(100, b.heat + 18);
              b.pressure = Math.min(100, b.pressure + 5);
            } else if (sk === 'ult' && !h._v22DiemUltApplied) {
              h._v22DiemUltApplied = true;
              setTimeout(() => { h._v22DiemUltApplied = false; }, 10);
              b.heat = Math.max(0, b.heat - 25);
              b.pressure = Math.max(0, b.pressure - 20);
              if (b.kiepHoaActive) {
                b.kiepHoaActive = false;
                b.loSuy = d.selectedAn === 'hoi_lo' ? 0 : 1;
                msg('Kiếp Hỏa giải phóng toàn lực! Tâm Lô tiến vào trạng thái điều tức.');
              }
            }
            f.fireMark = Math.min(3, Math.max(f.fireMark || 0, 1));
            // Tán Hỏa splash 40% (55% with Viêm Hải Đạo Ấn)
            if (b.mode === 'tan' && dealt > 0) {
              const adj = C.foes.find(x => x !== f && alive(x));
              if (adj) {
                const spRatio = d.selectedAn === 'tan_hoa' ? 0.55 : 0.40;
                const spDmg = Math.max(8, Math.round(dealt * spRatio));
                dmgFoe(adj, spDmg, '');
                adj.fireMark = Math.min(3, (adj.fireMark || 0) + 1);
              }
            }
            if (b.mode !== 'none' && sk !== 'basic') b.mode = 'none';
            // Chân Tiên+ Hỏa Nguyên refund on early kill
            if (tier >= 9 && beforeHp > 0 && f.hp <= 0) {
              b.hoaNguyen = Math.min(3, (b.hoaNguyen || 0) + 1);
            }
          }
        } catch (e) { console.warn('[V22] post-hitFoe error:', e); }

        return res;
      };
    }

    // 8.5 heal — record Sinh Âm for Liễu Nguyệt + Nhân Môn Trận Văn
    if (typeof heal === 'function') {
      const baseHeal = heal;
      heal = function (t, m, source) {
        const before = t ? t.cur : 0;
        const out = baseHeal.apply(this, arguments);
        try {
          const actual = t ? Math.max(0, t.cur - before) : 0;
          if (actual > 0) {
            recordEchoForLieu('sinh', actual, source || t, source?._cultSkill || 'skill');
            const van = heroByName('Tạ Vân Chi');
            if (van && ensureDao(van).b.gates.includes('nhan')) gainVanTranVan('Nhân Môn');
          }
        } catch (e) {}
        return out;
      };
    }

    // 8.6 castFormationSkill — record Phúc Âm + Thiên Cơ gain
    if (typeof castFormationSkill === 'function') {
      const baseForm = castFormationSkill;
      castFormationSkill = async function (h, ultimate, advanceTarget) {
        const out = await baseForm.apply(this, arguments);
        try {
          if (h && h.n === 'Tạ Vân Chi') {
            const b = ensureDao(h).b;
            b.thienCo = Math.min(100, (b.thienCo || 0) + (ultimate ? 20 : 12));
            recordEchoForLieu('phuc', 50, h, ultimate ? 'ult' : 'skill');
            if (b.gates.includes('nhan')) gainVanTranVan('Cửu Cung Trận');
          }
        } catch (e) {}
        return out;
      };
    }

    // 8.7 cultIncomingDamage — Lời Thề Mở, Địa Môn, Chuyển/Tách Nét, Ngự Kiếm Hộ!
    if (typeof cultIncomingDamage === 'function') {
      const baseIncoming = cultIncomingDamage;
      cultIncomingDamage = function (h, f, d, guarded, big) {
        let dmg = d;
        try {
          const tank = heroByName('Thạch Cương');
          const van = heroByName('Tạ Vân Chi');
          const han = heroByName('Hàn Phong');
          const lieu = heroByName('Liễu Nguyệt');

          // Tạ Vân Chi: Địa Môn (-8% / -10% dmg), Chuyển Nét (-25%), Tách Nét (-35%), Dự Nét & Nhánh Tương Lai
          if (van && f) {
            const vd = ensureDao(van), vb = vd.b, vt = tierOf(van);
            if (vb.gates.includes('dia')) {
              dmg = Math.round(dmg * (vd.selectedAn === 'cuu_cung' ? 0.90 : 0.92));
            }
            if (f._v22ChuyenNet === C.round && !big) dmg = Math.round(dmg * 0.75);
            if (f._v22TachNet === C.round && big) dmg = Math.round(dmg * 0.65);

            // Nguyên Anh+ Nhánh Tương Lai auto branch (1/round)
            if (vt >= 3 && vb.branchRound !== C.round) {
              if (big && vb.branchArmed === 'aoe') {
                vb.branchRound = C.round;
                dmg = Math.round(dmg * 0.78);
                msg('Nhánh Tương Lai kích hoạt Tách Nét dự phòng: giảm 22% sát thương diện rộng!');
              } else if (!big && vb.branchArmed === 'single') {
                vb.branchRound = C.round;
                dmg = Math.round(dmg * 0.82);
                msg('Nhánh Tương Lai kích hoạt Chuyển Nét dự phòng: giảm 18% sát thương đơn thể!');
              }
            }

            // Trúc Cơ+ Dự Nét accuracy check (once per enemy attack)
            const fIdx = C.foes.indexOf(f);
            if (vt >= 1 && vb.predFoeIdx === fIdx && f._v22PredScoredRound !== C.round) {
              f._v22PredScoredRound = C.round;
              const gain = vd.selectedAn === 'thien_do' ? 12 : 8;
              vb.thienCo = Math.min(100, (vb.thienCo || 0) + gain);
              const exact = (f.intent || 'strike') === vb.predIntent;
              if (exact) {
                vb.predHits = (vb.predHits || 0) + 1;
                gainVanTranVan('Dự Nét chính xác');
                msg(`Thiên Đồ Dự Nét chính xác hành động của ${f.n}: +${gain} Thiên Cơ & +1 Trận Văn!`);
                if (vt >= 8 && vb.predHits % 2 === 0) vb.kiepAn = 1;
              } else {
                msg(`Thiên Đồ Dự Nét ghi nhận ${f.n}: +${gain} Thiên Cơ.`);
              }
              vb.predFoeIdx = -1;
            }
          }

          // Hàn Phong: Ngự Kiếm Hộ (auto shield 1/round)
          if (han && tierOf(han) >= 3) {
            const hb = ensureDao(han).b;
            if (hb.nguKiem === 'ho' && hb.nguKiemRound !== C.round) {
              hb.nguKiemRound = C.round;
              const sh = Math.round(han.max * 0.12);
              initCult(h).shield += sh;
              msg(`Ngự Kiếm Hộ tự động xuất kiếm che chở ${h.n} (+${sh} Linh Thuẫn)!`);
            }
          }

          // Thạch Cương: Lời Thề Mở transfer & Tam Thức Hộ Đạo & Trấn Vực
          if (tank) {
            const td = ensureDao(tank), tb = td.b, tt = tierOf(tank);
            // Trấn Nhạc Vực Sơn Tâm (-14% AoE)
            if (tt >= 4 && big && tb.tranVucPos === 'son_tam') {
              const reduced = Math.round(dmg * 0.14);
              dmg -= reduced;
              gainSonThe(tank, 6, '', reduced);
            }
            if (h === tank) {
              if (tb.stance === 'bat_dong') {
                const cut = Math.round(dmg * 0.15);
                dmg -= cut;
                gainSonThe(tank, 6, '', cut);
              } else if (tb.stance === 'phan_chan') {
                dmg = Math.round(dmg * 0.92);
              }
              if (guarded) {
                gainSonThe(tank, f?.primed ? 15 : 8, f?.primed ? 'đỡ đòn tụ lực đúng thời điểm' : 'dùng Hộ Thể giảm đòn', Math.round(d * 0.45));
              }
            } else if (tb.oathRounds > 0 && (tb.oathAlly === h.n || tb.oathAlly2 === h.n)) {
              const maxCap = Math.round(tank.max * (td.selectedAn === 'bat_dong' ? 0.20 : 0.15));
              const room = Math.max(0, maxCap - (tb.transferRoundAmt || 0));
              if (room > 0) {
                const ratio = big ? 0.10 : (tb.stance === 'bat_dong' ? 0.25 : 0.20);
                const transfer = Math.min(room, Math.round(dmg * ratio));
                if (transfer > 0) {
                  dmg -= transfer;
                  tb.transferRoundAmt = (tb.transferRoundAmt || 0) + transfer;
                  const tankTaken = Math.max(1, Math.round(transfer * 0.65));
                  tank.cur = Math.max(1, tank.cur - tankTaken);
                  const prevented = transfer;
                  gainSonThe(tank, 10, `gánh ${transfer} ST theo Lời Thề Mở cho ${h.n}`, prevented);
                  if (h.cur - dmg <= 0) gainSonThe(tank, 20, `che chở ${h.n} trước đòn chí mạng`, prevented);
                }
              }
            }
          }

          // Liễu Nguyệt: Song Hồn Hồi Âm Tiếp Ứng (Hợp Thể+, auto shield when ally takes heavy hit)
          if (lieu && tierOf(lieu) >= 6 && dmg >= h.max * 0.22) {
            const lb = ensureDao(lieu).b;
            if (lb.chainTrapRound !== C.round) {
              lb.chainTrapRound = C.round;
              const sh = Math.round(h.max * 0.10);
              initCult(h).shield += sh;
              msg(`Hồi Âm Tiếp Ứng bảo hộ ${h.n} (+${sh} Linh Thuẫn) trước đòn đánh mạnh!`);
            }
          }
        } catch (e) { console.warn('[V22] cultIncomingDamage error:', e); }

        const shieldBefore = initCult(h).shield || 0;
        const finalDmg = baseIncoming.call(this, h, f, dmg, guarded, big);
        try {
          const shieldUsed = Math.max(0, shieldBefore - (initCult(h).shield || 0));
          if (shieldUsed > 0) {
            recordEchoForLieu('ho', shieldUsed, h, 'guard');
            const tank = heroByName('Thạch Cương');
            if (tank && h === tank) gainSonThe(tank, 5, '', shieldUsed);
          }
          if (guarded || shieldUsed > 0) {
            const van = heroByName('Tạ Vân Chi');
            if (van && ensureDao(van).b.gates.includes('dia')) gainVanTranVan('Địa Môn');
          }
        } catch (e) {}
        return finalDmg;
      };
    }

    // 8.8 afterCultIncoming — Phản Chấn Thế, Khí Huyết Phản Chấn, Nhân Quả Kiếm Ấn
    if (typeof afterCultIncoming === 'function') {
      const baseAfterIn = afterCultIncoming;
      afterCultIncoming = function (h, f, d, guarded, raw) {
        const out = baseAfterIn.apply(this, arguments);
        try {
          if (!f || !alive(f)) return out;
          if (h.n === 'Thạch Cương') {
            const td = ensureDao(h), tb = td.b, tt = tierOf(h);
            if (tb.stance === 'phan_chan' && d > 0) {
              const rate = td.selectedAn === 'phan_chan' ? 0.37 : 0.25;
              const ref = Math.max(8, Math.round(d * rate));
              dmgFoe(f, ref, 'crit');
              gainSonThe(h, 6, '', ref);
              msg(`Phản Chấn Thế phản lại ${ref} sát thương vào ${f.n}!`);
            }
            if (tt >= 2 && guarded && tb.khiHuyet >= 25 && tb.counterRound !== C.round) {
              tb.counterRound = C.round;
              tb.khiHuyet -= 25;
              const cnt = Math.max(18, Math.round(h.def * 1.4 + raw * 0.3));
              dmgFoe(f, cnt, 'crit');
              msg(`Khí Huyết Phản Chấn: ${h.n} lập tức phản kích ${cnt} sát thương!`);
            }
          }
          // Hàn Phong Thái Ất+ Nhân Quả Kiếm Ấn (1/round)
          const han = heroByName('Hàn Phong');
          if (han && tierOf(han) >= 11 && alive(f)) {
            const hb = ensureDao(han).b;
            if (hb.nhanQuaRound !== C.round) {
              hb.nhanQuaRound = C.round;
              const cDmg = Math.max(15, Math.round(han.atk * 0.65));
              dmgFoe(f, cDmg, 'crit');
              msg(`Nhân Quả Kiếm Ấn: Kiếm quang tự ứng kích ${f.n} gây ${cDmg} sát thương!`);
            }
          }
        } catch (e) {}
        return out;
      };
    }

    // 8.9 addXp — Breakthrough celebration for all 6 Realms & all 14 compressed evolution layers!
    if (typeof addXp === 'function') {
      const baseAddXp = addXp;
      addXp = function (x) {
        const beforeSnap = (S?.party || []).map(h => ({ n: h.n, evo: evoRankOf(h), rTier: realmTierOf(h) }));
        const out = baseAddXp.apply(this, arguments);
        try {
          (S?.party || []).forEach((h, i) => {
            const prev = beforeSnap[i];
            const nowEvo = evoRankOf(h);
            const nowRTier = realmTierOf(h);
            if (prev && nowEvo > prev.evo) {
              const path = DAO_PATHS[h.n];
              const evoData = path?.realms[nowEvo];
              const meta = EVO_UNLOCK_MAP[nowEvo];
              if (path && evoData && meta) {
                const realmTitle = `${REALM_NAMES[nowRTier]} · ${meta.shortPhase}`;
                const title = `${h.n} KHAI NGỘ ${realmTitle.toUpperCase()} — ${evoData.name.toUpperCase()}`;
                toast(nowRTier > prev.rTier ? '✦ ĐỘT PHÁ ĐẠI CẢNH GIỚI' : '✦ KHAI NGỘ TẦNG ĐẠO PHÁP', title, `Khai ngộ: ${evoData.khaiNgo}`);
                msg(`✦ ${h.n} khai mở ${realmTitle} (${evoData.name})! ${evoData.khaiNgo}`);
                if (window.HHLCinemaV22 && typeof window.HHLCinemaV22.playBreakthrough === 'function') {
                  window.HHLCinemaV22.playBreakthrough(h, realmTitle, evoData, {
                    isMajorRealm: nowRTier > prev.rTier,
                    fromTier: prev.rTier,
                    toTier: nowRTier
                  });
                }
              }
            }
          });
        } catch (e) {}
        return out;
      };
    }

    // 8.10 paint — keep Dao Panel & Card chips in sync + smart AutoBattle assist
    if (typeof paint === 'function') {
      const basePaint = paint;
      paint = function () {
        const out = basePaint.apply(this, arguments);
        try {
          renderDaoPanel();
          renderCardTags();
          autoDaoMicroDecision();
        } catch (e) { console.warn('[V22] paint sync error:', e); }
        return out;
      };
    }

    // 8.11 cultStatusLabel — show live root mechanic status cleanly on hero cards
    if (typeof cultStatusLabel === 'function') {
      const baseLabel = cultStatusLabel;
      cultStatusLabel = function (h) {
        try {
          if (h && DAO_PATHS[h.n]) {
            const d = ensureDao(h), b = d.b;
            if (h.n === 'Hàn Phong') {
              const cs = initCult(h);
              const readyCount = b.swords.filter(s => s.ready).length;
              return `Kiếm Ý ${cs.swordStacks || 0} · ${SWORD_META[b.activeForm || 'truy'].short} (${readyCount}/3 kiếm)`;
            }
            if (h.n === 'Liễu Nguyệt') {
              return `Hồi Âm ${b.echoSlots.length}/${echoCapacity(h)} · Dư Âm ${b.duAm || 0}`;
            }
            if (h.n === 'Thạch Cương') {
              const cs = initCult(h);
              return `Sơn Thế ${b.sonThe} · ${STANCE_META[b.stance].short}${cs.shield ? ` · Thuẫn ${Math.round(cs.shield)}` : ''}`;
            }
            if (h.n === 'Diệm Linh') {
              return `Nhiệt ${b.heat} · Áp ${b.pressure}${b.mode === 'tu' ? ' · Tụ' : b.mode === 'tan' ? ' · Tán' : ''}`;
            }
            if (h.n === 'Tạ Vân Chi') {
              return `Thiên Cơ ${b.thienCo} · Trận Văn ${b.tranVan}/3`;
            }
          }
        } catch (e) {}
        return baseLabel.apply(this, arguments);
      };
    }

    // 8.12 openCharacterDetails — 6 Đại Cảnh Giới (Nén trọn vẹn 14 tầng tiến hóa, không xóa cơ chế nào!)
    if (typeof openCharacterDetails === 'function') {
      const baseDetails = openCharacterDetails;
      let activeRealmFilter = 'all'; // 'all' | 0..5

      openCharacterDetails = function (h) {
        if (!h || !DAO_PATHS[h.n]) return baseDetails.apply(this, arguments);
        const path = DAO_PATHS[h.n], d = ensureDao(h), info = cultInfo(h.lv || 1), stat = calcStats(h, h.eq);
        const rTier = realmTierOf(h), stNow = stageOf(h), evoNow = evoRankOf(h);
        const portrait = typeof window.HHL_HERO_PORTRAIT === 'function' ? window.HHL_HERO_PORTRAIT(h) : (SPRU[h.spr] || '');
        const nodes = [];

        // Hero Header with Painted Portrait + 9 Sub-Stage Progress Bar
        const head = P_('div', undefined, 'v22-dossier-hero');
        const pips = Array.from({ length: 9 }, (_, idx) => {
          const st = idx + 1;
          const on = st <= stNow;
          const major = st === 1 || st === 4 || st === 7 || st === 9;
          return `<span class="v22-stage9-pip${on ? ' on' : ''}${major ? ' major' : ''}" title="Tầng ${st}/9"></span>`;
        }).join('');
        head.innerHTML =
          `<img class="v22-dossier-portrait" src="${portrait}" alt="${h.n}">` +
          `<div class="v22-dossier-meta">` +
            `<h3>${h.n} · ${path.title}</h3>` +
            `<div class="v22-dossier-sub">${h.r} · <b>${REALM_NAMES[rTier]} · ${info.phase}${stNow === 9 ? ' · Viên mãn' : ''} (${stNow}/9)</b> · Công ${stat.atk} · Thủ ${stat.def} · Máu ${h.cur}/${stat.hp} · Tốc ${stat.spd}</div>` +
            `<div class="sm">Cơ chế căn nguyên: <b>${path.rootName}</b> — ${path.rootSummary}</div>` +
            `<div class="v22-stage9-bar">${pips}</div>` +
            `<div class="sm" style="margin-top:3px">Mốc mở tầng nén trong cảnh giới: T1 (Sơ kỳ) · T4 (Trung kỳ) · T7 (Hậu kỳ) · T9 (Viên mãn) · Đã khai ngộ ${evoNow + 1}/14 tầng · Linh thức ${h.xp}/${need(h.lv)}</div>` +
          `</div>`;
        nodes.push(head);

        // Crit stats for Hàn Phong / all
        if (typeof characterCritStatsMarkup === 'function') {
          const critWrap = P_('div', undefined, 'cult-char-card');
          critWrap.innerHTML = characterCritStatsMarkup(h);
          nodes.push(critWrap);
        }

        // Interactive Đạo Ấn Picker (3 distinct build directions!)
        nodes.push(P_('h3', '✦ ĐẠO ẤN ĐỊNH HƯỚNG (CHỌN 1 TRONG 3 HƯỚNG XÂY DỰNG)'));
        const anGrid = P_('div', undefined, 'v22-an-grid');
        path.daoAn.forEach(an => {
          const picked = d.selectedAn === an.id;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'v22-an-card' + (picked ? ' picked' : '');
          btn.innerHTML =
            (picked ? '<span class="v22-an-badge">ĐANG TRANG BỊ</span>' : '') +
            `<b>${an.name}</b><small>${an.desc}</small>`;
          btn.onclick = () => {
            d.selectedAn = an.id;
            if (typeof sfx === 'function') sfx('tick');
            if (typeof msg === 'function') msg(`${h.n} khắc ấn ${an.name}.`);
            if (typeof v9SaveHub === 'function' && !C) v9SaveHub();
            openCharacterDetails(h);
          };
          anGrid.appendChild(btn);
        });
        nodes.push(anGrid);

        // 6-Realm Filter Tabs (Nén trọn 14 tầng tiến hóa vào 6 Đại Cảnh Giới)
        nodes.push(P_('h3', `◈ 6 ĐẠI CẢNH GIỚI — NÉN TRỌN 14 TẦNG TIẾN HÓA (${rTier + 1}/6 CẢNH GIỚI · ${evoNow + 1}/14 TẦNG ĐÃ MỞ)`));
        const tabs = P_('div', undefined, 'v22-phase-tabs');
        const filterOpts = [['all', 'Tất cả 6 Cảnh Giới'], ...SIX_REALM_BUCKETS.map(bk => [bk.tier, `${bk.tier + 1}. ${bk.realm}`])];
        filterOpts.forEach(([val, lbl]) => {
          const tBtn = document.createElement('button');
          tBtn.type = 'button';
          tBtn.className = 'v22-phase-tab' + (activeRealmFilter === val ? ' on' : '');
          tBtn.textContent = lbl;
          tBtn.onclick = () => { activeRealmFilter = val; openCharacterDetails(h); };
          tabs.appendChild(tBtn);
        });
        nodes.push(tabs);

        // 6 Realm Cards containing ALL 14 compressed evolution layers (with Progressive Disclosure for new players!)
        const list = P_('div', undefined, 'v22-realm-list');
        const progressiveOn = document.body.classList.contains('v22-progressive') && activeRealmFilter === 'all' && !window.__hhlShowAllLockedRealms;
        let hiddenFutureCount = 0;
        SIX_REALM_BUCKETS.forEach(bucket => {
          if (activeRealmFilter !== 'all' && activeRealmFilter !== bucket.tier) return;
          if (progressiveOn && bucket.tier > rTier + 1) {
            hiddenFutureCount++;
            return;
          }
          const realmUnlocked = rTier >= bucket.tier;
          const realmCurrent = rTier === bucket.tier;
          const subCount = bucket.evoIndices.length;
          const unlockedSub = bucket.evoIndices.filter(ei => hasEvo(h, ei)).length;

          const card = P_('section', undefined, 'v22-realm-card' + (realmUnlocked ? ' unlocked' : '') + (realmCurrent ? ' current' : ''));
          const subHtml = bucket.evoIndices.map(ei => {
            const rm = path.realms[ei];
            const meta = EVO_UNLOCK_MAP[ei];
            const subOn = hasEvo(h, ei);
            return (
              `<div class="v22-sublayer${subOn ? ' unlocked' : ''}">` +
                `<div class="v22-sublayer-head">` +
                  `<b>${bucket.realm} · ${meta.phaseLabel} — ${rm.name}</b>` +
                  `<span class="v22-sublayer-tag">${subOn ? 'ĐÃ KHAI NGỘ' : `MỞ TẠI ${bucket.realm.toUpperCase()} ${meta.phaseLabel.toUpperCase()}`}</span>` +
                `</div>` +
                `<div class="v22-realm-rows">` +
                  `<div><strong>Khai ngộ:</strong> ${rm.khaiNgo}</div>` +
                  `<div><strong>Diễn sinh:</strong> ${rm.dienSinh}</div>` +
                  `<div><strong>Hỗ trợ:</strong> ${rm.hoTro}</div>` +
                  (rm.tuyetHoc ? `<div class="v22-realm-tuyet">✦ <b>Tuyệt học mốc lớn:</b> ${rm.tuyetHoc}</div>` : '') +
                `</div>` +
              `</div>`
            );
          }).join('');

          card.innerHTML =
            `<div class="v22-realm-head">` +
              `<b>${bucket.tier + 1}. ${bucket.realm} · ${bucket.title} (${unlockedSub}/${subCount} tầng)</b>` +
              `<span class="v22-realm-pill">${realmCurrent ? 'CẢNH GIỚI HIỆN TẠI' : realmUnlocked ? 'ĐÃ ĐỘT PHÁ' : 'CHƯA ĐỘT PHÁ'}</span>` +
            `</div>` +
            `<div class="v22-sublayers">${subHtml}</div>`;
          list.appendChild(card);
        });
        nodes.push(list);

        if (hiddenFutureCount > 0) {
          const revealBtn = document.createElement('button');
          revealBtn.type = 'button';
          revealBtn.className = 'v22-phase-tab';
          revealBtn.style.marginTop = '8px';
          revealBtn.textContent = `🔒 Hiện thêm ${hiddenFutureCount} Đại Cảnh Giới cao hơn (xem trước đủ 6 cảnh giới)`;
          revealBtn.onclick = () => { window.__hhlShowAllLockedRealms = true; openCharacterDetails(h); };
          nodes.push(revealBtn);
        }

        openPanel(`TIẾN HÓA ĐẠO PHÁP · ${h.n.toUpperCase()}`, nodes, [{ l: 'Đóng', f: closePanel }]);
      };
    }

    // 8.13 openCultivation — 6 Đại Cảnh Giới overview (nén trọn 14 tầng tiến hóa)
    if (typeof openCultivation === 'function') {
      const baseCult = openCultivation;
      openCultivation = function () {
        if (typeof window.__hhlReconcileUI === 'function') window.__hhlReconcileUI();
        if (!S || C) return;
        if (S.open && (S.v9?.pending || document.getElementById('hhl-talk-overlay'))) return;
        const nodes = [
          P_('p', 'HỆ THỐNG TIẾN HÓA ĐẠO PHÁP — 6 ĐẠI CẢNH GIỚI (Luyện Khí · Trúc Cơ · Kim Đan · Nguyên Anh · Hóa Thần · Đăng Thiên): Nén trọn vẹn 14 tầng tiến hóa vào 6 cảnh giới theo mốc Sơ kỳ (T1) · Trung kỳ (T4) · Hậu kỳ (T7), giữ nguyên 100% cơ chế, không xóa bỏ bất kỳ tầng nào.', 'sm')
        ];
        S.party.forEach(h => {
          const path = DAO_PATHS[h.n];
          const info = cultInfo(h.lv || 1);
          const rTier = realmTierOf(h), evoNow = evoRankOf(h);
          const d = ensureDao(h);
          const curEvo = path?.realms[evoNow];
          const nextEvo = path?.realms[evoNow + 1];
          const nextMeta = EVO_UNLOCK_MAP[evoNow + 1];
          const pickedAn = path?.daoAn.find(a => a.id === d.selectedAn);
          const core = growthStats(h.base, h.lv);
          const pct = h.lv >= MAX_CULT ? 100 : Math.min(100, h.xp / need(h.lv) * 100);
          const portrait = typeof window.HHL_HERO_PORTRAIT === 'function' ? window.HHL_HERO_PORTRAIT(h) : '';

          const card = P_('section', undefined, 'cult-char-card');
          card.innerHTML =
            `<div class="v22-dossier-hero" style="margin:0 0 8px;padding:8px 10px">` +
              `<img class="v22-dossier-portrait" style="width:52px;height:52px" src="${portrait}" alt="${h.n}">` +
              `<div class="v22-dossier-meta">` +
                `<h3 style="font-size:16px">${h.n} · ${path ? path.title : h.path}</h3>` +
                `<div class="v22-dossier-sub"><b>${REALM_NAMES[rTier]} · ${info.phase} (${stageOf(h)}/9)</b> · Đã mở ${evoNow + 1}/14 tầng · Công ${core.atk} · Thủ ${core.def} · Máu ${core.hp} · Tốc ${core.spd}</div>` +
                `<div class="sm">Cơ chế căn nguyên: <b>${path ? path.rootName : h.r}</b>${pickedAn ? ` · ${pickedAn.name}` : ''}</div>` +
              `</div>` +
            `</div>` +
            `<div class="bar xp cult-xp"><i style="display:block;height:100%;width:${pct}%;background:linear-gradient(90deg,#2b5f9c,#7fc2ff);border-radius:5px"></i></div>` +
            `<div class="sm" style="margin-top:6px"><b>Tầng đang vận hành (${REALM_NAMES[rTier]} ${EVO_UNLOCK_MAP[evoNow]?.shortPhase || ''} · ${curEvo ? curEvo.name : ''}):</b> ${curEvo ? curEvo.khaiNgo : ''}</div>` +
            (nextEvo && nextMeta
              ? `<div class="sm" style="margin-top:4px;color:#f2d28b"><b>Khai ngộ kế tiếp (${REALM_NAMES[nextMeta.tier]} · ${nextMeta.phaseLabel} — ${nextEvo.name}):</b> ${nextEvo.khaiNgo}</div>`
              : '<div class="sm" style="margin-top:4px;color:#74ebb6"><b>Đã đạt đỉnh Đăng Thiên Viên Mãn · Hội tụ trọn vẹn 14/14 tầng Đạo Pháp!</b></div>');

          const btn = BTN(`📜 Mở Đạo Phổ 6 Cảnh Giới (14 tầng nén) & Đổi Đạo Ấn (${h.n})`, () => openCharacterDetails(h));
          btn.style.marginTop = '8px';
          card.appendChild(btn);
          nodes.push(card);
        });
        openPanel('TIẾN HÓA ĐẠO PHÁP · 6 ĐẠI CẢNH GIỚI', nodes, [{ l: 'Đóng', f: closePanel }]);
      };
    }

    // Initial sync if already in battle
    if (typeof C !== 'undefined' && C && !C.over) {
      renderDaoPanel();
      renderCardTags();
    }
  }

  /* --------------------------------------------------------------------------
   * 9. PUBLIC API FOR CINEMA-V22 & DEBUG/INSPECTION
   * ------------------------------------------------------------------------*/
  window.HHLDaoV22 = {
    DAO_PATHS,
    REALM_NAMES,
    SIX_REALM_BUCKETS,
    EVO_UNLOCK_MAP,
    SWORD_META,
    ECHO_META,
    STANCE_META,
    GATE_META,
    PALACE9,
    OVEN_MODULES,
    STAGE9_NOTES,
    ensureDao,
    realmTierOf,
    evoRankOf,
    hasEvo,
    tierOf,
    stageOf,
    weakPointOf,
    openDaoTacticalSheet,
    getHeroContext(nameOrHero) {
      const h = typeof nameOrHero === 'string'
        ? (typeof S !== 'undefined' && S?.party ? S.party.find(x => x && x.n === nameOrHero) : null) ||
          (typeof HEROES !== 'undefined' ? HEROES.find(x => x && x.n === nameOrHero) : null)
        : nameOrHero;
      if (!h) return null;
      const path = DAO_PATHS[h.n];
      if (!path) return null;
      const d = h.hero ? ensureDao(h) : { selectedAn: path.daoAn[0].id, b: freshBattleState(h, null) };
      const evoRank = h.hero ? evoRankOf(h) : 0;
      const realmTier = h.hero ? realmTierOf(h) : 0;
      const stage = h.hero ? stageOf(h) : 1;
      const realm = path.realms[evoRank] || path.realms[0];
      const phaseName = EVO_UNLOCK_MAP[evoRank]?.shortPhase || 'Sơ kỳ';
      return {
        hero: h,
        path,
        tier: evoRank,
        realmTier,
        evoRank,
        stage,
        phaseName,
        realmName: REALM_NAMES[realmTier],
        realm,
        dao: d,
        battle: d.b,
        cinemaTag: (d.b && d.b.lastCinemaTag) || `${REALM_NAMES[realmTier].toUpperCase()} · ${realm.name.toUpperCase()}`
      };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installHooks, { once: true });
  } else {
    installHooks();
  }
})();
