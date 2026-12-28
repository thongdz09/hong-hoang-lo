/* V15 — expanded companion quests, cinematic story scenes and strict ending gates.
   Content is based on story.md. Unapproved family details remain clues/records, not canon NPC appearances. */
(()=>{
  if(window.__HHL_THIEN_DANH_V15)return;
  window.__HHL_THIEN_DANH_V15=true;

  const V15_HEROES=['Hàn Phong','Liễu Nguyệt','Thạch Cương','Diệm Linh','Tạ Vân Chi'];

  const V15_TASKS=[
    {id:'H1',hero:'Hàn Phong',chapter:0,local:1,title:'Thẻ Gỗ Không Tên',objective:'Tìm nguồn gốc tấm thẻ gỗ và xác định vì sao nó xuất hiện gần Chuông Khai Mạch.',
     opening:'Trong rễ cây cổ thụ có một thẻ gỗ đã bị cạo sạch tên. Hàn Phong nhận ra cách khắc thuộc về Họ Giữ Danh, nhưng không thể nhớ ai đã trao nó cho mình.',
     dialogue:[['Hàn Phong','Kiếm tu · người nhận ra nét khắc','“Ta đã nhìn thấy kiểu khắc này trong mơ. Nó thuộc về một nơi mà ta không nhớ nổi.”'],['Liễu Nguyệt','Người nghe hồi âm','“Trên thẻ vẫn còn một tiếng gọi rất yếu. Nó không phải ký ức của cậu, mà là lời nhắn của người từng giữ nó.”']],
     choices:[{id:'record',label:'Ghi lại vết khắc và nghe hồi âm trước',flag:'records',trust:2},{id:'private',label:'Giữ tấm thẻ bên mình, chưa để ai chạm vào',flag:'truth',trust:1}],reward:'Hàn Phong nhớ lại một câu dặn về việc lưu danh chứng, nhưng không khôi phục được ký ức gia đình.'},
    {id:'L1',hero:'Liễu Nguyệt',chapter:0,local:2,title:'Tiếng Gọi Trong Bình',objective:'Xác định giọng nói trong chiếc bình hồi âm.',
     opening:'Chiếc bình Liễu Nguyệt mang theo khẽ rung. Từ đáy bình vang lên một tiếng gọi rất nhỏ, bị ngắt quãng như truyền qua nhiều lớp nước.',
     dialogue:[['Liễu Nguyệt','Y tu · người giữ bình hồi âm','“Đó là giọng Liễu An. Ta chắc chắn. Nhưng tiếng gọi không cho ta biết em đang ở đâu.”'],['Hàn Phong','Đồng đội','“Đừng ép chiếc bình trả lời. Có thể nó chỉ giữ được một phần âm thanh.”']],
     choices:[{id:'listen',label:'Lắng nghe và ghi lại từng âm tiết',flag:'records',trust:2},{id:'seal',label:'Niêm phong tạm thời để giữ tiếng gọi nguyên vẹn',flag:'pact',trust:1}],reward:'Bình hồi âm trở thành vật dẫn cho tuyến truyện của Liễu Nguyệt; chưa thể xác định vị trí Liễu An.'},
    {id:'T1',hero:'Thạch Cương',chapter:0,local:3,title:'Mười Ba Vết Khắc',objective:'Xác định vì sao phù văn có mười ba dấu chân trong khi hồ sơ chỉ ghi mười hai người bảo vệ.',
     opening:'Trên nền đá có mười ba dấu chân được khắc thành vòng. Bản ghi bên cạnh chỉ xác nhận mười hai người. Dấu cuối không có tên, nhưng Thạch Cương nhận ra vị trí của người đứng cạnh mình.',
     dialogue:[['Thạch Cương','Thể tu · người giữ lời thề','“Ta nhớ có người đứng bên trái. Hồ sơ nói không có ai. Ta không muốn tự bịa ra một cái tên để lấp chỗ trống.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Dấu thứ mười ba không phải nét thừa. Nó đã bị xóa khỏi bản ghi sau khi trận pháp khép lại.”']],
     choices:[{id:'trace',label:'Đối chiếu dấu chân với phù văn gốc',flag:'truth',trust:2},{id:'preserve',label:'Chép lại cả mười ba dấu, chưa kết luận danh tính',flag:'records',trust:1}],reward:'Thạch Cương nhớ lại mình từng tham gia một nghi thức tại Trấn Nhạc.'},
    {id:'D1',hero:'Diệm Linh',chapter:0,local:4,title:'Bản Vẽ Bị Thiêu',objective:'Tìm nguồn gốc mảnh bản vẽ có ký hiệu giống công thức Diệm Linh từng nghiên cứu.',
     opening:'Một mảnh bản vẽ cháy sém nằm dưới lớp rêu. Ký hiệu tuần hoàn trên đó giống một phần công thức Diệm Linh từng cải tiến, nhưng các đường dẫn năng lượng đã bị sửa theo hướng một chiều.',
     dialogue:[['Diệm Linh','Người nghiên cứu lò luyện','“Đây là nét vẽ của một hệ thống cũ. Ta từng cải tiến một phần cấu trúc tương tự, nhưng không biết nó được dùng để làm gì.”'],['Thạch Cương','Người đặt giới hạn','“Không biết mục đích không xóa được trách nhiệm. Ta cần biết công thức đã gây ra điều gì.”']],
     choices:[{id:'compare',label:'Công khai bản vẽ để cả đội kiểm chứng',flag:'records',trust:2},{id:'hold',label:'Giữ bản vẽ, tìm thêm chứng cứ trước khi kết luận',flag:'truth',trust:1}],reward:'Đội xác định công thức của Diệm Linh có liên hệ với một hệ thống cổ; chưa thể kết luận nó là thiết kế hoàn chỉnh.'},
    {id:'V1',hero:'Tạ Vân Chi',chapter:0,local:5,title:'Bản Đồ Không Có Điểm Đến',objective:'Tìm lý do Thiên Đồ thay đổi khi Chuông Khai Mạch vang lên.',
     opening:'Thiên Đồ tự dịch chuyển các đường mực. Những con đường vốn không giao nhau bỗng cùng hướng về một khoảng trắng dưới Thanh Khâu.',
     dialogue:[['Tạ Vân Chi','Người nhìn thấy các nhánh tương lai','“Bản đồ không chỉ đường đến một nơi. Nó đang chỉ ra một cấu trúc mà lịch sử đã bỏ quên.”'],['Hàn Phong','Người mang dấu vết Ô Trống','“Nếu nó muốn ta đi theo, ta càng cần biết ai đã vẽ đường.”']],
     choices:[{id:'record',label:'Ghi lại mọi biến đổi của Thiên Đồ',flag:'records',trust:2},{id:'trace',label:'Lần theo điểm giao nhau trên bản đồ',flag:'truth',trust:1}],reward:'Vân Chi phát hiện Thiên Đồ có liên hệ với một cấu trúc cổ ở Thanh Khâu.'},

    {id:'H2',hero:'Hàn Phong',chapter:1,local:1,title:'Căn Nhà Không Có Người',objective:'Tìm danh chứng còn sót lại trong căn nhà được cho là thuộc về Họ Giữ Danh.',
     opening:'Căn nhà không có người ở, nhưng đồ vật vẫn được sắp xếp như thể chủ nhân chỉ vừa rời đi. Hồ sơ trong ngăn bàn đều trống. Một vỏ kiếm cũ khớp với thanh kiếm Hàn Phong đang mang; cạnh đó là chiếc ghế nhỏ bị lệch.',
     dialogue:[['Hàn Phong','Kiếm tu','Hàn Phong vô thức sửa chiếc ghế. Cậu không nhớ nó thuộc về ai, nhưng bàn tay lại biết phải đặt chân ghế vào đâu.'],['Liễu Nguyệt','Y tu','“Đừng tự rút ký ức từ thẻ danh chứng. Nếu nó còn nối với Tầng Lõi, họ có thể lần theo dấu của chúng ta.”']],
     choices:[{id:'activate',label:'Kích hoạt thẻ danh chứng để lấy lại một mảnh ký ức',flag:'truth',trust:1,effect:'traceDebt'},{id:'compare',label:'Đối chiếu vỏ kiếm và hồ sơ mà không kích hoạt thẻ',flag:'records',trust:2}],reward:'Đội xác định gia tộc Hàn Phong từng lưu trữ dữ liệu danh chứng. Kích hoạt thẻ sẽ để lại dấu truy vết ở khu vực kế tiếp.'},
    {id:'L2',hero:'Liễu Nguyệt',chapter:1,local:2,title:'Một Ký Ức, Hai Người Giữ',objective:'Tìm cách khôi phục ký ức của Liễu An mà không làm tan hồi âm của linh hồn khác.',
     opening:'Một linh hồn trong băng đang giữ mảnh ký ức có giọng nói của Liễu An. Diệm Linh muốn đo cấu trúc trước khi can thiệp; Liễu Nguyệt muốn kéo em gái ra ngay.',
     dialogue:[['Liễu Nguyệt','Y tu','“Nếu đó là ký ức của em ta, ta không thể đứng nhìn nó tan đi.”'],['Diệm Linh','Người nghiên cứu lò luyện','“Nếu rút sai đường dẫn, ký ức của một người khác cũng sẽ tan. Ta cần biết ai đang cùng giữ nó.”'],['Liễu Nguyệt','Lời cảnh tỉnh','“Tôi không thể để sự thận trọng biến thành cái cớ để chậm trễ mãi.”']],
     choices:[{id:'extract',label:'Rút ngay phần hồi âm để giữ dấu vết của Liễu An',flag:'mercy',trust:1,effect:'echoScar'},{id:'ask',label:'Hỏi linh hồn đang giữ ký ức trước khi chạm vào',flag:'pact',trust:2}],reward:'Nếu rút hồi âm khi chưa có đồng thuận, linh hồn kia mất vĩnh viễn khả năng nhớ một người thân. Đội chỉ giữ lại được dấu chứng.'},
    {id:'V2',hero:'Tạ Vân Chi',chapter:1,local:4,title:'Tương Lai Không Được Nói Ra',objective:'Xác định nhánh tương lai về Liễu An có thể thay đổi hay không.',
     opening:'Thiên Đồ cho Vân Chi thấy một nhánh trong đó Liễu An không thể trở về. Cô sợ lời dự đoán sẽ khiến Liễu Nguyệt tuyệt vọng nên giữ kín.',
     dialogue:[['Tạ Vân Chi','Người nhìn thấy các nhánh tương lai','“Ta thấy một khả năng rất xấu. Ta đã không nói vì sợ nó trở thành điều duy nhất cậu nhìn thấy.”'],['Liễu Nguyệt','Người có quyền được biết','“Cô không thể chọn thay tôi điều tôi có thể chịu đựng. Im lặng cũng là một lựa chọn.”']],
     choices:[{id:'confess',label:'Nói rõ nhánh tương lai và cùng tìm cách thay đổi điều kiện',flag:'truth',trust:2},{id:'hide',label:'Tiếp tục giữ kín để tránh làm Liễu Nguyệt đau lòng',flag:'mercy',trust:0,effect:'withheldFuture'}],reward:'Vân Chi nhận ra im lặng cũng có hậu quả; nếu giấu sự thật, sự tin cậy giữa hai người bị tổn hại.'},

    {id:'T2',hero:'Thạch Cương',chapter:2,local:2,title:'Lời Thề Không Có Người Nhận',objective:'Tìm nguồn gốc lời thề đã phản ứng với giọng nói của Thạch Cương.',
     opening:'Một phong ấn cũ nhận ra giọng Thạch Cương. Trận pháp đề nghị ông thay cả đội thề giữ phong ấn để bảo vệ họ, nhưng lời thề ấy sẽ trói mọi người vào một mệnh lệnh.',
     dialogue:[['Thạch Cương','Thể tu','“Ta có thể chịu trách nhiệm. Nhưng ta không thể lấy lời thề của mình làm lời thề của cả đội.”'],['Hàn Phong','Người từng tự trả giá','“Ta đã từng nghĩ chịu mất tất cả là cách bảo vệ tốt nhất. Ta không muốn cậu lặp lại điều đó.”']],
     choices:[{id:'bind',label:'Thề thay cả đội để giữ phong ấn ngay lập tức',flag:'pact',trust:1,effect:'forcedOath'},{id:'refuse',label:'Từ chối lời thề thay người khác, tìm cách gỡ phong ấn',flag:'truth',trust:2}],reward:'Nếu nhận lời thề cưỡng ép, để giải thoát đồng đội Thạch Cương phải từ bỏ cảm giác cuối cùng về người từng đứng cạnh mình.'},
    {id:'D2',hero:'Diệm Linh',chapter:2,local:3,title:'Lò Tro Đỏ',objective:'Cùng Cửu Đăng tìm bản thiết kế gốc và cách dừng lò.',
     opening:'Lò luyện có cấu trúc gần giống công thức Diệm Linh từng cải tiến. Cửu Đăng giữ bản thiết kế cũ, nhưng nguyên mẫu tuần hoàn mới vẫn chưa có giới hạn tải hay cơ chế tự ngắt.',
     dialogue:[['Cửu Đăng','Người Lưu Trữ','“Hệ thống cũ từng cứu thành trì. Nhưng năng lượng thất thoát quá nhiều, và người ta đã lấy ký ức để bù vào.”'],['Diệm Linh','Người nghiên cứu','“Ta có thể thử khởi động vòng tuần hoàn mới. Nhưng nếu thiếu cơ chế dừng, nó có thể làm địa mạch suy yếu.”']],
     choices:[{id:'test',label:'Thử nghiệm nguyên mẫu ngay để đo giới hạn thật',flag:'truth',trust:1,effect:'prototypeOverload'},{id:'stabilize',label:'Tạm dừng, kiểm tra đường hồi và thiết kế cơ chế tự ngắt',flag:'records',trust:2}],reward:'Nếu thử nghiệm thiếu kiểm soát, nguyên mẫu quá tải và địa mạch suy yếu; đội phải khôi phục dòng năng lượng trước khi đi tiếp.'},

    {id:'H3',hero:'Hàn Phong',chapter:3,local:2,title:'Người Đứng Ngoài Ô Trống',objective:'Xác định chuyện gì đã xảy ra khi Hàn Phong cắt đường hồi danh.',
     opening:'Hồ sơ của Mặc Thư cho thấy Hàn Phong từng rời khỏi Ô Trống trong một biến cố. Cậu không dùng Ô Trống để xóa ai; cậu đã cắt đường dẫn cho phép Tầng Lõi truy vết.',
     dialogue:[['Tạ Vân Chi','Người giải thích cấu trúc','“Ô Trống là vị trí ngoại lệ, không phải quyền sở hữu. Cậu từng dùng nó để cắt đường truy vết.”'],['Thạch Cương','Người hỏi về cái giá','“Cậu có hỏi những người được cứu trước khi trả cái giá đó thay họ không?”'],['Liễu Nguyệt','Người nghe hồi âm','“Ta nghe thấy dấu vết của người thân cậu. Nhưng nó không đủ để dựng lại một ký ức hoàn chỉnh.”']],
     choices:[{id:'witness',label:'Chấp nhận vai trò nhân chứng, để quyền xác nhận được phân tán',flag:'pact',trust:2,effect:'reverseConsent',canonical:'witness'},{id:'claim',label:'Tìm cách giành lại quyền điều phối danh chứng',flag:'truth',trust:0,canonical:'owner'}],reward:'Hàn Phong biết mình từng cứu những người bị truy vết, nhưng không thể khôi phục toàn bộ ký ức gia đình.'},
    {id:'T3',hero:'Thạch Cương',chapter:3,local:3,title:'Người Thứ Mười Ba',objective:'Tìm dấu vết Từ Mặc trong lời thề và xác định ai đã tự nguyện ở lại.',
     opening:'Hồ sơ của Mặc Thư xác nhận Từ Mặc là người thứ mười ba. Ông đã tự nguyện ở lại bên ngoài cổng Trạm Trấn Nhạc để che cho đoàn người, nhưng đoàn người ngoài cổng chưa từng được hỏi.',
     dialogue:[['Liễu Nguyệt','Người nghe hồi âm','“Từ Mặc không muốn ai khác chịu thay mình.”'],['Hàn Phong','Người giữ danh chứng','“Hồ sơ có thể giữ tên ông ấy, nhưng không thể quyết định thay ông ấy.”'],['Thạch Cương','Người từng đóng cổng','“Ta đã hứa không quên. Nhưng lời hứa của ta không được phép biến ông ấy thành một mệnh lệnh.”']],
     choices:[{id:'voluntary',label:'Ghi nhận lựa chọn tự nguyện của Từ Mặc và trả tên ông về hồ sơ',flag:'records',trust:2},{id:'replace',label:'Tìm người thay thế vị trí mà Từ Mặc từng giữ',flag:'truth',trust:0,effect:'replacementRisk'}],reward:'Thạch Cương hiểu Từ Mặc không muốn ai bị đưa vào vị trí của mình; trách nhiệm của ông là nhớ đúng sự thật.'},
    {id:'T4',hero:'Thạch Cương',chapter:5,local:3,title:'Lời Thề Mở',objective:'Thay lời thề cưỡng ép bằng quy tắc có đồng thuận và quyền rút lui.',
     opening:'Lời thề cũ vẫn giữ Trạm Trấn Nhạc đứng vững, nhưng nó không cho người tham gia quyền rời đi. Thạch Cương phải tự tay giải phóng nó, dù đó là thứ cuối cùng giúp ông tiếp tục.',
     dialogue:[['Thạch Cương','Thể tu','“Bảo vệ không có nghĩa là một người phải gánh thay tất cả. Người tham gia phải được hỏi và được quyền rút lui.”'],['Diệm Linh','Người thiết kế hệ thống','“Ta sẽ thiết kế cơ chế tự ngắt. Không một lời thề nào được dùng làm nhiên liệu.”']],
     choices:[{id:'open',label:'Thiết lập Lời Thề Mở: đồng thuận, giới hạn và quyền rút lui',flag:'pact',trust:2,canonical:'voluntary'},{id:'old',label:'Giữ lời thề cũ để bảo đảm ổn định tuyệt đối',flag:'truth',trust:0,canonical:'old-seal'}],reward:'Lời Thề Mở trở thành một trong năm điều kiện của Linh Hỏa Tân Nguyên.'},

    {id:'D3',hero:'Diệm Linh',chapter:4,local:3,title:'Người Viết Công Thức',objective:'Tìm cách vô hiệu hóa phần công thức bị lợi dụng và nói rõ mối liên hệ với Liễu An.',
     opening:'Sau Vạn Giới Tịch Danh, Diệm Linh nhận ra công thức mình từng cải tiến đang giúp hệ thống tăng hiệu suất truy vết. Cô cũng nhận ra cấu trúc ấy đang giữ một phần hồi âm của Liễu An.',
     dialogue:[['Diệm Linh','Người nghiên cứu','“Công thức của tôi đang giữ một phần hồi âm của Liễu An. Ở băng cốc tôi đã thấy dấu hiệu, nhưng lúc đó chưa chắc.”'],['Liễu Nguyệt','Người bị tổn thương','“Tôi không hỏi cậu sẽ làm gì. Tôi hỏi vì sao cậu im.”'],['Diệm Linh','Người nhận trách nhiệm','“Tôi không thể sửa sai bằng cách giấu thêm sự thật. Tôi sẽ cùng mọi người tìm cách dừng nó.”']],
     choices:[{id:'confess',label:'Thú nhận toàn bộ và chấp nhận Liễu Nguyệt chưa thể tha thứ',flag:'truth',trust:2,effect:'formulaConfessed'},{id:'conceal',label:'Chỉ nói phần công thức có thể sửa, tiếp tục giữ kín phần còn lại',flag:'records',trust:0,effect:'formulaHidden'}],reward:'Đội biết công thức có liên quan trực tiếp đến việc giữ Liễu An; xung đột giữa Liễu Nguyệt và Diệm Linh chưa được hòa giải.'},
    {id:'L3',hero:'Liễu Nguyệt',chapter:4,local:2,title:'Những Người Không Có Tên',objective:'Xác định những linh hồn đang bị cuốn vào cùng một mạng hồi âm.',
     opening:'Sau biến cố Vạn Giới Tịch Danh, hàng loạt hồi âm đứt đoạn. Liễu Nguyệt nhận ra Liễu An đã giữ một phần ký ức của nhiều linh hồn để họ không bị xóa hoàn toàn.',
     dialogue:[['Liễu Nguyệt','Y tu','“Nếu lấy toàn bộ phần ký ức ấy cho riêng em, những người khác sẽ mất dấu. Ta không thể gọi đó là cứu người.”'],['Tạ Vân Chi','Người từng giấu dự đoán','“Lần này ta sẽ nói hết những gì mình thấy. Cậu có quyền tự quyết.”']],
     choices:[{id:'network',label:'Tìm phương án thứ ba để các linh hồn tự nhận lại hồi âm',flag:'pact',trust:2,effect:'echoNetwork'},{id:'sister',label:'Ưu tiên gom ký ức về cho Liễu An trước',flag:'mercy',trust:0,effect:'singleRescue'}],reward:'Cứu riêng Liễu An bằng cách lấy lại toàn bộ ký ức sẽ khiến nhiều linh hồn khác mất dấu vết.'},

    {id:'H4',hero:'Hàn Phong',chapter:6,local:2,title:'Người Làm Chứng Cuối Cùng',objective:'Mở đường chứng thực cho Linh Hỏa Tân Nguyên mà không biến Ô Trống thành quyền lực cá nhân.',
     opening:'Tại Tầng Lõi, Hàn Phong nhớ lại khoảnh khắc cắt đường hồi danh. Những người lớn đã gật đầu, nhưng một đứa trẻ ngồi trên chiếc ghế nhỏ hỏi cậu đang làm gì. Cậu đã không trả lời.',
     dialogue:[['Hàn Phong','Người từng giữ Ô Trống','“Ta không dùng Ô Trống để xóa ai. Nhưng ta đã không hỏi tất cả những người bị ảnh hưởng.”'],['Liễu Nguyệt','Đồng đội','“Lần này cậu không cần quyết định một mình. Hãy hỏi chúng ta.”'],['Hàn Phong','Lời chứng','“Ta không muốn làm chủ danh chứng. Ta muốn mở đường để mọi người tự xác nhận sự tồn tại của nhau.”']],
     choices:[{id:'witness',label:'Từ chối quyền sở hữu, chỉ làm nhân chứng tạm thời',flag:'pact',trust:2,canonical:'witness',effect:'reverseConsent'},{id:'own',label:'Giữ quyền điều phối danh chứng lâu dài',flag:'truth',trust:0,canonical:'owner'}],reward:'Hàn Phong chỉ mở đường chứng thực; quyền xác nhận được phân tán cho những điểm neo tự nguyện.'},

    {id:'L4',hero:'Liễu Nguyệt',chapter:5,local:2,title:'Mạng Lưới Hồi Âm',objective:'Cùng Diệm Linh xây mạng lưới để từng linh hồn tự nhận lại ký ức.',
     opening:'Liễu Nguyệt và Diệm Linh đã hiểu rằng không thể kéo Liễu An ra bằng cách chiếm ký ức của những người khác. Họ thiết kế các điểm neo tự nguyện, mỗi linh hồn tự chọn phần ký ức muốn nhận lại.',
     dialogue:[['Liễu Nguyệt','Y tu','“Em có thể trở về không trọn vẹn. Nếu em vẫn có quyền lựa chọn, như vậy đã tốt hơn việc bị giữ làm vật chứa.”'],['Diệm Linh','Người sửa công thức','“Mạng lưới phải chia tải, có giới hạn và có quyền dừng. Không ai bị buộc phải giữ hồi âm.”']],
     choices:[{id:'third',label:'Chọn mạng hồi âm tự nguyện, chấp nhận Liễu An có thể không nhớ hết',flag:'pact',trust:2,canonical:'third-way',effect:'echoNetwork'},{id:'complete',label:'Dồn toàn bộ nguồn lực để khôi phục Liễu An nguyên vẹn',flag:'mercy',trust:0,canonical:'save-sister'}],reward:'Liễu Nguyệt hiểu tình thân không phải quyền sở hữu ký ức; phương án thứ ba không bảo đảm Liễu An trở về hoàn chỉnh.'},

    {id:'D4',hero:'Diệm Linh',chapter:5,local:4,title:'Ngọn Lửa Biết Tắt',objective:'Hoàn thiện vòng tuần hoàn có giới hạn tải, quyền dừng và cơ chế đồng thuận.',
     opening:'Cửu Đăng đưa cho Diệm Linh bản thiết kế cuối. Thiết kế hiệu suất cao có thể cung cấp đủ năng lượng ngay, nhưng không có cơ chế tự ngắt. Thiết kế an toàn hơn sẽ chậm, phải chấp nhận vài vùng xa tự chống chọi trong thời gian đầu.',
     dialogue:[['Cửu Đăng','Người Lưu Trữ','“Một lò luyện tốt không phải lò cháy mãi. Nó phải biết lúc nào cần dừng.”'],['Diệm Linh','Người chịu trách nhiệm','“Ta sẽ bỏ thiết kế hiệu suất cao nếu nó không cho người tham gia quyền dừng.”']],
     choices:[{id:'safe',label:'Hoàn thiện Linh Hỏa Tân Nguyên có giới hạn và tự ngắt',flag:'pact',trust:2,canonical:'new-system',effect:'newSystem'},{id:'efficient',label:'Chọn hiệu suất cao, giữ quyền điều phối tập trung',flag:'truth',trust:0,canonical:'central-system'}],reward:'Linh Hỏa Tân Nguyên chỉ hoàn thiện khi có cơ chế tự ngắt và quyền dừng; đây là điều kiện thứ tư.'},

    {id:'V3',hero:'Tạ Vân Chi',chapter:5,local:5,title:'Kiến Trúc Sư Không Phải Người Sáng Lập',objective:'Tìm bản thiết kế gốc và xác nhận vai trò của Tạ Huyền.',
     opening:'Bản ghi Tầng Lõi cho thấy Tạ Huyền được bảy người sáng lập mời thiết kế cấu trúc. Ông không phải người sáng lập thứ tám. Bản thiết kế có lỗ hổng cho phép giao thức khẩn cấp bị kéo dài vô hạn.',
     dialogue:[['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Ta thiết kế cấu trúc, không sáng lập quy luật. Ta đã để một lỗ hổng khiến điều khẩn cấp có thể kéo dài mãi.”'],['Tạ Vân Chi','Hậu duệ của kiến trúc sư','“Nếu ông biết nó sai, vì sao không sửa?”'],['Tạ Huyền','Người nhận trách nhiệm','“Ta đã tự giam mình để ngăn Thiên Khắc sửa Ô Trống. Nhưng ta không thể chọn thay con đường của các con.”']],
     choices:[{id:'rebuild',label:'Yêu cầu bản thiết kế gốc và quyền sửa lỗ hổng',flag:'truth',trust:2,effect:'coreBlueprint'},{id:'inherit',label:'Giữ nguyên thiết kế để không làm bất ổn Tầng Lõi',flag:'records',trust:0,effect:'inheritCore'}],reward:'Vân Chi hiểu mình không phải người kế vị bắt buộc; Tạ Huyền chỉ là kiến trúc sư được mời.'},

    {id:'V4',hero:'Tạ Vân Chi',chapter:6,local:3,title:'Thiên Đồ Không Chủ',objective:'Loại bỏ cơ chế một người chọn tương lai cho toàn bộ hệ thống.',
     opening:'Thiên Đồ có thể dự đoán một số nhánh và đánh giá rủi ro, nhưng bản thiết kế cũ cho phép một người chọn nhánh thay tất cả. Vân Chi phải phá bỏ cơ chế ấy, kể cả khi đó là công trình tổ tiên để lại.',
     dialogue:[['Tạ Vân Chi','Người nhìn thấy các nhánh tương lai','“Ta có thể nói nhánh nào ít rủi ro hơn. Ta không có quyền buộc mọi người đi theo nó.”'],['Tạ Huyền','Kiến trúc sư','“Hãy để Thiên Đồ cảnh báo, không ra lệnh. Mỗi điểm neo phải có quyền đồng thuận hoặc từ chối.”']],
     choices:[{id:'consent',label:'Cải tiến Thiên Đồ: chỉ đánh giá rủi ro, mỗi điểm neo tự nguyện',flag:'pact',trust:2,canonical:'consent',effect:'consentChart'},{id:'control',label:'Giữ một người điều phối nhánh tương lai để bảo đảm ổn định',flag:'truth',trust:0,canonical:'central-chart'}],reward:'Thiên Đồ trở thành công cụ đánh giá rủi ro, không phải quyền lực chọn thay thế giới.'}
  ];

  const V15_SCENES=[
    {id:1,title:'Tiếng Chuông Khai Mạch',tag:'HỒI I · MỞ ĐẦU BÍ ẨN',lines:[
      ['Hàn Phong','“Dấu khắc trên chuông giống nét của một thanh kiếm ta không nhớ đã gặp.”'],
      ['Tạ Vân Chi','“Ta nhìn thấy nhiều nhánh cùng bắt đầu từ tiếng chuông này. Nhưng không nhánh nào cho ta biết ai có quyền chọn thay chúng ta.”'],
      ['Tịch Lam','“Đừng vội đi tìm câu trả lời ở nơi có tiếng động lớn nhất. Hãy tìm người còn nhớ điều mà sử sách đã quên.”']
    ]},
    {id:2,title:'Căn Nhà Không Có Người',tag:'HỒI II · TUYẾN HÀN PHONG',lines:[
      ['Hàn Phong','“Ta không nhớ ai sống ở đây. Nhưng ta biết chiếc ghế này phải được kê lại.”'],
      ['Liễu Nguyệt','“Không nhớ một người không có nghĩa người đó chưa từng tồn tại.”'],
      ['Hàn Phong','“Vậy hãy giữ sự thật. Đừng tạo cho ta một ký ức chỉ để ta bớt đau.”']
    ]},
    {id:3,title:'Hai Người Cùng Giữ Một Ký Ức',tag:'HỒI II · LIỄU NGUYỆT VÀ DIỆM LINH',lines:[
      ['Liễu Nguyệt','“Nếu chậm thêm, hồi âm của em ta có thể tan mất.”'],
      ['Diệm Linh','“Nếu rút sai đường dẫn, một linh hồn khác sẽ mất ký ức. Ta cần hiểu cấu trúc trước khi chạm vào.”'],
      ['Liễu Nguyệt','“Ta cần cứu người, không phải chờ một công thức hoàn hảo.”'],
      ['Diệm Linh','“Vậy ta phải tìm cách vừa cứu người vừa không biến người khác thành cái giá.”']
    ]},
    {id:4,title:'Linh Hỏa Thất Bại',tag:'HỒI III · TUYẾN DIỆM LINH',lines:[
      ['Diệm Linh','“Ta đã nghĩ chỉ cần vòng tuần hoàn chạy được là đủ.”'],
      ['Cửu Đăng','“Một hệ thống không biết dừng chỉ là một lò cũ được đặt tên mới.”'],
      ['Thạch Cương','“Đừng yêu cầu người khác tin vào một thứ mà chính người thiết kế chưa thể tắt.”']
    ]},
    {id:5,title:'Mười Ba Dấu Chân',tag:'HỒI IV · TUYẾN THẠCH CƯƠNG',lines:[
      ['Thạch Cương','“Ta nhớ có mười ba người. Ta đã đóng cổng, nhưng không nhớ người đứng ngoài.”'],
      ['Liễu Nguyệt','“Từ Mặc đã tự nguyện ở lại. Đoàn người ngoài cổng thì không được hỏi.”'],
      ['Thạch Cương','“Ta sẽ nhớ cả hai sự thật, không chỉ lời thề của mình.”']
    ]},
    {id:6,title:'Hồ Sơ Không Có Người Viết',tag:'HỒI IV · BÍ MẬT CHUNG',lines:[
      ['Hàn Phong','“Họ Giữ Danh lưu những thứ bị xóa. Nhưng danh chứng của họ cũng bị dùng để truy vết.”'],
      ['Tạ Vân Chi','“Tạ Huyền thiết kế Tầng Lõi theo lời mời của bảy người sáng lập. Ông không phải người sáng lập thứ tám.”'],
      ['Thạch Cương','“Vậy hồ sơ không phải lời giải. Nó là bằng chứng để chúng ta hỏi tiếp.”']
    ]},
    {id:7,title:'Hai Chiếc Bát Ở Trấn Mộc Tê',tag:'HỒI V · HẬU QUẢ VẠN GIỚI TỊCH DANH',lines:[
      ['Lục Nương','“Ta không biết vì sao cứ dọn hai chiếc bát. Nhưng mỗi lần chỉ có một người ngồi ăn, ta vẫn thấy bàn ăn thiếu.”'],
      ['Liễu Nguyệt','“Tên ông ấy đã biến mất khỏi ký ức của bà. Nhưng dấu vết của cuộc sống chung vẫn còn.”'],
      ['Hàn Phong','“Đừng lấy khoảng trống ấy làm bằng chứng rằng ông chưa từng tồn tại.”']
    ]},
    {id:8,title:'Công Thức Đang Giữ Em Tôi',tag:'HỒI V · XUNG ĐỘT CHƯA HÒA GIẢI',lines:[
      ['Liễu Nguyệt','“Cậu nhận ra từ lúc nào?”'],
      ['Diệm Linh','“Ở băng cốc. Lúc đó tôi chưa chắc.”'],
      ['Liễu Nguyệt','“Trước là Vân Chi, giờ đến cậu.”'],
      ['Diệm Linh','“Tôi sẽ sửa.”'],
      ['Liễu Nguyệt','“Tôi không hỏi cậu sẽ làm gì. Tôi hỏi vì sao cậu im.”']
    ]},
    {id:9,title:'Liễu An Muốn Về Nhà',tag:'HỒI V–VI · CAO TRÀO TUYẾN LIỄU NGUYỆT',lines:[
      ['Liễu An · Hồi âm','“Chị ơi, đưa em về nhà. Em muốn nhớ mọi thứ như trước.”'],
      ['Liễu Nguyệt','“Nếu chị lấy lại toàn bộ ký ức của em, những linh hồn khác có thể mất dấu.”'],
      ['Tịch Lam','“Không ai được chọn thay cô. Nhưng cô cũng không được quên rằng những người khác có quyền được nhớ.”'],
      ['Liễu Nguyệt','“Em có thể trở về không trọn vẹn. Chị vẫn sẽ để em tự chọn.”']
    ]},
    {id:10,title:'Chiếc Ghế Nhỏ',tag:'HỒI VI · CAO TRÀO TUYẾN HÀN PHONG',lines:[
      ['Hàn Phong','“Ta nhớ có người ngồi trên chiếc ghế ấy. Ta đã cắt đường truy vết, nhưng không trả lời câu hỏi của người đó.”'],
      ['Thạch Cương','“Lần này đừng tự quyết định cái giá thay cả đội.”'],
      ['Hàn Phong','“Ta muốn hỏi trước khi chọn. Cả bốn người đều có quyền biết.”']
    ]},
    {id:11,title:'Lời Thề Không Còn Xiềng Xích',tag:'HỒI VI · CAO TRÀO TUYẾN THẠCH CƯƠNG',lines:[
      ['Thạch Cương','“Ta từng nghĩ lời thề không được rút lại. Nhưng một lời thề cưỡng ép không thể đại diện cho người chưa từng đồng ý.”'],
      ['Liễu Nguyệt','“Từ Mặc không muốn ai chịu thay ông ấy.”'],
      ['Thạch Cương','“Vậy ta sẽ giải phóng lời thề cũ. Người ở lại phải là người tự chọn.”']
    ]},
    {id:12,title:'Người Kiến Trúc Sư Cuối Cùng',tag:'HỒI VI · CAO TRÀO TUYẾN TẠ VÂN CHI',lines:[
      ['Tạ Huyền','“Ta thiết kế Tầng Lõi, nhưng đã để giao thức khẩn cấp không có điểm dừng.”'],
      ['Tạ Vân Chi','“Ta không muốn kế thừa quyền chọn tương lai cho người khác.”'],
      ['Tạ Huyền','“Vậy hãy sửa nó. Đừng lặp lại sai lầm của ta bằng cách biến dự đoán thành mệnh lệnh.”']
    ]},
    {id:13,title:'Năm Điểm Neo',tag:'HỒI VII · CẢ NĂM CÙNG MỞ KHÓA',lines:[
      ['Hàn Phong','“Ta mở đường chứng thực, nhưng không sở hữu tên của ai.”'],
      ['Liễu Nguyệt','“Ta phân phối hồi âm để mỗi linh hồn tự nhận lại ký ức.”'],
      ['Thạch Cương','“Ta đặt lời thề mở, có quyền đồng thuận và rút lui.”'],
      ['Diệm Linh','“Ta hoàn thiện vòng tuần hoàn có giới hạn và cơ chế tự ngắt.”'],
      ['Tạ Vân Chi','“Ta để Thiên Đồ đánh giá rủi ro, không chọn thay bất kỳ ai.”']
    ]},
    {id:14,title:'Ô Trống Cuối Cùng',tag:'HỒI VII · KẾT CỤC THẾ GIỚI',lines:[
      ['Thiên Khắc','“Ta từng cứu thế giới khi mọi thứ sắp sụp đổ. Ta chọn cưỡng ép vì không còn thời gian.”'],
      ['Tạ Huyền','“Một giải pháp khẩn cấp không thể trở thành luật vĩnh viễn chỉ vì người thiết kế sợ sửa nó.”'],
      ['Nhân vật chính','“Thế giới có thể cần một điểm cân bằng. Nhưng không ai có quyền sở hữu sự tồn tại của người khác.”']
    ]}
  ];

  function v15State(){
    if(!S?.v12)return null;
    const v=S.v12;
    v.v15??={version:15,tasks:{},taskChoices:{},scenes:[],sceneQueue:[],activeScene:null,flags:{},trackingDebt:false,reverseNameConsent:false,echoScar:false,prototypeOverload:false};
    v.v15.tasks??={};v.v15.taskChoices??={};v.v15.scenes??=[];v.v15.sceneQueue??=[];v.v15.flags??={};
    return v.v15;
  }
  function v15Save(){
    if(S?.v9&&!C&&typeof v9SaveHub==='function')v9SaveHub();
  }
  function v15TaskDone(id){return !!v15State()?.tasks?.[id];}
  function v15HeroDone(name){return V15_TASKS.filter(t=>t.hero===name).every(t=>v15TaskDone(t.id));}
  function v15HeroProgress(name){return V15_TASKS.filter(t=>t.hero===name&&v15TaskDone(t.id)).length;}
  function v15TaskAtFloor(floor){
    const chapter=Math.floor((floor-1)/WEEK_FLOORS),local=floorInWeek(floor);
    return V15_TASKS.find(t=>t.chapter===chapter&&t.local===local&&!v15TaskDone(t.id))||null;
  }
  function v15PlaceTask(map,task){
    if(!map?.marks||!map?.g||!map?.p)return false;
    let spots=typeof v11Free==='function'?v11Free(map,3,13):[];
    if(!spots.length){
      spots=[];
      for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++)
        if(map.g[y][x]&&!map.marks[y][x]&&!map.mons?.some(m=>m.x===x&&m.y===y))spots.push({x,y});
    }
    if(!spots.length)return false;
    const pos=spots[Math.floor(Math.random()*spots.length)];
    map.marks[pos.y][pos.x]='Q';
    return true;
  }
  const v15GenFloorBase=genFloor;
  genFloor=function(floor){
    const map=v15GenFloorBase(floor);
    try{const task=v15TaskAtFloor(floor);if(task)v15PlaceTask(map,task);}catch(e){console.warn('V15 map quest placement',e);}
    return map;
  };
  function v15SeedCurrentMap(){
    if(!S?.marks||!S?.g)return;
    if(S.marks.some(row=>row.includes('Q')))return;
    const task=v15TaskAtFloor(S.floor||1);
    if(task){const map={g:S.g,p:S.p,marks:S.marks,mons:S.mons};if(v15PlaceTask(map,task))paint();}
  }

  function v15DialogueNode(speaker,role,line){
    const box=document.createElement('section');box.className='v15-dialogue-line';
    const b=document.createElement('b');b.textContent=speaker;
    const small=document.createElement('small');small.textContent=role;
    const p=document.createElement('p');p.textContent=line;
    box.append(b,small,p);return box;
  }
  function v15QueueScene(id){
    const st=v15State();if(!st||st.scenes.includes(id)||st.sceneQueue.includes(id)||st.activeScene===id)return;
    st.sceneQueue.push(id);
  }
  function v15PlayNextScene(){
    const st=v15State();if(!st||st.activeScene)return;
    const id=st.sceneQueue.shift();if(!id)return;
    const scene=V15_SCENES.find(x=>x.id===id);if(!scene)return;
    st.activeScene=id;v15Save();
    const nodes=[P_('p',scene.tag,'sm'),...scene.lines.map(l=>v15DialogueNode(l[0],l[1]||'Đồng hành',l[2])),P_('p','Cảnh này đã được lưu vào biên niên sử. Lựa chọn trước đó vẫn được giữ nguyên.','sm')];
    openPanel(scene.title,nodes,[{l:'Tiếp tục',f:()=>{
      const current=v15State();if(current){current.scenes.push(id);current.activeScene=null;}
      v15Save();closePanel();setTimeout(v15PlayNextScene,90);
    }}]);
  }
  function v15AppendSceneToCurrentPanel(id){
    const st=v15State(),scene=V15_SCENES.find(x=>x.id===id);
    if(!st||!scene||st.scenes.includes(id))return;
    st.scenes.push(id);
    const body=$('pbody');if(!body)return;
    body.appendChild(P_('p',scene.title+' · '+scene.tag,'item'));
    scene.lines.forEach(l=>body.appendChild(v15DialogueNode(l[0],l[1]||'Đồng hành',l[2])));
  }
  function v15QueueSceneConditions(task){
    if(task.id==='H2')v15QueueScene(2);
    if(task.id==='L2')v15QueueScene(3);
    if(task.id==='D2')v15QueueScene(4);
    if(task.id==='T3')v15QueueScene(5);
    if(v15TaskDone('H3')&&v15TaskDone('T3'))v15QueueScene(6);
    if(task.id==='D3'&&v15TaskDone('L3')||task.id==='L3'&&v15TaskDone('D3'))v15QueueScene(8);
    if(task.id==='L4')v15QueueScene(9);
    if(task.id==='T4')v15QueueScene(11);
    if(task.id==='V3')v15QueueScene(12);
    if(V15_HEROES.every(v15HeroDone))v15QueueScene(13);
  }
  function v15CompleteTask(task,choice,x,y){
    const v=v12State(),st=v15State();if(!v||!st||st.tasks[task.id])return;
    st.tasks[task.id]=true;st.taskChoices[task.id]=choice.id;
    if(choice.flag)v12SetFlag(choice.flag);
    v.companion_trust[task.hero]=(v.companion_trust[task.hero]||0)+(choice.trust||0);
    v.companion_choice_personal??={};v.companion_choice_personal[task.hero]=choice.canonical||choice.id;
    if(choice.effect){
      if(choice.effect==='traceDebt')st.trackingDebt=true;
      if(choice.effect==='echoScar')st.echoScar=true;
      if(choice.effect==='forcedOath')st.forcedOath=true;
      if(choice.effect==='prototypeOverload')st.prototypeOverload=true;
      if(choice.effect==='withheldFuture'){st.flags.futureHidden=true;v.companion_trust['Liễu Nguyệt']=Math.max(0,(v.companion_trust['Liễu Nguyệt']||0)-1);}
      if(choice.effect==='formulaConfessed')st.flags.formulaConfessed=true;
      if(choice.effect==='formulaHidden')st.flags.formulaHidden=true;
      if(choice.effect==='echoNetwork')st.flags.echoNetwork=true;
      if(choice.effect==='singleRescue')st.flags.singleRescue=true;
      if(choice.effect==='replacementRisk')st.flags.replacementRisk=true;
      if(choice.effect==='newSystem'){v.linh_hoa_tan_nguyen=true;st.flags.newSystem=true;}
      if(choice.effect==='coreBlueprint'){st.flags.coreBlueprint=true;v.founder_archive=true;}
      if(choice.effect==='inheritCore')st.flags.inheritCore=true;
      if(choice.effect==='consentChart')st.flags.consentChart=true;
      if(choice.effect==='reverseConsent')st.reverseNameConsent=true;
    }
    if(choice.canonical)v.companion_choice[task.hero]=choice.canonical;
    if(task.id==='H4'&&choice.canonical==='witness')st.reverseNameConsent=true;
    if(task.id==='T4'&&choice.canonical==='voluntary')st.flags.openOath=true;
    if(task.id==='L4'&&choice.canonical==='third-way')st.flags.echoNetwork=true;
    if(task.id==='D4'&&choice.canonical==='new-system')v.linh_hoa_tan_nguyen=true;
    if(task.id==='V4'&&choice.canonical==='consent')st.flags.consentChart=true;
    if(task.reward){v12Record(task.title+' · '+task.reward);}
    st.flags['task_'+task.id]=true;
    if(v15HeroDone(task.hero)){
      v.companion_quest_done??=[];
      if(!v.companion_quest_done.includes(task.hero))v.companion_quest_done.push(task.hero);
    }
    if(S.marks?.[y])S.marks[y][x]=null;
    S.mats=(S.mats||0)+1;
    V9Core.record(S.v9,'Nhiệm vụ cá nhân · '+task.hero+' · '+task.title+' · '+choice.label+'.');
    v15QueueSceneConditions(task);
    v9Ach('archive');v9Check();
    v15Save();closePanel();paint();
    setTimeout(v15PlayNextScene,100);
  }

  function v15OpenTask(x,y){
    const st=v15State();if(!st)return;
    const floor=S.floor||1,task=v15TaskAtFloor(floor);
    if(!task){S.marks[y][x]=null;paint();return;}
    const nodes=[
      P_('p','TUYẾN NHÂN VẬT · '+task.hero.toUpperCase()+' · '+task.id,'sm'),
      P_('p',task.opening,'item'),
      ...task.dialogue.map(d=>v15DialogueNode(d[0],d[1],d[2])),
      P_('p','Mục tiêu: '+task.objective,'sm'),
      P_('p','Lựa chọn này sẽ được lưu vào hồ sơ nhân vật và có thể ảnh hưởng đến điều kiện kết thúc.','sm')
    ];
    openPanel(task.title,nodes,task.choices.map(choice=>({l:choice.label,f:()=>v15CompleteTask(task,choice,x,y)})));
  }

  function v15Glyph(baseGlyph){
    glyph=function(k,x,y,size){
      if(k==='Q'){
        ctx.save();const r=size*.47;
        ctx.fillStyle='rgba(12,24,22,.96)';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle='#e7c47b';ctx.lineWidth=Math.max(1.6,size*.06);ctx.stroke();
        ctx.fillStyle='#f1dba5';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+Math.max(9,size*.62)+'px serif';ctx.fillText('緣',x,y+size*.015);ctx.restore();return;
      }
      return baseGlyph(k,x,y,size);
    };
  }
  const v15BaseGlyph=glyph;v15Glyph(v15BaseGlyph);
  const v15BaseTile=tile;
  tile=function(k,x,y){
    if(k==='Q'){v15OpenTask(x,y);return;}
    return v15BaseTile(k,x,y);
  };

  function v15AllTasksComplete(){return V15_HEROES.every(v15HeroDone)&&V15_TASKS.every(t=>v15TaskDone(t.id));}
  const v15CanHumanBase=v12CanHumanEnding;
  v12CanHumanEnding=function(v){
    if(!v||!v15AllTasksComplete())return false;
    if(v.companion_choice?.['Hàn Phong']!=='witness')return false;
    const st=v15State();if(!st?.reverseNameConsent)return false;
    return v15CanHumanBase(v);
  };

  const v15BaseQuest=v12Quest;
  v12Quest=function(name,choice,trust){
    const result=v15BaseQuest(name,choice,trust);
    const v=v12State();
    if(v&&!v15HeroDone(name))v.companion_quest_done=v.companion_quest_done.filter(x=>x!==name);
    return result;
  };

  const v15BaseAfterFragment=v12AfterFragment;
  v12AfterFragment=function(chapter){
    v15BaseAfterFragment(chapter);
    if(chapter===4)v15AppendSceneToCurrentPanel(7);
    if(chapter===5&&S?.v12?.reverse_name_done)v15AppendSceneToCurrentPanel(12);
  };

  const v15BasePrologue=v12Prologue;
  v12Prologue=function(){
    v15BasePrologue();
    const body=$('pbody');
    if(body){
      body.appendChild(P_('p','Hàn Phong nhận ra dấu khắc trên Chuông Khai Mạch. Tạ Vân Chi nhìn thấy nhiều nhánh tương lai nhưng chưa thể giải thích vì sao tất cả cùng bắt đầu từ một khoảng trống.','item'));
      body.appendChild(P_('p','Cả năm người sẽ luôn ở trong một đội. Người chơi chỉ chọn nhân vật chính để thay đổi góc nhìn, không chọn ai được phép đi cùng.','sm'));
      const st=v15State();if(st&&!st.scenes.includes(1))st.scenes.push(1);
    }
  };

  const v15BaseChapterIntro=v12ChapterIntro;
  v12ChapterIntro=function(){
    v15BaseChapterIntro();
    if(S?.v9?.chapter===5&&v15TaskDone('H3'))v15AppendSceneToCurrentPanel(10);
  };
  const v15BaseReverseName=v12OpenReverseName;
  v12OpenReverseName=function(){
    if(!v15State()?.reverseNameConsent){
      openPanel('CHƯA ĐỦ ĐỒNG THUẬN',[
        P_('p','Nghi Thức Phản Danh không thể chỉ dựa vào quyền truy cập Tầng Lõi. Ít nhất một đồng đội phải hiểu cái giá và tự nguyện đồng thuận.','item'),
        P_('p','Hãy hoàn thành tuyến Hàn Phong hoặc Lời Thề Mở của Thạch Cương để ghi nhận sự đồng thuận.','sm')
      ],[{l:'Trở lại điều tra',f:closePanel}]);
      return;
    }
    return v15BaseReverseName();
  };

  const v15BaseOpenEnding=v12OpenEnding;
  v12OpenEnding=function(){
    v15BaseOpenEnding();
    const body=$('pbody');if(!body)return;
    body.appendChild(P_('p','Thiên Khắc: “Ta từng cứu thế giới khi mọi thứ sắp sụp đổ. Ta chọn cưỡng ép vì không còn thời gian.”','item'));
    body.appendChild(P_('p','Tạ Huyền: “Một giải pháp khẩn cấp không thể trở thành luật vĩnh viễn chỉ vì người thiết kế sợ sửa nó.”','item'));
    body.appendChild(P_('p','Nhân vật chính: “Thế giới có thể cần một điểm cân bằng. Nhưng không ai có quyền sở hữu sự tồn tại của người khác.”','item'));
    const st=v15State();if(st&&!st.scenes.includes(14))st.scenes.push(14);
  };

  const v15BasePersonalEpilogues=v12PersonalEpilogues;
  v12PersonalEpilogues=function(ending){
    const out=v15BasePersonalEpilogues(ending);
    const v=v12State(),st=v15State();
    const extra={
      'Hàn Phong':ending.id==='human'
        ?'Hàn Phong từ chối làm chủ Ô Trống. Đường chứng thực được phân tán; cậu không lấy lại toàn bộ ký ức gia đình, nhưng lần cuối đã hỏi bốn đồng đội trước khi lựa chọn.'
        :ending.id==='break'
          ?'Hàn Phong phân tán danh chứng cho các cộng đồng, giúp họ tự lưu giữ sự thật về nhau.'
          :'Hàn Phong trở thành người bảo quản danh chứng trong một hệ thống tập trung và luôn phải cảnh giác quyền lực ấy.',
      'Liễu Nguyệt':ending.id==='human'
        ?'Mạng hồi âm tự nguyện được hoàn thiện. Liễu An có thể trở về với những khoảng trống ký ức; cô được tự quyết định cuộc sống của mình, không bị bảo đảm sẽ nhớ lại chị.'
        :ending.id==='break'
          ?'Liễu Nguyệt giúp giải phóng nhiều hồi âm khỏi Tầng Lõi, nhưng một số ký ức không thể phục hồi.'
          :'Liễu Nguyệt quản lý kho hồi âm trong hệ thống tập trung; Liễu An được lưu giữ nhưng chưa chắc có thể trở về.',
      'Thạch Cương':ending.id==='human'
        ?'Thạch Cương giải phóng lời thề cưỡng ép và dựng Lời Thề Mở. Từ Mặc được ghi nhớ mà không bị biến thành vật hiến tế.'
        :ending.id==='break'
          ?'Thạch Cương dẫn người dân tự bảo vệ Trấn Nhạc, không còn giữ cổng bằng một lời thề trói buộc.'
          :'Thạch Cương tiếp tục canh Trấn Nhạc theo quy tắc cũ đã được giới hạn.',
      'Diệm Linh':ending.id==='human'
        ?'Diệm Linh hoàn thiện Linh Hỏa Tân Nguyên với giới hạn tải, cơ chế tự ngắt và quyền dừng của người tham gia.'
        :ending.id==='break'
          ?'Diệm Linh cùng Cửu Đăng tháo dỡ lò trung tâm và hướng dẫn các vùng tự xây dựng nguồn năng lượng riêng.'
          :'Diệm Linh bảo trì lò luyện trung tâm và tiếp tục đấu tranh để đặt giới hạn cho hệ thống.',
      'Tạ Vân Chi':ending.id==='human'
        ?'Tạ Vân Chi biến Thiên Đồ thành công cụ đánh giá rủi ro; mỗi điểm neo có quyền đồng thuận hoặc từ chối.'
        :ending.id==='break'
          ?'Tạ Vân Chi phá cơ chế điều khiển tương lai và để các vùng tự lựa chọn con đường riêng.'
          :'Tạ Vân Chi vận hành Thiên Đồ trong hệ thống tập trung, với trách nhiệm nặng nề trước các quyết định.'
    };
    return [...out,...V15_HEROES.map(n=>n+' · '+extra[n])];
  };

  function v15OpenChronicle(){
    const v=v12State(),st=v15State(),chapter=S.v9.chapter,frag=v.fragments||[];
    const nodes=[P_('p','THIÊN DANH BIẾN · HỒ SƠ HÀNH TRÌNH','sm'),
      P_('p',(V12_CHAPTERS[chapter]?.name||'Hồi chưa xác định')+' · '+(V12_CHAPTERS[chapter]?.place||''),'item'),
      P_('p','Mảnh Thiên Danh: '+frag.length+'/7 · Ô Trống: '+(v.right_state||'chưa thức tỉnh')+' · Vạn Giới Tịch Danh: '+(v.van_gioi_tich_danh?'đã kích hoạt':'chưa kích hoạt'),'sm')];
    for(const name of V15_HEROES){
      const done=v15HeroProgress(name),items=V15_TASKS.filter(t=>t.hero===name);
      const copy=items.map(t=>(v15TaskDone(t.id)?'✓ ':'◇ ')+t.id+' · '+t.title).join('\n');
      const section=document.createElement('section');section.className='v9-entry';
      section.append(P_('b',name+' · '+done+'/4 nhiệm vụ'),P_('p',copy,'sm'));nodes.push(section);
    }
    const pending=V15_TASKS.filter(t=>!v15TaskDone(t.id));
    nodes.push(P_('p',pending.length?'Nhiệm vụ cá nhân tiếp theo: '+pending[0].hero+' · '+pending[0].title:'Đã hoàn thành cả 20 nhiệm vụ cá nhân.','item'));
    nodes.push(P_('p','Linh Hỏa Tân Nguyên: '+(v.linh_hoa_tan_nguyen?'đã hoàn thiện':'chưa hoàn thiện')+' · Hồ sơ bảy người sáng lập: '+(v.founder_archive?'đã phục hồi':'chưa phục hồi')+' · Nghi Thức Phản Danh: '+(v.reverse_name_done?'đã thực hiện':'chưa thực hiện'),'sm'));
    openPanel('BIÊN NIÊN THIÊN DANH',nodes,[{l:'Đóng biên niên',f:closePanel}]);
  }
  const v15BaseBeginChosenRun=beginChosenRun;
  beginChosenRun=function(){
    v15BaseBeginChosenRun();
    if(S&&!C){v15SeedCurrentMap();v15InstallUI();v15Save();}
  };
  // The original button captured the pre-V12 handler during initial page boot. Rebind it to the five-party start flow.
  const oldStartButton=$('start-begin');
  if(oldStartButton){
    const freshStartButton=oldStartButton.cloneNode(true);
    oldStartButton.replaceWith(freshStartButton);
    freshStartButton.addEventListener('click',()=>beginChosenRun());
  }

  function v15RenderHUD(){
    if(!S?.v12||!document.body.classList.contains('game-started'))return;
    let el=$('v12-story-hud');
    if(!el){el=P_('div');el.id='v12-story-hud';$('worldline')?.after(el);}
    const v=v12State(),st=v15State(),week=S.week||1,chapter=V12_CHAPTERS[week-1];
    const count=V15_TASKS.filter(t=>t.chapter===week-1&&v15TaskDone(t.id)).length;
    el.textContent=(chapter?.name||'THIÊN DANH BIẾN')+' · '+(v.fragments.length||0)+'/7 MẢNH · '+V15_HEROES.reduce((n,h)=>n+v15HeroProgress(h),0)+'/20 NHIỆM VỤ';
    el.title='S: chính truyện · Q: nhiệm vụ đồng hành · Nhấn Biên Niên để xem tiến độ.';
    el.dataset.chapter=String(week-1);el.dataset.localCount=String(count);
  }
  function v15InstallUI(){
    const side=$('map-area')?.querySelector('.side');
    if(side&&!$('v15-chronicle-button')){
      const b=BTN('📜 Biên Niên',v15OpenChronicle);b.id='v15-chronicle-button';side.appendChild(b);
    }
    v15RenderHUD();
  }
  const v15BaseHud=v12Hud;
  v12Hud=function(){v15BaseHud();v15InstallUI();v15RenderHUD();};
  const v15BasePaint=paint;
  paint=function(){v15BasePaint();v15RenderHUD();};
  const v15BaseContinue=v9Continue;
  v9Continue=function(){v15BaseContinue();if(S&&!C){v15SeedCurrentMap();v15InstallUI();v15Save();}};
  const v15BaseBegin=beginChosenRun;
  beginChosenRun=function(){v15BaseBegin();if(S&&!C){v15SeedCurrentMap();v15InstallUI();v15Save();}};

  const style=document.createElement('style');
  style.id='v15-expanded-story-style';
  style.textContent=[
    '#v12-story-hud{display:block;margin:6px 0;padding:8px 11px;border:1px solid rgba(198,163,99,.32);border-radius:8px;background:linear-gradient(90deg,rgba(22,40,33,.96),rgba(29,25,20,.96));color:#f0d69c;font-size:10px;letter-spacing:.08em;text-align:center;line-height:1.5}',
    '.v15-dialogue-line{margin:7px 0;padding:9px 11px;border-left:2px solid #c9a66a;border-radius:0 7px 7px 0;background:linear-gradient(100deg,#2b2b22,#181c19);display:flex;flex-direction:column;gap:3px}',
    '.v15-dialogue-line b{color:#f0d8a5;font-size:12px}.v15-dialogue-line small{color:#9db9aa;font-size:9px;letter-spacing:.08em}.v15-dialogue-line p{margin:2px 0;color:#eee5d2;font-size:12px;line-height:1.65}',
    '#v15-chronicle-button{border-color:#94794c;color:#f3dba8}',
    '@media(max-width:700px){#v12-story-hud{font-size:9px}.v15-dialogue-line p{font-size:11px}}'
  ].join('\n');
  document.head.append(style);
  v15InstallUI();
  console.info('Thiên Danh Biến V15 expanded narrative loaded: 20 personal missions, 14 scenes.');
})();