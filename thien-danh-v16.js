/* Hồng Hoang Lộ V16 — playable narrative integration.
   Adds persistent founder legacies, Kỷ Trầm encounters, Ninh Chiêu investigation,
   voluntary Ô Trống candidacy, map marker Y and conditional epilogues.
   Existing V12/V15 progression and the three base endings are preserved. */
(()=>{
  if(window.__HHL_THIEN_DANH_V16)return;
  window.__HHL_THIEN_DANH_V16=true;
  const HEROES=['Hàn Phong','Liễu Nguyệt','Thạch Cương','Diệm Linh','Tạ Vân Chi'];
  const ZONES=['Thanh Khâu Cổ Lâm','Hàn Uyên Băng Cốc','Xích Viêm Hỏa Vực','Vạn Cốt Hoang Nguyên','U Minh Huyết Hải','Cửu Thiên Lôi Trì','Táng Tiên Cấm Địa'];
  const LEGACIES=[
    {id:'van_tich',chapter:0,place:ZONES[0],name:'Danh Sách Khai Danh',founder:'Vân Tịch · Khai Danh',intro:'Trong hốc cây sau Bến Chuông Vỡ có một danh sách được bọc bằng vải dầu. Những chữ ký đầu tiên còn nguyên, nhưng một lớp mực khác đã được thêm lên nhiều dòng về sau.',lines:[['Tàn Thanh','Người Giữ Nghi Lễ','“Bản đầu chỉ ghi những người tự nguyện. Bản sau có thêm những cái tên không có lời xác nhận.”'],['Người giữ sổ','Người chép danh','“Ta không biết ai đã thêm chúng. Ta chỉ biết nét mực mới được viết sau ngày chu kỳ đầu kết thúc.”'],['Hàn Phong','Người từng giữ Ô Trống','“Đừng gọi tất cả những dòng này là một lời nguyện. Mỗi người phải được ghi đúng điều họ đã chọn.”']],choices:[{id:'publish',label:'Công bố phần danh sách đã xác minh',effect:'truth',result:'Những tên có đủ chữ ký được đưa ra ánh sáng. Kỷ Trầm sẽ phải đối diện với câu hỏi về các dòng bị thêm về sau.'},{id:'hold',label:'Giữ danh sách trong thư khố, tiếp tục tìm nhân chứng',effect:'caution',result:'Danh sách được bảo toàn, nhưng sự thật sẽ đến với người dân chậm hơn.'}]},
    {id:'bai_to_cam',chapter:1,place:ZONES[1],name:'Ảnh Lưu Do Dự',founder:'Bạch Tố Cầm · Lưu Ảnh',intro:'Trong lớp băng sâu có ba khung lưu ảnh của Bạch Tố Cầm. Chúng không kể một câu chuyện trọn vẹn; mỗi khung lưu lại một thời điểm bà phải tự đưa ra lựa chọn.',lines:[['Bạch Tố Cầm','Ảnh lưu thứ nhất','“Khi ấy, ta nhìn thấy những thành trì sắp đứt khỏi địa mạch. Không có phương án nào đủ nhanh.”'],['Bạch Tố Cầm','Ảnh lưu thứ hai','“Ta đồng ý một lần hiến danh có thời hạn. Ta biết những người ký tên đang từ bỏ điều gì.”'],['Bạch Tố Cầm','Ảnh lưu thứ ba','“Văn bản gia hạn đã đổi chữ ‘một lần’ thành ‘cho đến khi cần thiết’. Ta đã phản đối, nhưng đã im lặng quá lâu.”'],['Liễu Nguyệt','Y tu','“Một người có thể vừa từng cứu người, vừa phải chịu trách nhiệm vì đã không ngăn sai lầm kéo dài.”']],choices:[{id:'full',label:'Công bố cả sự do dự và sự im lặng của bà',effect:'truth',result:'Bản lưu giữ cả phần can đảm lẫn phần thiếu quyết đoán của Bạch Tố Cầm. Không ai có thể biến bà thành biểu tượng hoàn hảo.'},{id:'partial',label:'Công bố chứng cứ về văn bản gia hạn bị sửa',effect:'records',result:'Người dân biết chu kỳ khẩn cấp đã bị kéo dài, nhưng phần trách nhiệm của những người từng im lặng chưa được nói hết.'}]},
    {id:'xich_ly',chapter:2,place:ZONES[2],name:'Bộ Chuyển Hóa Hai Chiều',founder:'Xích Ly · Chuyển Hóa',intro:'Dưới Lò Tro Đỏ là một nguyên mẫu chuyển hóa có hai đường dẫn. Nó không tạo ra năng lượng vô hạn; nó chỉ thu hồi một phần thất thoát và có thể quá tải nếu bị ép vận hành.',lines:[['Cửu Đăng','Người Lưu Trữ','“Lò cũ chỉ có đường đi. Năng lượng thất thoát bị bỏ mặc, rồi người ta tăng lượng ký ức đốt vào để bù.”'],['Xích Ly','Dấu khắc của người sáng lập','“Ta từng nói năng lượng không mất đi, chỉ đổi dạng. Nhưng một cỗ máy không thể thu hồi mọi thứ mà không trả giá.”'],['Diệm Linh','Người nghiên cứu','“Nếu chọn hiệu suất cao, ta phải ghi rõ tải tối đa và người có quyền ngắt nó.”']],choices:[{id:'stable',label:'Hoàn thiện bản ổn định, hồi phục chậm nhưng có tự ngắt',effect:'safe',result:'Nguyên mẫu chỉ thu hồi được một phần năng lượng, nhưng có giới hạn tải và đường hồi rõ ràng.'},{id:'efficient',label:'Chọn bản hiệu suất cao, chấp nhận nguy cơ quá tải',effect:'risk',result:'Nguồn năng lượng có thể hồi nhanh hơn, nhưng hệ thống cần người giám sát và có nguy cơ quá tải khi địa mạch biến động.'}]},
    {id:'mac_thu',chapter:3,place:ZONES[3],name:'Thư Khố Tàng Danh',founder:'Mặc Thư · Tàng Danh',intro:'Thư khố của Mặc Thư lưu tên, lời chứng và mối quan hệ của những người từng bị xóa. Nó không chứa linh hồn hoàn chỉnh, cũng không cho phép người giữ hồ sơ tự quyết định thay người mang tên.',lines:[['Mặc Thư','Dấu lưu trong thư khố','“Lưu tên không phải sở hữu người mang tên. Hồ sơ là lời chứng, không phải giấy phép gọi người chết trở lại.”'],['Thạch Cương','Người giữ lời thề','“Từ Mặc đã tự nguyện ở lại. Nhưng sự tự nguyện của ông không thể thay cho câu trả lời của đoàn người ngoài cổng.”'],['Hàn Phong','Người làm chứng','“Ta muốn những cái tên được trả về đúng chỗ, không muốn dựng một người khác vào khoảng trống ấy.”']],choices:[{id:'release',label:'Giải phóng từng hồ sơ đã được xác minh',effect:'release',result:'Những tên có đủ lời chứng được trả về bia đá và sổ sách. Các hồ sơ chưa xác minh vẫn được niêm giữ.'},{id:'archive',label:'Giữ nguyên thư khố, mở quyền xác nhận cho nhân chứng',effect:'archive',result:'Thư khố được bảo toàn. Người thân và nhân chứng có thể xác nhận từng hồ sơ trước khi tên được phục hồi.'}]},
    {id:'to_ha',chapter:4,place:ZONES[4],name:'Đài Hồi Âm',founder:'Tố Hà · Hồi Âm',intro:'Đài Hồi Âm phát lại lời chứng của những người từng bị xóa. Nó không thể trả họ về, nhưng có thể khiến cái giá của đại trận không còn bị che giấu.',lines:[['Tố Hà','Người sáng lập · Hồi Âm','“Những gì bị xóa vẫn để lại hồi âm. Nhưng nghe được một tiếng gọi không có nghĩa ta đã hiểu hết một con người.”'],['Liễu Nguyệt','Y tu','“Nếu công khai tất cả, người nghe có thể đau đớn. Nếu giấu đi, người bị xóa tiếp tục biến thành con số.”'],['Kỷ Trầm','Chấp Danh Sứ','“Ta muốn biết người dân sẽ phải chịu điều gì khi nghe sự thật. Đừng quyết định thay họ, kể cả khi ngươi nghĩ mình đang bảo vệ họ.”']],choices:[{id:'open',label:'Công khai toàn bộ lời chứng đã xác minh',effect:'open',result:'Sự thật được phát đi rộng khắp. Một số cộng đồng phản ứng dữ dội, nhưng không còn ai có thể nói rằng cái giá đã bị che giấu.'},{id:'staged',label:'Công bố theo từng khu vực, cho cộng đồng thời gian đối diện',effect:'staged',result:'Lời chứng được công bố theo từng vùng. Quá trình chậm hơn, nhưng người dân có thời gian hỏi, phản đối và chuẩn bị.'},{id:'private',label:'Chỉ mở quyền truy cập cho người có liên quan',effect:'private',result:'Quyền riêng tư được bảo vệ, nhưng sự thật chung vẫn chưa đến được với nhiều người.'}]},
    {id:'loi_quan_hao',chapter:5,place:ZONES[5],name:'Giới Hạn Trận',founder:'Lôi Quân Hạo · Giới Hạn',intro:'Giới Hạn Trận không thể làm mọi vùng an toàn cùng lúc. Nó chỉ có thể ngăn giao thức khẩn cấp tự mở rộng vô hạn và buộc mỗi lần vượt ngưỡng phải được công khai.',lines:[['Lôi Quân Hạo','Người sáng lập · Giới Hạn','“Giới hạn không ngăn mọi thay đổi. Nó bảo đảm hệ thống còn có thể dừng và sửa.”'],['Thạch Cương','Người giữ lời thề','“Nếu có vùng phải chịu thiếu hụt, họ cần được biết trước và có quyền từ chối cách phân bổ.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta có thể chỉ ra vùng nào chịu rủi ro cao. Ta không thể chọn thay người sống ở đó.”']],choices:[{id:'strict',label:'Đặt giới hạn chặt và công khai vùng chịu thiếu hụt',effect:'strict',result:'Giới hạn tải được áp dụng nghiêm ngặt. Một số vùng phải tự tổ chức trong thời kỳ chuyển tiếp, nhưng không có lần vượt ngưỡng âm thầm.'},{id:'flex',label:'Cho phép vượt ngưỡng khi từng vùng đồng thuận lại',effect:'flex',result:'Hệ thống linh hoạt hơn, nhưng mỗi lần vượt ngưỡng đều cần thông báo và xác nhận mới từ những người chịu ảnh hưởng.'}]},
    {id:'thien_khac',chapter:6,place:ZONES[6],name:'Ký Ức Đầu Tiên',founder:'Thiên Khắc · Cân Bằng',intro:'Tầng Lõi lưu một ký ức không có hình ảnh hoàn chỉnh. Nó chỉ phát lại những thời điểm Thiên Khắc đưa ra quyết định đầu tiên và những lần hắn có cơ hội dừng lại.',lines:[['Thiên Khắc','Ký ức trước Đại Trận','“Địa mạch đã đứt. Những thành trì không thể tự nối lại. Ta đã tìm mọi phương án và không có thứ gì đủ nhanh.”'],['Thiên Khắc','Chu kỳ cứu nạn đầu tiên','“Những người ký tên đều biết cái giá. Chúng ta chỉ xin một chu kỳ, rồi sẽ trả lại quyền lựa chọn.”'],['Thiên Khắc','Lần gia hạn đầu','“Khi chu kỳ kết thúc, một số vùng vẫn phụ thuộc vào nguồn neo. Ta sợ chỉ cần dừng, tất cả sẽ sụp đổ lần nữa.”'],['Thiên Khắc','Lần thử giảm tải','“Một vùng mất liên kết. Ta đã xem thất bại ấy là bằng chứng rằng không thể thay đổi hệ thống.”'],['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Nó chỉ chứng minh không thể rút toàn bộ năng lượng cùng lúc. Nó không chứng minh rằng không thể xây một đường tuần hoàn khác.”'],['Nhân vật chính','Người đối diện ký ức','“Lần đầu ngươi đã cứu người. Nhưng điều đó không trao cho ngươi quyền kéo dài hi sinh mãi mãi.”']],choices:[{id:'acknowledge',label:'Thừa nhận giải pháp đầu tiên là cần thiết, nhưng phải kết thúc',effect:'acknowledge',result:'Hồ sơ ghi nhận cả thành tựu cứu nạn lẫn trách nhiệm của Thiên Khắc khi biến ngoại lệ thành luật.'},{id:'reject',label:'Không dùng thành công ban đầu để biện minh cho cưỡng ép về sau',effect:'reject',result:'Hồ sơ nhấn mạnh rằng sự sống sót của một thời điểm không thể hợp thức hóa mọi lần gia hạn tiếp theo.'}]}
  ];
  const KY_SCENES=[
    {title:'Kỷ Trầm · Danh sách chưa xác minh',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Nếu công bố một danh sách sai, cả trấn có thể hoảng loạn. Nếu danh sách đúng, người dân sẽ hỏi vì sao chúng ta để chuyện ấy tiếp tục.”'],['Người giữ sổ','Nhân chứng','“Ta không xin các vị giấu sự thật. Ta chỉ muốn từng dòng được kiểm tra trước khi gọi tên người khác.”'],['Hàn Phong','Kiếm tu','“Vậy hãy công bố điều đã xác minh và ghi rõ điều chưa biết. Đừng dùng sự thiếu chắc chắn để xóa luôn câu hỏi.”']],choices:[{id:'verified',label:'Công bố phần đã xác minh, đánh dấu phần còn thiếu',effect:'truth',result:'Kỷ Trầm chấp nhận rằng sự thật có thể được công bố cùng giới hạn chứng cứ.'},{id:'delay',label:'Tạm giữ danh sách, tìm thêm nhân chứng trước',effect:'caution',result:'Kỷ Trầm đồng ý hỗ trợ xác minh, nhưng yêu cầu phải có thời hạn xem xét lại.'}]},
    {title:'Kỷ Trầm · Những ký ức đóng băng',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Ngươi định giải phóng tất cả ký ức cùng lúc? Người đã sống nhiều năm trong khoảng trống có thể không chịu nổi một dòng hồi âm tràn về.”'],['Liễu Nguyệt','Y tu','“Ta không định kéo ai trở lại bằng cưỡng ép. Nhưng người nghe phải có quyền biết chuyện gì đang được giữ.”'],['Bạch Tố Cầm','Ảnh lưu','“Đừng lấy sự mong manh của người sống làm lý do để giấu họ mãi mãi.”']],choices:[{id:'staged',label:'Để từng cộng đồng chọn thời điểm tiếp nhận hồi âm',effect:'consent',result:'Kỷ Trầm chấp nhận phương án từng bước, miễn là người dân được quyền từ chối.'},{id:'urgent',label:'Ưu tiên công bố ngay các sự thật đã xác minh',effect:'truth',result:'Sự thật được nói ra sớm, nhưng Kỷ Trầm cảnh báo phản ứng xã hội sẽ gay gắt hơn.'}]},
    {title:'Kỷ Trầm · Lò Tro Đỏ',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Lò này vẫn đang giữ ấm cho những khu dân cư. Nếu dừng nó ngay, ai sẽ chịu trách nhiệm khi nguồn nhiệt biến mất?”'],['Diệm Linh','Người nghiên cứu','“Ta không thể để nó tiếp tục đốt ký ức. Ta sẽ chuyển tải sang nguyên mẫu có đường hồi và cơ chế tự ngắt.”'],['Cửu Đăng','Người Lưu Trữ','“Không phải chọn giữa để lò cháy mãi và dập tắt tất cả. Còn một đường thay thế, nhưng phải thử có giới hạn.”']],choices:[{id:'transition',label:'Giữ nguồn cấp tạm thời trong lúc chuyển sang hệ thống an toàn',effect:'transition',result:'Kỷ Trầm chấp nhận giai đoạn chuyển tiếp có thời hạn và số liệu công khai.'},{id:'stop',label:'Dừng đường đốt ký ức, chấp nhận thiếu hụt ngắn hạn',effect:'stop',result:'Kỷ Trầm phản đối rủi ro trước mắt, nhưng không thể phủ nhận quyền dừng cơ chế cưỡng ép.'}]},
    {title:'Kỷ Trầm · Cổng Trấn Nhạc',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Cổng đóng đã giữ được thành trì. Nếu mở lại, những người ở trong thành có thể mất nơi nương náu.”'],['Thạch Cương','Người giữ lời thề','“Từ Mặc tự nguyện ở lại. Nhưng đoàn người ngoài cổng chưa từng được hỏi. Không thể lấy quyết định của một người làm sự đồng thuận của tất cả.”'],['Từ Mặc','Hồi âm','“Đừng tìm người thay ta đứng ngoài cổng. Hãy để người còn sống cùng quyết định cánh cổng sẽ vận hành thế nào.”']],choices:[{id:'open-oath',label:'Ủng hộ Lời Thề Mở và quyền rút lui',effect:'consent',result:'Kỷ Trầm chấp nhận rằng trách nhiệm bảo vệ không thể biến thành mệnh lệnh vô hạn.'},{id:'keep-gate',label:'Giữ cổng trong giai đoạn chuyển tiếp, nhưng công khai người chịu rủi ro',effect:'caution',result:'Cổng chưa mở hoàn toàn. Kỷ Trầm buộc phải công khai danh sách những người đang bị ảnh hưởng.'}]},
    {title:'Kỷ Trầm · Đài Hồi Âm',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Ta từng nghĩ hệ thống đã cứu tất cả. Sau Vạn Giới Tịch Danh, chính ta cũng không thể chắc mình còn nhớ đủ những người từng được cứu.”'],['Tố Hà','Người sáng lập · Hồi Âm','“Hồi âm không kết tội ai. Nó chỉ cho thấy cái giá đã bị giấu.”'],['Liễu Nguyệt','Y tu','“Người dân phải được nghe sự thật, nhưng cũng phải có quyền lựa chọn cách tiếp nhận.”']],choices:[{id:'public',label:'Mở đài cho mọi người nghe lời chứng đã xác minh',effect:'truth',result:'Kỷ Trầm không còn phủ nhận sự thật. Ông vẫn lo ngại hỗn loạn, nhưng sẽ không ngăn quyền được biết.'},{id:'community',label:'Trao quyền mở đài cho từng cộng đồng',effect:'consent',result:'Mỗi cộng đồng tự quyết định cách tiếp nhận lời chứng, thay vì một người chọn thay tất cả.'}]},
    {title:'Kỷ Trầm · Ba nhánh tương lai',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Ta muốn nghe cả ba nhánh, kể cả nhánh khiến người dân mất đi sự ổn định. Đừng chỉ cho ta xem kết quả mà ngươi muốn ta chấp nhận.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta sẽ cho ông xem rủi ro, xác suất và điều kiện. Ta không thể hứa một nhánh chắc chắn thành công.”'],['Thạch Cương','Người giữ giới hạn','“Người chịu hậu quả phải được tham gia quyết định. Không ai được ký thay họ.”']],choices:[{id:'disclose',label:'Công khai mọi nhánh và mức độ bất định',effect:'truth',result:'Kỷ Trầm nhận được cả điều đội biết lẫn điều đội chưa thể chắc chắn.'},{id:'risk-review',label:'Đánh giá rủi ro trước, rồi công bố từng phần',effect:'caution',result:'Kỷ Trầm đồng ý với quy trình thận trọng, miễn là việc đánh giá không trở thành trì hoãn vô hạn.'}]},
    {title:'Kỷ Trầm · Người giám sát',lines:[['Kỷ Trầm','Chấp Danh Sứ','“Nếu hệ thống mới lại sai, ai có quyền yêu cầu nó dừng? Ai được xem số liệu? Ai giám sát người đang giữ Ô Trống?”'],['Diệm Linh','Người thiết kế','“Giới hạn tải phải được công khai. Cơ chế tự ngắt không được phụ thuộc vào ý muốn của một người.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Mỗi điểm neo phải được quyền đồng thuận hoặc từ chối. Thiên Đồ chỉ đánh giá rủi ro.”'],['Hàn Phong','Người từng giữ Ô Trống','“Không ai được sở hữu vị trí ấy. Người giữ chỗ cũng phải có quyền từ bỏ.”']],choices:[{id:'oversight',label:'Trao quyền giám sát độc lập và quyền yêu cầu dừng',effect:'oversight',result:'Kỷ Trầm đồng ý trở thành người giám sát, có quyền công khai sai phạm nhưng không có quyền cai trị.'},{id:'refuse',label:'Không trao cơ chế giám sát, chỉ giữ lời hứa của người vận hành',effect:'no-oversight',result:'Kỷ Trầm không tin lời hứa là đủ. Ông tiếp tục phản đối quyền lực không có cơ chế kiểm tra.'}]}
  ];
  const NINH_CLUES=[
    {id:'chair',chapter:0,title:'Chiếc ghế được lau mỗi ngày',place:ZONES[0],lines:[['Chủ quán','Người giữ quán','“Ta không nhớ ai từng ngồi đây. Nhưng mỗi sáng ta vẫn lau chiếc ghế này và đặt thêm một chén nước.”'],['Người thợ mộc','Nhân chứng','“Chân ghế từng gãy. Có người sửa nó rất khéo, luôn để phần gỗ thừa quay vào trong.”'],['Lục Nương','Người dân','“Ta cứ thấy bàn ăn thiếu một người. Ta không thể gọi tên cảm giác đó.”']],a:'Ghi nhận thói quen đặt thêm chén nước',b:'Ghi nhận dấu sửa ở chân ghế'},
    {id:'song',chapter:1,title:'Câu hát bị bỏ trống',place:ZONES[1],lines:[['Người hát rong','Người trú đông','“Bài hát này có một câu ta luôn quên. Mỗi lần đến đó, ta lại dừng đúng một nhịp.”'],['Đứa trẻ','Người nghe hát','“Mẹ ta cũng dừng ở chỗ ấy. Nhưng bà không biết mình đang chờ ai.”'],['Bạch Tố Cầm','Ảnh lưu','“Một khoảng lặng có thể giữ được dấu vết, nhưng không thể tự nói ra tên người.”']],a:'Ghi lại nhịp ngắt trong câu hát',b:'Ghi lại ký ức của người nghe'},
    {id:'page',chapter:2,title:'Trang sổ không có mực',place:ZONES[2],lines:[['Thợ lò','Người giữ lò','“Trang giấy đã cháy gần hết. Nhưng khi lật mặt sau, ta vẫn thấy nét bút hằn xuống.”'],['Diệm Linh','Người nghiên cứu','“Đây là áp lực của chữ viết, không phải vết cháy ngẫu nhiên. Ai đó đã ghi tên rồi dùng nhiệt xóa mực.”'],['Cửu Đăng','Người Lưu Trữ','“Ta từng thấy cách ghi này trong sổ nguyện danh đầu tiên.”']],a:'Đối chiếu áp lực nét bút',b:'Đối chiếu với sổ nguyện danh'},
    {id:'sword',chapter:3,title:'Vết kiếm trên bia đá',place:ZONES[3],lines:[['Người gác bia','Người giữ mộ','“Đường kiếm này không giống vết chiến đấu. Nó cắt ngang một dòng khắc, rất cẩn thận.”'],['Hàn Phong','Kiếm tu','“Lưỡi kiếm đã chạm bia rồi dừng lại. Người cầm kiếm muốn xóa chữ, nhưng không muốn phá hủy chứng cứ bên dưới.”'],['Mặc Thư','Dấu lưu','“Một cái tên bị cắt khỏi bia không có nghĩa người mang tên ấy chưa từng tồn tại.”']],a:'Ghi lại đường kiếm và vết khắc còn sót',b:'Đối chiếu với thư khố Mặc Thư'},
    {id:'echo',chapter:4,title:'Hồi âm đếm tên',place:ZONES[4],lines:[['Người lái đò','Người đưa khách','“Có tiếng đọc tên vang lên dưới nước. Nhưng giữa hai cái tên luôn có một nhịp im lặng dài bất thường.”'],['Tố Hà','Người sáng lập · Hồi Âm','“Đó là nhịp kiểm đếm. Người chép sổ đã giữ lại khoảng cách giữa các tên, để không ai bị gộp thành một tiếng gọi.”'],['Liễu Nguyệt','Y tu','“Nếu gom tất cả thành một giọng, ta sẽ không còn biết ai đang được gọi.”']],a:'Ghi nhịp ngắt giữa từng hồi âm',b:'Ghi lại cách đài phân tách từng tiếng gọi'}
  ];
  function defaults(){return{version:16,legacies:{},kytram:{},kytramStats:{truth:0,caution:0,consent:0},ninhChieu:{clues:[],approach:{},recovery:{},restored:false},contract:{signed:false,finalChoice:null,confirmed:false},markerPlacedFloor:{},endingVariant:null};}
  function state(){
    if(!S)return null;S.v16??=defaults();const d=defaults(),v=S.v16;
    for(const k of Object.keys(d))if(v[k]===undefined)v[k]=d[k];
    for(const k of ['legacies','kytram','kytramStats','ninhChieu','contract','markerPlacedFloor'])if(!v[k]||typeof v[k]!=='object')v[k]=d[k];
    v.ninhChieu.clues=Array.isArray(v.ninhChieu.clues)?v.ninhChieu.clues:[];v.ninhChieu.approach??={};v.ninhChieu.recovery??={};v.ninhChieu.restored=!!v.ninhChieu.restored;
    v.contract.signed=!!v.contract.signed;v.contract.confirmed=!!v.contract.confirmed;return v;
  }
  function currentChapter(){if(!S)return 0;const raw=Number.isInteger(S.v9?.chapter)?S.v9.chapter:Math.floor(((S.floor||1)-1)/(typeof WEEK_FLOORS==='number'?WEEK_FLOORS:7));return Math.max(0,Math.min(6,raw));}
  function hasHero(name){return name===S?.v12?.protagonist||(S?.party||[]).some(h=>(h.heroId||h.n)===name);}
  function node(speaker,role,line){const box=document.createElement('section');box.className='v15-dialogue-line v16-dialogue-line';box.append(P_('b',speaker||'Nhân vật'),P_('small',role||'Đối thoại'),P_('p',line||''));return box;}
  function nodesFrom(lines){return(lines||[]).filter(x=>!HEROES.includes(x[0])||hasHero(x[0])).map(x=>node(x[0],x[1],x[2]));}
  function save(){try{if(typeof v9SaveHub==='function'&&S?.v9&&!C)v9SaveHub();}catch(e){console.warn('[V16] save',e);}try{if(typeof v12SaveProgress==='function'&&S?.v9&&!C)v12SaveProgress();}catch(e){console.warn('[V16] progress save',e);}renderHUD();}
  function record(line){try{if(S?.v9&&typeof V9Core!=='undefined'&&V9Core.record)V9Core.record(S.v9,'V16 · '+line);}catch(e){}try{if(typeof msg==='function')msg('Biên Niên V16 · '+line);}catch(e){}}
  function openResult(title,lines){openPanel(title,nodesFrom(lines),[{l:'Tiếp tục',f:closePanel}]);}
  function completeLegacy(item,choice){
    const st=state();if(!st||st.legacies[item.id])return;st.legacies[item.id]={choice:choice.id,chapter:currentChapter(),floor:S.floor||0};
    record('Đã ghi nhận di sản '+item.founder+' · '+item.name+' · '+choice.label+'.');save();closePanel();
    openResult('DI SẢN ĐÃ ĐƯỢC GHI NHẬN',[['Biên Niên V16','Hồ sơ di sản',choice.result],['Tịch Lam','Sử quan','“Một di sản không phải đáp án. Nó là bằng chứng để người đời sau tiếp tục chất vấn.”']]);
  }
  function openLegacy(id){
    const st=state(),item=LEGACIES.find(x=>x.id===id);if(!st||!item||item.chapter>currentChapter()||st.legacies[id])return;
    openPanel(item.name,[P_('p',item.founder+' · '+item.place,'sm'),P_('p',item.intro,'item'),...nodesFrom(item.lines)],item.choices.map(c=>({l:c.label,f:()=>completeLegacy(item,c)})).concat([{l:'Chưa quyết định',f:closePanel}]));
  }
  function openLegacyList(){
    const st=state(),ch=currentChapter(),ready=LEGACIES.filter(x=>x.chapter<=ch&&!st.legacies[x.id]),done=Object.keys(st.legacies).length;
    const nodes=[P_('p','BẢY DI SẢN · '+done+'/7 ĐÃ KHÁM PHÁ','sm'),P_('p','Mỗi di sản giữ lại một phần triết lý của người sáng lập. Không lựa chọn nào xóa được cái giá của hệ thống cũ.','item')];
    ready.forEach(x=>nodes.push(P_('p','◇ Hồi '+(x.chapter+1)+' · '+x.founder+' · '+x.name,'sm')));if(!ready.length)nodes.push(P_('p','Không còn di sản phụ đang chờ trong các hồi đã mở.','sm'));
    const buttons=ready.map(x=>({l:'Khám phá · '+x.name,f:()=>openLegacy(x.id)}));buttons.push({l:'Quay lại Biên Niên V16',f:openBoard});openPanel('DI SẢN BẢY NGƯỜI SÁNG LẬP',nodes,buttons);
  }
  function completeKy(chapter,choice){
    const st=state();if(!st||st.kytram[chapter])return;st.kytram[chapter]={choice:choice.id,effect:choice.effect};
    if(choice.effect==='truth')st.kytramStats.truth++;if(choice.effect==='caution')st.kytramStats.caution++;if(choice.effect==='consent')st.kytramStats.consent++;
    if(choice.effect==='oversight')st.kytram.oversight=true;if(choice.effect==='no-oversight')st.kytram.oversight=false;
    record('Đối thoại Kỷ Trầm · Hồi '+(chapter+1)+' · '+choice.label+'.');save();closePanel();openResult('KỶ TRẦM · QUYẾT ĐỊNH ĐÃ GHI',[['Kỷ Trầm','Chấp Danh Sứ',choice.result]]);
  }
  function openKyScene(chapter){
    const st=state(),scene=KY_SCENES[chapter];if(!st||!scene||chapter>currentChapter()||st.kytram[chapter])return;
    if(chapter===6){const missing=[0,1,2,3,4,5].filter(i=>!st.kytram[i]);if(missing.length){openPanel('KỶ TRẦM · CHƯA ĐỦ LỜI CHỨNG',[P_('p','Ông chưa sẵn sàng cho cuộc đối thoại cuối. Cần hoàn tất các cuộc gặp trước để chứng minh người chơi đã lắng nghe đủ bảy hồi.','item'),P_('p','Còn thiếu: '+missing.map(i=>'Hồi '+(i+1)).join(', '),'sm')],[{l:'Quay lại',f:closePanel}]);return;}}
    openPanel(scene.title,[P_('p','ĐỐI THOẠI · HỒI '+(chapter+1),'sm'),...nodesFrom(scene.lines)],scene.choices.map(c=>({l:c.label,f:()=>completeKy(chapter,c)})).concat([{l:'Rời cuộc trò chuyện',f:closePanel}]));
  }
  function openKyList(){
    const st=state(),ch=currentChapter(),ready=KY_SCENES.map((x,i)=>({x,i})).filter(o=>o.i<=ch&&!st.kytram[o.i]);
    const nodes=[P_('p','CHẤP DANH SỨ · '+Object.keys(st.kytram).filter(k=>k!=='oversight').length+'/7 CUỘC ĐỐI THOẠI','sm'),P_('p','Kỷ Trầm không phải thuộc hạ của Thiên Khắc. Ông đại diện cho những người đang phụ thuộc vào đại trận và sợ mất đi sự ổn định.','item')];
    if(ready.length)ready.forEach(o=>nodes.push(P_('p','◇ Hồi '+(o.i+1)+' · '+o.x.title,'sm')));else nodes.push(P_('p','Đã hoàn tất các cuộc gặp hiện có.','sm'));
    const buttons=ready.map(o=>({l:'Gặp Kỷ Trầm · Hồi '+(o.i+1),f:()=>openKyScene(o.i)}));buttons.push({l:'Quay lại Biên Niên V16',f:openBoard});openPanel('KỶ TRẦM · CHẤP DANH SỨ',nodes,buttons);
  }
  function completeNinh(clue,approach,late){
    const st=state();if(!st||st.ninhChieu.clues.includes(clue.id))return;st.ninhChieu.clues.push(clue.id);st.ninhChieu.approach[clue.id]=approach;st.ninhChieu.recovery[clue.id]=late?'reconstructed':'fresh';
    record('Manh mối Ninh Chiêu · '+clue.title+' · '+clue.place+'.');if(st.ninhChieu.clues.length>=5)record('Đã tìm đủ năm dấu vết của người chép sổ bị xóa khỏi ba tầng.');
    save();closePanel();openResult('DẤU VẾT ĐÃ ĐƯỢC LƯU',[['Tịch Lam','Sử quan','“Một dấu vết không tự nói ra tên người. Nhưng khi đặt cạnh những dấu vết khác, nó có thể trở thành lời chứng.”'],['Biên Niên V16','Điều tra',clue.title+' đã được ghi nhận. Tiến độ Ninh Chiêu: '+st.ninhChieu.clues.length+'/5.']]);
  }
  function openNinhWitness(clue){
    const lines=[['Người giữ quán','Nhân chứng thay thế','“Ta không còn nhớ người ấy, nhưng thói quen vẫn còn. Có thể tìm người từng sửa đồ vật này.”'],['Thợ thủ công','Nhân chứng thay thế','“Ta không nhớ khuôn mặt, nhưng dấu tay và cách sửa vẫn còn trên vật chứng.”'],['Tịch Lam','Sử quan','“Hai lời chứng không trả lại ký ức. Chúng chỉ giúp ta nối những gì còn sót.”']];
    openPanel('BIA ĐÁ MỜ · LỜI CHỨNG THAY THẾ',[P_('p','Vật chứng đã mờ theo thời gian. Cần đối chiếu thêm lời chứng để thay cho phần chữ đã mất.','item'),...nodesFrom(lines)],[{l:'Đối chiếu hai lời chứng, phục hồi manh mối',f:()=>completeNinh(clue,'witness-reconstruction',true)},{l:'Quay lại',f:closePanel}]);
  }
  function openNinhClue(id){
    const st=state(),clue=NINH_CLUES.find(x=>x.id===id),ch=currentChapter();if(!st||!clue||clue.chapter>ch||st.ninhChieu.clues.includes(id))return;
    if(ch>clue.chapter){
      openPanel('BIA ĐÁ MỜ · '+clue.title,[P_('p',clue.place+' · Vật chứng đã bị thời gian làm mờ.','sm'),P_('p','Các nét khắc không còn đủ để xác nhận. Có thể dùng vật liệu để phục hồi trực tiếp, hoặc tìm hai lời chứng thay thế.','item')],
        [{l:'Dùng 1 vật liệu để phục hồi',d:(S.mats||0)<1,f:()=>{if((S.mats||0)<1)return;S.mats--;completeNinh(clue,'material-restoration',true);}},{l:'Tìm lời chứng thay thế (không tốn vật liệu)',f:()=>openNinhWitness(clue)},{l:'Quay lại',f:closePanel}]);return;
    }
    openPanel(clue.title,[P_('p',clue.place+' · KÝ ỨC LỆCH','sm'),P_('p','Ba người được hỏi về cùng một dấu vết. Không ai nhớ trọn vẹn, nhưng mỗi người giữ một mảnh cảm giác hoặc thói quen.','item'),...nodesFrom(clue.lines)],[{l:clue.a,f:()=>completeNinh(clue,'memory-fragment-a',false)},{l:clue.b,f:()=>completeNinh(clue,'memory-fragment-b',false)},{l:'Quay lại',f:closePanel}]);
  }
  function restoreNinh(){
    const st=state();if(!st||st.ninhChieu.restored||st.ninhChieu.clues.length<5)return;
    openPanel('BIÊN BẢN ĐẦU DANH',[P_('p','Năm manh mối không khôi phục một linh hồn. Chúng khôi phục được danh tính của người đã ghi lại danh sách đầu tiên.','item'),...nodesFrom([
      ['Mặc Thư','Dấu lưu','“Ta đã giữ tên của những người được gửi lại. Nhưng ta không giữ được tên của người ghi chúng.”'],
      ['Ninh Chiêu','Hồi âm cuối','“Ta không cần các người đưa ta trở lại. Ta chỉ muốn danh sách ấy không còn nói dối.”'],
      ['Nhân vật chính','Người làm chứng','“Vậy hôm nay, ít nhất sẽ có một người được ghi nhận đúng.”'],
      ['Hàn Phong','Kiếm tu','“Không phải để lấp một khoảng trống. Để chứng minh khoảng trống ấy chưa bao giờ là không có gì.”']
    ])],[{l:'Phục hồi tên Ninh Chiêu vào Biên Niên',f:()=>{
      st.ninhChieu.restored=true;st.ninhChieu.name='Ninh Chiêu';record('Biên Bản Đầu Danh · phục hồi danh tính Ninh Chiêu. Không hồi sinh; chỉ trả lại sự thật lịch sử.');
      save();closePanel();openResult('NINH CHIÊU · ĐÃ ĐƯỢC GHI NHẬN',[['Mặc Thư','Người sáng lập','“Tên ấy đã trở về hồ sơ. Cái giá đã xảy ra không vì thế mà biến mất.”']]);
    }},{l:'Chưa ghép biên bản',f:closePanel}]);
  }
  function openNinhList(){
    const st=state(),ch=currentChapter(),ready=NINH_CLUES.filter(x=>x.chapter<=ch&&!st.ninhChieu.clues.includes(x.id));
    const nodes=[P_('p','TUYẾN ẨN · NINH CHIÊU · '+st.ninhChieu.clues.length+'/5 MANH MỐI','sm'),P_('p','Một người chép sổ đã bị xóa khỏi Xóa Sử, Xóa Tâm và Xóa Thế. Tuyến này không hồi sinh người ấy; mục tiêu là phục hồi danh tính và sự thật về danh sách đầu tiên.','item')];
    ready.forEach(x=>nodes.push(P_('p','◇ '+x.place+' · '+x.title,'sm')));
    if(st.ninhChieu.clues.length===5&&!st.ninhChieu.restored)nodes.push(P_('p','✓ Đủ năm dấu vết. Có thể ghép Biên Bản Đầu Danh.','item'));
    if(st.ninhChieu.restored)nodes.push(P_('p','✓ Ninh Chiêu đã được phục hồi danh tính trong Biên Niên.','item'));
    const buttons=ready.map(x=>({l:'Điều tra · '+x.title,f:()=>openNinhClue(x.id)}));
    if(st.ninhChieu.clues.length===5&&!st.ninhChieu.restored)buttons.push({l:'Ghép Biên Bản Đầu Danh',f:restoreNinh});
    if(st.ninhChieu.restored)buttons.push({l:'Đọc lại Biên Bản Đầu Danh',f:()=>openResult('BIÊN BẢN ĐẦU DANH',[['Ninh Chiêu','Hồi âm','“Ta không cần các người đưa ta trở lại. Ta chỉ muốn danh sách ấy không còn nói dối.”']])});
    buttons.push({l:'Quay lại Biên Niên V16',f:openBoard});openPanel('TUYẾN ẨN · NINH CHIÊU',nodes,buttons);
  }
  function openContract(){
    const st=state();if(!st||currentChapter()<5||(S.v12?.fragments?.length||0)<6)return;if(st.contract.signed){openContractFinal();return;}
    openPanel('KHẾ ƯỚC DẪN DANH',[P_('p','Khế ước không trao quyền sở hữu Ô Trống. Nó chỉ ghi nhận rằng ngươi tự nguyện trở thành một ứng viên có thể được xem xét.','item'),P_('p','Người ký không được dùng khế ước để buộc người khác ký theo. Tư cách ứng viên có thể bị từ bỏ và không có hiệu lực vĩnh viễn.','sm'),...nodesFrom([['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Ô Trống là vị trí ngoại lệ, không phải ngai vàng. Một người nhận trách nhiệm vẫn phải có quyền từ bỏ.”']])],
      [{l:'Đọc điều khoản và tiếp tục xác nhận',f:()=>{
        openPanel('XÁC NHẬN KHẾ ƯỚC',[P_('p','Lần xác nhận cuối: ngươi hiểu rằng khế ước không tạo quyền lực độc quyền, không bắt buộc đồng đội và có thể được từ bỏ.','item')],
          [{l:'Tự nguyện ký làm ứng viên có thời hạn',f:()=>{
            st.contract.signed=true;st.contract.confirmed=true;st.contract.signedAtChapter=currentChapter();record('Khế Ước Dẫn Danh · nhân vật chính tự nguyện ghi tên làm ứng viên Ô Trống có thời hạn.');
            save();closePanel();openResult('KHẾ ƯỚC ĐÃ ĐƯỢC GHI',[['Tịch Lam','Sử quan','“Đây chỉ là tư cách ứng viên. Ô Trống không thuộc về người ký.”']]);
          }},{l:'Từ chối ký',f:closePanel}]);
      }},{l:'Không ký',f:closePanel}]);
  }
  function openContractFinal(){
    const st=state();if(!st?.contract.signed||currentChapter()<6)return;
    openPanel('Ô TRỐNG · QUYẾT ĐỊNH CUỐI',[P_('p','Khế ước đã được ký, nhưng tư cách ứng viên chưa trở thành quyền sở hữu. Trước khi chạm Tầng Lõi, ngươi phải quyết định có tiếp tục giữ vai trò ấy hay không.','item')],
      [{l:'Từ bỏ tư cách ứng viên, phân tán quyền xác nhận',f:()=>{
        st.contract.finalChoice='release';record('Khế Ước Dẫn Danh · tự nguyện từ bỏ tư cách ứng viên.');
        save();closePanel();openResult('ĐÃ TỪ BỎ KHẾ ƯỚC',[['Hàn Phong','Người từng giữ Ô Trống','“Biết từ bỏ một vị trí cũng là cách giữ nó khỏi trở thành quyền lực.”']]);
      }},{l:'Giữ vai trò ứng viên trong thời hạn, chịu giám sát độc lập',f:()=>{
        st.contract.finalChoice='limited';record('Khế Ước Dẫn Danh · giữ tư cách ứng viên trong thời hạn có giám sát.');
        save();closePanel();openResult('ỨNG VIÊN CÓ THỜI HẠN',[['Kỷ Trầm','Chấp Danh Sứ','“Ta sẽ giám sát. Nếu ngươi vượt giới hạn, ta có quyền công khai và yêu cầu dừng.”']]);
      }},{l:'Hủy khế ước',f:()=>{
        st.contract.finalChoice='cancelled';st.contract.signed=false;record('Khế Ước Dẫn Danh · hủy tư cách ứng viên.');
        save();closePanel();openResult('KHẾ ƯỚC ĐÃ HỦY',[['Tạ Huyền','Kiến trúc sư','“Một lời từ chối được tôn trọng mới chứng minh khế ước là tự nguyện.”']]);
      }}]);
  }
  function openBoard(){
    const st=state();if(!st||!S?.v12||!S?.v9)return;
    const ch=currentChapter(),legacyDone=Object.keys(st.legacies).length,kyDone=Object.keys(st.kytram).filter(k=>k!=='oversight').length,clueDone=st.ninhChieu.clues.length;
    const memoryUnlocked=LEGACIES.slice(0,6).filter(x=>!!st.legacies[x.id]).length>=4;
    const nodes=[P_('p','BIÊN NIÊN V16 · BIÊN NIÊN CỦA NHỮNG KẺ BỊ LÃNG QUÊN','sm'),P_('p','Hồi '+(ch+1)+' · '+ZONES[ch],'item'),P_('p','Di sản '+legacyDone+'/7 · Kỷ Trầm '+kyDone+'/7 · Ninh Chiêu '+clueDone+'/5','sm'),P_('p','V16 là tuyến phụ có lựa chọn và hệ quả. Ba kết thúc thế giới nền vẫn giữ nguyên; các biến thể chỉ mở khi đã có đủ bằng chứng và điều kiện.','sm')];
    if(ch===6&&!memoryUnlocked)nodes.push(P_('p','Ký Ức Đầu Tiên của Thiên Khắc chưa mở. Cần ít nhất 4/6 di sản của sáu người sáng lập còn lại.','sm'));
    if(st.ninhChieu.restored)nodes.push(P_('p','✓ Biên Bản Đầu Danh · Ninh Chiêu đã được ghi nhận, không hồi sinh.','item'));
    const buttons=[{l:'Đối thoại Kỷ Trầm · '+kyDone+'/7',f:openKyList},{l:'Khám phá bảy di sản · '+legacyDone+'/7',f:openLegacyList},{l:'Điều tra tuyến ẩn Ninh Chiêu · '+clueDone+'/5',f:openNinhList}];
    if(ch>=5&&(S.v12.fragments?.length||0)>=6)buttons.push({l:st.contract.signed?(ch>=6?'Quyết định Khế Ước Dẫn Danh':'Khế Ước đã ký · chờ Hồi VII'):'Khế Ước Dẫn Danh · Ứng viên Ô Trống',f:st.contract.signed?(ch>=6?openContractFinal:openBoard):openContract});
    else if(ch>=5)nodes.push(P_('p','Khế Ước Dẫn Danh chỉ xuất hiện sau khi sáu mảnh Thiên Danh mở quyền can thiệp Tầng Lõi.','sm'));
    if(ch===6&&memoryUnlocked&&!st.legacies.thien_khac)buttons.push({l:'Xem Ký Ức Đầu Tiên của Thiên Khắc',f:()=>openLegacy('thien_khac')});
    buttons.push({l:'Đóng Biên Niên V16',f:closePanel});openPanel('BIÊN NIÊN V16',nodes,buttons);
  }
  function variantFor(id){
    const st=state();if(!st)return null;const lg=st.legacies,ky=st.kytram;
    if(id==='human'&&lg.van_tich?.choice==='publish'&&lg.mac_thu?.choice==='release'&&['open','staged'].includes(lg.to_ha?.choice)&&st.ninhChieu.restored)return'Khai Danh';
    if(id==='break'&&lg.mac_thu?.choice==='release'&&lg.to_ha?.choice==='open'&&st.ninhChieu.restored)return'Tàng Danh';
    if(id==='eternal'&&lg.xich_ly?.choice==='stable'&&lg.loi_quan_hao?.choice==='strict'&&lg.to_ha?.choice==='staged'&&ky.oversight&&st.contract.finalChoice==='limited')return'Cân Bằng Mới';
    return null;
  }
  const variantText={'Khai Danh':'Đại trận được tái cấu trúc bằng danh nguyện tự nguyện. Những vùng chưa thể duy trì liên kết được phép tự tổ chức; không ai bị ghi tên trái ý. Một số vùng trải qua thời kỳ bất ổn, và không phải ký ức nào cũng trở lại.','Tàng Danh':'Trước khi đại trận sụp đổ, các hồ sơ đã xác minh được giải phóng. Tên người trở lại bia đá và thư khố, nhưng không ai được hồi sinh chỉ nhờ một cái tên. Các cộng đồng phải tự xây lại trật tự và nguồn linh khí.','Cân Bằng Mới':'Đại trận vẫn tồn tại, nhưng Linh Hỏa Tân Nguyên, Giới Hạn Trận và giám sát độc lập ngăn nó quay lại cơ chế hiến tên cưỡng ép. Tầng Lõi vẫn tập trung nên quyền tự chủ của các vùng bị giới hạn; người giám sát có quyền công khai sai phạm và yêu cầu dừng.'};
  function renderHUD(){
    if(!S?.v12||!document.body.classList.contains('game-started'))return;
    const st=state();if(!st)return;const ch=currentChapter(),legacy=Object.keys(st.legacies).length,ky=Object.keys(st.kytram).filter(k=>k!=='oversight').length,n=st.ninhChieu.clues.length;
    let el=$('v16-story-hud');if(!el){el=P_('div');el.id='v16-story-hud';$('v12-story-hud')?.after(el);}
    el.textContent='V16 · DI SẢN '+legacy+'/7 · KỶ TRẦM '+ky+'/7 · NINH CHIÊU '+n+'/5'+(st.ninhChieu.restored?' · BIÊN BẢN ĐẦU DANH ĐÃ MỞ':'');
    el.title='Dấu tích V16 nằm trên bản đồ ở tầng 2 của mỗi khu vực. Có thể mở Biên Niên V16 để xem lại nội dung đã bỏ lỡ.';
  }
  function installUI(){
    const side=$('map-area')?.querySelector('.side');if(side&&!$('v16-chronicle-button')){const b=BTN('🕯️ Dấu tích V16',openBoard);b.id='v16-chronicle-button';side.appendChild(b);}renderHUD();
  }
  function placeMarker(map,floor){
    if(!map?.g||!map?.marks||!map?.mons)return;const st=state();if(!st)return;const key=String(floor);
    if(st.markerPlacedFloor[key]||floorInWeek(floor)!==2)return;
    const candidates=[];
    for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++){
      if(!map.g[y][x]||map.marks[y][x]||map.mons.some(m=>m.x===x&&m.y===y))continue;
      if(map.p&&Math.abs(map.p.x-x)+Math.abs(map.p.y-y)<6)continue;candidates.push({x,y});
    }
    if(!candidates.length)return;const pos=candidates[Math.floor(Math.random()*candidates.length)];map.marks[pos.y][pos.x]='Y';st.markerPlacedFloor[key]=true;
  }
  const baseGenFloor=genFloor;genFloor=function(floor){const map=baseGenFloor.apply(this,arguments);try{placeMarker(map,floor);}catch(e){console.warn('[V16] marker generation',e);}return map;};
  function seedCurrentMarker(){if(!S?.g||!S?.marks||!S?.mons||!S.floor||floorInWeek(S.floor)!==2)return;if(S.marks.some(row=>row.includes('Y')))return;placeMarker({g:S.g,marks:S.marks,mons:S.mons,p:S.p},S.floor);}
  const baseTile=tile;tile=function(k,x,y){if(k==='Y'){if(S?.marks?.[y])S.marks[y][x]=null;openBoard();save();return;}return baseTile.apply(this,arguments);};
  const baseGlyph=glyph;glyph=function(k,x,y,s){
    if(k!=='Y')return baseGlyph.apply(this,arguments);ctx.save();const g=ctx.createRadialGradient(x,y,1,x,y,s*.62);
    g.addColorStop(0,'#f8e6b4');g.addColorStop(.38,'#ba9654');g.addColorStop(1,'rgba(112,73,33,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s*.62,0,Math.PI*2);ctx.fill();ctx.fillStyle='#1b1711';ctx.beginPath();ctx.arc(x,y,s*.37,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#f5d99a';ctx.lineWidth=Math.max(1.5,s*.045);ctx.stroke();ctx.fillStyle='#f5d99a';ctx.font='bold '+Math.max(9,s*.52)+'px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('名',x,y+1);ctx.restore();
  };
  if(typeof v12OpenEnding==='function'){
    const baseOpenEnding=v12OpenEnding;v12OpenEnding=function(){
      const out=baseOpenEnding.apply(this,arguments),body=$('pbody'),st=state();
      if(body&&st){
        body.appendChild(P_('p','BIÊN NIÊN V16 · '+Object.keys(st.legacies).length+'/7 di sản · '+Object.keys(st.kytram).filter(k=>k!=='oversight').length+'/7 cuộc gặp Kỷ Trầm · '+st.ninhChieu.clues.length+'/5 manh mối Ninh Chiêu.','item'));
        ['human','break','eternal'].forEach(id=>{const v=variantFor(id),name=id==='human'?'Nhân Gian Tự Đạo':id==='break'?'Vạn Giới Phá Trận':'Thiên Đạo Vĩnh Tồn';body.appendChild(P_('p',name+' · '+(v?('có thể mở biến thể '+v):'giữ kết cục nền'),'sm'));});
        if(st.contract.signed)body.appendChild(P_('p','Khế Ước Dẫn Danh · '+(st.contract.finalChoice||'chưa quyết định ở Hồi VII'),'sm'));
        $('pbtns')?.appendChild(BTN('Mở Biên Niên V16',openBoard));
      }return out;
    };
  }
  if(typeof v12PersonalEpilogues==='function'){
    const basePersonalEpilogues=v12PersonalEpilogues;v12PersonalEpilogues=function(ending){
      const out=basePersonalEpilogues.apply(this,arguments),variant=variantFor(ending?.id),st=state();
      if(st){st.endingVariant=variant||'base';if(variant)out.push('Kết cục phụ · '+variant+' · '+variantText[variant]);else out.push('V16 · Các điều kiện của biến thể hậu truyện chưa được đáp ứng. Kết cục thế giới nền vẫn giữ nguyên; những di sản đã thu thập được lưu trong Biên Niên.');save();}
      return out;
    };
  }
  const basePaint=paint;paint=function(){const out=basePaint.apply(this,arguments);try{installUI();seedCurrentMarker();renderHUD();}catch(e){console.warn('[V16] UI',e);}return out;};
  if(typeof v12Hud==='function'){const baseHud=v12Hud;v12Hud=function(){const out=baseHud.apply(this,arguments);installUI();renderHUD();return out;};}
  if(typeof v9Continue==='function'){const baseContinue=v9Continue;v9Continue=function(){const out=baseContinue.apply(this,arguments);if(S&&!C){installUI();seedCurrentMarker();save();}return out;};}
  if(typeof beginChosenRun==='function'){const baseBegin=beginChosenRun;beginChosenRun=function(){const out=baseBegin.apply(this,arguments);if(S&&!C){installUI();seedCurrentMarker();state();save();}return out;};}
  const style=document.createElement('style');style.id='v16-story-game-style';
  style.textContent=['#v16-chronicle-button{border-color:#c9a66a!important;color:#f6dfac!important;background:linear-gradient(135deg,#2b2115,#14110d)!important}','#v16-story-hud{display:block;margin:3px 0 7px;padding:6px 9px;border:1px solid rgba(201,164,92,.24);border-radius:7px;background:linear-gradient(90deg,rgba(27,22,16,.94),rgba(20,24,22,.92));color:#d7bd88;font-size:9px;letter-spacing:.07em;text-align:center;line-height:1.45}','.v16-dialogue-line{border-left-color:#8fbdad;background:linear-gradient(100deg,#24302b,#171d1a)}','@media(max-width:700px){#v16-story-hud{font-size:8px}.v16-dialogue-line p{font-size:11px}}'].join('\n');
  document.head.append(style);installUI();renderHUD();console.info('Hồng Hoang Lộ V16 gameplay integration loaded.');
})();