
/* V12 — Thiên Danh Biến. Five heroes travel and fight as one permanent party. */
const V12_ALL_HEROES=[0,1,2,3,4];
let V12_PROTAGONIST='Hàn Phong';
const V12_FOUNDERS=[
  ['Vân Tịch','Khai Danh','Thanh Khâu Cổ Lâm','Một sinh linh có quyền tồn tại bằng chính tên mình. Phản đối hiến tên cưỡng ép từ đầu.'],
  ['Bạch Tố Cầm','Lưu Ảnh','Hàn Uyên Băng Cốc','Ký ức có thể tồn tại dù vật mang ký ức đã mất. Từng chấp nhận hi sinh khẩn cấp rồi hối hận.'],
  ['Xích Ly','Chuyển Hóa','Xích Viêm Hỏa Vực','Năng lượng không mất đi, chỉ đổi dạng. Bất đồng với Thiên Khắc về thất thoát của cơ chế cũ.'],
  ['Mặc Thư','Tàng Danh','Vạn Cốt Hoang Nguyên','Tên có thể được lưu giữ mà không cần xóa bỏ chủ nhân. Chống việc biến người sống thành tài nguyên.'],
  ['Tố Hà','Hồi Âm','U Minh Huyết Hải','Những gì bị xóa vẫn để lại dấu vết có thể truy hồi. Phản đối che giấu cái giá phải trả.'],
  ['Lôi Quân Hạo','Giới Hạn','Cửu Thiên Lôi Trì','Không một quy luật nào được phép tự mở rộng vô hạn. Từng quay lưng khi Thiên Khắc phá bỏ giới hạn.'],
  ['Thiên Khắc','Cân Bằng','Táng Tiên Cấm Địa','Người sáng lập thứ bảy. Đã hiến tên thật, chỉ còn ý chí của quy luật Cân Bằng.']
];
const V12_CHAPTERS=[
 {name:'Hồi I — Tiếng Chuông Khai Mạch',place:'Thanh Khâu Cổ Lâm',
  intro:'Tiếng chuông mở đầu chu kỳ hiện tại. Những cái tên bắt đầu biến mất khỏi sử sách; Ô Trống thức tỉnh và chọn người giữ chỗ.',
  boss:'Tàn Danh — thực thể còn sót lại sau khi một cái tên bị xóa khỏi thế giới.',
  entries:[
   {title:'Khoảng trống trong sổ hộ tịch',text:'Tại Trấn Mộc Tê, Lục Nương khăng khăng rằng chồng bà, Lâm Dư, đã sống cạnh bà hơn hai mươi năm. Sổ hộ tịch không còn tên ông; những dòng chữ từng ghi tên ông chỉ còn khoảng trắng. Đây là tầng Xóa Sử: người thân vẫn có thể nhớ, nhưng hồ sơ không còn xác nhận người ấy từng tồn tại.',
    choices:[{label:'Ghi lại tất cả lời kể của Lục Nương',flag:'records',choice:'listen',trust:1},{label:'Không điền tên vào chỗ trống; tìm bằng chứng khác',flag:'truth',choice:'investigate',trust:1}]},
   {title:'Bến Chuông Vỡ và Người Giữ Nghi Lễ',text:'Tàn Thanh trông coi Cổ Chung Nguyên Thủy đã vỡ từ thời sáng lập. Chuông Khai Mạch ở Thanh Khâu chỉ phát ra âm vang của chiếc chuông gốc, mở đầu chu kỳ mới. Tàn Thanh nói đại trận có bảy vị trí quy luật và một vị trí thứ tám không có tên, không có chủ nhân: Ô Trống.',
    choices:[{label:'Hỏi quyền của người giữ Ô Trống',flag:'truth',choice:'authority'},{label:'Hỏi vì sao đại trận cần một ngoại lệ',flag:'records',choice:'exception'}]},
   {title:'Thử nghiệm Ô Trống',text:'Ô Trống không phải vật phẩm, huyết mạch hay quyền sở hữu của Hàn Phong. Nó chỉ cần một người nhận ra khoảng trống mà không tùy tiện lấp nó bằng thứ khác. Hàn Phong từng giữ Ô Trống, rồi tự nguyện từ bỏ vì không muốn người vô tội tiếp tục bị xóa tên. Cái giá là ký ức về gia tộc và nguồn gốc của cậu. Dấu vết cũ vẫn còn, quyền giữ chỗ có thể được mở lại lần thứ hai.',
    choices:[{label:'Giữ chỗ, nhưng không giao quyền quyết định cho đại trận',flag:'pact',choice:'accept',special:'right-active',quest:'Hàn Phong',trust:2},{label:'Trước hết phải biết cái giá; tạm hoãn nghi thức',flag:'truth',choice:'wait',special:'right-dormant',quest:'Hàn Phong',trust:1},{label:'Nếu cần một cái tên, cứ lấy tên của ta',flag:'mercy',choice:'self-offer',special:'right-unstable',quest:'Hàn Phong',trust:1}]}
  ]},
 {name:'Hồi II — Lịch Sử Bị Đóng Băng',place:'Hàn Uyên Băng Cốc',
  intro:'Băng giữ lại những ký ức bị tách khỏi lịch sử. Dấu vết của Bạch Tố Cầm cho thấy người sáng lập từng bất đồng về cách duy trì thế giới.',
  boss:'Huyền Giao canh giữ trang ký ức đóng băng, không muốn những linh hồn còn sót lại bị đánh thức sai cách.',
  entries:[
   {title:'Bạch Tố Cầm và trang ký ức cuối',text:'Trong băng có những khoảnh khắc còn nguyên vẹn dù người mang ký ức đã mất. Bạch Tố Cầm từng chấp nhận hi sinh trong thời khắc khẩn cấp, nhưng sau đó nhận ra sự khẩn cấp đã bị biến thành cái cớ vĩnh viễn.',
    choices:[{label:'Sao chép ký ức trước khi giải phóng',flag:'records',choice:'copy'},{label:'Đối chiếu những ký ức mâu thuẫn',flag:'truth',choice:'compare'}]},
   {title:'Chiếc bình của Liễu Nguyệt',text:'Liễu Nguyệt giữ một chiếc bình chỉ còn tiếng gọi cuối cùng của Liễu An. Cô nhận ra đây không phải căn bệnh của tâm trí: ký ức đang bị một cấu trúc bên ngoài hấp thụ. Cô chưa thể đưa em gái trở về, nhưng đã tìm thấy dấu vết dẫn xuống U Minh Huyết Hải.',
    choices:[{label:'Giữ nguyên tiếng gọi để tiếp tục tìm Liễu An',flag:'pact',choice:'keep'},{label:'Ghi lại tiếng gọi để những linh hồn khác không bị quên',flag:'records',choice:'preserve'}]},
   {title:'Mùa đông không có trong lịch sử',text:'Một mùa đông nguyên vẹn nằm trong viên băng nhỏ. Giải phóng nó sẽ trả lại ký ức cho thung lũng, nhưng cũng làm tan những dấu tích cuối cùng của người từng lưu giữ nó.',
    choices:[{label:'Để ký ức được yên nghỉ',flag:'mercy',choice:'rest'},{label:'Sao lưu mùa đông vào sổ trước khi giải phóng',flag:'records',choice:'archive'}]}
  ]},
 {name:'Hồi III — Linh Mạch Nghịch Lưu',place:'Xích Viêm Hỏa Vực',
  intro:'Linh mạch đảo chiều, lò thiên hỏa thất thoát năng lượng. Diệm Linh và Cửu Đăng lần đầu nhìn thấy một lỗi thiết kế có thể thay đổi toàn bộ đại trận.',
  boss:'Viêm Xà canh giữ lò thiên hỏa. Lò tắt thì thành phố lạnh đi; lò cháy theo cách cũ thì ký ức tiếp tục thành nhiên liệu.',
  entries:[
   {title:'Công thức trong tro',text:'Diệm Linh phát hiện lò luyện dùng ký ức của người bị xóa tên làm nhiên liệu. Cô từng cải tiến một phần công thức mà không biết nó sẽ bị dùng để tăng hiệu suất xóa tên. Cô phải chịu trách nhiệm với tri thức mình đã tạo ra, không chỉ đổ lỗi cho người sử dụng.',
    choices:[{label:'Công khai công thức để mọi người cùng kiểm chứng',flag:'records',choice:'publish'},{label:'Giữ công thức kín cho đến khi tìm được cách an toàn',flag:'truth',choice:'hold'}]},
   {title:'Diệm Linh và Cửu Đăng tại Lò Tro Đỏ',text:'Cửu Đăng không mất tích. Ông sống ẩn trong Lò Tro Đỏ, giữ lại những ghi chép và ký ức đã bị xóa. Ông thừa nhận hệ thống cũ đã cứu thành trì trong lúc nguy cấp, nhưng cũng thừa nhận nó thất thoát quá nhiều linh lực. Diệm Linh đề xuất Linh Hỏa Tân Nguyên: thu linh khí từ địa mạch tự nhiên, luân chuyển và tái sử dụng năng lượng vốn thất thoát.',
    choices:[{label:'Cùng Diệm Linh và Cửu Đăng thử nghiệm Linh Hỏa Tân Nguyên',flag:'pact',choice:'new-system',special:'new-system',quest:'Diệm Linh',trust:2},{label:'Duy trì lò cũ cho đến khi có phương án thay thế chắc chắn',flag:'mercy',choice:'old-furnace',special:'old-system',quest:'Diệm Linh',trust:1}]},
   {title:'Di sản của Xích Ly',text:'Bản khắc của Xích Ly chỉ ra năng lượng không biến mất; nó đổi dạng. Thất thoát của đại trận đến từ cơ chế một chiều, không phải giới hạn tuyệt đối của linh khí. Đây là manh mối đầu tiên chứng minh Thiên Khắc đã chọn giải pháp cưỡng ép thay vì tiếp tục sửa cấu trúc.',
    choices:[{label:'Lần theo dòng linh khí quay ngược',flag:'truth',choice:'trace'},{label:'Ghi lại mọi điểm thất thoát',flag:'records',choice:'measure'}]}
  ]},
 {name:'Hồi IV — Hồ Sơ Bảy Người Sáng Lập',place:'Vạn Cốt Hoang Nguyên',
  intro:'Bình nguyên xương trắng lưu giữ hồ sơ gốc của bảy người sáng lập. Đây là nơi phải phục hồi tên tuổi, không chỉ lấy sức mạnh từ di vật.',
  boss:'Quân Chủ Vạn Cốt bảo vệ kho hồ sơ; nó không còn nhớ tên mình nhưng vẫn giữ lời hứa với những người đã bị xóa.',
  entries:[
   {title:'Bản ghi nguyên thủy của bảy cổ nhân',text:'Mặc Thư để lại kho lưu trữ tên tuổi mà không cần xóa bỏ chủ nhân. Hồ sơ xác nhận bảy quy luật: Khai Danh, Lưu Ảnh, Chuyển Hóa, Tàng Danh, Hồi Âm, Giới Hạn và Cân Bằng. Thiên Khắc là một trong bảy người sáng lập, không phải người đứng ngoài lịch sử.',
    choices:[{label:'Phục hồi tên và hồ sơ của các cổ nhân',flag:'records',choice:'restore',special:'founder-archive'},{label:'Chỉ lấy bản đồ dẫn đến tầng lõi',flag:'truth',choice:'map'}]},
   {title:'Trạm Trấn Nhạc và lời thề của Thạch Cương',text:'Thạch Cương kể lại ngày cổng thành đóng lại theo mệnh lệnh bảo vệ phong ấn. Thành trì sống sót, nhưng đoàn người bên ngoài bị bỏ lại. Ông không muốn được tuyên vô tội; ông muốn xây lại trách nhiệm sao cho lời thề chỉ có giá trị khi người nói được quyền lựa chọn.',
    choices:[{label:'Dựng lại trạm bằng sự tham gia tự nguyện của người dân',flag:'mercy',choice:'voluntary',special:'thach-voluntary',quest:'Thạch Cương',trust:2},{label:'Giữ phong ấn cũ để bảo vệ người đang sống',flag:'pact',choice:'old-seal',special:'thach-old',quest:'Thạch Cương',trust:1}]},
   {title:'Mặc Thư và những cái tên được lưu giữ',text:'Mặc Thư không xem tên là nhiên liệu. Ông để lại cách lưu bản ghi độc lập với chủ nhân, giúp người chơi hiểu rằng phục hồi một cái tên không đồng nghĩa sở hữu người mang tên đó.',
    choices:[{label:'Sao chép kho tên vào sổ hành trình',flag:'records',choice:'copy'},{label:'Trả các thẻ tên về đúng bia mộ',flag:'mercy',choice:'return'}]}
  ]},
 {name:'Hồi V — Vạn Giới Tịch Danh',place:'U Minh Huyết Hải',
  intro:'Năm mảnh Thiên Danh khiến tầng lõi tự vận hành. Vạn Giới Tịch Danh bắt đầu: đại trận tự xóa tên trên diện rộng để bù thiếu hụt năng lượng.',
  boss:'Hải Chủ giữ dòng sông ký ức. Một lời thề bị cưỡng ép không thể trở thành sự đồng thuận chỉ vì nó đã tồn tại quá lâu.',
  entries:[
   {title:'Tố Hà và dòng hồi âm',text:'Tố Hà cho rằng không thể cứu tất cả, nhưng cái giá phải được nói rõ. Những linh hồn bị xóa không biến mất hoàn toàn: họ còn để lại hồi âm trong dòng nước, nếu có người chịu lắng nghe.',
    choices:[{label:'Lắng nghe hồi âm của từng linh hồn',flag:'mercy',choice:'listen'},{label:'Ghi lại cái giá của cơ chế hiến tên',flag:'records',choice:'record'}]},
   {title:'Liễu Nguyệt — Một người hay vạn người',text:'Liễu An đang mắc kẹt trong dòng sông cùng hàng nghìn linh hồn. Đưa em gái trở lại bằng cách chiếm lấy phần ký ức của những người khác sẽ lặp lại chính sai lầm của đại trận. Liễu Nguyệt có thể chọn em gái, giải phóng tất cả, hoặc cùng đồng đội tìm con đường thứ ba.',
    choices:[{label:'Tìm phương án thứ ba để Liễu An và các linh hồn cùng có cơ hội',flag:'pact',choice:'third-way',special:'lieu-third',quest:'Liễu Nguyệt',trust:2},{label:'Ưu tiên đưa Liễu An trở lại trước',flag:'mercy',choice:'save-sister',special:'lieu-sister',quest:'Liễu Nguyệt',trust:1},{label:'Giải phóng dòng sông, không giữ riêng linh hồn nào',flag:'records',choice:'release-all',special:'lieu-release',quest:'Liễu Nguyệt',trust:1}]},
   {title:'Vạn Giới Tịch Danh',text:'Khi mảnh thứ năm được thu nhận, tầng lõi tự động kích hoạt. Thành trì biến mất khỏi bản đồ; có người thân mất ký ức trực tiếp, có người chỉ còn cảm giác đang chờ một ai đó. Đây là biến cố thứ ba, không phải một vật phẩm hay nghi thức. Năm mảnh làm tầng lõi tự chạy; sáu mảnh mới cho phép can thiệp.',
    choices:[{label:'Ghi lại tên những người đang bị xóa',flag:'records',choice:'witness'},{label:'Ưu tiên cứu người đang đứng trước mặt',flag:'mercy',choice:'rescue'}]}
  ]},
 {name:'Hồi VI — Thiên Tự Đảo Ngược',place:'Cửu Thiên Lôi Trì',
  intro:'Lôi Trì lưu giữ bản khắc đầu tiên và những giới hạn mà Thiên Khắc từng phá bỏ. Sáu mảnh mở tầng lõi, cho phép can thiệp vào cấu trúc.',
  boss:'Lôi Tướng bảo vệ cỗ máy ghi chép thiên mệnh. Mỗi lần máy chạy, một khả năng khác của thế giới biến mất.',
  entries:[
   {title:'Lôi Quân Hạo và giới hạn cuối cùng',text:'Lôi Quân Hạo từng cùng Thiên Khắc lập giới hạn khẩn cấp để cứu thế giới. Hắn quay lưng khi Thiên Khắc biến giải pháp tạm thời thành cơ chế cưỡng ép vô hạn. Một quy luật không có giới hạn sẽ tự nuốt lấy mục đích ban đầu của nó.',
    choices:[{label:'Khôi phục giới hạn vận hành',flag:'truth',choice:'limits'},{label:'Ghi lại lời cảnh báo của Lôi Quân Hạo',flag:'records',choice:'warning'}]},
   {title:'Tạ Vân Chi — Người không viết trước tương lai',text:'Tạ Vân Chi nhận ra dự đoán của cô đã ảnh hưởng đến lựa chọn người khác. Ô Trống không cần người tiên tri lấp vào; nó cần một người biết để người khác tự quyết định. Cô có thể cùng mọi người lập trận đồ đồng thuận, tự lấp ô cuối hoặc phá hủy Thiên Đồ.',
    choices:[{label:'Xây trận đồ chỉ hoạt động khi người tham gia tự nguyện',flag:'pact',choice:'consent',special:'van-consent',quest:'Tạ Vân Chi',trust:2},{label:'Tự lấp Ô Trống để giữ ổn định',flag:'truth',choice:'fill',special:'van-fill',quest:'Tạ Vân Chi',trust:1},{label:'Phá hủy Thiên Đồ',flag:'mercy',choice:'destroy',special:'van-destroy',quest:'Tạ Vân Chi',trust:1}]},
   {title:'Tạ Huyền và Tầng Lõi',text:'Tạ Huyền là kiến trúc sư hiểu rõ tám vị trí của đại trận. Ông tự giam mình trong tầng lõi để ngăn Thiên Khắc sửa đổi Ô Trống. Chỉ khi có sáu mảnh Thiên Danh, người chơi mới có quyền bước vào đây và thực hiện Nghi Thức Phản Danh một lần.',
    choices:[{label:'Đọc bản ghi nguyên thủy trước khi can thiệp',flag:'records',choice:'read-core'},{label:'Hỏi Tạ Huyền về cái giá của Ô Trống',flag:'truth',choice:'ask-core'}]}
  ]},
 {name:'Hồi VII — Ô Trống Cuối Cùng',place:'Táng Tiên Cấm Địa',
  intro:'Mảnh thứ bảy hoàn thành quyền can thiệp. Tạ Huyền đã chờ ở tầng lõi; ý chí Cân Bằng của Thiên Khắc sẽ đưa ra lời đề nghị cuối cùng.',
  boss:'Thiên Khắc — ý chí còn sót lại của quy luật Cân Bằng. Hắn từng cứu thế giới, nhưng đã xem những người bị xóa tên như nhiên liệu.',
  entries:[
   {title:'Bảy chữ ký và một vị trí không tên',text:'Bảy mảnh Thiên Danh mở quyền tái cấu trúc hoàn chỉnh. Ô Trống không thuộc về người mạnh nhất hay huyết thống cao quý nhất. Nó cần một người có thể nhận ra ngoại lệ mà không biến ngoại lệ thành tài sản.',
    choices:[{label:'Giữ Ô Trống như một vị trí không thuộc quyền sở hữu',flag:'pact',choice:'keep-blank'},{label:'Đòi quyền điều phối đại trận',flag:'truth',choice:'control'}]},
   {title:'Lời đề nghị của Thiên Khắc',text:'Thiên Khắc không phủ nhận cái giá của hệ thống. Hắn từng chọn ép buộc vì một vùng thế giới sụp đổ và hàng triệu sinh linh có nguy cơ biến mất. Hắn hỏi: ngươi có dám đánh cược sự tồn tại của hàng vạn sinh linh chỉ để chứng minh chúng sinh có quyền tự quyết không? Hắn đã cứu thế giới, nhưng chưa tìm được cơ chế tốt hơn và dần coi cá nhân như một đơn vị năng lượng.',
    choices:[{label:'Thừa nhận hệ thống đã cứu người, nhưng không chấp nhận cưỡng ép vô hạn',flag:'truth',choice:'acknowledge'},{label:'Từ chối để bất kỳ cá nhân nào được quyền quyết định thay tất cả',flag:'pact',choice:'refuse'}]},
   {title:'Tạ Huyền hỏi người giữ chỗ',text:'Tạ Huyền không yêu cầu được cứu. Ông chỉ muốn biết sau khi đã hiểu toàn bộ sự thật, người giữ Ô Trống còn muốn đi tiếp hay không. Nếu chọn Nhân Gian Tự Đạo, cái giá không phải hiến tên vô tận: đó là một lần khởi động cực lớn và việc người giữ Ô Trống trở thành điểm cân bằng ngoài bảy quy luật.',
    choices:[{label:'Ghi lại lựa chọn của cả năm người',flag:'records',choice:'witness'},{label:'Để Ô Trống vẫn là khoảng trống, không đặt tên thay người khác',flag:'pact',choice:'leave-blank'}]}
  ]}
];
const V12_ENTRY_DATA=V12_CHAPTERS.map(c=>c.entries);
const V12_FRAGMENT_INFO=[
 {name:'Khai Danh',skill:'Truy Danh',description:'Nhìn thấy vết tích đã bị xóa và mở một số dấu đường ẩn.',bonus:{atk:5,spd:2}},
 {name:'Lưu Ảnh',skill:'Tồn Ảnh',description:'Giữ lại ảnh ký ức, tăng khả năng chống mất dấu.',bonus:{hp:24,def:2}},
 {name:'Chuyển Hóa',skill:'Tuần Hoàn Linh Hỏa',description:'Chuyển hóa linh lực thất thoát thành sức mạnh căn cơ.',bonus:{atk:4,def:3}},
 {name:'Tàng Danh',skill:'Danh Tàng',description:'Lưu giữ một tên mà không cần xóa chủ nhân.',bonus:{hp:18,atk:3}},
 {name:'Hồi Âm',skill:'Hồi Âm',description:'Nghe hồi âm của linh hồn đã bị xóa.',bonus:{hp:16,spd:3}},
 {name:'Giới Hạn',skill:'Giới Hạn',description:'Ngăn một hiệu ứng cường hóa vượt khỏi giới hạn.',bonus:{def:4,spd:3}},
 {name:'Cân Bằng',skill:'Cân Bằng',description:'Điều phối bảy quy luật mà không sở hữu Ô Trống.',bonus:{hp:20,atk:4,def:2}}
];
const V12_CLIMAXES=[
 'Tàn Danh tan thành những mảnh chữ. Tàn Thanh xác nhận đây là mảnh Khai Danh đầu tiên. Ông sẽ ở lại Bến Chuông Vỡ, trì hoãn lần kích hoạt tiếp theo. Hồi I chỉ có một mảnh; chưa đủ để gọi Vạn Giới Tịch Danh.',
 'Huyền Giao trả lại mảnh Lưu Ảnh. Bạch Tố Cầm để lại một lời thú nhận: bà từng tin hi sinh khẩn cấp là cần thiết, nhưng không đồng ý để sự khẩn cấp trở thành luật vĩnh viễn.',
 'Viêm Xà bị khuất phục. Cửu Đăng giao bản ghi lò cũ cho Diệm Linh; Linh Hỏa Tân Nguyên có thể lấy linh khí tự nhiên và tái sử dụng năng lượng thất thoát, nhưng cần một lần khởi động cực lớn.',
 'Quân Chủ Vạn Cốt ngừng giữ kho bia. Hồ sơ gốc của bảy người sáng lập được phục hồi; đây là chứng cứ cần thiết để can thiệp tầng lõi và thực hiện Nghi Thức Phản Danh.',
 'Hải Chủ rút nước khỏi bờ. Mảnh thứ năm khiến tầng lõi tự khởi động: Vạn Giới Tịch Danh bắt đầu. Đây là hệ thống tự bù thiếu hụt bằng cách xóa tên trên diện rộng, không phải một nghi thức do người chơi chủ động kích hoạt.',
 'Lôi Tướng ngừng điều khiển cỗ máy. Mảnh thứ sáu mở Tầng Lõi. Tạ Huyền xuất hiện, giải thích rằng Nghi Thức Phản Danh có thể chuộc lại tối đa một mảnh, nhưng người chơi phải tự nguyện từ bỏ toàn bộ kỹ năng Thiên Danh gắn với mảnh ấy.',
 'Thiên Khắc ngã xuống, nhưng ý chí Cân Bằng vẫn đặt câu hỏi cuối cùng. Mảnh thứ bảy hoàn thành quyền can thiệp; giờ đây người chơi có thể giữ nguyên hệ thống, phá hủy nó hoặc tái cấu trúc toàn bộ.'
];
function v12InitialState(protagonist){
 return {version:12,protagonist:protagonist||V12_PROTAGONIST,right_state:'unawakened',independent_will:false,name_debt:0,
  lu_nuong_trust:0,respect_absence:0,investigation:0,understand_authority:false,understand_exception:false,suspect_founders:false,
  fragments:[],fragment_modes:{},absorbed:[],restored:[],sealed:[],skills:[],loreSeen:[],
  companion_trust:{'Hàn Phong':0,'Liễu Nguyệt':0,'Thạch Cương':0,'Diệm Linh':0,'Tạ Vân Chi':0},
  companion_quest_done:[],companion_choice:{},linh_hoa_tan_nguyen:false,founder_archive:false,
  reverse_name_done:false,reverse_name_attempted:false,core_revealed:false,autonomy_impaired:false,
  van_gioi_tich_danh:false,world_ending:null,epilogues:[]};
}
function v12State(){
 if(!S)return null;
 if(!S.v12)S.v12=v12InitialState(V12_PROTAGONIST);
 const v=S.v12,defaults=v12InitialState(v.protagonist||V12_PROTAGONIST);
 v.protagonist=v.protagonist||V12_PROTAGONIST;
 for(const [key,value] of Object.entries(defaults)){
  if(typeof v[key]==='undefined')v[key]=Array.isArray(value)?[]:(value&&typeof value==='object'?{}:value);
 }
 if(!v.companion_trust||typeof v.companion_trust!=='object')v.companion_trust={};
 for(const [name,value] of Object.entries(defaults.companion_trust)){
  if(!Number.isFinite(v.companion_trust[name]))v.companion_trust[name]=value;
 }
 if(!v.companion_choice||typeof v.companion_choice!=='object')v.companion_choice={};
 for(const key of ['companion_quest_done','fragments','absorbed','restored','sealed','skills','loreSeen','epilogues']){
  if(!Array.isArray(v[key]))v[key]=[];
 }
 if(!v.fragment_modes||typeof v.fragment_modes!=='object')v.fragment_modes={};
 if(!S.v9.flags||typeof S.v9.flags!=='object')S.v9.flags={};
 if(!Number.isFinite(S.v9.flags.investigation))S.v9.flags.investigation=0;
 return v;
}
function v12Record(text){
 if(!S?.v9)return;
 V9Core.record(S.v9,text);
 msg(text);
}
function v12SetFlag(key){
 if(!S?.v9)return;
 V9Core.flag(S.v9,key);
}
function v12Quest(name,choice,trust){
 const v=v12State();if(!v)return;
 v.companion_trust[name]=(v.companion_trust[name]||0)+(trust||1);
 if(!v.companion_quest_done.includes(name))v.companion_quest_done.push(name);
 v.companion_choice[name]=choice;
 const idx=HEROES.findIndex(h=>h.n===name);
 if(idx>=0){const bonds=v11State().bonds;bonds[name]=(bonds[name]||0)+(trust||1);}
}
function v12ProtagonistLine(){
 const p=v12State()?.protagonist||V12_PROTAGONIST;
 const lines={
  'Hàn Phong':'Hàn Phong nhìn thanh kiếm không gia huy. Cậu vẫn nhớ tên mình, nhưng không nhớ gia tộc hay nơi sinh ra. Cậu muốn tự quyết định mình sẽ trở thành ai.',
  'Liễu Nguyệt':'Liễu Nguyệt chạm vào chiếc bình giữ tiếng gọi của Liễu An. Cô hiểu có những ký ức không thể chữa bằng linh dược.',
  'Thạch Cương':'Thạch Cương mang theo lời thề ở Trạm Trấn Nhạc. Ông không tìm một lời tuyên vô tội; ông muốn biết lời thề còn ý nghĩa khi hoàn cảnh đổi thay hay không.',
  'Diệm Linh':'Diệm Linh nhìn những đường linh mạch đảo chiều. Cô muốn biết vì sao một trận pháp lại thải bỏ nhiều năng lượng đến vậy.',
  'Tạ Vân Chi':'Tạ Vân Chi thấy ba kết quả khác nhau của cùng một biến cố. Cô không muốn biến dự đoán thành mệnh lệnh.'
 };
 return lines[p]||lines['Hàn Phong'];
}
const V12_PROLOGUE_SCENES={
 'Hàn Phong':{
  text:'Đêm trước khi tiếng chuông vang lên, Hàn Phong ngồi bên thanh kiếm cũ không gia huy. Cậu đã tìm nguồn gốc của thanh kiếm nhiều năm nhưng không có kết quả. Cậu tự hỏi: nếu một người quên cả nơi mình sinh ra, người đó còn có thể nói mình thuộc về đâu? Trong khoảnh khắc chạm vào chuôi kiếm, cậu nhìn thấy bảy chiếc ghế sáng rực và một vị trí hoàn toàn trống. Một giọng nói thì thầm: “Ngươi đã trả lại nó một lần.”',
  choices:[
   {id:'ask-past',label:'“Nếu ta từng làm vậy, ít nhất ta phải biết lý do.”',flag:'truth'},
   {id:'choose-self',label:'“Quá khứ không quyết định thanh kiếm sẽ chém về đâu.”',flag:'pact'},
   {id:'find-origin',label:'“Ta muốn tìm lại nguồn gốc của mình.”',flag:'records'}
  ]
 },
 'Liễu Nguyệt':{
  text:'Liễu Nguyệt đang chữa trị cho một người đàn ông mất ký ức. Ông biết mình từng có người thân rất quan trọng, nhưng không thể nhớ mặt; điều còn lại chỉ là cảm giác đang chờ đợi. Liễu Nguyệt nhận ra ký ức không bị tổn thương như bệnh thông thường, mà giống như bị lấy đi có chủ đích.',
  choices:[
   {id:'heal-memory',label:'“Ta sẽ tìm cách giúp ông nhớ lại.”',flag:'mercy'},
   {id:'comfort-patient',label:'“Nếu ký ức không thể trở về, ta sẽ giúp ông sống tiếp.”',flag:'pact'},
   {id:'study-erasure',label:'“Ta muốn biết thứ gì có thể lấy ký ức mà không tổn thương tâm trí.”',flag:'truth'}
  ]
 },
 'Thạch Cương':{
  text:'Thạch Cương đứng trước cổng thành cũ. Sổ sách chỉ ghi mười hai người từng bảo vệ thành, nhưng ông luôn khẳng định đội của mình có mười ba. Người lính trẻ cho rằng ông nhớ nhầm. Thạch Cương không cần hồ sơ xác nhận; ông nhớ người từng đứng bên cạnh mình.',
  choices:[
   {id:'find-thirteenth',label:'“Ta sẽ tìm ra người thứ mười ba.”',flag:'truth'},
   {id:'correct-record',label:'“Nếu hồ sơ sai, hãy sửa hồ sơ.”',flag:'records'},
   {id:'question-twelve',label:'“Ta muốn biết vì sao mọi người đều chấp nhận con số mười hai.”',flag:'pact'}
  ]
 },
 'Diệm Linh':{
  text:'Diệm Linh đang sửa một lò luyện linh khí. Lò vẫn hoạt động nhưng sau mỗi chu kỳ lại thải bỏ một lượng linh lực rất lớn. Khi người thợ phụ bảo đó là giới hạn của trận pháp cũ, cô nhìn thấy những đường mạch sáng chạy ngược dưới lòng đất và tự hỏi liệu dòng linh khí có thể được dẫn quay trở lại hay không.',
  choices:[
   {id:'measure-loss',label:'“Ta sẽ đo chính xác lượng linh khí thất thoát.”',flag:'records'},
   {id:'trace-flow',label:'“Ta muốn lần theo đường mạch đang chảy ngược.”',flag:'truth'},
   {id:'reject-limit',label:'“Giới hạn không có nghĩa là không thể cải tiến.”',flag:'pact'}
  ]
 },
 'Tạ Vân Chi':{
  text:'Tạ Vân Chi nhìn thấy ba kết quả khác nhau của cùng một biến cố: một người chết; người ấy sống nhưng thành trì biến mất; hoặc không ai chết nhưng tất cả đều quên người ấy. Cô hiểu rằng nhìn thấy một kết quả không có nghĩa mình có quyền bắt người khác sống theo nó.',
  choices:[
   {id:'record-futures',label:'“Ta sẽ ghi lại cả ba khả năng.”',flag:'records'},
   {id:'question-future',label:'“Ta muốn biết vì sao các kết quả cùng tồn tại.”',flag:'truth'},
   {id:'leave-choice',label:'“Ta sẽ không chọn thay người khác.”',flag:'pact'}
  ]
 }
};
function v12Prologue(){
 const v=v12State(),scene=V12_PROLOGUE_SCENES[v.protagonist]||V12_PROLOGUE_SCENES['Hàn Phong'];
 const lines=[
  P_('p','Chỉ có nhân vật được chọn bước vào Thanh Khâu Cổ Lâm. Người ấy đến một mình, mang theo câu hỏi riêng về quá khứ. Bốn người còn lại vẫn ở những vùng đất khác nhau; họ chưa gặp nhau và chưa có lý do để lập thành một đội.'),
  P_('p',scene.text,'item'),
  P_('p','Khi mặt trời bắt đầu lặn, tiếng Chuông Khai Mạch vang lên từ đàn chuông Thanh Khâu. Chiếc bát trà thứ hai trong nhà Lục Nương rơi xuống đất; bà nhìn chiếc ghế trống và chợt không nhớ mình từng chờ ai. Một vệt sáng mỏng kéo dài về phía khu rừng.','sm')
 ];
 S.v9.pending={type:'v12-prologue'};v9SaveHub();
 openPanel('HỒI I · TIẾNG CHUÔNG KHAI MẠCH',lines,scene.choices.map(choice=>({l:choice.label,f:()=>{
  v.prologue_choice=choice.id;v12SetFlag(choice.flag);
  v12Record(v.protagonist+' · Mở đầu: '+choice.label);
  S.v9.pending=null;closePanel();v9SaveHub();
 }})));
}
function v12ChapterIntro(){
 const ch=V12_CHAPTERS[S.v9.chapter];
 S.v9.pending={type:'v12-chapter-intro'};v9SaveHub();
 openPanel(ch.name,[P_('p',ch.intro),P_('p',ch.boss,'sm')],[{l:'Tiếp tục đến '+ch.place,f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}]);
}
function v12ApplyFragmentBonus(fragment,mult){
 const info=V12_FRAGMENT_INFO[fragment];if(!info||!S?.party)return;
 for(const h of S.party){
  for(const k of ['hp','atk','def','spd'])if(info.bonus[k])h.base[k]+=info.bonus[k]*mult;
  recalc(h);
  if(info.bonus.hp&&mult>0)h.cur=Math.min(h.max,h.cur+info.bonus.hp);
  else h.cur=Math.min(h.cur,h.max);
 }
}
function v12ChooseFragment(mode){
 const v=v12State(),index=v.chapter??S.v9.chapter;
 const chapter=S.v9.chapter;
 if(v.fragments.includes(chapter)){v12AfterFragment(chapter);return;}
 const info=V12_FRAGMENT_INFO[chapter];
 v.fragments.push(chapter);v.fragment_modes[chapter]=mode;
 if(mode==='absorb'){
  const item={index:chapter,skill:info.skill,bonus:{...info.bonus}};
  v.absorbed.push(item);v.skills.push(info.skill);v12ApplyFragmentBonus(chapter,1);
  v12Record('Hấp thụ mảnh '+(chapter+1)+'/7 · '+info.skill+'. Căn cơ cả đội được cường hóa; ký ức Thiên Danh bắt đầu vang lên.');
 }else if(mode==='restore'){
  v.restored.push(chapter);v.founder_archive=v.founder_archive||chapter===3;
  v12SetFlag('records');S.mats+=2;S.gold+=18;
  v12Record('Khôi phục mảnh '+(chapter+1)+'/7 · mở thêm ghi chép và manh mối.');
 }else{
  v.sealed.push(chapter);S.gold+=25;S.mats+=1;
  v12Record('Phong ấn mảnh '+(chapter+1)+'/7 · giữ nguyên trạng thái, chưa nhận sức mạnh hay ký ức.');
 }
 if(chapter===4&&v.fragments.length>=5)v.van_gioi_tich_danh=true;
 if(S.open)closePanel();
 if(mode==='absorb'&&chapter===0)v12Hud();
 v9Ach('archive');v9SaveHub();
 v12AfterFragment(chapter);
}
function v12AfterFragment(chapter){
 if(chapter===0&&v12State().right_state==='dormant'){
  v12RightRetry();
 }else if(chapter===4){
  S.v9.pending={type:'v12-erasure'};v9SaveHub();
  openPanel('BIẾN CỐ · VẠN GIỚI TỊCH DANH',[
   P_('p','Năm mảnh Thiên Danh đã khiến tầng lõi tự vận hành. Không có ai ra lệnh, nhưng nhiều thành trì biến mất khỏi bản đồ; người thân quên người thân, còn những lời hứa chỉ để lại cảm giác chờ đợi.'),
   P_('p','Đại trận đang tự lấy tên để bù năng lượng thiếu hụt. Đây là biến cố thứ ba, không phải vật phẩm hay nghi thức riêng. Sáu mảnh mới cho phép can thiệp vào tầng lõi.','sm')
  ],[{l:'Ghi nhận biến cố và tiếp tục',f:()=>{v12Record('Chứng kiến Vạn Giới Tịch Danh sau mảnh thứ năm.');S.v9.pending=null;closePanel();v9SaveHub();}}]);
 }else if(chapter===5){
  v12CoreReveal();
 }else if(chapter===6){
  S.v9.pending={type:'v12-final-fragment'};v9SaveHub();
  openPanel('MẢNH THIÊN DANH THỨ BẢY',[
   P_('p','Bảy chữ ký đã được tìm lại. Tầng Lõi mở hoàn toàn; quyền can thiệp đã hoàn tất. Nhưng quyền can thiệp không biến người giữ Ô Trống thành chủ nhân của nó.'),
   P_('p','Thiên Khắc từng cứu thế giới bằng lựa chọn cưỡng ép. Giờ đây, chính thiết kế thất thoát năng lượng của đại trận cũ đang đẩy thế giới đến bờ sụp đổ.','sm')
  ],[{l:'Đối diện kết cục của Thiên Danh',f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}]);
 }else{
  closePanel();v9SaveHub();
 }
}
function v12RightRetry(){
 const v=v12State(),lead=v.protagonist;
 const line=lead==='Hàn Phong'
  ?'Hàn Phong nhìn vết tích cũ trong Ô Trống. Cậu từng tự từ bỏ quyền giữ chỗ; lần này, quyền được quyết định phải thuộc về chính cậu.'
  :'Dấu Tạm Quyền vẫn đang ở trạng thái tạm hoãn. Ô Trống không ép người giữ chỗ phải nhận quyền; sau trận chiến đầu tiên, quyết định được trao lại một lần.';
 S.v9.pending={type:'v12-right-retry'};v9SaveHub();
 openPanel('Ô TRỐNG · QUYỀN ĐƯỢC CHỌN LẦN HAI',[
  P_('p',line),
  P_('p','Nhận quyền giữ chỗ không đồng nghĩa sở hữu Ô Trống. Nó chỉ cho phép người mang dấu nhìn thấy phần lịch sử bị xóa và can thiệp vào những quy luật vốn không thể thay đổi.','sm')
 ],[
  {l:'Nhận Dấu Tạm Quyền, nhưng giữ quyền tự quyết',f:()=>{
   v.right_state='active';v.independent_will=true;S.v9.pending=null;
   v12Record('Sau trận Tàn Danh, người giữ chỗ nhận Dấu Tạm Quyền theo ý chí của mình.');
   closePanel();v9SaveHub();
  }},
  {l:'Từ chối quyền giữ chỗ và tiếp tục hành trình',f:()=>{
   v.right_state='declined';v.independent_will=false;S.v9.pending=null;
   v12Record('Người giữ chỗ từ chối Dấu Tạm Quyền; Ô Trống vẫn không thuộc về bất kỳ ai.');
   closePanel();v9SaveHub();
  }}
 ]);
}
function v12CoreReveal(){
 const v=v12State();v.core_revealed=true;
 S.v9.pending={type:'v12-core'};v9SaveHub();
 const record=v.founder_archive;
 const ally=Object.values(v.companion_trust).some(n=>n>=1);
 const canReverse=record&&ally&&v.absorbed.length>0&&!v.reverse_name_attempted;
 const nodes=[
  P_('p','Tầng Lõi chỉ mở khi có sáu mảnh. Tạ Huyền xuất hiện dưới dạng ý thức đã hòa vào kiến trúc trận đồ. Ông là người phát hiện Ô Trống có thể tiếp nhận một người nằm ngoài bảy quy luật, rồi tự giam mình để ngăn Thiên Khắc sửa đổi nó.'),
  P_('p','Tạ Huyền: “Sau khi biết toàn bộ sự thật, ngươi còn muốn tiếp tục đi con đường này không?”','item'),
  P_('p','Nghi Thức Phản Danh cần bản ghi gốc ở Vạn Cốt, một đồng đội hiểu cái giá và sự tự nguyện từ bỏ sức mạnh đã hấp thụ. Nghi thức chỉ thực hiện một lần.','sm')
 ];
 const buttons=[{l:'Hỏi Tạ Huyền về cấu trúc tám vị trí',f:()=>{v12Record('Đối thoại với Tạ Huyền về bảy quy luật và Ô Trống.');S.v9.pending=null;closePanel();v9SaveHub();}}];
 if(canReverse)buttons.unshift({l:'Thực hiện Nghi Thức Phản Danh',f:v12OpenReverseName});
 else buttons.push({l:'Chưa đủ điều kiện Phản Danh',d:true,f:()=>{}});
 if(v.absorbed.length>=4)nodes.push(P_('p','Đã hấp thụ từ bốn mảnh trở lên: nghi thức vẫn khôi phục ký ức bị ảnh hưởng, nhưng không thể khôi phục hoàn toàn quyền tự quyết đã bị đại trận ăn sâu.','sm'));
 openPanel('TẦNG LÕI · TẠ HUYỀN',nodes,buttons);
}
function v12OpenReverseName(){
 const v=v12State();
 if(v.reverse_name_attempted||!v.founder_archive||!Object.values(v.companion_trust).some(n=>n>=1)||!v.absorbed.length)return;
 const nodes=[P_('p','Chọn một mảnh đã hấp thụ để tự nguyện từ bỏ toàn bộ kỹ năng Thiên Danh gắn với mảnh đó. Đổi lại, nghi thức chuộc lại tối đa một mảnh và khôi phục một phần ký ức.')];
 const buttons=v.absorbed.map(a=>({l:'Từ bỏ '+a.skill+' · mảnh '+(a.index+1)+'/7',f:()=>v12PerformReverseName(a.index)}));
 buttons.push({l:'Không thực hiện nghi thức',f:()=>{v.reverse_name_attempted=true;v12Record('Từ chối Nghi Thức Phản Danh tại Cửu Thiên Lôi Trì.');S.v9.pending=null;closePanel();v9SaveHub();}});
 openPanel('NGHI THỨC PHẢN DANH',nodes,buttons);
}
function v12PerformReverseName(index){
 const v=v12State(),at=v.absorbed.findIndex(x=>x.index===index);if(at<0||v.reverse_name_attempted)return;
 const item=v.absorbed.splice(at,1)[0];
 closePanel();
 v.skills=v.skills.filter(x=>x!==item.skill);v12ApplyFragmentBonus(index,-1);v12Hud();
 if(!v.restored.includes(index))v.restored.push(index);
 v.fragment_modes[index]='reclaimed';v.reverse_name_done=true;v.reverse_name_attempted=true;
 if(v.absorbed.length>=3||v.fragments.filter(x=>v.fragment_modes[x]==='absorb').length>=4)v.autonomy_impaired=true;
 v12Record('Nghi Thức Phản Danh: tự nguyện từ bỏ '+item.skill+'. Ký ức được khôi phục một phần; sức mạnh tương ứng đã mất.');
 v.reverse_name_skill=item.skill;
 S.v9.pending={type:'v12-reverse-result'};v9SaveHub();
 v12ReverseResult(item.skill);
}
function v12ReverseResult(skill){
 const v=v12State();
 openPanel('PHẢN DANH THÀNH CÔNG',[
  P_('p','Một mảnh Thiên Danh được chuộc lại. Kỹ năng '+skill+' đã mất và căn cơ nhận từ mảnh ấy được hoàn trả.'),
  P_('p',v.autonomy_impaired?'Đại trận đã ăn sâu vào ý thức sau nhiều lần hấp thụ. Ký ức trở lại, nhưng quyền tự quyết không thể phục hồi hoàn toàn.':'Những ký ức từng bị lẫn vào ý thức bắt đầu tách ra. Đây không phải xóa sạch hậu quả, mà là một cái giá có thật.','sm')
 ],[{l:'Rời Tầng Lõi',f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}]);
}
function v12CanHumanEnding(v){
 return v.fragments.length===7&&v.companion_quest_done.length===5&&v.linh_hoa_tan_nguyen&&v.founder_archive&&
  ['Hàn Phong','Liễu Nguyệt','Thạch Cương','Diệm Linh','Tạ Vân Chi'].every(n=>(v.companion_trust[n]||0)>=1)&&
  v.companion_choice['Thạch Cương']==='voluntary'&&v.companion_choice['Liễu Nguyệt']==='third-way'&&
  v.companion_choice['Diệm Linh']==='new-system'&&v.companion_choice['Tạ Vân Chi']==='consent'&&
  v.independent_will&&(v.right_state!=='unstable'||v.reverse_name_done);
}
function v12AvailableEndings(){
 const list=[V9Core.endings[0],V9Core.endings[1]];
 if(v12CanHumanEnding(v12State()))list.push(V9Core.endings[2]);
 return list;
}
function v12RightTrial(){
 const v=v12State(),lead=v.protagonist;
 const line=lead==='Hàn Phong'
  ?'Hàn Phong nhận ra vết tích cũ trong Ô Trống. Cậu từng tự nguyện từ bỏ quyền giữ chỗ và mất ký ức về gia tộc. Lần này, dấu vết không quyết định thay cậu.'
  :'Ô Trống phản ứng với người được chọn làm nhân vật chính. Hàn Phong đứng bên cạnh, cảm nhận dấu vết cũ nhưng không giành quyền giữ chỗ. Người mang Dấu Tạm Quyền lần này là '+lead+'.';
 S.v9.pending={type:'v12-right-trial'};v9SaveHub();
 openPanel('THỬ NGHIỆM Ô TRỐNG',[
  P_('p',line),
  P_('p','Ô Trống không chọn người mạnh nhất. Nó tìm một người nhận ra khoảng trống mà không tùy tiện lấp nó. Giữ chỗ chỉ cho phép can thiệp; không trao quyền sở hữu hay điều khiển đại trận.','sm')
 ],[
  {l:'Nhận Dấu Tạm Quyền và giữ quyền tự quyết',f:()=>{
   v.right_state='active';v.independent_will=true;S.v9.pending=null;
   v12Record('Thử nghiệm Ô Trống · nhận Dấu Tạm Quyền nhưng không trao quyền quyết định cho đại trận.');
   closePanel();v9SaveHub();v12Climax();
  }},
  {l:'Tạm hoãn nghi thức, cần biết thêm cái giá',f:()=>{
   v.right_state='dormant';v.independent_will=true;S.v9.pending=null;
   v12Record('Thử nghiệm Ô Trống · tạm hoãn quyết định; quyền sẽ được trao lại sau trận Tàn Danh.');
   closePanel();v9SaveHub();v12Climax();
  }},
  {l:'Đưa tên mình ra để lấp khoảng trống',f:()=>{
   v.right_state='unstable';v.independent_will=true;v.name_debt++;
   S.v9.pending=null;v12Record('Thử nghiệm Ô Trống · tự nguyện đưa tên mình ra, khiến Dấu Tạm Quyền xuất hiện với vết nứt.');
   closePanel();v9SaveHub();v12Climax();
  }}
 ]);
}
function v12Climax(){
 const v=v12State(),chapter=S.v9.chapter,info=V12_CHAPTERS[chapter];
 if(v.fragments.includes(chapter)){S.v9.pending=null;v12AfterFragment(chapter);return;}
 S.v9.pending={type:'v12-climax'};v9SaveHub();
 if(chapter===0&&v.right_state==='unawakened'){v12RightTrial();return;}
 const title='MẢNH THIÊN DANH '+(chapter+1)+'/7 · '+V12_FRAGMENT_INFO[chapter].name;
 const nodes=[
  P_('p',V12_CLIMAXES[chapter]),
  P_('p','Chọn cách xử lý mảnh '+V12_FRAGMENT_INFO[chapter].name+'. Hấp thụ cho sức mạnh và kỹ năng ngay; khôi phục mở ký ức và hỗ trợ điều tra; phong ấn tránh ảnh hưởng tức thời nhưng không có lợi ích trực tiếp.','sm')
 ];
 if(chapter===0){
  const dialogue={
   'Hàn Phong':'Tàn Danh: “Ngươi đã từng từ bỏ. Vì sao còn quay lại?” Hàn Phong: “Ta không nhớ mình đã từ bỏ điều gì. Nhưng ta không cần biết mình sinh ra từ đâu mới biết mình đang bảo vệ thứ gì.”',
   'Liễu Nguyệt':'Tàn Danh tạo ra hình ảnh một người bị xóa khỏi ký ức. Liễu Nguyệt: “Ngươi không phải bệnh nhân. Ngươi cũng không phải người đã chết.” Tàn Danh: “Vậy ngươi định cứu thứ gì?” Liễu Nguyệt: “Ta sẽ không giả vờ rằng nó chưa từng tồn tại.”',
   'Thạch Cương':'Tàn Danh: “Ngươi đã giữ lời thề với những người không còn tồn tại.” Thạch Cương: “Lời thề của ta không cần hồ sơ chứng minh.”',
   'Diệm Linh':'Diệm Linh: “Không phải năng lượng tự nhiên tạo ra thứ này. Nó đang thất thoát từ trận pháp!” Tàn Danh: “Ngươi nhìn thấy dòng chảy, nhưng không hiểu thứ đang bị lấy đi.” Diệm Linh: “Vậy ta sẽ tìm hiểu.”',
   'Tạ Vân Chi':'Tạ Vân Chi: “Ta đã nhìn thấy ngươi ở ba kết quả khác nhau.” Tàn Danh: “Vậy ngươi biết kết quả nào sẽ xảy ra.” Tạ Vân Chi: “Ta chỉ biết có những thứ không nên được quyết định trước.”'
  };
  nodes.push(P_('p',dialogue[v.protagonist]||dialogue['Hàn Phong'],'item'));
 }
 const buttons=[
  {l:'Hấp thụ · nhận '+V12_FRAGMENT_INFO[chapter].skill,f:()=>{S.v9.pending=null;v12ChooseFragment('absorb');}},
  {l:'Khôi phục · lấy lại ký ức và ghi chép',f:()=>{S.v9.pending=null;v12ChooseFragment('restore');}},
  {l:'Phong ấn · không để nó tác động lúc này',f:()=>{S.v9.pending=null;v12ChooseFragment('seal');}}
 ];
 openPanel(title,nodes,buttons);
}
function v12Story(x,y){
 const v=v12State(),chapter=S.v9.chapter,entries=V12_ENTRY_DATA[chapter];
 const index=entries.findIndex((entry,i)=>!v.loreSeen.includes(chapter+':'+i));
 if(index<0){
  // Các dấu lưu trữ còn sót sau khi đã đọc hết manh mối chỉ là điểm thừa,
  // không phải cuộc hội thoại mới. Thu hồi im lặng, không bật modal.
  S.marks[y][x]=null;
  if(typeof v9SaveHub==='function'&&!C)v9SaveHub();
  return;
 }
 const entry=entries[index],key=chapter+':'+index;
 const scene=[];
 scene.push(P_('p',entry.text));
 const meta=entry;
 const leadQuest=entry.choices.find(c=>c.quest===v.protagonist);
 if(leadQuest){
  const lines={
   'Hàn Phong':'Hàn Phong: “Ta đã tự từ bỏ một lần. Lần này, ta sẽ tự quyết định, không phải vì ký ức còn sót lại hay vì ai bảo ta nên làm gì.”',
   'Liễu Nguyệt':'Liễu Nguyệt: “Ta không thể gọi một người trở về bằng cách lấy mất tên của hàng nghìn người khác.”',
   'Thạch Cương':'Thạch Cương: “Một lời thề chỉ có ý nghĩa khi người nói được quyền giữ nó hoặc rời khỏi nó.”',
   'Diệm Linh':'Diệm Linh: “Giới hạn không có nghĩa là không thể cải tiến. Ta sẽ chịu trách nhiệm cho công thức mình tạo ra.”',
   'Tạ Vân Chi':'Tạ Vân Chi: “Nhìn thấy một kết quả không có nghĩa ta có quyền bắt người khác sống theo nó.”'
  };
  scene.push(P_('p',lines[leadQuest.quest],'item'));
 }
 scene.push(P_('p','Lựa chọn này được ghi vào hành trình và có thể ảnh hưởng đến tuyến đồng hành.','sm'));
 const buttons=meta.choices.map(choice=>({l:choice.label,f:()=>{
  S.marks[y][x]=null;v.loreSeen.push(key);v9Unique(S.v9.lore,key);v9Unique(v9Meta.lore,key);
  if(choice.flag)v12SetFlag(choice.flag);
  if(choice.choice==='listen')v.lu_nuong_trust++;
  if(choice.choice==='investigate')v.investigation++;
  if(choice.choice==='authority')v.understand_authority=true;
  if(choice.choice==='exception')v.understand_exception=true;
  if(choice.choice==='founders')v.suspect_founders=true;
  if(choice.special==='right-active'){v.right_state='active';v.independent_will=true;}
  if(choice.special==='right-dormant'){v.right_state='dormant';v.independent_will=true;}
  if(choice.special==='right-unstable'){v.right_state='unstable';v.independent_will=true;v.name_debt++;}
  if(choice.special==='new-system')v.linh_hoa_tan_nguyen=true;
  if(choice.special==='founder-archive')v.founder_archive=true;
  if(choice.special==='thach-voluntary')v.companion_choice['Thạch Cương']='voluntary';
  if(choice.special==='thach-old')v.companion_choice['Thạch Cương']='old-seal';
  if(choice.special==='lieu-third')v.companion_choice['Liễu Nguyệt']='third-way';
  if(choice.special==='lieu-sister')v.companion_choice['Liễu Nguyệt']='save-sister';
  if(choice.special==='lieu-release')v.companion_choice['Liễu Nguyệt']='release-all';
  if(choice.special==='van-consent')v.companion_choice['Tạ Vân Chi']='consent';
  if(choice.special==='van-fill')v.companion_choice['Tạ Vân Chi']='fill';
  if(choice.special==='van-destroy')v.companion_choice['Tạ Vân Chi']='destroy';
  if(choice.quest)v12Quest(choice.quest,choice.choice,choice.trust);
  
  if(chapter===3&&index===0&&choice.special==='founder-archive')v.founder_archive=true;
  v9Ach('archive');v9Check();S.mats+=1;
  v12Record(entry.title+' · '+choice.label+'.');
  closePanel();paint();v9SaveHub();
 }}));
 openPanel(entry.title,scene,buttons);
}
const V12_OPEN_BASE=v11OpenBase;
openPanel=function(title,nodes,buttons){return V12_OPEN_BASE(title,nodes,buttons);};
const V12_V9_ENDINGS=[
 {id:'eternal',name:'Thiên Đạo Vĩnh Tồn',desc:'Bạn chấp nhận đề nghị của Thiên Khắc và trở thành người điều phối Ô Trống. Thế giới ổn định; những vùng sắp sụp đổ được cứu. Nhưng cơ chế hiến tên cưỡng ép vẫn tồn tại, và bạn không còn sống như một cá nhân bình thường.'},
 {id:'break',name:'Vạn Giới Phá Trận',desc:'Bạn phá hủy Thiên Danh Đại Trận. Những linh hồn bị giữ làm nhiên liệu được giải phóng, nhưng bảy quy luật từng ổn định thế giới cũng sụp đổ. Các vùng đất chồng lấn, linh khí hỗn loạn; đồng đội phải tự chọn nơi ở lại bảo vệ.'},
 {id:'human',name:'Nhân Gian Tự Đạo',desc:'Bạn cùng bốn người đồng hành tái cấu trúc Thiên Danh Đại Trận. Linh Hỏa Tân Nguyên thu nhận linh khí từ địa mạch tự nhiên, luân chuyển và tái sử dụng năng lượng vốn thất thoát. Bảy quy luật không còn cần tên người sống làm nhiên liệu thường xuyên. Cái giá là một lần khởi động cực lớn và người giữ Ô Trống trở thành điểm cân bằng.'}
];
V9Core.endings=V12_V9_ENDINGS;
V9Core.availableEndings=v12AvailableEndings;
V9Core.chapters=V12_CHAPTERS.map(c=>({...c,entries:c.entries.map(e=>[e.title,e.text,e.choices[0].flag,e.choices[0].label,e.choices[1].flag,e.choices[1].label])}));
V9Core.sites=[
 [['Giếng Rễ Ngủ','Rễ cây giữ lại tên của người bị Xóa Sử. Vết mực trắng dẫn tới Bến Chuông Vỡ.','Chép tên vào sổ','records','heal','Để rễ tự hồi âm','mercy','mats'],['Vườn Chuông Rỗng','Những chiếc chuông lưu âm vang của Cổ Chung Nguyên Thủy.','Lưu âm ngân','records','gold','Thề không chiếm Ô Trống','pact','gear']],
 [['Hồ Bản Sao','Mặt hồ phản chiếu ký ức bị đóng băng của Bạch Tố Cầm.','Đối chiếu bản sao','truth','gold','Sao lưu vào sổ','records','mats'],['Nhà Trú Đông','Bóng người chờ một ký ức được gọi đúng tên.','Chia linh lực sưởi ấm','mercy','heal','Cùng mở cửa','pact','gear']],
 [['Lò Tro Đỏ','Cửu Đăng giữ công thức thất thoát và bản vẽ Linh Hỏa Tân Nguyên.','Đọc công thức','truth','gear','Cùng Diệm Linh kiểm tra','pact','mats'],['Bể Nhiệt Bỏ Hoang','Nhiệt lượng bị bỏ phí vẫn còn trong địa mạch.','Thu mẫu linh hỏa','records','mats','Dẫn nhiệt về dân cư','mercy','heal']],
 [['Kho Tên Thất Lạc','Mặc Thư lưu tên mà không xóa chủ nhân.','Phục hồi thẻ tên','records','mats','Trả tên cho gia đình','mercy','heal'],['Trạm Trấn Nhạc','Lời thề bảo vệ thành trì từng bị biến thành mệnh lệnh cưỡng ép.','Dựng trạm tự nguyện','pact','gear','Ghi tên người bị bỏ lại','records','mats']],
 [['Bến Đò Không Bờ','Tố Hà nghe được hồi âm của những linh hồn mắc kẹt.','Hứa đưa thư sang bờ','pact','gear','Đọc thư dưới đáy đò','truth','gold'],['Hải Đăng Lời Hứa','Một lời hứa bị cưỡng ép vẫn không thể thay thế sự đồng thuận.','Hoàn thành lời hứa tự nguyện','mercy','heal','Ghi lại lời thề cũ','records','mats']],
 [['Đài Đo Sấm','Lôi Quân Hạo ghi giới hạn cuối cùng cho bảy quy luật.','Khôi phục giới hạn','truth','gear','Ghi biểu đồ sấm','records','mats'],['Bản Khắc Giới Hạn','Tạ Huyền để lại vết tích về giới hạn vận hành trước khi tự giam mình trong Tầng Lõi.','Đọc bản khắc tám vị trí','records','mats','Hỏi về cái giá của quyền giữ chỗ','truth','gold']],
 [['Thư Khố Trang Trắng','Các lựa chọn chưa thành vẫn để lại dấu vết.','Đọc dòng chữ cuối','truth','gear','Lưu một trang vào sổ','records','mats'],['Bàn Viết Thiên Mệnh','Bàn viết có năm chỗ cho năm người đồng hành và một vị trí không tên.','Mời mọi người cùng viết','pact','heal','Giữ ghế trống','mercy','gold']]
];
V9Core.secrets=[
 ['Hành Lang Ngoài Sử','Một hành lang nằm ngoài các trang sử; tiếng chân của năm người vẫn vang dù hồ sơ bị xóa.'],
 ['Phòng Lưu Ký','Một giọng nói đề nghị giữ lại ký ức mà không lấy đi chủ nhân.'],
 ['Vườn Ngày Chưa Đến','Những ngày chưa xảy ra nở thành hoa; Tạ Vân Chi để lại một dấu chỉ đường.']
];
V9Core.achievements.thiendanh=['Người giữ chỗ','Nhận Dấu Tạm Quyền mà không xem Ô Trống là tài sản.'];
V9Core.achievements.seven=['Bảy mảnh một đường','Thu thập đủ bảy mảnh Thiên Danh.'];
V9Core.achievements.founders=['Người khôi phục tên','Phục hồi hồ sơ gốc của bảy người sáng lập.'];
V9Core.achievements.reverse=['Phản Danh','Thực hiện Nghi Thức Phản Danh và từ bỏ một kỹ năng Thiên Danh.'];
V9Core.achievements.companions=['Năm con đường','Hoàn thành tuyến quá khứ của cả năm nhân vật.'];
V9Core.create=function(seed){
 const v={version:9,seed:seed>>>0,chapter:0,step:0,offers:[],flags:{records:0,mercy:0,pact:0,truth:0,investigation:0},lore:[],visited:[],journal:[],gate:null,ending:null,tonics:2};
 return v;
};
function v12SaveProgress(){
 if(!S?.v9)return;
 v12State();v9SaveMeta();v9SaveHub();
 const host=$('v12-story-hud');
 if(host){
  const v=S.v12,done=v.fragments.length;
  host.textContent='THIÊN DANH '+done+'/7 · '+(v.right_state==='active'?'Ô TRỐNG: ĐANG GIỮ':v.right_state==='dormant'?'Ô TRỐNG: TẠM HOÃN':v.right_state==='unstable'?'Ô TRỐNG: RẠN NỨT':'Ô TRỐNG: CHƯA THỨC TỈNH');
 }
}
function v12Next(){
 v11State();
 document.body.classList.add('v9-active','v10-active','v12-active');
 if(!S.v9){
  v9Finished=false;v9Decision=null;
  S.v9=V9Core.create((Date.now()^Math.floor(Math.random()*4294967296))>>>0);
  S.v12=v12InitialState(V12_PROTAGONIST);
  S.gold=65;S.mats=5;
 }else if(S.floor>=49){
  v12OpenEnding();return;
 }else{
  V9Core.advance(S.v9);
  v12State();
 }
 S.floor=(S.floor||0)+1;S.week=weekOf(S.floor);S.zone=zoneAt(S.floor).name;
 v9Meta.best=Math.max(v9Meta.best,S.floor);v9Check();v9SaveMeta();
 S.routeActive=false;S.routeChoosing=false;S.routeReturnToChoice=false;S.routeChoices=null;
 Object.assign(S,genFloor(S.floor));bakeMap();reveal();v10ResetTrail();
 V9Core.record(S.v9,'Bước vào '+S.zone+' · Tầng '+S.floor+'.');
 paint();v9SaveHub();v10Wake();v12SaveProgress();
 if(S.floor===1){v12Prologue();return;}
 if(floorInWeek(S.floor)===1)v12ChapterIntro();
}
function v12OpenEnding(){
 const v=v12State(),choices=v12AvailableEndings();
 S.v9.pending={type:'v12-ending'};v9SaveHub();
 const nodes=[
  P_('p','Tạ Huyền nhìn vào Ô Trống. Thiên Khắc đã bị đánh bại, nhưng cấu trúc thế giới vẫn đang chờ quyết định.'),
  P_('p','Kết thúc thế giới được khóa trước. Sau đó, kết cục từng đồng đội sẽ được tính từ độ tin cậy, nhiệm vụ cá nhân và lựa chọn của họ trong hành trình; không có nút chọn lại ở đoạn cuối.','sm')
 ];
 for(const e of choices)nodes.push(P_('p',e.name+' · '+e.desc,'item'));
 if(!v12CanHumanEnding(v))nodes.push(P_('p','Nhân Gian Tự Đạo chưa khả dụng. Cần đủ 7 mảnh, hồ sơ gốc ở Vạn Cốt, Linh Hỏa Tân Nguyên và hoàn thành năm tuyến đồng hành bằng sự lựa chọn tương ứng.','sm'));
 openPanel('Ô TRỐNG CUỐI CÙNG',nodes,choices.map(e=>({l:e.name,f:()=>{S.v9.pending=null;v12FinishRun(e);}})));
}
function v12PersonalEpilogues(ending){
 const v=v12State(),names=['Hàn Phong','Liễu Nguyệt','Thạch Cương','Diệm Linh','Tạ Vân Chi'];
 const out=[];
 for(const name of names){
  const done=v.companion_quest_done.includes(name),choice=v.companion_choice[name]||'unfinished';
  let line='';
  if(name==='Hàn Phong'){
   if(ending.id==='eternal')line='Hàn Phong ở lại Bến Chuông Vỡ, thay Tàn Thanh canh giữ nghi lễ. Cậu vẫn không nhớ gia tộc, nhưng lần này biết rõ đó là lựa chọn của mình.';
   else if(ending.id==='break')line='Hàn Phong mang thanh kiếm rời Bến Chuông Vỡ, ghi lại tên những người từng canh chuông để không ai bị quên lần nữa.';
   else line='Hàn Phong trả lại kiếm vào kiếm đài, rồi tự chọn tiếp tục hành trình. Cậu không cần tìm lại một gia tộc để chứng minh mình có quyền quyết định.';
  }else if(name==='Liễu Nguyệt'){
   if(ending.id==='eternal')line='Liễu Nguyệt ở lại bên dòng Huyết Hải, giữ tiếng gọi của Liễu An trong chiếc bình và chữa trị cho người mất ký ức.';
   else if(ending.id==='break')line='Liễu Nguyệt đưa những linh hồn được giải phóng tới nơi an toàn. Liễu An được giải thoát, nhưng không thể trở lại cuộc sống cũ.';
   else line=choice==='third-way'?'Liễu An trở về cùng những linh hồn được giải phóng; Liễu Nguyệt mở nơi chữa trị cho người mất ký ức.':'Liễu Nguyệt tiếp tục tìm con đường để Liễu An và những linh hồn khác cùng được ghi nhớ.';
  }else if(name==='Thạch Cương'){
   if(ending.id==='eternal')line='Thạch Cương tự nguyện canh giữ một trụ phụ của đại trận, nhưng ghi rõ người kế nhiệm có quyền rời đi.';
   else if(ending.id==='break')line='Thạch Cương dẫn đoàn dân Trấn Nhạc rời khỏi vùng sụp đổ, trở thành người dẫn đường thay vì người giữ cổng.';
   else line=choice==='voluntary'?'Thạch Cương dựng thành trì mới bằng sự tham gia tự nguyện; ông chọn ở lại bảo vệ những người lữ hành.':'Thạch Cương cùng người dân dựng lại Trạm Trấn Nhạc, lần này không có lời thề cưỡng ép.';
  }else if(name==='Diệm Linh'){
   if(ending.id==='eternal')line='Diệm Linh tiếp quản Lò Tro Đỏ để giữ thành phố sống sót, đồng thời lưu lại mọi chứng cứ về cái giá của cơ chế cũ.';
   else if(ending.id==='break')line='Diệm Linh dập lò cũ, giúp giải phóng những ký ức bị giữ làm nhiên liệu và mang theo ngọn lửa cuối cùng.';
   else line='Diệm Linh cùng Cửu Đăng xây lò mới dùng Linh Hỏa Tân Nguyên, thu linh khí địa mạch và tái sử dụng năng lượng thất thoát.';
  }else{
   if(ending.id==='eternal')line='Tạ Vân Chi trở thành người điều phối Thiên Đồ, nhưng đặt giới hạn để quyền tiên đoán không biến thành mệnh lệnh.';
   else if(ending.id==='break')line='Tạ Vân Chi rời Đài Cửu Cung, không còn muốn dự đoán tương lai và để mỗi người tự chọn.';
   else line='Tạ Vân Chi cùng bốn đồng đội dựng Nhân Gian Tinh Đồ, chỉ vận hành khi người tham gia tự nguyện ghi tên.';
  }
  if(!done)line='Tuyến quá khứ của '+name+' chưa được giải quyết trọn vẹn. '+line;
  out.push(name+' — '+line);
 }
 if(ending.id==='eternal')out.push('Tàn Thanh tiếp tục giữ nghi lễ; Cửu Đăng bảo quản bản ghi; Tạ Huyền ở lại Tầng Lõi để duy trì kiến trúc cũ.');
 else if(ending.id==='break')out.push('Tàn niệm Tàn Thanh tan cùng tiếng chuông cuối. Cửu Đăng mang sổ lưu trữ đi tìm những vùng đất bị chia cắt. Tạ Huyền được giải phóng khỏi Tầng Lõi.');
 else out.push('Tàn Thanh hoàn thành nghi lễ cuối rồi được trả lại tên. Cửu Đăng truyền lại công thức lò mới. Tạ Huyền trở thành một phần của kiến trúc mới, nhưng không còn bị buộc phải gánh toàn bộ đại trận.');
 return out;
}
const v12FinishBase=v11FinishBase;
function v12FinishRun(ending){
 if(v9Finished)return;
 if(!ending){v12FinishBase(null);return;}
 const v=v12State();
 v.world_ending=ending.id;v.epilogues=v12PersonalEpilogues(ending);
 const cost=ending.id==='human'?' Cái giá: nhân vật chính chịu Xóa Sử và Xóa Thế một phần. Đồng đội còn các mảnh ký ức riêng nhưng không thể ghép thành một thân phận hoàn chỉnh.':'';
 ending={...ending,desc:ending.desc+cost+(v.autonomy_impaired?' Nghi Thức Phản Danh đã khôi phục một phần ký ức, nhưng quyền tự quyết không thể trở lại hoàn toàn.':'')};
 v12Record('Kết thúc thế giới · '+ending.name+'.');
 v9Meta.endings=v9Meta.endings.filter(id=>['eternal','break','human'].includes(id));
 v12FinishBase(ending);
 const history=v9Meta.history?.[0];
 if(history){history.world_ending=ending.id;history.protagonist=v.protagonist;history.epilogues=[...v.epilogues];history.fragment_modes={...v.fragment_modes};v9SaveMeta();}
 const body=$('pbody');
 if(body&&Array.isArray(v.epilogues)){
  body.appendChild(P_('h3','KẾT CỤC CÁ NHÂN'));
  for(const line of v.epilogues)body.appendChild(P_('p',line,'item'));
 }
}
function v12UseTruyDanh(){
 if(!S||C||S.open||!S.v12?.skills?.includes('Truy Danh'))return;
 const v=S.v12;
 v.traceFloorUses??={};
 if(v.traceFloorUses[S.floor]){msg('Truy Danh đã được dùng ở tầng này.');return;}
 let target=null,best=Infinity;
 for(let y=0;y<(S.marks||[]).length;y++)for(let x=0;x<(S.marks[y]||[]).length;x++){
  if(S.marks[y][x]!=='E'||S.seen?.[y]?.[x])continue;
  const d=Math.abs(x-S.p.x)+Math.abs(y-S.p.y);
  if(d<best){best=d;target={x,y};}
 }
 if(!target){msg('Truy Danh không tìm thấy dấu tích bị che giấu ở tầng này.');return;}
 v.traceFloorUses[S.floor]=true;
 S.seen[target.y][target.x]=1;
 msg('Truy Danh vang lên · phát hiện một điểm lưu giữ ký ức bị che giấu trên bản đồ.');
 paint();v10Wake();v9SaveHub();
}
function v12Hud(){
 let el=$('v12-story-hud');
 if(!el){el=P_('div');el.id='v12-story-hud';$('worldline')?.after(el);}
 const side=$('map-area')?.querySelector('.side');
 let trace=$('v12-trace');
 if(S?.v12?.skills?.includes('Truy Danh')){
  if(!trace&&side){
   trace=P_('button','✧ Truy Danh');trace.id='v12-trace';trace.type='button';
   trace.addEventListener('click',v12UseTruyDanh);side.appendChild(trace);
  }
  if(trace)trace.hidden=false;
 }else if(trace)trace.hidden=true;
 v12SaveProgress();
}
function v12Library(tab='codex',fromSummary=false){
 v12LibraryBase(tab,fromSummary);
 const body=$('v9-library-body');if(!body)return;
 if(tab==='codex'){
  const v=S?.v12;
  body.appendChild(P_('h3','Thiên Danh Biến · '+(v?.fragments.length||0)+'/7 mảnh'));
  body.appendChild(P_('p','Ô Trống: '+(v?.right_state||'chưa thức tỉnh')+' · Kỹ năng hấp thụ: '+((v?.skills||[]).join(', ')||'chưa có'),'sm'));
  body.appendChild(P_('h3','Bảy người sáng lập'));
  for(const founder of V12_FOUNDERS)itemV12(founder[0]+' · '+founder[1],founder[2]+'. '+founder[3]);
  body.appendChild(P_('h3','Ba tầng xóa tên'));
  itemV12('Xóa Sử','Tên biến mất khỏi sách vở, bia đá, hồ sơ và ghi chép. Người từng gặp vẫn có thể nhớ.');
  itemV12('Xóa Tâm','Người thân và người quen mất ký ức trực tiếp, dù cảm xúc hoặc thói quen còn sót lại.');
  itemV12('Xóa Thế','Ký ức tập thể mất khả năng ghi nhận người đó từng tồn tại.');
  body.appendChild(P_('h3','Ba người giữ di sản'));
  itemV12('Tàn Thanh · Người Giữ Nghi Lễ','Trông coi Cổ Chung Nguyên Thủy ở Bến Chuông Vỡ; ở lại trì hoãn chu kỳ.');
  itemV12('Cửu Đăng · Người Lưu Trữ','Ẩn tại Lò Tro Đỏ, giữ lịch sử và công thức linh hỏa.');
  itemV12('Tạ Huyền · Kiến Trúc Sư Đại Trận','Hòa ý thức vào Tầng Lõi để ngăn sửa đổi Ô Trống.');
 }
 if(tab==='help'){
  itemV12('Đội hình','Hành trình bắt đầu với một nhân vật chính duy nhất. Bốn người còn lại xuất hiện ở các hồi và khu vực khác nhau; phải hoàn thành câu chuyện, tìm nhân chứng, xác minh vật chứng và nhận lời đồng hành trước khi họ gia nhập đội.');
  itemV12('Truy Danh','Khi hấp thụ mảnh Khai Danh, dùng nút Truy Danh trên bản đồ để phát hiện một điểm ký ức chưa được nhìn thấy ở tầng hiện tại; tối đa một lần mỗi tầng.');
  itemV12('Thiên Danh','Mỗi khu vực có một mảnh. Hấp thụ tăng sức mạnh nhưng làm ký ức lẫn vào ý thức; khôi phục mở thông tin; phong ấn tránh ảnh hưởng tức thời.');
  itemV12('Kết thúc','Có hai kết thúc thế giới luôn có thể chọn. Nhân Gian Tự Đạo cần đủ bảy mảnh, hồ sơ gốc, Linh Hỏa Tân Nguyên và hoàn thành năm tuyến đồng hành theo lựa chọn tương ứng.');
 }
}
function itemV12(title,desc){const el=P_('section',undefined,'v9-entry');el.append(P_('b',title),P_('p',desc));$('v9-library-body').appendChild(el);}
const v12LibraryBase=v9Library;
v9Library=v12Library;
const v12PendingBase=v9OpenPending;
v9OpenPending=function(){
 const p=S?.v9?.pending;
 if(p?.type==='v10-climax'||p?.type==='v12-climax'){v12Climax();return;}
 if(p?.type==='v12-core'){v12CoreReveal();return;}
 if(p?.type==='v12-prologue'){v12Prologue();return;}
 if(p?.type==='v12-right-trial'){v12RightTrial();return;}
 if(p?.type==='v12-right-retry'){v12RightRetry();return;}
 if(p?.type==='v12-chapter-intro'){v12ChapterIntro();return;}
 if(p?.type==='v12-erasure'){v12AfterFragment(4);return;}
 if(p?.type==='v12-final-fragment'){v12AfterFragment(6);return;}
 if(p?.type==='v12-reverse-result'){v12ReverseResult(S.v12?.reverse_name_skill||'Thiên Danh');return;}
 if(p?.type==='v12-ending'){v12OpenEnding();return;}
 if(p?.type==='v11-recruit'){
  S.v9.pending=null;openPanel('ĐỘI HÌNH ĐÃ ĐẦY ĐỦ',[P_('p','Cả năm nhân vật đã cùng khởi hành. Không còn cơ chế tuyển thêm hay xếp người vào đội dự bị.')],[{l:'Tiếp tục',f:closePanel}]);return;
 }
 return v12PendingBase();
};
const v12TileBase=tile;
tile=function(k,x,y){
 if(k==='E'){v12Story(x,y);return;}
 if(k==='R'){S.marks[y][x]=null;openPanel('NĂM NGƯỜI CÙNG ĐI',[P_('p','Cả năm nhân vật đã ở trong đội. Điểm chiêu mộ cũ chỉ còn là dấu vết của hành trình trước.')],[{l:'Tiếp tục',f:closePanel}]);return;}
 return v12TileBase(k,x,y);
};
v10Story=function(x,y){v12Story(x,y);};
v10Climax=function(){v12Climax();};
v9OpenEnding=v12OpenEnding;
v9FinishRun=v12FinishRun;
V9Core.availableEndings=v12AvailableEndings;
V9Core.endings=V12_V9_ENDINGS;
V9Core.chapters=V12_CHAPTERS.map(c=>({...c,entries:c.entries.map(e=>[e.title,e.text,e.choices[0].flag,e.choices[0].label,e.choices[1].flag,e.choices[1].label])}));
V12_PROTAGONIST='Hàn Phong';
START_HERO_INDICES=[0,1,2,3,4];
newParty=function(){
 return V12_ALL_HEROES.map(i=>makeHero(i));
};
v11Candidate=function(){return -1;};
v11Owned=function(){return new Set((S?.party||[]).map(h=>h.heroId||h.n));};
v11Recruit=function(x,y){
 if(S?.marks?.[y])S.marks[y][x]=null;
 openPanel('NĂM NGƯỜI CÙNG ĐI',[P_('p','Năm nhân vật đã là một đội hoàn chỉnh. Các địa điểm này chỉ còn lưu lại ký ức về nơi từng gặp nhau.')],[{l:'Rời đi',f:closePanel}]);
};
openRosterMenu=function(){
 if(!S||C)return;
 const v=v12State(),nodes=[P_('p','Đội hình cố định · '+S.party.length+'/5. Cả năm đều tham gia chiến đấu; không có đội dự bị.','item')];
 for(const h of S.party){
  const done=v.companion_quest_done.includes(h.n);
  nodes.push(P_('p',h.n+' · '+h.path+' · Tin cậy '+(v.companion_trust[h.n]||0)+' · '+(done?'Quá khứ đã được giải quyết':'Quá khứ chưa được giải quyết'),'sm'));
 }
 openPanel('NĂM ĐỒNG HÀNH',nodes,[{l:'Đóng',f:closePanel}]);
};
renderOpeningScreen=function(){
 const host=$('start-heroes');if(!host)return;host.replaceChildren();
 HEROES.forEach((h,i)=>{
  const selected=openingRoster.has(i),b=document.createElement('button');b.type='button';b.className='start-hero'+(selected?' selected':'');
  b.setAttribute('aria-pressed',String(selected));
  b.innerHTML='<span class="start-hero-mark">'+(selected?'★':'○')+'</span><span class="start-portrait"><img src="'+SPRU['h'+i]+'" alt="'+h.n+'"></span><span class="start-hero-copy"><b class="start-hero-name">'+h.n+'</b><small class="start-hero-role">'+h.r+'</small><span class="start-hero-path">'+h.path+'</span><span class="start-hero-style">'+h.style+'</span><span class="start-hero-stats"><i>HP '+h.hp+'</i><i>CÔNG '+h.atk+'</i><i>THỦ '+h.def+'</i><i>TỐC '+h.spd+'</i></span></span>';
  b.onclick=()=>{openingRoster=new Set([i]);$('start-notice').textContent=h.n+' là nhân vật chính và là người duy nhất trong đội lúc bắt đầu. Bốn người còn lại sẽ xuất hiện ở các hồi sau và chỉ gia nhập sau câu chuyện riêng.';renderOpeningScreen();};
  host.appendChild(b);
 });
 $('start-count').textContent=openingRoster.size+'/1';
 $('start-begin').disabled=openingRoster.size!==1;
 $('start-begin').setAttribute('aria-disabled',String(openingRoster.size!==1));
 const instruction=$('start-pick-title');if(instruction)instruction.textContent='Chọn nhân vật chính';
 const note=$('start-notice');if(note&&!note.textContent)note.textContent='Chọn góc nhìn kể chuyện. Cả năm nhân vật luôn ở trong đội hình.';
};
beginChosenRun=function(){
 if(openingRoster.size!==1)return;
 if(v9GetSave()&&!hhlConfirm('Tạo hành trình mới sẽ thay thế bản lưu hiện tại. Tiếp tục?'))return;
 V12_PROTAGONIST=HEROES[[...openingRoster][0]]?.n||'Hàn Phong';
 START_HERO_INDICES=[0,1,2,3,4];
 C=null;
 $('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;$('start-screen').hidden=true;
 document.body.classList.add('game-started');
 newGame('Năm người cùng đặt chân vào Thanh Khâu Cổ Lâm. Người được chọn chỉ quyết định góc nhìn chính của hành trình.');
 if(!S.v12)S.v12=v12InitialState(V12_PROTAGONIST);
 else S.v12.protagonist=V12_PROTAGONIST;
 S.party=newParty();S.reserve=[];S.recruited=Object.fromEntries(HEROES.map(h=>[h.n,true]));
 rebuildPartyCards();paint();VFX.ensure();v12Hud();v9SaveHub();
};
const v12GetSaveBase=v9GetSave;
v9GetSave=function(){
 try{
  const d=JSON.parse(v9Memory[V9_SAVE]||localStorage.getItem(V9_SAVE)||'null');
  if(!d||d.version!==9||!d.game?.v9||!Array.isArray(d.game.party)||d.game.party.length<1||d.game.party.length>5||
   !['hub','battle-start','battle-turn'].includes(d.phase))return null;
  return d;
 }catch(e){return null;}
};
function v12NormalizeSavedRun(d){
 if(!d?.game)return d;
 const g=d.game,oldParty=Array.isArray(g.party)?g.party.slice():[],oldReserve=Array.isArray(g.reserve)?g.reserve.slice():[];
 const owned=[...oldParty,...oldReserve],byName=new Map();
 for(const h of owned)if(h&&(h.heroId||h.n))byName.set(h.heroId||h.n,h);
 const avg=Math.max(1,Math.round((owned.reduce((n,h)=>n+(Number(h.lv)||1),0)||5)/Math.max(1,owned.length)));
 const nextParty=[],seen=new Set();
 // Keep active-party indices stable so an in-progress saved turn still points at the same characters.
 for(const h of owned){
  const name=h.heroId||h.n;
  if(!name||seen.has(name)||!HEROES.some(x=>x.n===name))continue;
  seen.add(name);nextParty.push(h);
 }
 for(let i=0;i<HEROES.length;i++){
  const hero=HEROES[i];
  if(!seen.has(hero.n)){seen.add(hero.n);nextParty.push(makeHero(i,avg));}
 }
 g.party=nextParty.map(h=>{
  const i=HEROES.findIndex(x=>x.n===(h.heroId||h.n)),hero=HEROES[i];
  h.heroId=hero.n;h.hero=true;h.spr='h'+i;
  h.base??={hp:hero.hp,atk:hero.atk,def:hero.def,spd:hero.spd};
  h.eq??={w:null,a:null,f:null};h.cult??={};
  recalc(h);if(!Number.isFinite(h.cur))h.cur=h.max;else h.cur=Math.min(h.cur,h.max);
  return h;
 });
 g.reserve=[];
 g.recruited=Object.fromEntries(HEROES.map(h=>[h.n,true]));
 g.v12??=v12InitialState(d.protagonist||HEROES[d.heroIndices?.[0]??0]?.n||'Hàn Phong');
 g.v12.protagonist??=d.protagonist||HEROES[d.heroIndices?.[0]??0]?.n||'Hàn Phong';
 d.heroIndices=[0,1,2,3,4];
 if(d.battle&&Array.isArray(d.battle.q)&&oldParty.length<5){
  for(let i=oldParty.length;i<g.party.length;i++){
   if(g.party[i]?.cur>0&&!d.battle.q.includes('h'+i))d.battle.q.push('h'+i);
  }
 }
 if(g.v9.pending?.type==='v11-recruit')g.v9.pending=null;
 return d;
}
const v12ContinueBase=v9Continue;
v9Continue=function(){
 let d=v9GetSave();if(!d)return;
 d=v12NormalizeSavedRun(d);
 V12_PROTAGONIST=d.game.v12.protagonist||'Hàn Phong';
 START_HERO_INDICES=[0,1,2,3,4];
 v9Store(V9_SAVE,d);
 v12ContinueBase();
 if(S){
  S.v12.protagonist=V12_PROTAGONIST;
  if(!C){v12Hud();v9SaveHub();}
 }
};
const v12NextBase=nextFloor;
nextFloor=v12Next;
const v12DrawBase=v10DrawParty;
v10ResetTrail=function(){
 if(!S)return;VX=S.p.x;VY=S.p.y;v10Owner=S;v10Last=0;
 v10Path=[{x:VX,y:VY},{x:VX-1,y:VY},{x:VX-2,y:VY},{x:VX-2,y:VY-1},{x:VX-3,y:VY-1}];
 v10Trail=Array.from({length:5},()=>({x:VX,y:VY}));
};
v10DrawParty=function(t,ts){
 if(!S)return;
 if(!v10Trail.length||v10Owner!==S)v10ResetTrail();
 const head=v10Path[0]||{x:VX,y:VY},distance=Math.hypot(head.x-VX,head.y-VY);
 if(distance>.003)v10Path.unshift({x:VX,y:VY});
 let length=0;
 for(let i=1;i<v10Path.length;i++){
  const a=v10Path[i-1],b=v10Path[i],d=Math.hypot(b.x-a.x,b.y-a.y);
  if(length+d>3.5){const k=(3.5-length)/d;v10Path[i]={x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};v10Path.length=i+1;break;}
  length+=d;
 }
 v10Trail=Array.from({length:5},(_,i)=>{
  let rem=i*.58;
  for(let j=1;j<v10Path.length;j++){
   const a=v10Path[j-1],b=v10Path[j],d=Math.hypot(b.x-a.x,b.y-a.y);
   if(d&&rem<=d){const k=rem/d;return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};}
   rem-=d;
  }
  return {...v10Path[v10Path.length-1]};
 });
 const moving=Math.hypot(VX-S.p.x,VY-S.p.y)>.02,center=VIEW>>1;
 for(let i=4;i>=0;i--){
  const h=S.party[i];if(!h)continue;
  const p=v10Trail[i],x=(p.x-VX+center+.5)*ts,y=(p.y-VY+center+.5)*ts,z=ts*1.25,L=-z/2,T=-z*.7;
  const step=moving?Math.sin((v10Phase||0)-i*.6):0,img=SPR[h.spr];
  ctx.save();ctx.translate(x,y);ctx.scale(FACE,1);
  ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(0,z*.26,z*.28,z*.075,0,0,Math.PI*2);ctx.fill();
  const layers=v10WalkLayers(h.spr);
  if(layers){
   const draw=k=>ctx.drawImage(layers[k],L,T,z,z);draw('au');
   for(let side=0;side<2;side++){
    const s=side?step:-step,im=layers.bl,w=im.naturalWidth,hh=im.naturalHeight,px=(side?1:-1)*z*.08,py=T+z*45/64;
    ctx.save();ctx.translate(px,py-Math.max(0,s)*z*.012);ctx.rotate(s*.34);ctx.translate(-px,-py);
    ctx.drawImage(im,side*w/2,0,w/2,hh,L+side*z/2,T,z/2,z);ctx.restore();
   }
   ctx.save();ctx.translate(0,T+z*.69);ctx.rotate(step*.025);ctx.translate(0,-T-z*.69);
   for(const k of ['ba','tr','hd','fl'])draw(k);
   ctx.save();ctx.translate(z*.14,T+z*.48);ctx.rotate(-step*.10);ctx.translate(-z*.14,-T-z*.48);draw('fa');draw('wp');ctx.restore();draw('fx');ctx.restore();
  }else if(img)ctx.drawImage(img,L,T,z,z);
  ctx.restore();
 }
 v10Minimap();
};
if(ZONES?.length>=7){
 ZONES[0].boss.n='Tàn Danh';ZONES[1].boss.n='Huyền Giao';ZONES[2].boss.n='Viêm Xà';ZONES[3].boss.n='Quân Chủ Vạn Cốt';
 ZONES[4].boss.n='Hải Chủ';ZONES[5].boss.n='Lôi Tướng';ZONES[6].boss.n='Thiên Khắc · Ý Chí Cân Bằng';
}
if($('start-pick-title'))$('start-pick-title').textContent='Chọn nhân vật chính';
if($('start-count'))$('start-count').textContent='1/5';
if($('start-notice'))$('start-notice').textContent='Chọn góc nhìn kể chuyện. Cả năm nhân vật luôn cùng khởi hành và chiến đấu.';
v12Hud();
renderOpeningScreen();
