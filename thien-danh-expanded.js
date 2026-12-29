/* V15 — expanded companion quests, cinematic story scenes and strict ending gates.
   Content is based on story.md. Unapproved family details remain clues/records, not canon NPC appearances. */
(()=>{
  if(window.__HHL_THIEN_DANH_V15)return;
  window.__HHL_THIEN_DANH_V15=true;

  const V15_HEROES=(window.HHL_CONFIG?.HERO_NAMES?[...window.HHL_CONFIG.HERO_NAMES]:['Hàn Phong','Liễu Nguyệt','Thạch Cương','Diệm Linh','Tạ Vân Chi']);

  const V15_RECRUIT_ORDER=(window.HHL_CONFIG?.RECRUIT_ORDER?window.HHL_CONFIG.RECRUIT_ORDER.map(x=>({...x})):[
    {name:'Hàn Phong',chapter:0,place:'Thanh Khâu Cổ Lâm'},
    {name:'Liễu Nguyệt',chapter:1,place:'Hàn Uyên Băng Cốc'},
    {name:'Diệm Linh',chapter:2,place:'Xích Viêm Hỏa Vực'},
    {name:'Thạch Cương',chapter:3,place:'Vạn Cốt Hoang Nguyên'},
    {name:'Tạ Vân Chi',chapter:5,place:'Cửu Thiên Lôi Trì'}
  ]);
  const V15_RECRUIT_STORIES={
    'Hàn Phong':{
      intro:[['Tàn Thanh','Người Giữ Nghi Lễ','“Người đứng bên gốc chuông kia không phải khách qua đường bình thường. Cậu ấy từng giữ Ô Trống, rồi tự nguyện từ bỏ để cắt đường truy vết của Tầng Lõi. Từ đó, ký ức về gia tộc cũng biến mất.”'],['Hàn Phong','Kiếm tu · người lữ hành','“Ta không nhớ ngươi, cũng không nhớ vì sao thanh kiếm này có dấu khắc ấy. Ta đang tìm bằng chứng, không tìm một người hứa sẽ trả lại quá khứ.”'],['Nhân vật chính','Người vừa gặp Hàn Phong','“Ta không thể hứa sẽ khôi phục điều ngươi đã mất. Nhưng ta có thể cùng ngươi tìm ra chuyện gì đã xảy ra.”']],
      witness:[['Lục Nương','Người dân Trấn Mộc Tê','“Cậu kiếm tu ấy đã giúp ta chép lại tên Lâm Dư. Cậu ấy không hỏi ta có thể trả ơn gì, chỉ bảo đừng để người khác tự điền tên chồng ta vào khoảng trắng.”'],['Hàn Phong','Kiếm tu','“Ta không nhớ mình từng làm vậy. Nhưng nếu bà còn nhớ, lời kể ấy đáng được ghi lại.”']],
      proof:[['Tàn Thanh','Người Giữ Nghi Lễ','“Mảnh thẻ này thuộc về Họ Giữ Danh. Nó xác nhận Hàn Phong từng cắt đường hồi danh để ngăn Tầng Lõi truy vết những người vô tội. Nó không thể trả lại ký ức gia đình.”'],['Hàn Phong','Kiếm tu','“Vậy ta đã cứu họ, nhưng không thể nhớ họ. Ta muốn đi đến tận cùng để biết cái giá ấy đã rơi lên những ai.”']],
      invitation:[['Hàn Phong','Kiếm tu','“Ta chưa lấy lại được ký ức. Nhưng ta đã thấy cách ngươi đối diện với Lục Nương: ngươi không tự bịa một cái tên để lấp chỗ trống. Ta muốn đi cùng để tìm sự thật, và để ngăn Ô Trống trở thành quyền lực của một người.”']]
    },
    'Liễu Nguyệt':{
      intro:[['Liễu Nguyệt','Y tu · người giữ bình hồi âm','“Người trong bình là tiếng gọi cuối cùng của Liễu An. Ta đã tìm rất lâu, nhưng mỗi lần cố kéo tiếng gọi về, một hồi âm khác lại bị cuốn theo. Ta không thể tiếp tục nếu không hiểu dòng ký ức này đang giữ bao nhiêu người.”'],['Bạch Tố Cầm','Dấu tích người sáng lập','“Ký ức được lưu trong băng không đồng nghĩa linh hồn còn nguyên vẹn. Đừng gọi một mảnh âm thanh là toàn bộ một con người.”'],['Nhân vật chính','Người vừa gặp Liễu Nguyệt','“Ta sẽ giúp ngươi tìm hiểu đường dẫn. Nhưng ta sẽ không hứa cứu Liễu An bằng cách lấy mất ký ức của người khác.”']],
      witness:[['Người Trú Đông','Người sống sót ở Hàn Uyên','“Ta từng nghe cô ấy chữa cho những người mất trí nhớ. Cô ấy luôn hỏi tên chúng ta trước khi chạm vào ký ức. Cô ấy sợ vô tình kéo nhầm một người khác khỏi dòng băng.”'],['Liễu Nguyệt','Y tu','“Ta đã thấy quá nhiều người bị gọi nhầm là vật chứa. Ta cần biết ai đang ở trong dòng hồi âm trước khi chọn.”']],
      proof:[['Bạch Tố Cầm','Dấu tích người sáng lập','“Đây là mảnh ghi chép cho thấy chiếc bình không chỉ giữ Liễu An. Nó nối với nhiều linh hồn cùng bị hấp thụ. Nếu tách một tiếng gọi khỏi mạng lưới, những người còn lại có thể mất dấu.”'],['Liễu Nguyệt','Y tu','“Ta hiểu rồi. Ta muốn tìm con đường để từng linh hồn tự nhận lại hồi âm của mình.”']],
      invitation:[['Liễu Nguyệt','Y tu','“Ta sẽ đi cùng. Không phải vì ngươi hứa đưa Liễu An về, mà vì ngươi chấp nhận rằng em ta không thể được cứu bằng cách biến người khác thành cái giá. Ta muốn tự tìm phương án thứ ba.”']]
    },
    'Diệm Linh':{
      intro:[['Diệm Linh','Người nghiên cứu lò luyện','“Lò Tro Đỏ đang thất thoát linh lực. Ta từng cải tiến một phần công thức tuần hoàn, nhưng có người đã sửa đường dẫn để dùng ký ức làm nhiên liệu. Ta cần bản thiết kế gốc trước khi thử khởi động bất cứ thứ gì.”'],['Cửu Đăng','Người Lưu Trữ','“Ta giữ bản ghi cũ, nhưng không thể thay cô quyết định có công khai công thức hay không. Người tạo ra tri thức phải tự nhận phần trách nhiệm của mình.”'],['Nhân vật chính','Người vừa gặp Diệm Linh','“Ta sẽ giúp tìm bản thiết kế và đối chiếu lời kể. Nhưng trước khi thử nghiệm, phải có cách dừng lò.”']],
      witness:[['Cửu Đăng','Người Lưu Trữ','“Lò cũ từng cứu thành trì trong mùa linh mạch khô cạn. Sau đó người ta không sửa đường hồi mà tăng lượng ký ức bị đốt. Diệm Linh không tạo ra toàn bộ hệ thống, nhưng công thức cải tiến của cô đã bị lợi dụng.”'],['Diệm Linh','Người nghiên cứu','“Ta không phủ nhận phần việc của mình. Ta cần biết chính xác phần nào đã bị sửa.”']],
      proof:[['Người Giữ Lò','Nhân chứng xưởng luyện','“Đây là bản vẽ gốc và sổ ghi lượng hồi âm bị đưa vào lò. Có nét sửa sau ngày Diệm Linh rời xưởng. Bản ghi chứng minh ai đã đổi công dụng của công thức.”'],['Diệm Linh','Người nghiên cứu','“Ta sẽ công khai bản vẽ. Nếu muốn sửa sai, ta không thể tiếp tục giấu những gì mình đã tạo ra.”']],
      invitation:[['Diệm Linh','Người nghiên cứu','“Ta sẽ đi cùng để xây dựng Linh Hỏa Tân Nguyên. Nhưng ta muốn mọi người biết thiết kế có giới hạn tải, cơ chế tự ngắt và quyền dừng. Ta không muốn lặp lại lò cũ dưới một cái tên đẹp hơn.”']]
    },
    'Thạch Cương':{
      intro:[['Thạch Cương','Thể tu · người giữ lời thề','“Ta đang tìm người thứ mười ba trong hồ sơ Trấn Nhạc. Bản ghi chỉ có mười hai người bảo vệ thành, nhưng ta nhớ rõ có một người đứng ngoài cổng. Ta sẽ không rời nơi này khi chưa biết ai bị bỏ lại.”'],['Trưởng Đoàn Tị Nạn','Người sống sót','“Cổng đã đóng để giữ phong ấn. Người ngoài cổng không được hỏi họ có muốn ở lại hay không. Người giữ lời thề đã chịu trách nhiệm, nhưng điều đó không xóa hậu quả của chúng ta.”'],['Nhân vật chính','Người vừa gặp Thạch Cương','“Ta sẽ cùng ông tìm người thứ mười ba. Nhưng ta không đến đây để tuyên ông vô tội; sự thật phải được giữ nguyên.”']],
      witness:[['Người Gác Trạm','Nhân chứng Trấn Nhạc','“Người thứ mười ba tên Từ Mặc. Ông ấy tự nguyện ở lại giữ cửa để đoàn người đi qua, nhưng không ai hỏi đoàn người ngoài cổng có đồng ý với quyết định ấy không.”'],['Thạch Cương','Thể tu','“Ta nhớ lời thề của mình, nhưng ta đã quên những người phải chịu hậu quả. Ta cần nghe cả hai phía.”']],
      proof:[['Từ Mặc','Hồi âm của người thứ mười ba','“Ta tự nguyện ở lại. Nhưng lựa chọn của ta không biến sự im lặng của đoàn người thành đồng thuận. Đừng tìm người thay ta đứng ngoài cổng.”'],['Thạch Cương','Thể tu','“Ta sẽ ghi đúng điều ông nói. Ta không cần được tha thứ; ta cần sửa cách lời thề vận hành.”']],
      invitation:[['Thạch Cương','Thể tu','“Ta sẽ đi cùng. Ta muốn tìm cách dựng lại Trạm Trấn Nhạc bằng Lời Thề Mở, để người bảo vệ có quyền đồng thuận và quyền rút lui. Ta không muốn ai phải gánh thay một lời thề của người khác.”']]
    },
    'Tạ Vân Chi':{
      intro:[['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta nhìn thấy ba nhánh tương lai của cùng một biến cố. Một nhánh cứu được thành trì nhưng khóa quyền lựa chọn; một nhánh giải phóng mọi người nhưng khiến địa mạch sụp đổ; nhánh cuối chưa có hình dạng.”'],['Tạ Huyền','Kiến trúc sư Tầng Lõi · bản ghi','“Thiên Đồ được tạo ra để đánh giá rủi ro, không phải để ra lệnh. Nếu người xem bản đồ tự chọn thay tất cả, nó sẽ trở thành một tầng khống chế khác.”'],['Nhân vật chính','Người vừa gặp Tạ Vân Chi','“Ta muốn nghe mọi khả năng, kể cả điều ngươi sợ phải nói. Nhưng quyết định cuối cùng phải thuộc về những người sẽ chịu hậu quả.”']],
      witness:[['Người Chép Trận','Nhân chứng Lôi Trì','“Tạ Vân Chi từng giấu một nhánh tương lai vì sợ nó làm người khác đau. Cô ấy không bịa dự đoán; cô ấy đã chọn phần sự thật mà người khác được phép biết.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta hiểu rằng im lặng cũng có thể tước quyền lựa chọn. Lần này ta sẽ không giấu nhánh nào.”']],
      proof:[['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Đây là bản đồ gốc. Nó không chỉ một tương lai duy nhất; nó chỉ ra xác suất và cái giá. Người đọc bản đồ không có quyền bắt người khác đi theo đường ít rủi ro nhất.”'],['Tạ Vân Chi','Người giải mã','“Ta sẽ giữ Thiên Đồ như một công cụ cảnh báo, không biến nó thành mệnh lệnh.”']],
      invitation:[['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta sẽ đi cùng. Ta muốn sửa Thiên Đồ để nó cho thấy hậu quả, không chọn thay ai. Nếu đi tiếp, ta sẽ nói rõ điều mình thấy và chấp nhận để người khác không đồng ý với dự đoán của ta.”']]
    }
  };

  const V15_TASKS=[
    {id:'H1',hero:'Hàn Phong',chapter:0,local:1,title:'Thẻ Gỗ Không Tên',objective:'Tìm nguồn gốc tấm thẻ gỗ và xác định vì sao nó xuất hiện gần Chuông Khai Mạch.',
     opening:'Trong rễ cây cổ thụ có một thẻ gỗ đã bị cạo sạch tên. Hàn Phong nhận ra cách khắc thuộc về Họ Giữ Danh, nhưng không thể nhớ ai đã trao nó cho mình.',
     dialogue:[['Hàn Phong','Kiếm tu','“Khoan đã... dưới gốc cổ thụ này có một tấm thẻ gỗ bị cạo sạch tên. Nét đục ở mép gỗ... ta từng thấy trong mơ, nó là dấu của Họ Giữ Danh.”'],['Tàn Thanh','Người Giữ Nghi Lễ','“Đừng vội vứt đi. Thẻ mất chữ nhưng thớ gỗ vẫn giữ hơi người khắc—nghe kỹ xem, bên trong còn tiếng vọng rất yếu.”'],['Liễu Nguyệt','Người nghe hồi âm','“Trên thẻ vẫn còn một tiếng gọi mờ nhạt. Không phải ký ức của cậu, mà là lời nhắn người cũ cố gửi lại.”']],
     choices:[{id:'record',label:'Ghi lại vết khắc và nghe hồi âm trước',flag:'records',trust:2},{id:'private',label:'Giữ tấm thẻ bên mình, chưa để ai chạm vào',flag:'truth',trust:1}],reward:'Hàn Phong nhớ lại một câu dặn về việc lưu danh chứng, nhưng không khôi phục được ký ức gia đình.'},
    {id:'L1',hero:'Liễu Nguyệt',chapter:1,local:6,title:'Tiếng Gọi Trong Bình',objective:'Xác định giọng nói trong chiếc bình hồi âm.',
     opening:'Chiếc bình Liễu Nguyệt mang theo khẽ rung. Từ đáy bình vang lên một tiếng gọi rất nhỏ, bị ngắt quãng như truyền qua nhiều lớp nước.',
     dialogue:[['Liễu Nguyệt','Y tu · Người giữ bình','“Suỵt—chiếc bình vừa rung lên kìa! Dưới đáy có tiếng gọi rất nhỏ, đứt quãng như truyền qua mấy tầng nước... Là giọng Liễu An, ta không thể nghe nhầm!”'],['Tịch Lam','Sử quan trong chuông','“Đừng rót thêm linh lực ép nó nói tiếp. Tiếng gọi này chỉ là một mảnh hồi âm kẹt lại, không cho biết em cô đang ở đâu đâu.”'],['Hàn Phong','Đồng đội','“Cứ ghi lại từng nhịp trước đã. Ép chiếc bình quá tay khéo vỡ mất âm cuối đấy.”']],
     choices:[{id:'listen',label:'Lắng nghe và ghi lại từng âm tiết',flag:'records',trust:2},{id:'seal',label:'Niêm phong tạm thời để giữ tiếng gọi nguyên vẹn',flag:'pact',trust:1}],reward:'Bình hồi âm trở thành vật dẫn cho tuyến truyện của Liễu Nguyệt; chưa thể xác định vị trí Liễu An.'},
    {id:'T1',hero:'Thạch Cương',chapter:3,local:6,title:'Mười Ba Vết Khắc',objective:'Xác định vì sao phù văn có mười ba dấu chân trong khi hồ sơ chỉ ghi mười hai người bảo vệ.',
     opening:'Trên nền đá có mười ba dấu chân được khắc thành vòng. Bản ghi bên cạnh chỉ xác nhận mười hai người. Dấu cuối không có tên, nhưng Thạch Cương nhận ra vị trí của người đứng cạnh mình.',
     dialogue:[['Thạch Cương','Thể tu · Người giữ lời thề','“Cúi xuống nền đá mà đếm đi—một vòng tròn mười ba dấu chân khắc sâu vào thạch trận! Thế mà bảng tên bên cạnh chỉ ghi đúng mười hai người!”'],['Người Gác Trạm','Nhân chứng Trấn Nhạc','“Chỗ trống ngay bên trái dấu chân ngài... nét đục còn sắc nguyên, đâu phải đá nứt tự nhiên.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Dấu thứ mười ba không phải nét thừa. Ai đó đã gạch nó khỏi bản ghi ngay sau khi trận pháp khép lại.”']],
     choices:[{id:'trace',label:'Đối chiếu dấu chân với phù văn gốc',flag:'truth',trust:2},{id:'preserve',label:'Chép lại cả mười ba dấu, chưa kết luận danh tính',flag:'records',trust:1}],reward:'Thạch Cương nhớ lại mình từng tham gia một nghi thức tại Trấn Nhạc.'},
    {id:'D1',hero:'Diệm Linh',chapter:2,local:6,title:'Bản Vẽ Bị Thiêu',objective:'Tìm nguồn gốc mảnh bản vẽ có ký hiệu giống công thức Diệm Linh từng nghiên cứu.',
     opening:'Một mảnh bản vẽ cháy sém nằm dưới lớp rêu. Ký hiệu tuần hoàn trên đó giống một phần công thức Diệm Linh từng cải tiến, nhưng các đường dẫn năng lượng đã bị sửa theo hướng một chiều.',
     dialogue:[['Diệm Linh','Hỏa tu · Nhà nghiên cứu','“Góc giấy cháy dưới lớp rêu này... Mạch dẫn tuần hoàn vẽ trên đó giống hệt công thức năm xưa ta cải tiến! Nhưng ai đó đã bẻ hết đường hồi thành mạch một chiều!”'],['Cửu Đăng','Người Lưu Trữ','“Cô nương nhận ra nét vẽ của mình rồi chứ? Không biết người ta đem nó đi đâu không xóa được chuyện mạch này đã chạy suốt mấy chục năm.”'],['Thạch Cương','Người đặt giới hạn','“Trước khi kết luận ai sửa nó, ta cần biết chính xác công thức này đã gây ra chuyện gì.”']],
     choices:[{id:'compare',label:'Công khai bản vẽ để cả đội kiểm chứng',flag:'records',trust:2},{id:'hold',label:'Giữ bản vẽ, tìm thêm chứng cứ trước khi kết luận',flag:'truth',trust:1}],reward:'Đội xác định công thức của Diệm Linh có liên hệ với một hệ thống cổ; chưa thể kết luận nó là thiết kế hoàn chỉnh.'},
    {id:'V1',hero:'Tạ Vân Chi',chapter:5,local:6,title:'Bản Đồ Không Có Điểm Đến',objective:'Tìm lý do Thiên Đồ thay đổi khi Chuông Khai Mạch vang lên.',
     opening:'Thiên Đồ tự dịch chuyển các đường mực. Những con đường vốn không giao nhau bỗng cùng hướng về một khoảng trắng dưới Thanh Khâu.',
     dialogue:[['Tạ Vân Chi','Trận sư · Người đọc Thiên Đồ','“Lạ thật... nét mực trên Thiên Đồ lại tự trôi rồi. Những nhánh vốn chẳng hề cắt nhau nay đều chĩa thẳng về một khoảng trắng dưới Thanh Khâu.”'],['Tịch Lam','Sử quan trong chuông','“Nó không chỉ đường đến một vùng đất đâu, Vân Chi—nó đang chỉ ra một phần kết cấu mà sử sách cố tình bỏ sót.”'],['Hàn Phong','Người mang dấu vết Ô Trống','“Nếu tấm bản đồ muốn kéo ta đi hướng ấy, ta càng phải biết ai là người cầm bút vẽ ra nó.”']],
     choices:[{id:'record',label:'Ghi lại mọi biến đổi của Thiên Đồ',flag:'records',trust:2},{id:'trace',label:'Lần theo điểm giao nhau trên bản đồ',flag:'truth',trust:1}],reward:'Vân Chi phát hiện Thiên Đồ có liên hệ với một cấu trúc cổ ở Thanh Khâu.'},

    {id:'H2',hero:'Hàn Phong',chapter:1,local:1,title:'Căn Nhà Không Có Người',objective:'Tìm danh chứng còn sót lại trong căn nhà được cho là thuộc về Họ Giữ Danh.',
     opening:'Căn nhà không có người ở, nhưng đồ vật vẫn được sắp xếp như thể chủ nhân chỉ vừa rời đi. Hồ sơ trong ngăn bàn đều trống. Một vỏ kiếm cũ khớp với thanh kiếm Hàn Phong đang mang; cạnh đó là chiếc ghế nhỏ bị lệch.',
     dialogue:[['Hàn Phong','Kiếm tu','“Căn nhà này không có lấy một bóng người, ngăn kéo toàn giấy trắng... Vậy mà cái vỏ kiếm cũ trên bàn vừa khít lưỡi kiếm của ta. Khoan đã—tay ta vừa tự chỉnh chân chiếc ghế gỗ bị lệch kia như đã làm cả trăm lần...”'],['Tịch Lam','Sử quan trong chuông','“Bàn tay nhớ trước cả đầu óc đấy, Hàn Phong. Tấm thẻ danh chứng đặt cạnh vỏ kiếm còn ấm linh khí—nhưng chạm bừa vào nó có thể đánh động Tầng Lõi.”'],['Liễu Nguyệt','Y tu','“Đừng tự rút ký ức từ thẻ danh chứng. Nếu nó còn nối với Tầng Lõi, họ sẽ lần theo dấu của chúng ta ngay lập tức.”']],
     choices:[{id:'activate',label:'Kích hoạt thẻ danh chứng để lấy lại một mảnh ký ức',flag:'truth',trust:1,effect:'traceDebt'},{id:'compare',label:'Đối chiếu vỏ kiếm và hồ sơ mà không kích hoạt thẻ',flag:'records',trust:2}],reward:'Đội xác định gia tộc Hàn Phong từng lưu trữ dữ liệu danh chứng. Kích hoạt thẻ sẽ để lại dấu truy vết ở khu vực kế tiếp.'},
    {id:'L2',hero:'Liễu Nguyệt',chapter:1,local:7,title:'Một Ký Ức, Hai Người Giữ',objective:'Tìm cách khôi phục ký ức của Liễu An mà không làm tan hồi âm của linh hồn khác.',
     opening:'Một linh hồn trong băng đang giữ mảnh ký ức có giọng nói của Liễu An. Diệm Linh muốn đo cấu trúc trước khi can thiệp; Liễu Nguyệt muốn kéo em gái ra ngay.',
     dialogue:[['Liễu Nguyệt','Y tu','“Nếu đó là ký ức của em ta, ta không thể đứng nhìn nó tan đi.”'],['Diệm Linh','Người nghiên cứu lò luyện','“Nếu rút sai đường dẫn, ký ức của một người khác cũng sẽ tan. Ta cần biết ai đang cùng giữ nó.”'],['Liễu Nguyệt','Lời cảnh tỉnh','“Tôi không thể để sự thận trọng biến thành cái cớ để chậm trễ mãi.”']],
     choices:[{id:'extract',label:'Rút ngay phần hồi âm để giữ dấu vết của Liễu An',flag:'mercy',trust:1,effect:'echoScar'},{id:'ask',label:'Hỏi linh hồn đang giữ ký ức trước khi chạm vào',flag:'pact',trust:2}],reward:'Nếu rút hồi âm khi chưa có đồng thuận, linh hồn kia mất vĩnh viễn khả năng nhớ một người thân. Đội chỉ giữ lại được dấu chứng.'},
    {id:'V2',hero:'Tạ Vân Chi',chapter:5,local:7,title:'Tương Lai Không Được Nói Ra',objective:'Xác định nhánh tương lai về Liễu An có thể thay đổi hay không.',
     opening:'Thiên Đồ cho Vân Chi thấy một nhánh trong đó Liễu An không thể trở về. Cô sợ lời dự đoán sẽ khiến Liễu Nguyệt tuyệt vọng nên giữ kín.',
     dialogue:[['Tạ Vân Chi','Người nhìn thấy các nhánh tương lai','“Ta thấy một khả năng rất xấu. Ta đã không nói vì sợ nó trở thành điều duy nhất cậu nhìn thấy.”'],['Liễu Nguyệt','Người có quyền được biết','“Cô không thể chọn thay tôi điều tôi có thể chịu đựng. Im lặng cũng là một lựa chọn.”']],
     choices:[{id:'confess',label:'Nói rõ nhánh tương lai và cùng tìm cách thay đổi điều kiện',flag:'truth',trust:2},{id:'hide',label:'Tiếp tục giữ kín để tránh làm Liễu Nguyệt đau lòng',flag:'mercy',trust:0,effect:'withheldFuture'}],reward:'Vân Chi nhận ra im lặng cũng có hậu quả; nếu giấu sự thật, sự tin cậy giữa hai người bị tổn hại.'},

    {id:'T2',hero:'Thạch Cương',chapter:3,local:7,title:'Lời Thề Không Có Người Nhận',objective:'Tìm nguồn gốc lời thề đã phản ứng với giọng nói của Thạch Cương.',
     opening:'Một phong ấn cũ nhận ra giọng Thạch Cương. Trận pháp đề nghị ông thay cả đội thề giữ phong ấn để bảo vệ họ, nhưng lời thề ấy sẽ trói mọi người vào một mệnh lệnh.',
     dialogue:[['Thạch Cương','Thể tu','“Ta có thể chịu trách nhiệm. Nhưng ta không thể lấy lời thề của mình làm lời thề của cả đội.”'],['Hàn Phong','Người từng tự trả giá','“Ta đã từng nghĩ chịu mất tất cả là cách bảo vệ tốt nhất. Ta không muốn cậu lặp lại điều đó.”']],
     choices:[{id:'bind',label:'Thề thay cả đội để giữ phong ấn ngay lập tức',flag:'pact',trust:1,effect:'forcedOath'},{id:'refuse',label:'Từ chối lời thề thay người khác, tìm cách gỡ phong ấn',flag:'truth',trust:2}],reward:'Nếu nhận lời thề cưỡng ép, để giải thoát đồng đội Thạch Cương phải từ bỏ cảm giác cuối cùng về người từng đứng cạnh mình.'},
    {id:'D2',hero:'Diệm Linh',chapter:2,local:7,title:'Lò Tro Đỏ',objective:'Cùng Cửu Đăng tìm bản thiết kế gốc và cách dừng lò.',
     opening:'Lò luyện có cấu trúc gần giống công thức Diệm Linh từng cải tiến. Cửu Đăng giữ bản thiết kế cũ, nhưng nguyên mẫu tuần hoàn mới vẫn chưa có giới hạn tải hay cơ chế tự ngắt.',
     dialogue:[['Cửu Đăng','Người Lưu Trữ','“Hệ thống cũ từng cứu thành trì. Nhưng năng lượng thất thoát quá nhiều, và người ta đã lấy ký ức để bù vào.”'],['Diệm Linh','Người nghiên cứu','“Ta có thể thử khởi động vòng tuần hoàn mới. Nhưng nếu thiếu cơ chế dừng, nó có thể làm địa mạch suy yếu.”']],
     choices:[{id:'test',label:'Thử nghiệm nguyên mẫu ngay để đo giới hạn thật',flag:'truth',trust:1,effect:'prototypeOverload'},{id:'stabilize',label:'Tạm dừng, kiểm tra đường hồi và thiết kế cơ chế tự ngắt',flag:'records',trust:2}],reward:'Nếu thử nghiệm thiếu kiểm soát, nguyên mẫu quá tải và địa mạch suy yếu; đội phải khôi phục dòng năng lượng trước khi đi tiếp.'},

    {id:'H3',hero:'Hàn Phong',chapter:3,local:2,title:'Người Đứng Ngoài Ô Trống',objective:'Xác định chuyện gì đã xảy ra khi Hàn Phong cắt đường hồi danh.',
     opening:'Hồ sơ của Mặc Thư cho thấy Hàn Phong từng rời khỏi Ô Trống trong một biến cố. Cậu không dùng Ô Trống để xóa ai; cậu đã cắt đường dẫn cho phép Tầng Lõi truy vết.',
     dialogue:[['Tạ Vân Chi','Người giải thích cấu trúc','“Ô Trống là vị trí ngoại lệ, không phải quyền sở hữu. Cậu từng dùng nó để cắt đường truy vết.”'],['Thạch Cương','Người hỏi về cái giá','“Cậu có hỏi những người được cứu trước khi trả cái giá đó thay họ không?”'],['Liễu Nguyệt','Người nghe hồi âm','“Ta nghe thấy dấu vết của người thân cậu. Nhưng nó không đủ để dựng lại một ký ức hoàn chỉnh.”']],
     choices:[{id:'witness',label:'Chấp nhận vai trò nhân chứng, để quyền xác nhận được phân tán',flag:'pact',trust:2,effect:'reverseConsent',canonical:'witness'},{id:'claim',label:'Tìm cách giành lại quyền điều phối danh chứng',flag:'truth',trust:0,canonical:'owner'}],reward:'Hàn Phong biết mình từng cứu những người bị truy vết, nhưng không thể khôi phục toàn bộ ký ức gia đình.'},
    {id:'T3',hero:'Thạch Cương',chapter:4,local:3,title:'Người Thứ Mười Ba',objective:'Tìm dấu vết Từ Mặc trong lời thề và xác định ai đã tự nguyện ở lại.',
     opening:'Hồ sơ của Mặc Thư xác nhận Từ Mặc là người thứ mười ba. Ông đã tự nguyện ở lại bên ngoài cổng Trạm Trấn Nhạc để che cho đoàn người, nhưng đoàn người ngoài cổng chưa từng được hỏi.',
     dialogue:[['Liễu Nguyệt','Người nghe hồi âm','“Từ Mặc không muốn ai khác chịu thay mình.”'],['Hàn Phong','Người giữ danh chứng','“Hồ sơ có thể giữ tên ông ấy, nhưng không thể quyết định thay ông ấy.”'],['Thạch Cương','Người từng đóng cổng','“Ta đã hứa không quên. Nhưng lời hứa của ta không được phép biến ông ấy thành một mệnh lệnh.”']],
     choices:[{id:'voluntary',label:'Ghi nhận lựa chọn tự nguyện của Từ Mặc và trả tên ông về hồ sơ',flag:'records',trust:2},{id:'replace',label:'Tìm người thay thế vị trí mà Từ Mặc từng giữ',flag:'truth',trust:0,effect:'replacementRisk'}],reward:'Thạch Cương hiểu Từ Mặc không muốn ai bị đưa vào vị trí của mình; trách nhiệm của ông là nhớ đúng sự thật.'},
    {id:'T4',hero:'Thạch Cương',chapter:5,local:3,title:'Lời Thề Mở',objective:'Thay lời thề cưỡng ép bằng quy tắc có đồng thuận và quyền rút lui.',
     opening:'Lời thề cũ vẫn giữ Trạm Trấn Nhạc đứng vững, nhưng nó không cho người tham gia quyền rời đi. Thạch Cương phải tự tay giải phóng nó, dù đó là thứ cuối cùng giúp ông tiếp tục.',
     dialogue:[['Thạch Cương','Thể tu','“Bảo vệ không có nghĩa là một người phải gánh thay tất cả. Người tham gia phải được hỏi và được quyền rút lui.”'],['Diệm Linh','Người thiết kế hệ thống','“Ta sẽ thiết kế cơ chế tự ngắt. Không một lời thề nào được dùng làm nhiên liệu.”']],
     choices:[{id:'open',label:'Thiết lập Lời Thề Mở: đồng thuận, giới hạn và quyền rút lui',flag:'pact',trust:2,canonical:'voluntary'},{id:'old',label:'Giữ lời thề cũ để bảo đảm ổn định tuyệt đối',flag:'truth',trust:0,canonical:'old-seal'}],reward:'Lời Thề Mở trở thành một trong năm điều kiện của Linh Hỏa Tân Nguyên.'},

    {id:'D3',hero:'Diệm Linh',chapter:4,local:4,title:'Người Viết Công Thức',objective:'Tìm cách vô hiệu hóa phần công thức bị lợi dụng và nói rõ mối liên hệ với Liễu An.',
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

    {id:'V3',hero:'Tạ Vân Chi',chapter:6,local:2,title:'Kiến Trúc Sư Không Phải Người Sáng Lập',objective:'Tìm bản thiết kế gốc và xác nhận vai trò của Tạ Huyền.',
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
    v.recruitment??={};v.recruited??={};for(const name of V15_HEROES){if(!Number.isInteger(v.recruitment[name]))v.recruitment[name]=name===v.protagonist?4:0;}v.recruited[v.protagonist]=true;
    if(v.v15.activeScene&&!v.v15.scenes.includes(v.v15.activeScene)){
      if(!v.v15.sceneQueue.includes(v.v15.activeScene))v.v15.sceneQueue.unshift(v.v15.activeScene);
      v.v15.activeScene=null;
    }
    return v.v15;
  }
  function v15Save(){
    if(S?.v9&&!C&&typeof v9SaveHub==='function')v9SaveHub();
  }
  function v15TaskDone(id){return !!v15State()?.tasks?.[id];}
  function v15HeroDone(name){return V15_TASKS.filter(t=>t.hero===name).every(t=>v15TaskDone(t.id));}
  function v15HeroProgress(name){return V15_TASKS.filter(t=>t.hero===name&&v15TaskDone(t.id)).length;}
  function v15PartyHasHero(name){
    if(!S)return false;
    return name===S.v12?.protagonist||!!S.v12?.recruited?.[name]&&(S.party||[]).some(h=>(h.heroId||h.n)===name);
  }
  function v15TaskAtFloor(floor){
    const chapter=Math.floor((floor-1)/WEEK_FLOORS),local=floorInWeek(floor);
    return V15_TASKS.filter(t=>v15PartyHasHero(t.hero)&&!v15TaskDone(t.id)&&(t.chapter<chapter||(t.chapter===chapter&&t.local<=local)))
      .sort((a,b)=>a.chapter-b.chapter||a.local-b.local)[0]||null;
  }
  function v15RecruitMarkerAtFloor(floor){
    if(!S?.v12)return null;
    const chapter=Math.floor((floor-1)/WEEK_FLOORS),local=floorInWeek(floor),v=S.v12;
    for(const entry of V15_RECRUIT_ORDER){
      if(entry.name===v.protagonist||v.recruited?.[entry.name])continue;
      if(chapter<entry.chapter)continue;
      const phase=Math.max(0,Math.min(3,v.recruitment?.[entry.name]||0));
      const dueLocal=chapter===entry.chapter?2+phase:1;
      if(local>=dueLocal)return {entry,phase,mark:phase===0||phase===3?'R':phase===1?'U':'V'};
    }
    return null;
  }
  function v15PlaceMark(map,key){
    if(!map?.marks||!map?.g||!map?.p)return false;
    let spots=typeof v11Free==='function'?v11Free(map,3,13):[];
    if(!spots.length){
      spots=[];
      for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++)
        if(map.g[y][x]&&!map.marks[y][x]&&!map.mons?.some(m=>m.x===x&&m.y===y))spots.push({x,y});
    }
    if(!spots.length)return false;
    const pos=spots[Math.floor(Math.random()*spots.length)];
    map.marks[pos.y][pos.x]=key;
    return true;
  }
  function v15PlaceTask(map,task){return v15PlaceMark(map,'Q');}
  const v15GenFloorBase=genFloor;
  genFloor=function(floor){
    const map=v15GenFloorBase(floor);
    try{
      const task=v15TaskAtFloor(floor);if(task)v15PlaceTask(map,task);
      const recruit=v15RecruitMarkerAtFloor(floor);if(recruit)v15PlaceMark(map,recruit.mark);
    }catch(e){console.warn('V15 narrative placement',e);}
    return map;
  };
  function v15SeedCurrentMap(){
    if(!S?.marks||!S?.g)return;
    const map={g:S.g,p:S.p,marks:S.marks,mons:S.mons};
    if(!S.marks.some(row=>row.includes('Q'))){const task=v15TaskAtFloor(S.floor||1);if(task)v15PlaceTask(map,task);}
    if(!['R','U','V'].some(k=>S.marks.some(row=>row.includes(k)))){
      const recruit=v15RecruitMarkerAtFloor(S.floor||1);if(recruit)v15PlaceMark(map,recruit.mark);
    }
  }

  function v15StoryTag(text){const p=P_('p',text,'sm');p.dataset.vnHint='1';return p;}
  function v15Hint(text){const p=P_('p',text,'sm');p.dataset.vnHint='1';return p;}
  function v15DialogueNode(speaker,role,line){
    if(line===undefined){line=role;role='Đồng hành';}
    const lead=S?.v12?.protagonist||'Hàn Phong';
    const sp=speaker==='Nhân vật chính'?lead:(speaker||'Nhân vật');
    const box=document.createElement('section');box.className='v15-dialogue-line';
    const b=document.createElement('b');b.textContent=sp;
    const small=document.createElement('small');small.textContent=role||'Đồng hành';
    const p=document.createElement('p');p.textContent=line||'';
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
    const nodes=[...scene.lines.filter(l=>!V15_HEROES.includes(l[0])||v15PartyHasHero(l[0])).map(l=>v15DialogueNode(l[0],l[1]||'Đồng hành',l[2])),v15Hint(scene.tag+' · Cảnh này đã được lưu vào Biên Niên.')];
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
    scene.lines.filter(l=>!V15_HEROES.includes(l[0])||v15PartyHasHero(l[0])).forEach(l=>body.appendChild(v15DialogueNode(l[0],l[1]||'Đồng hành',l[2])));
  }
  function v15QueueSceneConditions(task){
    if(task.id==='H2')v15QueueScene(2);
    if((task.id==='L2'||task.id==='D2')&&v15PartyHasHero('Liễu Nguyệt')&&v15PartyHasHero('Diệm Linh'))v15QueueScene(3);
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
    const v=v12State(),st=v15State();
    const safe=(label,fn)=>{try{fn();return true;}catch(error){console.error('[HHL] '+label,error);return false;}};
    if(!v||!st){
      console.error('[HHL] Không thể ghi lựa chọn nhiệm vụ: thiếu trạng thái V12/V15.');
      safe('đóng hộp thoại',()=>closePanel());
      return;
    }
    // Bản lưu cũ có thể đã ghi nhận nhiệm vụ trước khi giao diện kịp đóng.
    // Không được return im lặng trong trường hợp này, nếu không người chơi sẽ bị khóa ở hộp thoại.
    if(st.tasks[task.id]){
      safe('xóa dấu nhiệm vụ cũ',()=>v15ClearMapMark(x,y));
      safe('lưu trạng thái nhiệm vụ đã hoàn tất',()=>v15Save());
      safe('đóng hộp thoại nhiệm vụ đã hoàn tất',()=>closePanel());
      safe('vẽ lại bản đồ sau nhiệm vụ cũ',()=>paint());
      setTimeout(()=>safe('hiển thị cảnh truyện đang chờ',()=>v15PlayNextScene()),100);
      return;
    }

    // Ghi lựa chọn trước để tránh mất quyết định nếu trình duyệt gặp lỗi giữa các bước phụ.
    st.tasks[task.id]=true;
    st.taskChoices[task.id]=choice.id;
    safe('cập nhật cờ lựa chọn',()=>{if(choice.flag)v12SetFlag(choice.flag);});
    safe('cập nhật độ tin cậy',()=>{
      v.companion_trust[task.hero]=(v.companion_trust[task.hero]||0)+(choice.trust||0);
      v.companion_choice_personal??={};
      v.companion_choice_personal[task.hero]=choice.canonical||choice.id;
    });
    safe('áp dụng hiệu ứng lựa chọn',()=>{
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
      if(task.id==='T4'&&choice.canonical==='voluntary'){st.flags.openOath=true;st.reverseNameConsent=true;}
      if(task.id==='L4'&&choice.canonical==='third-way')st.flags.echoNetwork=true;
      if(task.id==='D4'&&choice.canonical==='new-system')v.linh_hoa_tan_nguyen=true;
      if(task.id==='V4'&&choice.canonical==='consent')st.flags.consentChart=true;
      st.flags['task_'+task.id]=true;
    });
    safe('ghi phần thưởng nhiệm vụ',()=>{if(task.reward)v12Record(task.title+' · '+task.reward);});
    safe('cập nhật tiến độ tuyến nhân vật',()=>{
      if(v15HeroDone(task.hero)){
        v.companion_quest_done??=[];
        if(!v.companion_quest_done.includes(task.hero))v.companion_quest_done.push(task.hero);
      }
    });
    safe('xóa dấu nhiệm vụ trên bản đồ',()=>v15ClearMapMark(x,y));
    safe('nhận vật liệu nhiệm vụ',()=>{S.mats=(S.mats||0)+1;});
    safe('ghi nhật ký hành trình',()=>V9Core.record(S.v9,'Nhiệm vụ cá nhân · '+task.hero+' · '+task.title+' · '+choice.label+'.'));
    safe('xếp cảnh truyện tiếp theo',()=>v15QueueSceneConditions(task));
    safe('cập nhật thành tựu',()=>{v9Ach('archive');v9Check();});
    safe('đặt dấu nhiệm vụ tiếp theo',()=>v15SeedCurrentMap());
    safe('lưu tiến trình sau lựa chọn',()=>v15Save());

    // Luôn giải phóng modal và cập nhật giao diện kể cả khi một bước phụ bị lỗi.
    safe('đóng hộp thoại sau lựa chọn',()=>{
      closePanel();
      if($('panel')?.hidden===false){$('panel').hidden=true;if(S)S.open=false;}
    });
    safe('vẽ lại sau lựa chọn',()=>paint());
    setTimeout(()=>safe('hiển thị cảnh truyện đang chờ',()=>v15PlayNextScene()),100);
  }

  function v15ClearMapMark(x,y){
    if(Number.isInteger(x)&&Number.isInteger(y)&&S?.marks?.[y])S.marks[y][x]=null;
  }
  function v15RecruitDisplay(name){
    const phase=S?.v12?.recruitment?.[name]||0;
    const recruit=V15_RECRUIT_ORDER.find(x=>x.name===name);
    if(!recruit||name===S?.v12?.protagonist)return null;
    if(S?.v12?.recruited?.[name]||phase>=4)return null;
    return {recruit,phase,story:V15_RECRUIT_STORIES[name]};
  }
  function v15RecruitDialogue(name,kind,x,y){
    const info=v15RecruitDisplay(name);if(!info)return;
    const {recruit,phase,story}=info;
    const stage=kind==='R'?(phase===0?'intro':'invitation'):kind==='U'?'witness':'proof';
    const title=stage==='intro'?'CUỘC GẶP ĐẦU':stage==='witness'?'LỜI KỂ CỦA NHÂN CHỨNG':stage==='proof'?'VẬT CHỨNG ĐƯỢC XÁC MINH':'LỜI MỜI ĐỒNG HÀNH';
    const lines=story[stage]||[];
    const hintText=stage==='intro'?'Bước kế tiếp: tìm dấu W (Nhân chứng) trên bản đồ để kiểm chứng câu chuyện của '+name+'.':
      stage==='witness'?'Bước kế tiếp: tìm dấu P (Vật chứng) để đối chiếu lời kể.':
      stage==='proof'?'Vật chứng đã xác minh. Tìm dấu G để quay lại nói chuyện với '+name+'.':
      'Kết giao hoàn tất bước chuẩn bị · Mời '+name+' gia nhập đội.';
    const nodes=[
      ...lines.map(d=>v15DialogueNode(d[0]==='Nhân vật chính'?(S.v12.protagonist||'Nhân vật chính'):d[0],d[1],d[2])),
      v15Hint('Hành trình kết giao · '+name+' ('+(phase+1)+'/4) · '+hintText)
    ];
    if(stage==='intro'){
      openPanel(title,nodes,[
        {l:'Ở lại tìm hiểu câu chuyện',f:()=>{
          v15ClearMapMark(x,y);S.v12.recruitment[name]=1;
          V9Core.record(S.v9,'Gặp '+name+' tại '+recruit.place+'; bắt đầu hành trình kết giao.');
          v15SeedCurrentMap();v15Save();closePanel();paint();
        }},
        {l:'Tạm thời rời đi',f:closePanel}
      ]);
    }else if(stage==='witness'){
      openPanel(title,nodes,[
        {l:'Tin lời nhân chứng và giúp họ',f:()=>{
          v15ClearMapMark(x,y);S.v12.recruitment[name]=2;
          S.v12.v15.recruitWitness??={};S.v12.v15.recruitWitness[name]='help';
          V9Core.record(S.v9,'Nghe nhân chứng về '+name+'; quyết định giúp họ tìm bằng chứng.');
          v15SeedCurrentMap();v15Save();closePanel();paint();
        }},
        {l:'Yêu cầu nhân chứng chỉ rõ nguồn tin',f:()=>{
          v15ClearMapMark(x,y);S.v12.recruitment[name]=2;
          S.v12.v15.recruitWitness??={};S.v12.v15.recruitWitness[name]='verify';
          V9Core.record(S.v9,'Đối chất nhân chứng trong tuyến '+name+'; yêu cầu nguồn tin có thể kiểm chứng.');
          v15SeedCurrentMap();v15Save();closePanel();paint();
        }}
      ]);
    }else if(stage==='proof'){
      openPanel(title,nodes,[
        {l:'Ghi nhận vật chứng và đối chiếu lời kể',f:()=>{
          v15ClearMapMark(x,y);S.v12.recruitment[name]=3;
          S.v12.v15.recruitProof??={};S.v12.v15.recruitProof[name]='verified';
          V9Core.record(S.v9,'Xác minh vật chứng trong tuyến '+name+'.');
          v15SeedCurrentMap();v15Save();closePanel();paint();
        }},
        {l:'Giữ vật chứng để kiểm tra thêm',f:()=>{
          v15ClearMapMark(x,y);S.v12.recruitment[name]=3;
          S.v12.v15.recruitProof??={};S.v12.v15.recruitProof[name]='careful';
          V9Core.record(S.v9,'Giữ lại vật chứng trong tuyến '+name+' để kiểm tra kỹ hơn.');
          v15SeedCurrentMap();v15Save();closePanel();paint();
        }}
      ]);
    }else{
      openPanel(title,nodes,[
        {l:'Mời '+name+' gia nhập đội',f:()=>v15JoinCompanion(name,x,y)},
        {l:'Để họ tự quyết định sau',f:closePanel}
      ]);
    }
  }
  function v15JoinCompanion(name,x,y){
    v15State();
    const info=v15RecruitDisplay(name);if(!info||info.phase!==3)return;
    if((S.party||[]).length>=5)return;
    const idx=HEROES.findIndex(h=>h.n===name);if(idx<0)return;
    const average=Math.max(1,Math.round((S.party||[]).reduce((n,h)=>n+(Number(h.lv)||1),0)/Math.max(1,S.party.length)));
    const hero=makeHero(idx,average);
    hero.heroId=name;hero.hero=true;hero.spr='h'+idx;
    hero.eq??={w:null,a:null,f:null};hero.cult??={};
    // A late recruit receives the permanent bonuses from fragments already absorbed by the party.
    for(const fragment of S.v12.absorbed||[]){
      const bonus=fragment.bonus||V12_FRAGMENT_INFO[fragment.index]?.bonus||{};
      for(const key of ['hp','atk','def','spd'])if(Number.isFinite(bonus[key]))hero.base[key]=(hero.base[key]||0)+bonus[key];
    }
    recalc(hero);hero.cur=hero.max;
    S.party.push(hero);S.reserve=[];
    S.v12.recruitment[name]=4;S.v12.recruited??={};S.v12.recruited[name]=true;
    S.recruited??={};S.recruited[name]=true;
    S.v12.companion_trust??={};S.v12.companion_trust[name]=(S.v12.companion_trust[name]||0)+2;
    S.v12.v15??={version:15,tasks:{},taskChoices:{},scenes:[],sceneQueue:[],activeScene:null,flags:{}};
    S.v12.v15.recruitChoices??={};
    S.v12.v15.recruitChoices[name]={
      witness:S.v12.v15.recruitWitness?.[name]||'help',
      proof:S.v12.v15.recruitProof?.[name]||'verified',
      floor:S.floor
    };
    v15ClearMapMark(x,y);
    V9Core.record(S.v9,name+' tự nguyện gia nhập đội sau khi hoàn thành ba bước gặp gỡ, nhân chứng và vật chứng.');
    v12Record('Đồng hành mới · '+name+' · Đội hình hiện có '+S.party.length+'/5.');
    if(name==='Diệm Linh'&&v15State().scenes.includes(3)===false)v15QueueScene(3);
    v15SeedCurrentMap();v15Save();rebuildPartyCards();closePanel();paint();v12Hud();
    setTimeout(v15PlayNextScene,100);
  }
  function v15HandleRecruitMark(kind,x,y){
    const current=v15RecruitMarkerAtFloor(S.floor||1);
    if(!current||current.mark!==kind){v15ClearMapMark(x,y);paint();return;}
    v15RecruitDialogue(current.entry.name,kind,x,y);
  }

  function v15OpenTask(x,y){
    const st=v15State();if(!st)return;
    const floor=S.floor||1,task=v15TaskAtFloor(floor);
    if(!task){S.marks[y][x]=null;paint();return;}
    const nodes=[
      ...task.dialogue.filter(d=>!V15_HEROES.includes(d[0])||v15PartyHasHero(d[0])).map(d=>v15DialogueNode(d[0],d[1],d[2])),
      v15Hint('Tuyến '+task.hero+' · '+task.objective)
    ];
    openPanel(task.title,nodes,task.choices.map(choice=>({l:choice.label,f:()=>v15CompleteTask(task,choice,x,y)})));
    // Bind the story-choice buttons explicitly after rendering. This prevents stale
    // handlers from an older openPanel layer from leaving the narrative modal inert.
    const choiceButtons=Array.from($('pbtns')?.querySelectorAll('button')||[]);
    choiceButtons.forEach((button,index)=>{
      const selected=task.choices[index];
      if(!selected)return;
      button.type='button';
      button.disabled=false;
      button.onclick=null;
      button.addEventListener('click',event=>{
        event.preventDefault();
        event.stopPropagation();
        v15CompleteTask(task,selected,x,y);
      },{once:true});
    }); 
  }

  function v15Glyph(baseGlyph){
    glyph=function(k,x,y,size){
      if(['Q','E','R','U','V'].includes(k)){
        ctx.save();const r=size*.47;
        ctx.fillStyle='rgba(12,24,22,.96)';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
        const colors={E:'#79c8bc',Q:'#e7c47b',R:'#e9a96f',U:'#9fd1b4',V:'#c6a4e2'};
        const labels={E:'S',Q:'N',R:'G',U:'W',V:'P'};
        ctx.strokeStyle=colors[k];ctx.lineWidth=Math.max(1.6,size*.06);ctx.stroke();
        ctx.fillStyle=colors[k];ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+Math.max(9,size*.62)+'px serif';ctx.fillText(labels[k],x,y+size*.015);ctx.restore();return;
      }
      return baseGlyph(k,x,y,size);
    };
  }
  const v15BaseGlyph=glyph;v15Glyph(v15BaseGlyph);
  const v15BaseTile=tile;
  tile=function(k,x,y){
    if(k==='Q'){v15OpenTask(x,y);return;}
    if(k==='R'||k==='U'||k==='V'){v15HandleRecruitMark(k,x,y);return;}
    return v15BaseTile(k,x,y);
  };

  function v15AllTasksComplete(){
    const v=v12State();
    return V15_HEROES.every(name=>!!v?.recruited?.[name]&&v15HeroDone(name))&&V15_TASKS.every(t=>v15TaskDone(t.id));
  }
  const v15CanHumanBase=v12CanHumanEnding;
  v12CanHumanEnding=function(v){
    if(!v||!v15AllTasksComplete())return false;
    if(!V15_HEROES.every(name=>v.recruited?.[name]&&v.recruitment?.[name]===4))return false;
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
  };

  const v15BasePrologue=v12Prologue;
  v12Prologue=function(){
    v15BasePrologue();
    const st=v15State();if(st&&!st.scenes.includes(1))st.scenes.push(1);
  };

  const v15BaseChapterIntro=v12ChapterIntro;
  v12ChapterIntro=function(){
    v15BaseChapterIntro();
  };
  const v15BaseReverseName=v12OpenReverseName;
  v12OpenReverseName=function(){
    if(!v15State()?.reverseNameConsent){
      openPanel('CHƯA ĐỦ ĐỒNG THUẬN',[
        v15DialogueNode('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Nghi Thức Phản Danh không thể tự ý khởi động chỉ vì ngươi mở được Tầng Lõi. Phải có ít nhất một đồng đội hiểu rõ cái giá và tự nguyện gật đầu đồng thuận cùng ngươi.”'),
        v15Hint('Cần hoàn thành tuyến Hàn Phong (H3/H4) hoặc Lời Thề Mở của Thạch Cương (T4) để ghi nhận đồng thuận.')
      ],[
        {l:'Quay lại Tầng Lõi',f:v12CoreReveal},
        {l:'Rời Tầng Lõi để điều tra',f:()=>{if(S?.v9)S.v9.pending=null;closePanel();v15Save();}}
      ]);
      return;
    }
    return v15BaseReverseName();
  };

  const v15BaseOpenEnding=v12OpenEnding;
  v12OpenEnding=function(){
    v15BaseOpenEnding();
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
    nodes.push(P_('p','ĐỘI HIỆN TẠI · '+(S.party?.length||0)+'/5','item'));
    for(const name of V15_HEROES){
      const joined=!!v.recruited?.[name],done=v15HeroProgress(name),items=V15_TASKS.filter(t=>t.hero===name);
      const copy=joined?items.map(t=>(v15TaskDone(t.id)?'✓ ':'◇ ')+t.id+' · '+t.title).join('\n'):
        'Chưa gia nhập · '+(V15_RECRUIT_ORDER.find(x=>x.name===name)?.place||'Chưa xác định')+' · Tiến độ kết giao '+(v.recruitment?.[name]||0)+'/4';
      const section=document.createElement('section');section.className='v9-entry';
      section.append(P_('b',name+(joined?' · '+done+'/4 nhiệm vụ':' · Chưa gia nhập')),P_('p',copy,'sm'));nodes.push(section);
    }
    const pending=V15_TASKS.filter(t=>v15PartyHasHero(t.hero)&&!v15TaskDone(t.id));
    nodes.push(P_('p',pending.length?'Nhiệm vụ cá nhân tiếp theo: '+pending[0].hero+' · '+pending[0].title:'Đã hoàn thành các nhiệm vụ của những người đã gia nhập.','item'));
    nodes.push(P_('p','Linh Hỏa Tân Nguyên: '+(v.linh_hoa_tan_nguyen?'đã hoàn thiện':'chưa hoàn thiện')+' · Hồ sơ bảy người sáng lập: '+(v.founder_archive?'đã phục hồi':'chưa phục hồi')+' · Nghi Thức Phản Danh: '+(v.reverse_name_done?'đã thực hiện':'chưa thực hiện'),'sm'));
    openPanel('BIÊN NIÊN THIÊN DANH',nodes,[{l:'Đóng biên niên',f:closePanel}]);
  }
  const v15BaseBeginChosenRun=beginChosenRun;
  beginChosenRun=function(){
    v15BaseBeginChosenRun();
    if(S&&!C){v15SeedCurrentMap();v15InstallUI();v15Save();}
  };
  // The original button captured the pre-V12 handler during initial page boot. Rebind it to the final progressive-party start flow.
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
    const count=V15_TASKS.filter(t=>t.chapter===week-1&&v15PartyHasHero(t.hero)&&v15TaskDone(t.id)).length;
    const nextRecruit=V15_RECRUIT_ORDER.find(x=>x.name!==v.protagonist&&!v.recruited?.[x.name]);
    el.textContent=(chapter?.name||'THIÊN DANH BIẾN')+' · ĐỘI '+(S.party?.length||0)+'/5 · '+(v.fragments.length||0)+'/7 MẢNH · '+V15_HEROES.reduce((n,h)=>n+v15HeroProgress(h),0)+'/20 NHIỆM VỤ'+(nextRecruit?' · GẶP TIẾP: '+nextRecruit.name:'');
    el.title='S: chính truyện · N: nhiệm vụ cá nhân · G: gặp người · W: nhân chứng · P: vật chứng. Chiêu mộ chỉ hoàn tất sau bốn giai đoạn.';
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


  /* STORY FLOW REVISION — 21 evidence conversations and hard chapter gates. */
  const V15_MAIN_DIALOGUES=[
    [
      [['Lục Nương','Người dân Trấn Mộc Tê','“Lâm Dư là chồng ta. Ông ấy sửa mái nhà mỗi khi mưa tới, luôn để chiếc bát thứ hai ở bên phải. Sổ có thể mất tên ông, nhưng ta không thể sống cạnh một người hai mươi năm rồi tự bịa ra ông ấy.”'],['Liễu Nguyệt','Y tu','“Bà vẫn nhớ thói quen và cảm giác khi ông ở cạnh. Đây không giống mất trí nhớ thông thường. Có thứ đã lấy mất phần ghi chép về ông, nhưng chưa chạm tới ký ức trực tiếp của bà.”'],['Hàn Phong','Kiếm tu','“Nếu chúng ta điền một cái tên bất kỳ vào khoảng trống, chúng ta sẽ biến một người thật thành một lời nói dối. Hãy tìm dấu chứng trước.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Có hai lớp dấu vết: sổ sách không còn tên, nhưng những vật dụng trong nhà vẫn được dùng theo thói quen của hai người. Ta sẽ ghi cả hai, không kết luận thay bà.”']],
      [['Tàn Thanh','Người Giữ Nghi Lễ','“Đây là tiếng vọng của Cổ Chung Nguyên Thủy. Chuông Khai Mạch ở Thanh Khâu không phải chuông gốc; nó chỉ đánh thức một mạch quy luật đã ngủ rất lâu.”'],['Thạch Cương','Thể tu','“Ông nói bảy vị trí. Vậy vị trí thứ tám là nơi nào? Ai đứng ở đó?”'],['Tàn Thanh','Người Giữ Nghi Lễ','“Không nơi nào cả. Không có tên, không có chủ nhân, không được truyền thừa. Gọi nó là Ô Trống chỉ để con người có cách nhắc tới điều không thuộc quyền sở hữu.”'],['Hàn Phong','Kiếm tu','“Ta có cảm giác mình từng đứng trước nó. Nhưng cảm giác không phải bằng chứng. Ta muốn biết cái giá của người từng giữ chỗ.”']],
      [['Tàn Thanh','Người Giữ Nghi Lễ','“Ô Trống không trao quyền cai trị. Người giữ chỗ chỉ nhận ra những tên đã bị xóa và cho phép đại trận được chất vấn.”'],['Hàn Phong','Kiếm tu','“Ta từng giữ nó rồi tự nguyện từ bỏ. Ta không nhớ gia tộc hay nguồn gốc của mình. Nếu lần này nhận lại, ta không muốn lặp lại việc quyết định thay người khác.”'],['Liễu Nguyệt','Y tu','“Một người có thể tự nguyện chịu mất mát, nhưng sự tự nguyện của người đó không biến thành sự đồng thuận của tất cả những người bị ảnh hưởng.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta nhìn thấy nhiều kết quả, nhưng không kết quả nào có quyền chọn thay chúng ta. Thử nghiệm phải để lại quyền dừng.”'],['Tàn Thanh','Người Giữ Nghi Lễ','“Vậy hãy lựa chọn có hiểu biết. Giữ chỗ, hoãn lại, hay tự đưa tên mình ra đều có hậu quả. Không lựa chọn nào được gọi là miễn phí.”']]
    ],
    [
      [['Bạch Tố Cầm','Người sáng lập · Lưu Ảnh','“Băng giữ được khoảnh khắc, không giữ được toàn bộ một con người. Nếu các con chỉ lấy ký ức khỏi băng mà không hỏi nó thuộc về ai, các con sẽ lặp lại sai lầm ta từng mắc.”'],['Liễu Nguyệt','Y tu','“Vậy ký ức này còn người giữ không? Ta nghe thấy một tiếng gọi, nhưng không thể xác định nó là của người trong băng hay người đang tìm họ.”'],['Bạch Tố Cầm','Người sáng lập','“Hãy đối chiếu nhiều bản ghi. Một ký ức còn nguyên vẹn vẫn có thể bị đặt sai chỗ.”'],['Diệm Linh','Người nghiên cứu','“Cấu trúc băng đang hút năng lượng từ một đường dẫn bên ngoài. Nó không tự duy trì.”']],
      [['Liễu Nguyệt','Y tu · người giữ bình hồi âm','“Trong bình chỉ còn tiếng gọi cuối cùng của Liễu An. Ta không biết em đang ở đâu, cũng không biết phần ký ức nào của em đã bị lấy đi.”'],['Bạch Tố Cầm','Người sáng lập · Lưu Ảnh','“Đừng nhầm một tiếng gọi với toàn bộ một linh hồn. Bình chỉ giữ được phần hồi âm cuối, không chứa tất cả Liễu An.”'],['Diệm Linh','Người nghiên cứu','“Ta thấy một đường dẫn nối chiếc bình với cấu trúc băng. Nếu rút nó ngay, có thể chúng ta sẽ kéo theo một ký ức khác.”'],['Liễu Nguyệt','Y tu','“Ta sẽ không bỏ cuộc. Nhưng ta cần biết ai đang cùng bị giữ trong đường dẫn này.”']],
      [['Bạch Tố Cầm','Người sáng lập','“Ta từng chấp nhận hi sinh một phần ký ức để cứu thung lũng. Lúc đó ta nghĩ chỉ một lần. Sau này, người khác lấy quyết định ấy làm tiền lệ để tiếp tục hi sinh người khác.”'],['Thạch Cương','Thể tu','“Một quyết định khẩn cấp không thể tự biến thành mệnh lệnh cho những người chưa từng đồng ý.”'],['Liễu Nguyệt','Y tu','“Nếu giải phóng mùa đông, dấu tích cuối cùng của người lưu giữ sẽ tan. Nếu giữ nó, thung lũng còn bị đóng băng trong một ký ức không thuộc về mình.”'],['Bạch Tố Cầm','Người sáng lập','“Hãy nói rõ cái giá trước khi chọn. Ta không cần các con tha thứ cho ta; ta cần các con hiểu điều gì đã sai.”']]
    ],
    [
      [['Diệm Linh','Người nghiên cứu lò luyện','“Công thức này dùng ký ức làm nhiên liệu. Ta từng cải tiến một nhánh của nó vì nghĩ mình đang giảm thất thoát. Ta không biết đường dẫn bị sửa để tăng hiệu suất xóa tên.”'],['Thạch Cương','Thể tu','“Không biết mục đích không xóa được trách nhiệm. Nhưng biết mình đã gây ra điều gì là điểm đầu để sửa.”'],['Liễu Nguyệt','Y tu','“Những ký ức bị đốt không biến thành tro bình thường. Ta nghe thấy chúng còn mắc lại trong dòng nước.”'],['Diệm Linh','Người nghiên cứu','“Ta sẽ công khai bản vẽ và để mọi người kiểm chứng. Ta không thể yêu cầu tin tưởng khi chính ta còn giấu phần sai.”']],
      [['Cửu Đăng','Người Lưu Trữ','“Lò cũ từng cứu thành trì trong một mùa linh mạch khô cạn. Sau đó người ta không sửa đường hồi, mà tăng lượng ký ức bị đốt để bù thất thoát.”'],['Diệm Linh','Người nghiên cứu','“Nếu thu linh khí từ địa mạch, luân chuyển và tái sử dụng phần thất thoát, ta có thể giảm việc lấy ký ức làm nhiên liệu.”'],['Cửu Đăng','Người Lưu Trữ','“Có thể. Nhưng nguyên mẫu phải có giới hạn tải, cơ chế tự ngắt và quyền dừng. Một lò không thể tắt vẫn là chiếc lò cũ.”'],['Thạch Cương','Người đặt giới hạn','“Và không ai được buộc dân góp sức chỉ vì họ đang sống nhờ nó.”']],
      [['Xích Ly','Người sáng lập · Chuyển Hóa','“Năng lượng không tự biến mất. Nó đổi dạng. Thất thoát ở đây là do cơ chế một chiều, không phải giới hạn tuyệt đối của linh khí.”'],['Diệm Linh','Người nghiên cứu','“Vậy hệ thống có thể tuần hoàn mà không cần đốt ký ức?”'],['Xích Ly','Người sáng lập','“Có thể giảm thất thoát, nhưng phải đo được giới hạn và chấp nhận rằng không nguồn nào vô hạn.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta có thể tìm thời điểm thử nghiệm ít rủi ro. Nhưng quyết định thử hay không phải thuộc về người chịu ảnh hưởng.”']]
    ],
    [
      [['Mặc Thư','Người sáng lập · Tàng Danh','“Tên có thể được lưu trong hồ sơ mà không cần xóa chủ nhân. Bản ghi phải tồn tại độc lập với người mang tên; không ai được dùng hồ sơ ấy để sở hữu họ.”'],['Hàn Phong','Kiếm tu','“Họ Giữ Danh từng bảo quản danh chứng. Vì sao dấu chứng của họ lại trở thành đường truy vết?”'],['Mặc Thư','Người sáng lập','“Vì một kho lưu trữ bị biến thành công cụ tìm kiếm. Người ta không còn hỏi ai cần được ghi nhớ, mà hỏi tên nào có thể bị lấy đi.”'],['Liễu Nguyệt','Y tu','“Giữ được tên chưa chắc giữ được ý chí của người mang tên. Ta hiểu rồi.”']],
      [['Thạch Cương','Thể tu · người từng giữ cổng','“Hồ sơ ghi mười hai người bảo vệ thành. Ta nhớ mười ba. Ta từng đóng cổng theo lệnh giữ phong ấn; đoàn người ở ngoài không được hỏi họ có muốn ở lại hay không.”'],['Từ Mặc','Hồi âm của người thứ mười ba','“Ta tự nguyện ở lại để che cho đoàn người. Nhưng lựa chọn của ta không có nghĩa những người bên kia cổng đã đồng ý bị bỏ lại.”'],['Thạch Cương','Người giữ lời thề','“Ta đã nhớ lời ông, nhưng chỉ nhớ lời thề của mình là chưa đủ. Ta phải nhớ cả những người đã chịu hậu quả.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Dấu thứ mười ba bị xóa khỏi hồ sơ sau khi cổng khép lại. Đây là Xóa Sử, không phải bằng chứng rằng ông chưa từng tồn tại.”']],
      [['Mặc Thư','Người sáng lập · Tàng Danh','“Ta để lại bản ghi gốc của bảy người sáng lập. Bảy quy luật là Khai Danh, Lưu Ảnh, Chuyển Hóa, Tàng Danh, Hồi Âm, Giới Hạn và Cân Bằng.”'],['Hàn Phong','Kiếm tu','“Có hồ sơ nào xác nhận Họ Giữ Danh từng lưu dấu về gia tộc ta?”'],['Mặc Thư','Người sáng lập','“Có danh chứng, không có quyền khôi phục ký ức chỉ bằng cách đọc nó. Người sống phải tự xác nhận điều gì còn thuộc về mình.”'],['Thạch Cương','Thể tu','“Vậy tên Từ Mặc sẽ được ghi lại, nhưng không ai bị buộc phải thay ông đứng ngoài cổng.”']]
    ],
    [
      [['Tố Hà','Người sáng lập · Hồi Âm','“Những gì bị xóa vẫn để lại hồi âm. Nhưng hồi âm không phải người đã mất. Nếu các con gọi nó trở về mà không hỏi, các con có thể biến một dấu vết thành xiềng xích.”'],['Liễu Nguyệt','Y tu','“Ta nghe được rất nhiều tiếng gọi. Có tiếng là Liễu An, có tiếng không phải em ta.”'],['Tố Hà','Người sáng lập','“Đừng gom tất cả thành một giọng nói. Hãy phân biệt từng hồi âm và để chủ nhân tự nhận phần của mình.”'],['Diệm Linh','Người nghiên cứu','“Công thức lò đang gom hồi âm thành một nguồn chung. Đó là lý do chúng bị trộn lẫn.”']],
      [['Liễu An','Hồi âm · em gái Liễu Nguyệt','“Chị ơi, em muốn về nhà. Em vẫn nhớ tiếng bát đặt trên bàn, nhưng có những người khác đang gọi em từ trong dòng nước.”'],['Liễu Nguyệt','Y tu','“Chị muốn đưa em về nguyên vẹn. Nhưng nếu lấy lại toàn bộ phần ký ức đang giữ những người khác, họ sẽ mất dấu.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta từng thấy một nhánh xấu và đã giấu cô. Ta sẽ không chọn thay cô nữa. Ta có thể nói những gì mình biết, còn quyết định thuộc về cô.”'],['Liễu Nguyệt','Y tu','“Ta sẽ tìm phương án thứ ba. Em có thể trở về không trọn vẹn, nhưng phải được tự chọn.”']],
      [['Tố Hà','Người sáng lập · Hồi Âm','“Khi mảnh thứ năm được thu nhận, tầng lõi sẽ tự vận hành. Không cần ai ra lệnh. Nó sẽ tự lấy tên để bù vào phần năng lượng thiếu hụt.”'],['Hàn Phong','Kiếm tu','“Vậy nó sẽ tiếp tục xóa tên dù không có người điều khiển?”'],['Tố Hà','Người sáng lập','“Đúng. Đó là lý do các con phải hiểu cơ chế trước khi chạm vào lõi. Năm mảnh làm nó tự chạy; sáu mảnh mới mở quyền can thiệp.”'],['Liễu Nguyệt','Y tu','“Nếu thành trì biến mất, ta sẽ ghi lại những người đang bị xóa. Không ai được coi sự im lặng ấy là đồng thuận.”']]
    ],
    [
      [['Lôi Quân Hạo','Người sáng lập · Giới Hạn','“Ta cùng Thiên Khắc đặt ra giới hạn khẩn cấp để cứu thế giới. Ta quay lưng khi hắn biến giới hạn tạm thời thành giao thức cưỡng ép vô hạn.”'],['Thạch Cương','Thể tu','“Một lời thề không thể mất quyền rút lui. Một quy luật cũng không thể tự cho mình quyền mở rộng mãi mãi.”'],['Lôi Quân Hạo','Người sáng lập','“Giới hạn không phải để ngăn mọi thay đổi. Nó tồn tại để hệ thống còn có thể dừng và sửa.”'],['Diệm Linh','Người nghiên cứu','“Ta sẽ đưa nguyên tắc ấy vào Linh Hỏa Tân Nguyên.”']],
      [['Tạ Vân Chi','Người nhìn thấy nhánh tương lai','“Ta từng thấy một nhánh Liễu An không thể trở về và đã giữ kín vì sợ làm Liễu Nguyệt đau. Ta đã lấy mất quyền được biết của cô ấy.”'],['Liễu Nguyệt','Y tu','“Cô không thể chọn thay tôi điều tôi có thể chịu đựng. Tôi cần sự thật, không phải một tương lai được cô chọn hộ.”'],['Tạ Vân Chi','Người nhìn thấy nhánh tương lai','“Ta có thể đánh giá rủi ro và thời điểm. Ta không có quyền quyết định nhánh nào mọi người buộc phải sống.”'],['Thạch Cương','Thể tu','“Vậy Thiên Đồ phải có quyền từ chối ở mỗi điểm neo.”']],
      [['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Ta được bảy người sáng lập mời thiết kế Tầng Lõi. Ta không phải người sáng lập thứ tám. Ta tự giam mình ở đây để ngăn Thiên Khắc sửa Ô Trống.”'],['Tạ Vân Chi','Người giải mã','“Bản thiết kế có một giao thức khẩn cấp không có điểm dừng. Ông biết nó có thể bị kéo dài vô hạn?”'],['Tạ Huyền','Kiến trúc sư','“Ta đã thấy lỗ hổng nhưng không sửa được khi Thiên Khắc kiểm soát tầng lõi. Ta không yêu cầu con kế thừa quyền lực của ta. Ta yêu cầu con sửa nó.”'],['Diệm Linh','Người nghiên cứu','“Linh Hỏa mới phải tự ngắt. Không ai được dùng ký ức làm nhiên liệu.”']]
    ],
    [
      [['Vân Tịch','Người sáng lập · Khai Danh','“Bảy chữ ký là bảy quy luật, không phải bảy chủ nhân của sinh linh. Ô Trống là vị trí ngoại lệ, không thuộc huyết thống hay người mạnh nhất.”'],['Hàn Phong','Người từng giữ Ô Trống','“Ta từng cắt đường truy vết để cứu người, nhưng đã không hỏi tất cả những người chịu ảnh hưởng.”'],['Tạ Vân Chi','Người giải cấu trúc','“Muốn tái cấu trúc, mỗi điểm neo phải có quyền chấp thuận hoặc từ chối.”'],['Thạch Cương','Người giữ lời thề','“Không ai được bị đặt vào vị trí thứ tám bằng một lời thề mà họ chưa đồng ý.”']],
      [['Thiên Khắc','Ý Chí Cân Bằng','“Ta đã nhìn thấy một vùng thế giới sụp đổ. Ta chọn cưỡng ép vì lúc đó không còn thời gian. Các ngươi có dám đánh cược sự tồn tại của hàng vạn sinh linh để bảo vệ quyền tự quyết không?”'],['Liễu Nguyệt','Y tu','“Ta không phủ nhận người đã được cứu. Nhưng những người bị dùng làm nhiên liệu cũng là sinh linh, không phải phần dư của phép tính.”'],['Diệm Linh','Người nghiên cứu','“Hệ thống của ngươi thất thoát năng lượng. Nó có thể được sửa, nhưng ngươi biến giải pháp khẩn cấp thành luật vĩnh viễn.”'],['Thiên Khắc','Ý Chí Cân Bằng','“Ta không tìm ra cách khác đủ nhanh. Ta đã tiếp tục vì sợ mọi thứ sụp đổ.”'],['Hàn Phong','Kiếm tu','“Cứu thế giới không trao cho ngươi quyền sở hữu sự tồn tại của từng người.”']],
      [['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Bảy mảnh mở quyền tái cấu trúc. Nhưng không mảnh nào tự cho các ngươi quyền quyết định thay người khác.”'],['Tạ Vân Chi','Người giải mã','“Thiên Đồ chỉ được đánh giá rủi ro. Các điểm neo tự nguyện; họ có thể đồng ý hoặc từ chối.”'],['Diệm Linh','Người nghiên cứu','“Linh Hỏa Tân Nguyên cần địa mạch, tuần hoàn, giới hạn tải và cơ chế tự ngắt.”'],['Liễu Nguyệt','Y tu','“Mạng hồi âm phải để từng linh hồn tự nhận lại ký ức. Liễu An không được cứu bằng cách lấy mất người khác.”'],['Thạch Cương','Thể tu','“Lời Thề Mở phải cho phép rút lui.”'],['Hàn Phong','Người làm chứng','“Ta sẽ mở đường chứng thực, nhưng không làm chủ Ô Trống.”']]
    ]
  ];

  const V15_BOSS_DIALOGUES=[
    [['Tàn Danh','Dư âm của những tên bị truy vết','“Ta không phải một người đã chết. Ta là phần dấu vết bị kéo khỏi những cái tên mà đại trận không còn nhận ra.”'],['Tàn Thanh','Người Giữ Nghi Lễ','“Nó tụ lại từ đường truy vết cũ. Trong vết khắc có dấu của Họ Giữ Danh.”'],['Hàn Phong','Kiếm tu','“Vậy thanh kiếm và thẻ danh chứng của ta cũng có thể là dấu vết bị lần theo.”'],['Liễu Nguyệt','Y tu','“Đừng gọi nó là người cần được cứu. Trước hết phải ngừng đường truy vết đang kéo nó lại.”']],
    [['Huyền Giao','Thủ lĩnh Hàn Uyên','“Ta giữ trang ký ức vì các ngươi chỉ muốn lấy phần mình cần. Người mang ký ức đã mất, nhưng lời đồng thuận của họ không nằm trong tay các ngươi.”'],['Bạch Tố Cầm','Người sáng lập','“Ta từng cho phép hi sinh khẩn cấp. Ta không cho phép các ngươi biến lời ấy thành luật.”'],['Liễu Nguyệt','Y tu','“Ta sẽ không rút Liễu An khỏi dòng ký ức khi chưa biết những ai đang cùng bị giữ.”'],['Diệm Linh','Người nghiên cứu','“Cấu trúc hút ký ức có một đường cấp nguồn bên ngoài. Ta sẽ truy ra nơi nó dẫn tới.”']],
    [['Viêm Xà','Thủ lĩnh Xích Viêm','“Lò không thể tắt. Nếu lửa tắt, thành trì sẽ chết rét; nếu lửa cháy, ký ức tiếp tục thành nhiên liệu.”'],['Cửu Đăng','Người Lưu Trữ','“Đó là lựa chọn giả. Lò cũ bị thiết kế một chiều nên mới buộc người ta nghĩ chỉ còn hai cách.”'],['Diệm Linh','Người nghiên cứu','“Ta sẽ không khởi động nguyên mẫu chỉ để chứng minh mình đúng. Ta phải có giới hạn và cơ chế dừng.”'],['Xích Ly','Người sáng lập','“Năng lượng có thể đổi dạng. Đừng nhầm thất thoát của máy với giới hạn của thế giới.”']],
    [['Quân Chủ Vạn Cốt','Người giữ kho bia','“Ta không nhớ tên mình. Nhưng ta nhớ có mười ba người đứng trước cổng, và người thứ mười ba đã không trở về.”'],['Thạch Cương','Thể tu','“Ông là Từ Mặc. Ông tự nguyện ở lại, nhưng đoàn người ngoài cổng chưa từng được hỏi.”'],['Mặc Thư','Người sáng lập','“Hồ sơ có thể trả lại tên, không thể trả lại quyền lựa chọn đã bị lấy đi.”'],['Hàn Phong','Kiếm tu','“Chúng ta sẽ ghi lại sự thật, không dựng một người thay thế cho ông ấy.”']],
    [['Hải Chủ','Thủ lĩnh Huyết Hải','“Các ngươi gọi đây là cứu rỗi, nhưng mỗi lần kéo một hồi âm lên, một hồi âm khác lại chìm xuống.”'],['Tố Hà','Người sáng lập','“Dòng hồi âm phải được phân tách. Không một linh hồn nào là vật chứa cho tất cả.”'],['Liễu Nguyệt','Y tu','“Ta muốn Liễu An trở về. Nhưng ta sẽ không lấy ký ức của hàng nghìn người để đổi lấy điều đó.”'],['Diệm Linh','Người nghiên cứu','“Đường dẫn đang gom hồi âm vào một lò trung tâm. Ta sẽ giúp chia tải và ngắt cơ chế cưỡng ép.”']],
    [['Lôi Tướng','Thủ lĩnh Lôi Trì','“Cỗ máy chỉ làm đúng lệnh: giữ một kết quả ổn định và loại bỏ những nhánh vượt khỏi giới hạn.”'],['Lôi Quân Hạo','Người sáng lập','“Ta đã đặt giới hạn khẩn cấp, nhưng không đủ sức ngăn Thiên Khắc kéo dài nó mãi.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Một dự đoán không phải mệnh lệnh. Một nhánh bị loại bỏ vẫn là một lựa chọn đã bị lấy đi.”'],['Thạch Cương','Thể tu','“Hệ thống mới phải biết dừng, kể cả khi người vận hành muốn nó tiếp tục.”']],
    [['Thiên Khắc','Ý Chí Cân Bằng','“Ta không phủ nhận những người đã mất. Ta chỉ không chấp nhận thế giới có thể sụp đổ lần nữa vì các ngươi muốn mọi người tự quyết.”'],['Hàn Phong','Kiếm tu','“Ô Trống không phải ngai vàng. Người giữ nó không được quyền sở hữu những người khác.”'],['Liễu Nguyệt','Y tu','“Người bị xóa tên không phải chi phí có thể gộp lại.”'],['Thạch Cương','Thể tu','“Một lời thề không có quyền rút lui chỉ là mệnh lệnh.”'],['Diệm Linh','Người nghiên cứu','“Một hệ thống không biết dừng sẽ lặp lại tai họa.”'],['Tạ Vân Chi','Người giải mã','“Tương lai không phải thứ một người được quyền viết thay tất cả.”']]
  ];

  const V15_CHAPTER_INTROS=[
    [['Tịch Lam','Sử quan đồng hành','“Thanh Khâu không chỉ mất một cái tên. Nó mất cả cách chứng minh người ấy từng sống. Chúng ta phải tìm lời chứng của người còn nhớ, người giữ nghi lễ và dấu tích của Ô Trống.”'],['Hàn Phong','Kiếm tu','“Ta sẽ không rời khu rừng trước khi biết vì sao dấu kiếm của mình xuất hiện ở đây.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ba con đường đều dẫn về cùng một khoảng trắng. Ta nghĩ đó là nơi phải bắt đầu.”']],
    [['Tịch Lam','Sử quan đồng hành','“Dấu khắc ở Thanh Khâu dẫn tới một trang án bị đóng băng. Có người đã sửa lịch sử rồi dùng băng giữ nguyên phần bị sửa.”'],['Liễu Nguyệt','Y tu','“Chiếc bình của ta vang lên rõ hơn ở nơi này. Nhưng ta sẽ không rút ký ức khi chưa biết nó đang giữ ai.”'],['Diệm Linh','Người nghiên cứu','“Đường dẫn bên ngoài đang hút năng lượng khỏi băng. Ta sẽ tìm điểm nối.”']],
    [['Tịch Lam','Sử quan đồng hành','“Dấu mực đỏ ở Băng Cốc dẫn tới Xích Viêm. Ở đó có lò luyện từng được dùng để bù năng lượng cho đại trận.”'],['Diệm Linh','Người nghiên cứu','“Nếu công thức có nét của ta, ta sẽ không trốn tránh. Ta cần biết mình đã góp phần vào điều gì.”'],['Thạch Cương','Thể tu','“Không ai được đổi ký ức người khác lấy sự ổn định mà không hỏi.”']],
    [['Tịch Lam','Sử quan đồng hành','“Tro của lò dẫn đến kho hồ sơ bị chôn dưới Vạn Cốt. Lần này, ta cần tên gốc và lời chứng, không chỉ một bản kể.”'],['Thạch Cương','Thể tu','“Ta nhận ra dấu chân ở đây. Có một người thứ mười ba trong ký ức của ta.”'],['Hàn Phong','Kiếm tu','“Đọc được một cái tên không có nghĩa ta có quyền gọi người ấy trở về.”']],
    [['Tịch Lam','Sử quan đồng hành','“Năm mảnh sẽ khiến tầng lõi tự vận hành. Nếu hồ sơ Mặc Thư đúng, biến cố sắp tới không cần ai ra lệnh.”'],['Liễu Nguyệt','Y tu','“Ta nghe rất nhiều hồi âm. Ta sẽ không gom chúng thành một giọng, kể cả khi trong đó có Liễu An.”'],['Diệm Linh','Người nghiên cứu','“Ta cần nói rõ công thức lò có thể đang giữ các hồi âm trước khi chúng ta can thiệp.”']],
    [['Tịch Lam','Sử quan đồng hành','“Sáu mảnh đã mở quyền chạm tới Tầng Lõi. Nhưng quyền can thiệp không phải quyền quyết định thay thế giới.”'],['Tạ Vân Chi','Người đọc Thiên Đồ','“Ta sẽ trình bày mọi nhánh ta thấy. Không nhánh nào bị giấu để ép người khác chọn.”'],['Thạch Cương','Thể tu','“Ta phải giải phóng lời thề cũ trước khi nó thành xiềng xích cho người đi cùng.”']],
    [['Tịch Lam','Sử quan đồng hành','“Mảnh thứ bảy không phải phần thưởng. Nó mở quyền tái cấu trúc và buộc chúng ta trả lời câu hỏi đã theo suốt bảy vùng đất.”'],['Hàn Phong','Kiếm tu','“Ta không muốn làm chủ Ô Trống. Nếu nó tồn tại, nó phải để người khác có quyền nói không.”'],['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Thiên Khắc đang chờ. Hãy mang theo bằng chứng và những lựa chọn các con đã thật sự sống qua.”']]
  ];
  const V15_PROTAGONIST_REACTIONS={
    'Hàn Phong':['Dấu kiếm ở Thanh Khâu giống nét khắc trên thanh kiếm của ta. Ta sẽ lần theo nó, nhưng không lấy một danh chứng làm quyền sở hữu người đã mất.','Băng giữ lại căn nhà trong ký ức. Ta nhận ra chiếc ghế nhỏ, nhưng sẽ không ép bản thân nhớ điều mà ký ức chưa trả lại.','Công thức trong tro có nét giống danh chứng. Ta hiểu vì sao dấu vết Họ Giữ Danh bị biến thành đường truy vết.','Hồ sơ Mặc Thư có thể chứng minh Từ Mặc và những người bị xóa từng tồn tại. Ta phải làm chứng thay vì tự quyết định thay họ.','Trong dòng hồi âm có dấu vết gia tộc ta. Ta sẽ không đổi nó lấy quyền điều phối người khác.','Ta từng cắt đường truy vết. Lần này ta sẽ nói rõ cái giá và hỏi bốn người còn lại.','Ô Trống không phải thanh kiếm mạnh nhất. Nó là trách nhiệm phải biết dừng trước khi biến ngoại lệ thành quyền lực.'],
    'Liễu Nguyệt':['Ta nhận ra cảm giác mất mát của Lục Nương. Ta sẽ không tự ý điền vào chỗ trống của người khác.','Băng giữ được tiếng gọi của Liễu An, nhưng tiếng gọi không phải toàn bộ em ta. Ta cần biết ai đang cùng bị giữ.','Lò luyện đang đốt thứ ta nghe được trong hồi âm. Ta phải cứu người mà không biến linh hồn khác thành cái giá.','Hồ sơ có tên của nhiều người mất tích. Ta sẽ ghi từng người, không gộp họ thành con số.','Nếu Liễu An ở trong dòng sông cùng hàng nghìn linh hồn, ta sẽ tìm cách để từng người tự nhận lại hồi âm.','Ta cần biết giới hạn của nghi thức trước khi chạm vào ký ức. Lòng thương không cho ta quyền quyết định thay người khác.','Ta muốn đưa Liễu An về nhà, nhưng em phải có quyền chọn cuộc sống của mình.'],
    'Thạch Cương':['Một cánh cổng chỉ được mở sau khi biết ai bị bỏ lại. Ta sẽ không gọi sự im lặng là đồng thuận.','Người giữ ký ức từng hy sinh trong tình thế khẩn cấp. Ta hiểu nỗi sợ mất thành trì, nhưng lời thề phải có quyền kết thúc.','Nếu lò luyện cần người đứng canh mãi mãi, đó không phải hệ thống an toàn. Ta sẽ yêu cầu giới hạn rõ ràng.','Mười ba dấu chân không thể bị rút xuống còn mười hai chỉ vì hồ sơ bị sửa. Ta sẽ ghi nhận cả người ở ngoài cổng.','Huyết Hải giữ những lời thề cũ. Ta phải phân biệt lời hứa tự nguyện với mệnh lệnh được truyền lại.','Ta sẽ giải phóng lời thề cũ và lập lời thề mới có quyền đồng thuận, giới hạn và rút lui.','Không ai được buộc phải ở lại làm điểm neo. Người giữ chỗ phải tự nguyện chọn.'],
    'Diệm Linh':['Dấu hiệu năng lượng ở Thanh Khâu không tự phát. Ta sẽ ghi hướng chảy trước khi kết luận.','Băng đang bị hút ký ức qua cấu trúc bên ngoài. Ta cần truy cơ chế chứ không chỉ phá lớp băng.','Ta phải thừa nhận công thức mình từng cải tiến có thể đã bị lợi dụng. Ta sẽ công khai bản vẽ và chịu trách nhiệm sửa nó.','Mặc Thư lưu tên mà không xóa chủ nhân. Ta sẽ dùng nguyên tắc ấy làm tiêu chuẩn thiết kế lò mới.','Công thức cũ đang gom hồi âm. Ta sẽ không thử nghiệm nếu chưa có cách chia tải và tự ngắt.','Linh Hỏa Tân Nguyên phải thu linh khí địa mạch, luân chuyển và tái sử dụng thất thoát; không lấy ký ức làm nhiên liệu thường xuyên.','Ta sẽ bỏ thiết kế không thể dừng. Hệ thống tốt phải có giới hạn tải và quyền ngắt từ người chịu ảnh hưởng.'],
    'Tạ Vân Chi':['Ta thấy ba nhánh tương lai của cùng biến cố. Ta không được phép chọn một nhánh rồi giấu hai nhánh còn lại.','Băng lưu giữ những khả năng bị loại khỏi lịch sử. Ta cần phân biệt điều từng xảy ra và điều chỉ có thể xảy ra.','Dòng năng lượng có nhiều nhánh. Ta có thể chỉ ra nơi rủi ro thấp, nhưng quyết định thử nghiệm không thuộc về ta.','Hồ sơ gốc cho thấy lịch sử đã bị sửa. Ta sẽ không dùng tiên đoán thay thế lời chứng.','Ta từng giấu Liễu Nguyệt một nhánh tương lai. Ta phải nói rõ tất cả và để cô ấy quyết định.','Thiên Đồ chỉ nên đánh giá rủi ro. Mỗi điểm neo phải có quyền đồng thuận hoặc từ chối.','Ta không phải người kế vị Tạ Huyền. Ta chỉ có thể sửa thiết kế và trao quyền lựa chọn lại cho người sống.']
  };
  function v15EnrichPanel(title,nodes,buttons){
    if(nodes&&nodes.__hhlEnriched)return {nodes,buttons};
    const out=[...(nodes||[])],btns=Array.isArray(buttons)?[...buttons]:[],chapter=Number.isInteger(S?.v9?.chapter)?S.v9.chapter:0;
    const label=String(title||'');
    let dialogue=null,insertAt=out.length;
    const storyEntries=V12_CHAPTERS[chapter]?.entries||[];
    const storyIndex=storyEntries.findIndex(e=>e.title===label);
    if(storyIndex>=0){
      dialogue=V15_MAIN_DIALOGUES[chapter]?.[storyIndex]||null;
      insertAt=Math.max(1,out.length-1);
    }else if(label===V12_CHAPTERS[chapter]?.name){
      dialogue=V15_CHAPTER_INTROS[chapter]||null;
      insertAt=out.length;
      if(chapter===5&&v15TaskDone('H3')){
        const s10=V15_SCENES.find(x=>x.id===10),st=v15State();
        if(s10&&st&&!st.scenes.includes(10)){
          st.scenes.push(10);
          dialogue=[...(dialogue||[]),...s10.lines.map(l=>[l[0],'Hồi VI · Tuyến Hàn Phong',l[1]])];
        }
      }
    }else if(label.startsWith('HỒI I · TIẾNG CHUÔNG KHAI MẠCH')){
      dialogue=V15_SCENES[0]?.lines||null;
      insertAt=out.length;
      const protagonist=S?.v12?.protagonist||'Nhân vật chính';
      out.push(P_('p',protagonist+' là người duy nhất bước vào Thanh Khâu lúc bắt đầu. Muốn có thêm đồng đội, hãy gặp họ tại vùng đất của họ (G), nghe nhân chứng (W), xác minh vật chứng (P) rồi quay lại trao lời mời (G).','sm'));
    }else if(label.startsWith('MẢNH THIÊN DANH')){
      dialogue=V15_BOSS_DIALOGUES[chapter]||null;
    }else if(label.startsWith('BIẾN CỐ · VẠN GIỚI TỊCH DANH')){
      dialogue=V15_BOSS_DIALOGUES[4];
      const s7=V15_SCENES.find(x=>x.id===7),st=v15State();
      if(s7&&st&&!st.scenes.includes(7)){
        st.scenes.push(7);
        dialogue=[...(dialogue||[]),...s7.lines.map(l=>[l[0],'Trấn Mộc Tê · Hậu quả',l[1]])];
      }
    }else if(label==='Ô TRỐNG CUỐI CÙNG'){
      dialogue=V15_BOSS_DIALOGUES[6];
      const s14=V15_SCENES.find(x=>x.id===14);
      if(s14)dialogue=[...(dialogue||[]),...s14.lines.map(l=>[l[0],'Kết cục thế giới',l[1]])];
      if(typeof window.__hhlV16EndingEnrich==='function'){
        try{window.__hhlV16EndingEnrich(out,btns);}catch(err){console.warn('[V16] ending enrich',err);}
      }
    }else if(label==='BẢN ĐỒ KHÁM PHÁ'){
      out.push(P_('p','S · Chính truyện / N · Nhiệm vụ đồng hành / G · Gặp người / W · Nhân chứng / P · Vật chứng / 名 · Dấu tích V16 / Tím · Cổng sang tầng kế tiếp.','sm'));
    }
    if(dialogue?.length){
      const blocks=dialogue.filter(l=>!V15_HEROES.includes(l[0])||v15PartyHasHero(l[0])).map(l=>v15DialogueNode(l[0],l[1],l[2]));
      if(storyIndex>=0){
        const lead=v12State()?.protagonist;
        const reaction=V15_PROTAGONIST_REACTIONS[lead]?.[chapter];
        if(reaction)blocks.push(v15DialogueNode(lead,'Góc nhìn nhân vật chính',reaction));
      }
      out.splice(insertAt,0,...blocks);
    }
    out.__hhlEnriched=true;
    return {nodes:out,buttons:btns};
  }
  window.__hhlEnrichPanel=v15EnrichPanel;

  const v15RichPanelBase=openPanel;
  openPanel=function(title,nodes,buttons){
    const enriched=v15EnrichPanel(title,nodes,buttons);
    return v15RichPanelBase(title,enriched.nodes,enriched.buttons);
  };

  function v15ClueCount(chapter){
    const seen=S?.v12?.loreSeen||[];
    return [0,1,2].filter(i=>seen.includes(chapter+':'+i)).length;
  }
  function v15ChapterTasks(chapter){
    return V15_TASKS.filter(t=>v15PartyHasHero(t.hero)&&t.chapter<=chapter);
  }
  function v15MissingExitRequirements(){
    if(!S?.v12||!S?.v9)return [];
    const chapter=S.v9.chapter,local=floorInWeek(S.floor),missing=[];
    if(local===WEEK_FLOORS){
      const clueCount=v15ClueCount(chapter);
      if(clueCount<3){
        const entries=V12_CHAPTERS[chapter]?.entries||[];
        [0,1,2].filter(i=>!S.v12.loreSeen.includes(chapter+':'+i)).forEach(i=>missing.push({
          title:'Manh mối chính truyện còn thiếu',
          detail:entries[i]?.title||('Manh mối '+(i+1))
        }));
      }
      const recruit=V15_RECRUIT_ORDER.find(x=>x.chapter<=chapter&&x.name!==S.v12.protagonist&&!S.v12.recruited?.[x.name]);
      if(recruit){
        const phase=S.v12.recruitment?.[recruit.name]||0;
        const stages=['chưa gặp','chưa tìm nhân chứng','chưa xác minh vật chứng','chưa đưa ra lời mời'];
        missing.push({title:'Chưa hoàn thành hành trình kết giao · '+recruit.name,
          detail:'Tại '+recruit.place+', còn '+stages[Math.min(3,phase)]+'. Hãy tìm dấu G / W / P trên bản đồ.'});
      }
      const tasks=V15_TASKS.filter(t=>v15PartyHasHero(t.hero)&&t.chapter<=chapter&&!v15TaskDone(t.id));
      for(const task of tasks)missing.push({
        title:'Nhiệm vụ cá nhân chưa hoàn tất · '+task.hero,
        detail:task.title+' — '+task.objective,taskId:task.id,hero:task.hero,taskTitle:task.title
      });
      if(!S.v12.fragments.includes(chapter))missing.push({
        title:'Mảnh Thiên Danh chưa được xử lý',
        detail:'Đánh bại thủ lĩnh khu vực, đọc kết cục của trận chiến và chọn hấp thụ, khôi phục hoặc phong ấn.'
      });
    }
    return missing;
  }
  function v15ReplayTask(taskId){
    const task=V15_TASKS.find(t=>t.id===taskId);if(!task||v15TaskDone(task.id))return;
    const nodes=[
      ...task.dialogue.filter(d=>!V15_HEROES.includes(d[0])||v15PartyHasHero(d[0])).map(d=>v15DialogueNode(d[0],d[1],d[2])),
      v15Hint('Hồ sơ tuyến '+task.hero+' · '+task.objective)
    ];
    openPanel(task.title,nodes,task.choices.map(choice=>({l:choice.label,f:()=>v15CompleteTask(task,choice,undefined,undefined)})));
  }
  function v15ExplainGate(missing){
    const nodes=[
      P_('p','Cánh cổng không mở chỉ vì thủ lĩnh đã ngã xuống. Người đi qua phải hiểu điều đang xảy ra ở vùng đất này và chịu trách nhiệm với những lời hứa đã đưa ra.','item'),
      P_('p','S là manh mối chính truyện; N là nhiệm vụ của nhân vật đã gia nhập; G là cuộc gặp, W là nhân chứng và P là vật chứng trong hành trình kết giao. Hãy hoàn tất từng bước, không ai gia nhập đội chỉ vì một lần chạm mặt.','sm')
    ];
    missing.forEach(m=>nodes.push(P_('p',m.title+' — '+m.detail,'item')));
    const buttons=[{l:'Mở Biên Niên để kiểm tra tiến độ',f:v15OpenChronicle}];
    missing.filter(m=>m.taskId).forEach(m=>buttons.push({l:'Mở lại nhiệm vụ · '+m.hero+' · '+m.taskTitle,f:()=>v15ReplayTask(m.taskId)}));
    buttons.push({l:'Quay lại điều tra',f:closePanel});
    openPanel('CỔNG CHƯA CHẤP NHẬN · HỒI '+(S.week||1),nodes,buttons);
  }
  const v15StoryGateBaseMove=move;
  move=function(dx,dy){
    if(S&&!C&&!S.open&&S.g&&S.marks){
      const nx=S.p.x+dx,ny=S.p.y+dy;
      if(nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&S.g[ny]?.[nx]&&S.marks[ny][nx]==='D'&&!S.mons.some(m=>m.boss)){
        const missing=v15MissingExitRequirements();
        if(missing.length){v15ExplainGate(missing);return;}
      }
    }
    return v15StoryGateBaseMove(dx,dy);
  };

  const v15PreviousChronicle=v15OpenChronicle;
  v15OpenChronicle=function(){
    const v=v12State(),chapter=S.v9.chapter,clues=V12_CHAPTERS[chapter]?.entries||[];
    const nodes=[P_('p','BIÊN NIÊN THIÊN DANH · HỒ SƠ ĐIỀU TRA','sm'),
      P_('p',(V12_CHAPTERS[chapter]?.name||'Hồi chưa xác định')+' · '+(V12_CHAPTERS[chapter]?.place||''),'item'),
      P_('p','Manh mối chính truyện: '+v15ClueCount(chapter)+'/3 · Mảnh Thiên Danh: '+v.fragments.length+'/7','sm')];
    clues.forEach((e,i)=>nodes.push(P_('p',(v.loreSeen.includes(chapter+':'+i)?'✓ ':'◇ ')+e.title,'sm')));
    nodes.push(P_('p','NHIỆM VỤ BẮT BUỘC CỦA HỒI NÀY','item'));
    v15ChapterTasks(chapter).forEach(t=>nodes.push(P_('p',(v15TaskDone(t.id)?'✓ ':'◇ ')+t.hero+' · '+t.title+' — '+t.objective,'sm')));
    nodes.push(P_('p','Đội hiện có '+(S.party?.length||0)+'/5 người. Người chưa gia nhập chỉ xuất hiện trong khu vực được ghi trong lịch trình; phải hoàn tất cuộc gặp, nhân chứng, vật chứng và lời mời.','sm'));
    for(const recruit of V15_RECRUIT_ORDER){
      if(v.recruited?.[recruit.name])continue;
      const phase=v.recruitment?.[recruit.name]||0;
      nodes.push(P_('p','◇ '+recruit.name+' · '+recruit.place+' · '+['Chưa gặp (G)','Đã gặp · cần nhân chứng (W)','Đã có nhân chứng · cần vật chứng (P)','Đã có vật chứng · chờ lời mời (G)'][Math.min(3,phase)],'sm'));
    }
    openPanel('BIÊN NIÊN · HỒI '+(chapter+1),nodes,[{l:'Đóng biên niên',f:closePanel}]);
  };

  const v15OldRenderHUD=v15RenderHUD;
  v15RenderHUD=function(){
    v15OldRenderHUD();
    if(!S?.v12||!S?.v9)return;
    const el=$('v12-story-hud');if(!el)return;
    const chapter=S.v9.chapter,local=floorInWeek(S.floor);
    const tasks=v15ChapterTasks(chapter),done=tasks.filter(t=>v15TaskDone(t.id)).length;
    const activeTask=v15TaskAtFloor(S.floor||1);
    const activeRecruit=v15RecruitMarkerAtFloor(S.floor||1);
    let hint=local===WEEK_FLOORS?'KIỂM TRA CỔNG':'KHÁM PHÁ KHU VỰC';
    if(activeRecruit){
      const glyphLabel={R:'G',U:'W',V:'P'}[activeRecruit.mark]||'G';
      const stageLabel=['Gặp','Nhân chứng','Vật chứng','Mời'][activeRecruit.phase]||'Kết giao';
      hint='TÌM '+glyphLabel+': '+stageLabel+' '+activeRecruit.entry.name;
    }else if(activeTask){
      hint='TÌM N: '+activeTask.title;
    }else if(v15ClueCount(chapter)<3){
      hint='TÌM S: MANH MỐI CHÍNH TRUYỆN';
    }
    el.textContent='HỒI '+(chapter+1)+' · ĐỘI '+(S.party?.length||0)+'/5 · MANH MỐI '+v15ClueCount(chapter)+'/3 · NHIỆM VỤ '+done+'/'+tasks.length+' · '+hint;
    el.title='S: chính truyện · N: nhiệm vụ đồng hành · G/W/P: kết giao · 名: dấu tích V16.';
  };

  v15InstallUI();
  console.info('Thiên Danh Biến V15 expanded narrative loaded: 20 personal missions, 14 scenes.');
})();