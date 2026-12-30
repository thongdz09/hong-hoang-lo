
/* === MERGED MODULE: thien-danh-v16.js === */

/* Hồng Hoang Lộ — Thiên Danh V16 (consolidated).
   Includes the V12 campaign core and V16 narrative systems in one file.
   V16 hooks boot after DOMContentLoaded so V15 and later UI wrappers are ready. */
const V12_ALL_HEROES=(window.HHL_CONFIG?.HERO_INDICES?[...window.HHL_CONFIG.HERO_INDICES]:[0,1,2,3,4]);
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
function v12Say(speaker,role,line){
 const lead=(typeof v12State==='function'?v12State()?.protagonist:null)||V12_PROTAGONIST||'Hàn Phong';
 const sp=(speaker==='Nhân vật chính'||speaker==='$LEAD')?lead:(speaker||'Tịch Lam');
 const box=document.createElement('section');
 box.className='v15-dialogue-line';
 box.append(P_('b',sp),P_('small',role||'Đối thoại'),P_('p',line||''));
 return box;
}
function v12Hint(text){
 const p=P_('p',text||'','sm');
 p.dataset.vnHint='1';
 return p;
}
function v12RoleOf(name){
 const roles={'Hàn Phong':'Kiếm tu','Liễu Nguyệt':'Y tu','Thạch Cương':'Thể tu','Diệm Linh':'Hỏa tu','Tạ Vân Chi':'Trận sư'};
 return roles[name]||'Người lữ hành';
}
const V12_CHAPTER_INTROS=[
 [
  ['Lục Nương','Người dân Trấn Mộc Tê','“Khách nhân mới vào Thanh Khâu à? Chiều nay Cổ Chung vừa đổ một hồi, cả trấn bỗng dưng mất mấy cái tên trong sổ hộ tịch...”'],
  ['Tàn Thanh','Người Giữ Nghi Lễ','“Đừng tới gần rừng sâu khi trời tối. Một thứ gọi là Tàn Danh đang quanh quẩn ở Bến Chuông Vỡ—nó ăn chính những gì bị thế gian quên mất.”'],
  ['$LEAD','Khởi hành','“Nếu dấu vết bắt đầu từ tiếng chuông này, ta sẽ tự đi xem tận mắt.”']
 ],
 [
  ['Người Trú Đông','Thợ săn Hàn Uyên','“Gió ở Hàn Uyên năm nay lạnh lạ lắm. Trong vách băng toàn thấy bóng người đang cười nói, nhưng hỏi ai ngoài trấn cũng bảo chưa từng quen.”'],
  ['Tịch Lam','Sử quan trong chuông','“Đó là vết tích của Bạch Tố Cầm. Còn sâu dưới khe băng có Huyền Giao canh giữ—nó không cho ai đánh thức ký ức cũ tùy tiện đâu.”'],
  ['$LEAD','Tiến vào băng cốc','“Muốn biết vì sao lịch sử bị cắt rời, phải xuống tận lớp băng sâu kia thôi.”']
 ],
 [
  ['Thợ lò','Xưởng Xích Viêm','“Lạ thật... địa mạch ba hôm nay chảy ngược hẳn xuống đáy hố, còn con Viêm Xà ngoài cửa lò thì cứ rít lên như sắp mất thứ gì quý lắm!”'],
  ['Cửu Đăng','Người Lưu Trữ','“Lò tắt thì cả thành đông cứng. Nhưng nếu cứ đốt theo kiểu cũ... thứ cháy bên trong không chỉ có linh thạch đâu.”'],
  ['$LEAD','Bước vào Hỏa Vực','“Ta sẽ xem bên trong Lò Tro Đỏ thật sự đang đốt thứ gì.”']
 ],
 [
  ['Người gác bia','Vạn Cốt Hoang Nguyên','“Bình nguyên này chất toàn bia không chữ. Đừng tưởng gió cát mài mòn—có người cố tình rút tên ra khỏi đá đấy.”'],
  ['Tịch Lam','Sử quan trong chuông','“Quân Chủ Vạn Cốt giữ kho hồ sơ của bảy cổ nhân ngay cuối đất này. Nó quên cả tên mình rồi, chỉ nhớ lời hứa không giao kho cho kẻ lạ.”'],
  ['$LEAD','Băng qua hoang nguyên','“Ta không tới cướp di vật. Ta tới đòi lại những cái tên bị giấu.”']
 ],
 [
  ['Người lái đò','Bến U Minh','“Mặt nước Huyết Hải vừa sôi lên kìa... Nghe không? Dưới đáy sông có hàng nghìn giọng nói đang tự gọi tên nhau!”'],
  ['Tịch Lam','Sử quan trong chuông','“Năm mảnh Thiên Danh đã chạm ngưỡng... Tầng Lõi đang tự chạy mà chẳng cần ai ra lệnh. Hải Chủ sẽ không để ta đi qua dễ dàng đâu.”'],
  ['$LEAD','Nhìn xuống dòng sông','“Nếu đại trận đã tự động xóa tên khắp nơi, ta không còn thời gian chần chừ nữa.”']
 ],
 [
  ['Người Chép Trận','Cửu Thiên Lôi Trì','“Sấm ở Lôi Trì không đánh bừa đâu. Mỗi tiếng sét nổ xuống là cỗ máy của Lôi Tướng lại gạch bỏ một nhánh tương lai đấy.”'],
  ['Tịch Lam','Sử quan trong chuông','“Lôi Quân Hạo từng khắc giới hạn cuối cùng ở đây trước khi quay lưng với Thiên Khắc. Có đủ sáu mảnh, cửa Tầng Lõi sẽ mở.”'],
  ['$LEAD','Ngước nhìn tầng mây sét','“Vậy hãy đi gặp người từng dựng nên cái lồng này.”']
 ],
 [
  ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Cuối cùng cũng tới Táng Tiên Cấm Địa rồi sao? Mảnh thứ bảy ở ngay sau cánh cổng này... cùng với thứ còn sót lại của Thiên Khắc.”'],
  ['Thiên Khắc','Ý Chí Cân Bằng','“Ngươi mang bảy dấu vết tới đây, liệu có đủ can đảm trả lời câu hỏi từng đẩy ta vào con đường này không?”'],
  ['$LEAD','Đứng trước Ô Trống','“Để ta nghe xem ngươi định đem gì ra đánh đổi—rồi ta sẽ tự trả lời.”']
 ]
];
const V12_CHAPTERS=[
 {name:'Hồi I — Tiếng Chuông Khai Mạch',place:'Thanh Khâu Cổ Lâm',
  intro:'Tiếng chuông mở đầu chu kỳ hiện tại. Những cái tên bắt đầu biến mất khỏi sử sách; Ô Trống thức tỉnh và chọn người giữ chỗ.',
  boss:'Tàn Danh — thực thể còn sót lại sau khi một cái tên bị xóa khỏi thế giới.',
  entries:[
   {title:'Khoảng trống trong sổ hộ tịch',text:'Tại Trấn Mộc Tê, Lục Nương khăng khăng rằng chồng bà, Lâm Dư, đã sống cạnh bà hơn hai mươi năm. Sổ hộ tịch không còn tên ông; những dòng chữ từng ghi tên ông chỉ còn khoảng trắng. Đây là tầng Xóa Sử: người thân vẫn có thể nhớ, nhưng hồ sơ không còn xác nhận người ấy từng tồn tại.',
    dialogue:[
     ['Lục Nương','Người dân Trấn Mộc Tê','“Khách nhân dừng bước đã! Làm ơn nhìn giúp ta trang sổ hộ tịch này—tên nhà ta, Lâm Dư, rõ ràng hôm qua còn nằm ngay dòng thứ ba!”'],
     ['Người giữ sổ','Thư lại Trấn Mộc Tê','“Lục Nương à, bà xem lại đi, cả dòng trắng trơn chẳng có lấy một vết cạo mực... Hai mươi năm nay sổ trấn ghi nhà bà chỉ có một mình thôi.”'],
     ['Lục Nương','Người dân Trấn Mộc Tê','“Một mình thế nào được?! Đôi đũa gỗ ông ấy tự vót còn để trong bếp, hai mươi năm sống chung chẳng lẽ ta bị điên à?!”'],
     ['$LEAD','Quan sát trang sổ','“Khoảng trắng giữa dòng chữ quá đều, không giống giấy bỏ trống... Giấy tờ đã xóa sạch tên ông ấy, nhưng ký ức của bà vẫn còn nguyên.”']
    ],
    choices:[{label:'Ghi lại tất cả lời kể của Lục Nương',flag:'records',choice:'listen',trust:1},{label:'Không điền tên vào chỗ trống; tìm bằng chứng khác',flag:'truth',choice:'investigate',trust:1}]},
   {title:'Bến Chuông Vỡ và Người Giữ Nghi Lễ',text:'Tàn Thanh trông coi Cổ Chung Nguyên Thủy đã vỡ từ thời sáng lập. Chuông Khai Mạch ở Thanh Khâu chỉ phát ra âm vang của chiếc chuông gốc, mở đầu chu kỳ mới. Tàn Thanh nói đại trận có bảy vị trí quy luật và một vị trí thứ tám không có tên, không có chủ nhân: Ô Trống.',
    dialogue:[
     ['Tàn Thanh','Người Giữ Nghi Lễ','“Đừng gõ vào vành chuông vỡ đó. Chuông Khai Mạch trên đồi chỉ là âm vọng thôi—chiếc chuông gốc đã nứt từ buổi sáng lập rồi.”'],
     ['$LEAD','Nhìn bảy phù văn quanh bệ chuông','“Trên bệ đá có tám ô khắc, nhưng chỉ bảy ô mang tên quy luật... Ô thứ tám sao lại để trơ trắng?”'],
     ['Tàn Thanh','Người Giữ Nghi Lễ','“Bảy ô giữ quy luật vận hành của thế gian. Còn ô thứ tám gọi là Ô Trống—không tên, không chủ. Cứ đầu mỗi chu kỳ, nó tự tìm một người đứng vào giữ chỗ.”'],
     ['$LEAD','Trầm ngâm','“Một đại trận chặt chẽ như thế, vì sao lại cố tình chừa ra một khoảng trống không ai sở hữu?”']
    ],
    choices:[{label:'Hỏi quyền của người giữ Ô Trống',flag:'truth',choice:'authority'},{label:'Hỏi vì sao đại trận cần một ngoại lệ',flag:'records',choice:'exception'}]},
   {title:'Thử nghiệm Ô Trống',text:'Ô Trống không phải vật phẩm, huyết mạch hay quyền sở hữu của Hàn Phong. Nó chỉ cần một người nhận ra khoảng trống mà không tùy tiện lấp nó bằng thứ khác. Hàn Phong từng giữ Ô Trống, rồi tự nguyện từ bỏ vì không muốn người vô tội tiếp tục bị xóa tên. Cái giá là ký ức về gia tộc và nguồn gốc của cậu. Dấu vết cũ vẫn còn, quyền giữ chỗ có thể được mở lại lần thứ hai.',
    dialogue:[
     ['Tàn Thanh','Người Giữ Nghi Lễ','“Nhìn quang ấn dưới chân đi—Ô Trống đang đáp lại rồi. Nhưng đừng hiểu lầm: nó không phải bảo vật, cũng chẳng chọn huyết mạch cao quý nào đâu.”'],
     ['$LEAD','Đưa tay gần vòng sáng','“Nó... có mùi gió cũ. Hình như trước đây từng có người từ bỏ vị trí này rồi phải không?”'],
     ['Tàn Thanh','Người Giữ Nghi Lễ','“Phải. Một kiếm tu trẻ tên Hàn Phong từng đứng vào đây, rồi tự tay buông ra để chặn đường truy vết kẻ vô tội. Đổi lại, cậu ta quên sạch gia tộc lẫn nơi mình sinh ra.”'],
     ['Tàn Thanh','Người Giữ Nghi Lễ','“Ô Trống chỉ cần người nhận ra khoảng trống mà không tiện tay lấp bừa thứ khác vào. Ngươi định làm gì với quyền giữ chỗ này?”']
    ],
    choices:[{label:'Giữ chỗ, nhưng không giao quyền quyết định cho đại trận',flag:'pact',choice:'accept',special:'right-active',quest:'Hàn Phong',trust:2},{label:'Trước hết phải biết cái giá; tạm hoãn nghi thức',flag:'truth',choice:'wait',special:'right-dormant',quest:'Hàn Phong',trust:1},{label:'Nếu cần một cái tên, cứ lấy tên của ta',flag:'mercy',choice:'self-offer',special:'right-unstable',quest:'Hàn Phong',trust:1}]}
  ]},
 {name:'Hồi II — Lịch Sử Bị Đóng Băng',place:'Hàn Uyên Băng Cốc',
  intro:'Băng giữ lại những ký ức bị tách khỏi lịch sử. Dấu vết của Bạch Tố Cầm cho thấy người sáng lập từng bất đồng về cách duy trì thế giới.',
  boss:'Huyền Giao canh giữ trang ký ức đóng băng, không muốn những linh hồn còn sót lại bị đánh thức sai cách.',
  entries:[
   {title:'Bạch Tố Cầm và trang ký ức cuối',text:'Trong băng có những khoảnh khắc còn nguyên vẹn dù người mang ký ức đã mất. Bạch Tố Cầm từng chấp nhận hi sinh trong thời khắc khẩn cấp, nhưng sau đó nhận ra sự khẩn cấp đã bị biến thành cái cớ vĩnh viễn.',
    dialogue:[
     ['Bạch Tố Cầm','Ảnh lưu trong băng','“Khi địa mạch vỡ toạc, chính tay ta đã ký đồng ý một lần hiến tên khẩn cấp. Ta cứ ngỡ chỉ cần vượt qua đêm đó...”'],
     ['$LEAD','Chạm tay lên vách băng','“Bà là một trong bảy người sáng lập? Vậy vì sao bà lại giam ký ức này xuống đáy Hàn Uyên?”'],
     ['Bạch Tố Cầm','Ảnh lưu trong băng','“Bởi ta phát hiện ra hai chữ ‘khẩn cấp’ đã bị sửa thành cái cớ kéo dài vô tận. Ký ức này còn nguyên vẹn dù người mang nó đã tan biến—đừng để ai chép lại nó theo ý mình.”']
    ],
    choices:[{label:'Sao chép ký ức trước khi giải phóng',flag:'records',choice:'copy'},{label:'Đối chiếu những ký ức mâu thuẫn',flag:'truth',choice:'compare'}]},
   {title:'Chiếc bình của Liễu Nguyệt',text:'Liễu Nguyệt giữ một chiếc bình chỉ còn tiếng gọi cuối cùng của Liễu An. Cô nhận ra đây không phải căn bệnh của tâm trí: ký ức đang bị một cấu trúc bên ngoài hấp thụ. Cô chưa thể đưa em gái trở về, nhưng đã tìm thấy dấu vết dẫn xuống U Minh Huyết Hải.',
    dialogue:[
     ['Liễu Nguyệt','Y tu · Người giữ bình','“Nghe thấy không? Tiếng trong bình lại yếu đi một nhịp nữa rồi... Giọng của Liễu An chỉ còn vọng lại đúng một tiếng gọi chị.”'],
     ['Tịch Lam','Sử quan trong chuông','“Y thuật không chữa được chứng mất ký ức này đâu, Liễu cô nương. Thứ rút đi tên em gái cô là một kết cấu hút linh lực từ bên ngoài.”'],
     ['Liễu Nguyệt','Y tu','“Ta vừa dò ra mạch dẫn băng tan chảy thẳng xuống U Minh Huyết Hải. Chưa đưa được em về ngay, nhưng ít ra ta biết phải đi hướng nào.”']
    ],
    choices:[{label:'Giữ nguyên tiếng gọi để tiếp tục tìm Liễu An',flag:'pact',choice:'keep'},{label:'Ghi lại tiếng gọi để những linh hồn khác không bị quên',flag:'records',choice:'preserve'}]},
   {title:'Mùa đông không có trong lịch sử',text:'Một mùa đông nguyên vẹn nằm trong viên băng nhỏ. Giải phóng nó sẽ trả lại ký ức cho thung lũng, nhưng cũng làm tan những dấu tích cuối cùng của người từng lưu giữ nó.',
    dialogue:[
     ['Người Trú Đông','Thợ săn Hàn Uyên','“Lạ quá... trong viên băng bằng nắm tay kia lại có tiếng trẻ con cười ở quảng trường cũ? Nhưng trấn này làm gì từng có mùa đông tuyết trắng như thế?”'],
     ['Bạch Tố Cầm','Ảnh lưu trong băng','“Cả một mùa đông đã bị cắt khỏi sử sách và niêm vào đó. Nếu đập vỡ băng, dân thung lũng sẽ nhớ lại—nhưng dấu tích cuối cùng của kẻ giữ băng cũng tan theo.”'],
     ['$LEAD','Nâng viên băng lên ánh sáng','“Trả lại mùa đông cho người sống, hay giữ lại chút hơi ấm cuối cho người đã gửi nó?”']
    ],
    choices:[{label:'Để ký ức được yên nghỉ',flag:'mercy',choice:'rest'},{label:'Sao lưu mùa đông vào sổ trước khi giải phóng',flag:'records',choice:'archive'}]}
  ]},
 {name:'Hồi III — Linh Mạch Nghịch Lưu',place:'Xích Viêm Hỏa Vực',
  intro:'Linh mạch đảo chiều, lò thiên hỏa thất thoát năng lượng. Diệm Linh và Cửu Đăng lần đầu nhìn thấy một lỗi thiết kế có thể thay đổi toàn bộ đại trận.',
  boss:'Viêm Xà canh giữ lò thiên hỏa. Lò tắt thì thành phố lạnh đi; lò cháy theo cách cũ thì ký ức tiếp tục thành nhiên liệu.',
  entries:[
   {title:'Công thức trong tro',text:'Diệm Linh phát hiện lò luyện dùng ký ức của người bị xóa tên làm nhiên liệu. Cô từng cải tiến một phần công thức mà không biết nó sẽ bị dùng để tăng hiệu suất xóa tên. Cô phải chịu trách nhiệm với tri thức mình đã tạo ra, không chỉ đổ lỗi cho người sử dụng.',
    dialogue:[
     ['Diệm Linh','Hỏa tu · Nhà nghiên cứu','“Đừng chạm vào lớp tro trắng đó! Đấy không phải tro linh thạch—từng sợi tàn hỏa kia đều mang mùi hồi ức người sống!”'],
     ['Thợ lò','Xưởng Xích Viêm','“Khoan đã, cô nương... Phù trận khắc trên vách lò này chẳng phải giống hệt bản cải tiến hồi năm trước cô viết cho xưởng hay sao?”'],
     ['Diệm Linh','Hỏa tu','“...Phải. Ta từng sửa mạch đốt cho khỏi tắt lửa, nhưng chưa từng biết họ nối thẳng nó vào ký ức người bị xóa tên. Ta không đổ hết lỗi cho kẻ vận hành được.”']
    ],
    choices:[{label:'Công khai công thức để mọi người cùng kiểm chứng',flag:'records',choice:'publish'},{label:'Giữ công thức kín cho đến khi tìm được cách an toàn',flag:'truth',choice:'hold'}]},
   {title:'Diệm Linh và Cửu Đăng tại Lò Tro Đỏ',text:'Cửu Đăng không mất tích. Ông sống ẩn trong Lò Tro Đỏ, giữ lại những ghi chép và ký ức đã bị xóa. Ông thừa nhận hệ thống cũ đã cứu thành trì trong lúc nguy cấp, nhưng cũng thừa nhận nó thất thoát quá nhiều linh lực. Diệm Linh đề xuất Linh Hỏa Tân Nguyên: thu linh khí từ địa mạch tự nhiên, luân chuyển và tái sử dụng năng lượng vốn thất thoát.',
    dialogue:[
     ['Cửu Đăng','Người Lưu Trữ','“Ngoài kia ai cũng bảo ta mất tích rồi, phải không? Ta chỉ chui xuống đáy Lò Tro Đỏ này để gom lại những trang ghi chép chưa kịp hóa tro thôi.”'],
     ['Diệm Linh','Hỏa tu','“Tiền bối nhìn đường nhiệt kế đi! Lò cũ từng cứu thành trì, nhưng nó đổ hơn nửa linh lực ra ngoài không khí rồi lấy ký ức đốt bù vào!”'],
     ['Diệm Linh','Hỏa tu','“Nếu ta dựng ‘Linh Hỏa Tân Nguyên’—hút thẳng địa mạch tự nhiên rồi dẫn vòng nhiệt thừa quay lại—chúng ta không cần đốt thêm một cái tên nào nữa!”'],
     ['Cửu Đăng','Người Lưu Trữ','“Ý tưởng hay đấy... nhưng muốn thay lò giữa lúc lửa đang cháy, một sai sót nhỏ cũng đủ khiến cả thành lạnh ngắt.”']
    ],
    choices:[{label:'Cùng Diệm Linh và Cửu Đăng thử nghiệm Linh Hỏa Tân Nguyên',flag:'pact',choice:'new-system',special:'new-system',quest:'Diệm Linh',trust:2},{label:'Duy trì lò cũ cho đến khi có phương án thay thế chắc chắn',flag:'mercy',choice:'old-furnace',special:'old-system',quest:'Diệm Linh',trust:1}]},
   {title:'Di sản của Xích Ly',text:'Bản khắc của Xích Ly chỉ ra năng lượng không biến mất; nó đổi dạng. Thất thoát của đại trận đến từ cơ chế một chiều, không phải giới hạn tuyệt đối của linh khí. Đây là manh mối đầu tiên chứng minh Thiên Khắc đã chọn giải pháp cưỡng ép thay vì tiếp tục sửa cấu trúc.',
    dialogue:[
     ['Xích Ly','Dấu khắc người sáng lập','“Linh khí chưa bao giờ mất đi, nó chỉ đổi dạng. Lỗi không nằm ở thiên địa cạn kiệt, mà ở cái van một chiều ngươi cứ khăng khăng giữ!”'],
     ['Diệm Linh','Hỏa tu','“Lời cãi vã này được khắc ngay lên đá lò... Xích Ly từng chỉ ra cách sửa mạch tuần hoàn từ đầu rồi!”'],
     ['Cửu Đăng','Người Lưu Trữ','“Vậy mà Thiên Khắc vẫn gạt đi, chọn cách ép hiến tên cho nhanh. Hóa ra chưa bao giờ chỉ có một con đường duy nhất.”']
    ],
    choices:[{label:'Lần theo dòng linh khí quay ngược',flag:'truth',choice:'trace'},{label:'Ghi lại mọi điểm thất thoát',flag:'records',choice:'measure'}]}
  ]},
 {name:'Hồi IV — Hồ Sơ Bảy Người Sáng Lập',place:'Vạn Cốt Hoang Nguyên',
  intro:'Bình nguyên xương trắng lưu giữ hồ sơ gốc của bảy người sáng lập. Đây là nơi phải phục hồi tên tuổi, không chỉ lấy sức mạnh từ di vật.',
  boss:'Quân Chủ Vạn Cốt bảo vệ kho hồ sơ; nó không còn nhớ tên mình nhưng vẫn giữ lời hứa với những người đã bị xóa.',
  entries:[
   {title:'Bản ghi nguyên thủy của bảy cổ nhân',text:'Mặc Thư để lại kho lưu trữ tên tuổi mà không cần xóa bỏ chủ nhân. Hồ sơ xác nhận bảy quy luật: Khai Danh, Lưu Ảnh, Chuyển Hóa, Tàng Danh, Hồi Âm, Giới Hạn và Cân Bằng. Thiên Khắc là một trong bảy người sáng lập, không phải người đứng ngoài lịch sử.',
    dialogue:[
     ['Mặc Thư','Dấu lưu thư khố','“Khai Danh, Lưu Ảnh, Chuyển Hóa, Tàng Danh, Hồi Âm, Giới Hạn và Cân Bằng... Bảy cái tên đặt ngang hàng nhau, không có ai đứng trên ai cả.”'],
     ['$LEAD','Lật trang hồ sơ đá','“Chữ ký thứ bảy bị cạo mờ... nhưng vẫn đọc ra được hai chữ ‘Thiên Khắc’! Hắn vốn là một trong bảy người sáng lập, chứ không phải ý trời từ đâu rơi xuống!”'],
     ['Tịch Lam','Sử quan trong chuông','“Giữ chặt bản hồ sơ gốc này. Nếu muốn đụng tới Tầng Lõi về sau, không gì mạnh bằng bằng chứng chứng minh hắn cũng từng là người.”']
    ],
    choices:[{label:'Phục hồi tên và hồ sơ của các cổ nhân',flag:'records',choice:'restore',special:'founder-archive'},{label:'Chỉ lấy bản đồ dẫn đến tầng lõi',flag:'truth',choice:'map'}]},
   {title:'Trạm Trấn Nhạc và lời thề của Thạch Cương',text:'Thạch Cương kể lại ngày cổng thành đóng lại theo mệnh lệnh bảo vệ phong ấn. Thành trì sống sót, nhưng đoàn người bên ngoài bị bỏ lại. Ông không muốn được tuyên vô tội; ông muốn xây lại trách nhiệm sao cho lời thề chỉ có giá trị khi người nói được quyền lựa chọn.',
    dialogue:[
     ['Thạch Cương','Thể tu · Người giữ lời thề','“Nhìn cánh cổng đá gãy đôi kia đi. Năm ấy lệnh phong ấn ban xuống, chính tay ta kéo thanh ngang khóa cổng. Trong thành sống hết... còn đoàn người ngoài kia bị bỏ lại.”'],
     ['Trưởng Đoàn Tị Nạn','Người sống sót','“Ông cứu được nửa thành, chuyện đó không ai phủ nhận. Nhưng người đứng ngoài tường thành hôm ấy có ai từng hỏi họ có đồng ý hi sinh không?”'],
     ['Thạch Cương','Thể tu','“Ta không đứng đây xin ai tha thứ. Ta chỉ muốn dựng lại trạm này bằng một lời thề khác—nơi người ở lại được tự chọn, và được quyền quay đi.”']
    ],
    choices:[{label:'Dựng lại trạm bằng sự tham gia tự nguyện của người dân',flag:'mercy',choice:'voluntary',special:'thach-voluntary',quest:'Thạch Cương',trust:2},{label:'Giữ phong ấn cũ để bảo vệ người đang sống',flag:'pact',choice:'old-seal',special:'thach-old',quest:'Thạch Cương',trust:1}]},
   {title:'Mặc Thư và những cái tên được lưu giữ',text:'Mặc Thư không xem tên là nhiên liệu. Ông để lại cách lưu bản ghi độc lập với chủ nhân, giúp người chơi hiểu rằng phục hồi một cái tên không đồng nghĩa sở hữu người mang tên đó.',
    dialogue:[
     ['Mặc Thư','Dấu lưu thư khố','“Kẻ dùng tên người làm củi đốt gọi đó là trật tự. Ta chỉ chép tên lên thẻ gỗ rồi đặt riêng ra—để trang giấy nhớ họ, mà không giam linh hồn họ lại.”'],
     ['Người gác bia','Vạn Cốt Hoang Nguyên','“Có những cái tên vẫn còn thân nhân ngoài kia đang chờ, cũng có những tấm bia chẳng còn ai nhận... Ngài tính làm sao với đống thẻ này?”']
    ],
    choices:[{label:'Sao chép kho tên vào sổ hành trình',flag:'records',choice:'copy'},{label:'Trả các thẻ tên về đúng bia mộ',flag:'mercy',choice:'return'}]}
  ]},
 {name:'Hồi V — Vạn Giới Tịch Danh',place:'U Minh Huyết Hải',
  intro:'Năm mảnh Thiên Danh khiến tầng lõi tự vận hành. Vạn Giới Tịch Danh bắt đầu: đại trận tự xóa tên trên diện rộng để bù thiếu hụt năng lượng.',
  boss:'Hải Chủ giữ dòng sông ký ức. Một lời thề bị cưỡng ép không thể trở thành sự đồng thuận chỉ vì nó đã tồn tại quá lâu.',
  entries:[
   {title:'Tố Hà và dòng hồi âm',text:'Tố Hà cho rằng không thể cứu tất cả, nhưng cái giá phải được nói rõ. Những linh hồn bị xóa không biến mất hoàn toàn: họ còn để lại hồi âm trong dòng nước, nếu có người chịu lắng nghe.',
    dialogue:[
     ['Tố Hà','Người sáng lập · Hồi Âm','“Đừng bịt tai lại. Tiếng rì rầm dưới mặt nước đỏ kia không phải sóng đâu—đó là giọng của những người bị gạch khỏi sổ đang gọi nhau đấy.”'],
     ['$LEAD','Quỳ xuống bên mép nước','“Họ vẫn còn ở đây sao? Chẳng phải đại trận đã xóa sạch họ rồi ư?”'],
     ['Tố Hà','Người sáng lập · Hồi Âm','“Không ai cứu nổi hết thảy mọi người. Nhưng ta để lại dòng hồi âm này chỉ vì một điều: nếu thế gian sống nhờ cái giá của họ, ít nhất phải nghe rõ họ là ai.”']
    ],
    choices:[{label:'Lắng nghe hồi âm của từng linh hồn',flag:'mercy',choice:'listen'},{label:'Ghi lại cái giá của cơ chế hiến tên',flag:'records',choice:'record'}]},
   {title:'Liễu Nguyệt — Một người hay vạn người',text:'Liễu An đang mắc kẹt trong dòng sông cùng hàng nghìn linh hồn. Đưa em gái trở lại bằng cách chiếm lấy phần ký ức của những người khác sẽ lặp lại chính sai lầm của đại trận. Liễu Nguyệt có thể chọn em gái, giải phóng tất cả, hoặc cùng đồng đội tìm con đường thứ ba.',
    dialogue:[
     ['Liễu An','Hồi âm trong dòng sông','“Chị ơi... tay em lạnh quá... kéo em lên đi, xung quanh tối lắm...”'],
     ['Liễu Nguyệt','Y tu','“Liễu An! Chị thấy em rồi—khoan đã... mạch ký ức của em đang đan chặt vào hàng nghìn linh hồn bên cạnh! Nếu chị kéo mạnh em lên, họ sẽ tan sạch hết!”'],
     ['Tố Hà','Người sáng lập · Hồi Âm','“Cứu một người bằng cách nuốt ký ức của vạn người... hay buông tay tất cả? Cô nương, ngay lúc này cô mới thực sự hiểu bài toán của Thiên Khắc.”'],
     ['Liễu Nguyệt','Y tu','“Không... phải có cách thứ ba chứ! Chẳng lẽ muốn cứu người thân lại bắt buộc phải biến kẻ khác thành vật thế mạng sao?!”']
    ],
    choices:[{label:'Tìm phương án thứ ba để Liễu An và các linh hồn cùng có cơ hội',flag:'pact',choice:'third-way',special:'lieu-third',quest:'Liễu Nguyệt',trust:2},{label:'Ưu tiên đưa Liễu An trở lại trước',flag:'mercy',choice:'save-sister',special:'lieu-sister',quest:'Liễu Nguyệt',trust:1},{label:'Giải phóng dòng sông, không giữ riêng linh hồn nào',flag:'records',choice:'release-all',special:'lieu-release',quest:'Liễu Nguyệt',trust:1}]},
   {title:'Vạn Giới Tịch Danh',text:'Khi mảnh thứ năm được thu nhận, tầng lõi tự động kích hoạt. Thành trì biến mất khỏi bản đồ; có người thân mất ký ức trực tiếp, có người chỉ còn cảm giác đang chờ một ai đó. Đây là biến cố thứ ba, không phải một vật phẩm hay nghi thức. Năm mảnh làm tầng lõi tự chạy; sáu mảnh mới cho phép can thiệp.',
    dialogue:[
     ['Người lái đò','Bến U Minh','“Nhìn bản đồ trên tay các vị kìa! Tên hai tòa thành phía bắc vừa mờ đi ngay trước mắt ta—đến tên đứa cháu ta gửi ở bến trên... sao ta bỗng quên khuấy mặt nó rồi?!”'],
     ['Tịch Lam','Sử quan trong chuông','“Vạn Giới Tịch Danh đã khởi phát rồi! Không có ai bấm nút cả—chính Tầng Lõi thấy thiếu hụt năng lượng nên tự động xóa tên hàng loạt để bù vào!”'],
     ['$LEAD','Nắm chặt vũ khí','“Không dừng ngay được sao?”'],
     ['Tịch Lam','Sử quan trong chuông','“Năm mảnh đủ làm nó tự chạy, nhưng phải có mảnh thứ sáu mới mở nổi cửa Tầng Lõi để can thiệp. Trước mắt, cứu được ai thì giữ lấy tên người đó đã!”']
    ],
    choices:[{label:'Ghi lại tên những người đang bị xóa',flag:'records',choice:'witness'},{label:'Ưu tiên cứu người đang đứng trước mặt',flag:'mercy',choice:'rescue'}]}
  ]},
 {name:'Hồi VI — Thiên Tự Đảo Ngược',place:'Cửu Thiên Lôi Trì',
  intro:'Lôi Trì lưu giữ bản khắc đầu tiên và những giới hạn mà Thiên Khắc từng phá bỏ. Sáu mảnh mở tầng lõi, cho phép can thiệp vào cấu trúc.',
  boss:'Lôi Tướng bảo vệ cỗ máy ghi chép thiên mệnh. Mỗi lần máy chạy, một khả năng khác của thế giới biến mất.',
  entries:[
   {title:'Lôi Quân Hạo và giới hạn cuối cùng',text:'Lôi Quân Hạo từng cùng Thiên Khắc lập giới hạn khẩn cấp để cứu thế giới. Hắn quay lưng khi Thiên Khắc biến giải pháp tạm thời thành cơ chế cưỡng ép vô hạn. Một quy luật không có giới hạn sẽ tự nuốt lấy mục đích ban đầu của nó.',
    dialogue:[
     ['Lôi Quân Hạo','Dấu sét trên bia cổ','“Ta từng đứng cạnh Thiên Khắc ký vào bản khẩn cấp đó! Ta đồng ý dùng nó đúng một lần, kèm theo chốt ngắt ở cuối chu kỳ.”'],
     ['$LEAD','Nhìn vết sét bổ đôi bia đá','“Và hắn đã tự tay đập vỡ chốt ngắt?”'],
     ['Lôi Quân Hạo','Dấu sét trên bia cổ','“Một quy luật không có điểm dừng sẽ tự nuốt chửng mục đích ban đầu của nó. Ta quay lưng từ ngày hắn xóa hai chữ ‘giới hạn’ khỏi đại trận.”']
    ],
    choices:[{label:'Khôi phục giới hạn vận hành',flag:'truth',choice:'limits'},{label:'Ghi lại lời cảnh báo của Lôi Quân Hạo',flag:'records',choice:'warning'}]},
   {title:'Tạ Vân Chi — Người không viết trước tương lai',text:'Tạ Vân Chi nhận ra dự đoán của cô đã ảnh hưởng đến lựa chọn người khác. Ô Trống không cần người tiên tri lấp vào; nó cần một người biết để người khác tự quyết định. Cô có thể cùng mọi người lập trận đồ đồng thuận, tự lấp ô cuối hoặc phá hủy Thiên Đồ.',
    dialogue:[
     ['Tạ Vân Chi','Trận sư · Người đọc Thiên Đồ','“Mỗi lần ta nói trước một nhánh ít đổ máu hơn, mọi người đều tự động bỏ hết các con đường khác để đi theo lời ta...”'],
     ['Tạ Huyền','Vọng âm từ Tầng Lõi','“Thế thì Thiên Đồ của con có khác gì xiềng xích của Thiên Khắc không, Vân Chi? Ô Trống không cần thêm một nhà tiên tri ngồi lấp chỗ.”'],
     ['Tạ Vân Chi','Trận sư','“Con hiểu rồi... hoặc ta sửa trận đồ để chỉ ai tự nguyện mới bước vào, hoặc tự lấp ô cuối, hoặc đập nát Thiên Đồ này đi.”']
    ],
    choices:[{label:'Xây trận đồ chỉ hoạt động khi người tham gia tự nguyện',flag:'pact',choice:'consent',special:'van-consent',quest:'Tạ Vân Chi',trust:2},{label:'Tự lấp Ô Trống để giữ ổn định',flag:'truth',choice:'fill',special:'van-fill',quest:'Tạ Vân Chi',trust:1},{label:'Phá hủy Thiên Đồ',flag:'mercy',choice:'destroy',special:'van-destroy',quest:'Tạ Vân Chi',trust:1}]},
   {title:'Tạ Huyền và Tầng Lõi',text:'Tạ Huyền là kiến trúc sư hiểu rõ tám vị trí của đại trận. Ông tự giam mình trong tầng lõi để ngăn Thiên Khắc sửa đổi Ô Trống. Chỉ khi có sáu mảnh Thiên Danh, người chơi mới có quyền bước vào đây và thực hiện Nghi Thức Phản Danh một lần.',
    dialogue:[
     ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Đứng yên đó. Ngươi có biết vì sao suốt mấy trăm năm nay Thiên Khắc vẫn chưa thể xóa bỏ Ô Trống không?”'],
     ['$LEAD','Nhìn bóng người lẫn vào phù trận','“Vì ông đã tự khóa mình ở ngay giữa tám vị trí này?”'],
     ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Đúng. Ta là kẻ vẽ bản thiết kế—và ta giữ cánh cửa này chờ người mang đủ sáu mảnh tới. Ở đây còn một lần Nghi Thức Phản Danh duy nhất, nếu ngươi muốn chuộc lại thứ mình từng hấp thụ.”']
    ],
    choices:[{label:'Đọc bản ghi nguyên thủy trước khi can thiệp',flag:'records',choice:'read-core'},{label:'Hỏi Tạ Huyền về cái giá của Ô Trống',flag:'truth',choice:'ask-core'}]}
  ]},
 {name:'Hồi VII — Ô Trống Cuối Cùng',place:'Táng Tiên Cấm Địa',
  intro:'Mảnh thứ bảy hoàn thành quyền can thiệp. Tạ Huyền đã chờ ở tầng lõi; ý chí Cân Bằng của Thiên Khắc sẽ đưa ra lời đề nghị cuối cùng.',
  boss:'Thiên Khắc — ý chí còn sót lại của quy luật Cân Bằng. Hắn từng cứu thế giới, nhưng đã xem những người bị xóa tên như nhiên liệu.',
  entries:[
   {title:'Bảy chữ ký và một vị trí không tên',text:'Bảy mảnh Thiên Danh mở quyền tái cấu trúc hoàn chỉnh. Ô Trống không thuộc về người mạnh nhất hay huyết thống cao quý nhất. Nó cần một người có thể nhận ra ngoại lệ mà không biến ngoại lệ thành tài sản.',
    dialogue:[
     ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Bảy chữ ký đều đã sáng lên. Lần đầu tiên kể từ ngày lập trận, cả tám vị trí cùng lắng nghe một người đứng ngoài bảy quy luật.”'],
     ['$LEAD','Nhìn vòng sáng trống trải trước mặt','“Một vị trí không khắc tên... nhưng chỉ cần ta đặt tên mình vào, cả đại trận sẽ nghe lệnh đúng không?”'],
     ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Phải—và ngay khoảnh khắc đó, ngoại lệ sẽ biến thành ngai vàng mới. Ngươi định giữ nó làm khoảng trống, hay cầm lấy quyền điều phối?”']
    ],
    choices:[{label:'Giữ Ô Trống như một vị trí không thuộc quyền sở hữu',flag:'pact',choice:'keep-blank'},{label:'Đòi quyền điều phối đại trận',flag:'truth',choice:'control'}]},
   {title:'Lời đề nghị của Thiên Khắc',text:'Thiên Khắc không phủ nhận cái giá của hệ thống. Hắn từng chọn ép buộc vì một vùng thế giới sụp đổ và hàng triệu sinh linh có nguy cơ biến mất. Hắn hỏi: ngươi có dám đánh cược sự tồn tại của hàng vạn sinh linh chỉ để chứng minh chúng sinh có quyền tự quyết không? Hắn đã cứu thế giới, nhưng chưa tìm được cơ chế tốt hơn và dần coi cá nhân như một đơn vị năng lượng.',
    dialogue:[
     ['Thiên Khắc','Ý Chí Cân Bằng','“Ta chưa từng giấu cái giá của đại trận. Ngày địa mạch đứt gãy, hàng triệu sinh linh sắp tan biến—nếu không ép hiến tên, hôm nay chẳng còn ai đứng đây trách ta đâu.”'],
     ['Thiên Khắc','Ý Chí Cân Bằng','“Vậy ta hỏi ngươi một câu thôi: ngươi có dám đem mạng sống hàng vạn người ra đánh cược, chỉ để chứng minh họ có quyền tự quyết không?”'],
     ['$LEAD','Nhìn thẳng vào ánh mắt Thiên Khắc','“Ngươi đã cứu họ ở phút đầu tiên—rồi quen tay đếm con người như đơn vị linh lực mãi về sau.”']
    ],
    choices:[{label:'Thừa nhận hệ thống đã cứu người, nhưng không chấp nhận cưỡng ép vô hạn',flag:'truth',choice:'acknowledge'},{label:'Từ chối để bất kỳ cá nhân nào được quyền quyết định thay tất cả',flag:'pact',choice:'refuse'}]},
   {title:'Tạ Huyền hỏi người giữ chỗ',text:'Tạ Huyền không yêu cầu được cứu. Ông chỉ muốn biết sau khi đã hiểu toàn bộ sự thật, người giữ Ô Trống còn muốn đi tiếp hay không. Nếu chọn Nhân Gian Tự Đạo, cái giá không phải hiến tên vô tận: đó là một lần khởi động cực lớn và việc người giữ Ô Trống trở thành điểm cân bằng ngoài bảy quy luật.',
    dialogue:[
     ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Đừng bận tâm cứu ta. Ta chỉ muốn hỏi một câu cuối: khi đã biết hết cái giá rồi, ngươi còn muốn bước tiếp vào Nhân Gian Tự Đạo không?”'],
     ['$LEAD','Hít sâu','“Nếu tái cấu trúc toàn bộ đại trận bằng Linh Hỏa Tân Nguyên... cái giá cho lần khởi động cuối cùng sẽ rơi lên ai?”'],
     ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Không còn xóa tên hàng loạt nữa. Chỉ một lần khởi động cực lớn—và người đứng ở Ô Trống sẽ trở thành điểm cân bằng đứng ngoài bảy quy luật, chịu phần xóa dấu nặng nhất.”']
    ],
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
const V12_CLIMAX_DIALOGUES=[
 [
  ['Tàn Thanh','Người Giữ Nghi Lễ','“Tàn Danh tan thành chữ rồi... Thứ còn sót trên mặt đất kia chính là mảnh Khai Danh đầu tiên.”'],
  ['$LEAD','Nhìn mảnh sáng trong tay','“Chuông Khai Mạch đã dịu đi, nhưng hình như vẫn còn âm vang phía bắc.”'],
  ['Tàn Thanh','Người Giữ Nghi Lễ','“Ta sẽ ở lại Bến Chuông Vỡ trì hoãn chu kỳ kế tiếp. Còn mảnh Khai Danh này—hấp thụ lấy lực, khôi phục lấy sử, hay phong ấn nó lại—do ngươi chọn.”']
 ],
 [
  ['Bạch Tố Cầm','Ảnh lưu trong băng','“Huyền Giao đã lui rồi. Mảnh Lưu Ảnh cuối cùng cũng rời khỏi khe băng...”'],
  ['$LEAD','Đón lấy mảnh Lưu Ảnh','“Bà không ngăn ta sao?”'],
  ['Bạch Tố Cầm','Ảnh lưu trong băng','“Ta từng chấp nhận một lần hi sinh khẩn cấp, nhưng chưa từng đồng ý biến nó thành luật vĩnh viễn. Ngươi giữ mảnh này đi—đừng lặp lại sự im lặng của ta.”']
 ],
 [
  ['Cửu Đăng','Người Lưu Trữ','“Viêm Xà chịu khuất phục rồi! Cầm lấy quyển sổ lò cũ này đi—mảnh Chuyển Hóa nằm ngay bên dưới nó.”'],
  ['Diệm Linh','Hỏa tu','“Với mạch dẫn này, Linh Hỏa Tân Nguyên có thể hút thẳng địa mạch tự nhiên và thu hồi nhiệt thất thoát... chỉ là lần khởi động đầu tiên cần nguồn lực rất lớn.”'],
  ['Cửu Đăng','Người Lưu Trữ','“Trước hết, hãy quyết xem các ngươi định xử lý mảnh Chuyển Hóa thế nào đã.”']
 ],
 [
  ['Mặc Thư','Dấu lưu thư khố','“Quân Chủ Vạn Cốt cuối cùng cũng buông trường thương xuống. Nó giữ kho hồ sơ này suốt bao năm chỉ để đợi người chịu gọi đúng tên bảy cổ nhân.”'],
  ['$LEAD','Nhận lấy mảnh Tàng Danh','“Vậy hồ sơ gốc của bảy người sáng lập đều ở đây?”'],
  ['Mặc Thư','Dấu lưu thư khố','“Đủ cả. Khi đứng trước Tầng Lõi, đây là chứng cứ duy nhất để khởi động Nghi Thức Phản Danh.”']
 ],
 [
  ['Tố Hà','Người sáng lập · Hồi Âm','“Hải Chủ rút nước rồi... nhưng khoan mừng vội! Mảnh Hồi Âm thứ năm vừa rời khỏi đáy sông, Tầng Lõi đã tự động vận hành!”'],
  ['Tịch Lam','Sử quan trong chuông','“Vạn Giới Tịch Danh bắt đầu rồi! Đại trận đang tự xóa tên khắp nơi để lấp chỗ thiếu hụt—phải gom đủ mảnh thứ sáu mới mở nổi cửa Tầng Lõi!”'],
  ['$LEAD','Giữ chặt mảnh Hồi Âm','“Ta sẽ xử lý mảnh thứ năm ngay, rồi tiến thẳng lên Cửu Thiên Lôi Trì.”']
 ],
 [
  ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Lôi Tướng đã dừng tay, và mảnh Giới Hạn thứ sáu vừa mở cổng Tầng Lõi. Cuối cùng ngươi cũng đứng trước mặt ta.”'],
  ['$LEAD','Nhìn mảnh Giới Hạn','“Ông từng nói ở đây có thể làm Nghi Thức Phản Danh?”'],
  ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Chỉ một lần duy nhất, chuộc lại tối đa một mảnh—đổi lấy việc ngươi tự nguyện bỏ sạch sức mạnh Thiên Danh gắn với nó. Trước hết, chọn cách xử lý mảnh thứ sáu đi.”']
 ],
 [
  ['Thiên Khắc','Ý Chí Cân Bằng','“Khá lắm... kiếm của ngươi đã chém vỡ lớp vỏ cuối cùng rồi. Mảnh Cân Bằng thứ bảy nay nằm trong tay ngươi.”'],
  ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Bảy mảnh đã đủ. Giữ nguyên đại trận, đập nát nó, hay tái cấu trúc lại từ đầu—từ khoảnh khắc này, không còn ai đứng trên quyết định của ngươi nữa.”']
 ]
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
  'Hàn Phong':'“Thanh kiếm này không có gia huy. Ta quên mất nơi mình sinh ra, nhưng tự ta sẽ quyết định mình đi về đâu.”',
  'Liễu Nguyệt':'“Tiếng gọi của Liễu An vẫn còn trong bình. Có những vết thương ký ức không thể chữa bằng linh dược thường.”',
  'Thạch Cương':'“Ta không tìm ai tuyên mình vô tội. Ta chỉ muốn biết một lời thề còn ý nghĩa gì khi thế sự đổi thay.”',
  'Diệm Linh':'“Đường linh mạch dưới đất đang chảy ngược... Ta phải tìm ra vì sao đại trận lại vứt bỏ từng ấy linh lực.”',
  'Tạ Vân Chi':'“Ta thấy ba ngã rẽ của cùng một biến cố. Nhưng nhìn thấy tương lai không cho ta quyền ra lệnh cho người khác.”'
 };
 return lines[p]||lines['Hàn Phong'];
}
const V12_PROLOGUE_SCENES={
 'Hàn Phong':{
  dialogue:[
   ['Lục Nương','Người dân Trấn Mộc Tê','“Khoan đã... vừa rồi tiếng chuông từ rừng Thanh Khâu vang lên phải không? Lạ thật, ta rót hai chén trà thế này... mà lại quên khuấy mình đang chờ ai về ăn tối rồi.”'],
   ['Tàn Thanh','Người Giữ Nghi Lễ','“Đừng ngạc nhiên, cậu kiếm tu trẻ. Thanh kiếm không gia huy bên hông cậu vừa rung lên theo tiếng Chuông Khai Mạch kìa... Ngươi đã từng trả vị trí đó lại một lần rồi.”'],
   ['Hàn Phong','Kiếm tu','“Ông vừa nói gì? Ta tìm lai lịch thanh kiếm này suốt nhiều năm nay—vừa chạm chuôi kiếm, trước mắt ta hiện ra bảy chiếc ghế sáng rực và một chỗ trống hoàn toàn.”'],
   ['Tàn Thanh','Người Giữ Nghi Lễ','“Vệt sáng ngoài bìa rừng Thanh Khâu đang mở đường đấy. Đi một mình vào trong, cậu sẽ tự thấy mình từng bỏ lại thứ gì.”']
  ],
  choices:[
   {id:'ask-past',label:'“Nếu ta từng làm vậy, ít nhất ta phải biết lý do.”',flag:'truth'},
   {id:'choose-self',label:'“Quá khứ không quyết định thanh kiếm sẽ chém về đâu.”',flag:'pact'},
   {id:'find-origin',label:'“Ta muốn tìm lại nguồn gốc của mình.”',flag:'records'}
  ]
 },
 'Liễu Nguyệt':{
  dialogue:[
   ['Người Trú Đông','Bệnh nhân mất ký ức','“Y cô nương... ta rõ ràng đang đợi một người rất quan trọng. Ngày nào ta cũng dọn sẵn hai chiếc bát, nhưng cứ nhắm mắt lại là chẳng tài nào nhớ ra khuôn mặt người ấy.”'],
   ['Liễu Nguyệt','Y tu','“Mạch tâm của ông rất êm, hoàn toàn không có dấu vết tổn thương thần thức... Ký ức này không bị bệnh làm mờ, mà như bị ai đó rút đi có chủ đích.”'],
   ['Tịch Lam','Sử quan trong chuông','“Nghe tiếng Chuông Khai Mạch vừa gióng từ rừng Thanh Khâu không, Liễu cô nương? Mỗi lần chuông đổ, lại có thêm người ngồi nhìn chiếc ghế trống mà chẳng hiểu vì sao mình buồn.”'],
   ['Liễu Nguyệt','Y tu','“Chiếc bình bên hông ta cũng vừa rung theo âm chuông... Ta phải vào Thanh Khâu tìm cho ra thứ đang hút lấy ký ức người sống.”']
  ],
  choices:[
   {id:'heal-memory',label:'“Ta sẽ tìm cách giúp ông nhớ lại.”',flag:'mercy'},
   {id:'comfort-patient',label:'“Nếu ký ức không thể trở về, ta sẽ giúp ông sống tiếp.”',flag:'pact'},
   {id:'study-erasure',label:'“Ta muốn biết thứ gì có thể lấy ký ức mà không tổn thương tâm trí.”',flag:'truth'}
  ]
 },
 'Thạch Cương':{
  dialogue:[
   ['Người Gác Trạm','Lính trẻ Trấn Nhạc','“Tiền bối Thạch Cương, ta tra hết sổ sách của cổng thành cũ rồi. Đội thủ thành năm ấy ghi rành rành mười hai người—có khi nào ngài nhớ nhầm sang mười ba không?”'],
   ['Thạch Cương','Thể tu','“Nhớ nhầm sao được! Đêm đóng cổng, có một người đứng ngay bên trái vai ta—ta chẳng cần tờ giấy nào làm chứng cho đồng đội mình!”'],
   ['Tịch Lam','Sử quan trong chuông','“Đừng trách cậu lính trẻ. Tiếng Chuông Khai Mạch ngoài rừng Thanh Khâu vừa ngân lên kìa—một cái tên một khi bị rút khỏi sử sách thì cả trấn đều tin nó chưa từng tồn tại.”'],
   ['Thạch Cương','Thể tu','“Nếu vệt sáng hướng về rừng Thanh Khâu dẫn tới kẻ đã xóa tên người thứ mười ba... ta đi một mình cũng phải đòi rõ ngọn ngành.”']
  ],
  choices:[
   {id:'find-thirteenth',label:'“Ta sẽ tìm ra người thứ mười ba.”',flag:'truth'},
   {id:'correct-record',label:'“Nếu hồ sơ sai, hãy sửa hồ sơ.”',flag:'records'},
   {id:'question-twelve',label:'“Ta muốn biết vì sao mọi người đều chấp nhận con số mười hai.”',flag:'pact'}
  ]
 },
 'Diệm Linh':{
  dialogue:[
   ['Thợ lò','Xưởng luyện linh khí','“Thôi đừng chỉnh nữa cô nương ơi! Lò luyện nào chạy hết một vòng chẳng xả bỏ nửa lượng linh lực—đó là giới hạn của trận pháp cổ rồi.”'],
   ['Diệm Linh','Hỏa tu','“Giới hạn cái gì chứ? Anh cúi xuống nền gạch mà xem—linh khí đâu có tan vào không khí, nó đang chảy ngược theo một đường mạch sáng rực thẳng về phía Thanh Khâu Cổ Lâm!”'],
   ['Cửu Đăng','Vọng âm từ lò lửa','“Con mắt tinh lắm, nha đầu. Tiếng Chuông Khai Mạch vừa vang lên rồi—nếu muốn biết dòng linh lực thất thoát kia bị hút đi nuôi thứ gì, cứ lần theo vệt sáng ngoài bìa rừng.”'],
   ['Diệm Linh','Hỏa tu','“Một đại trận lãng phí thế này chắc chắn có vấn đề. Ta tự đi đo từ đầu nguồn luôn!”']
  ],
  choices:[
   {id:'measure-loss',label:'“Ta sẽ đo chính xác lượng linh khí thất thoát.”',flag:'records'},
   {id:'trace-flow',label:'“Ta muốn lần theo đường mạch đang chảy ngược.”',flag:'truth'},
   {id:'reject-limit',label:'“Giới hạn không có nghĩa là không thể cải tiến.”',flag:'pact'}
  ]
 },
 'Tạ Vân Chi':{
  dialogue:[
   ['Tịch Lam','Sử quan trong chuông','“Thiên Đồ trên tay cô vừa tự tách thành ba nét mực khác nhau đấy, Vân Chi. Tiếng Chuông Khai Mạch ở Thanh Khâu đã mở chu kỳ mới rồi.”'],
   ['Tạ Vân Chi','Trận sư','“Một nhánh có người chết; một nhánh người ấy sống nhưng cả thành trì biến mất; nhánh thứ ba không ai chết nhưng tất cả đều quên họ từng tồn tại...”'],
   ['Tịch Lam','Sử quan trong chuông','“Ba kết quả cùng đứng trước mặt, vậy người cầm Thiên Đồ định chọn nhánh nào cho thiên hạ?”'],
   ['Tạ Vân Chi','Trận sư','“Nhìn thấy một kết quả không cho ta quyền ép người khác sống theo nó. Ta sẽ vào Thanh Khâu xem ai đang đứng sau tấm bản đồ này.”']
  ],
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
  ...scene.dialogue.map(d=>v12Say(d[0],d[1],d[2])),
  v12Hint('Hành trình khởi đầu với một mình '+v.protagonist+' tại Thanh Khâu Cổ Lâm. Bốn đồng hành khác sẽ gặp và kết giao dần qua từng vùng đất.')
 ];
 S.v9.pending={type:'v12-prologue'};v9SaveHub();
 openPanel('HỒI I · TIẾNG CHUÔNG KHAI MẠCH',lines,scene.choices.map(choice=>({l:choice.label,f:()=>{
  v.prologue_choice=choice.id;v12SetFlag(choice.flag);
  v12Record(v.protagonist+' · Mở đầu: '+choice.label);
  S.v9.pending=null;closePanel();v9SaveHub();
 }})));
}
function v12ChapterIntro(){
 const chIdx=S.v9.chapter,ch=V12_CHAPTERS[chIdx];
 const script=V12_CHAPTER_INTROS[chIdx]||[
  ['Tịch Lam','Sử quan trong chuông','“Ta vừa bước vào '+ch.place+'. Hãy dò hỏi nhân chứng quanh đây trước khi đối diện thủ lĩnh vùng này.”'],
  ['$LEAD',v12RoleOf(v12State()?.protagonist),'“Được, cứ tiến sâu vào trong thôi.”']
 ];
 S.v9.pending={type:'v12-chapter-intro'};v9SaveHub();
 openPanel(ch.name,[...script.map(d=>v12Say(d[0],d[1],d[2])),v12Hint('Khu vực: '+ch.place)],[{l:'Tiếp tục đến '+ch.place,f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}]);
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
   v12Say('Tịch Lam','Sử quan trong chuông','“Chậm mất một bước rồi... Mảnh thứ năm vừa động, Tầng Lõi liền tự mở cơ chế bù hụt! Ngoài kia có mấy tòa thành vừa trắng xóa khỏi bản đồ!”'),
   v12Say('Lục Nương','Tiếng vọng từ xa','“Ai đó... làm ơn nhắc ta xem chiếc bát thứ hai trên bàn này là bày cho ai thế...”'),
   v12Say('$LEAD',v12RoleOf(v12State()?.protagonist),'“Phải lấy mảnh thứ sáu ở Cửu Thiên Lôi Trì mới mở được cửa Tầng Lõi. Ta không để nó tự vận hành thêm nữa.”'),
   v12Hint('Biến cố Vạn Giới Tịch Danh đã kích hoạt. Cần mảnh thứ 6 để mở đường can thiệp Tầng Lõi.')
  ],[{l:'Ghi nhận biến cố và tiếp tục',f:()=>{v12Record('Chứng kiến Vạn Giới Tịch Danh sau mảnh thứ năm.');S.v9.pending=null;closePanel();v9SaveHub();}}]);
 }else if(chapter===5){
  v12CoreReveal();
 }else if(chapter===6){
  S.v9.pending={type:'v12-final-fragment'};v9SaveHub();
  openPanel('MẢNH THIÊN DANH THỨ BẢY',[
   v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Bảy chữ ký đã tề tựu. Cánh cửa Tầng Lõi mở rộng trước mặt ngươi rồi—nhưng hãy nhớ, quyền can thiệp không biến ngươi thành chủ nhân của Ô Trống.”'),
   v12Say('Thiên Khắc','Ý Chí Cân Bằng','“Đại trận cũ đang rò rỉ tới giới hạn cuối. Đến lượt ngươi quyết định số phận của thế giới này.”')
  ],[{l:'Đối diện kết cục của Thiên Danh',f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}]);
 }else{
  closePanel();v9SaveHub();
 }
}
function v12RightRetry(){
 const v=v12State(),lead=v.protagonist;
 const nodes=lead==='Hàn Phong'
  ?[
   v12Say('Tàn Thanh','Người Giữ Nghi Lễ','“Trận với Tàn Danh xong rồi, mà vết sáng của Ô Trống vẫn chưa chịu tắt. Năm xưa cậu từng tự tay buông nó ra...”'),
   v12Say('Hàn Phong','Kiếm tu','“Lần trước ta không còn nhớ mình nghĩ gì. Lần này nếu cầm lấy Dấu Tạm Quyền, quyết định phải thuộc về chính ta—không phải của đại trận.”'),
   v12Hint('Nhận Dấu Tạm Quyền cho phép nhìn thấy lịch sử bị xóa và can thiệp quy luật, không đồng nghĩa sở hữu Ô Trống.')
  ]
  :[
   v12Say('Tàn Thanh','Người Giữ Nghi Lễ','“Dấu Tạm Quyền ngươi tạm hoãn lúc nãy lại sáng lên rồi. Ô Trống không ép ai cả—nhưng sau trận Tàn Danh, nó trao lại quyền chọn đúng một lần nữa.”'),
   v12Say('$LEAD',v12RoleOf(lead),'“Nếu nhận lấy nó, ta chỉ dùng để nhìn rõ phần lịch sử bị che giấu, chứ không để đại trận sai khiến.”'),
   v12Hint('Nhận Dấu Tạm Quyền cho phép can thiệp quy luật bị khóa, không trao quyền sở hữu Ô Trống.')
  ];
 S.v9.pending={type:'v12-right-retry'};v9SaveHub();
 openPanel('Ô TRỐNG · QUYỀN ĐƯỢC CHỌN LẦN HAI',nodes,[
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
function v12HasTrustedAlly(v){
 if(!v?.companion_trust)return false;
 return Object.entries(v.companion_trust).some(([target,n])=>{
  if(target===v.protagonist)return false;
  return Number(n)>=1;
 });
}
function v12CoreReveal(){
 const v=v12State();v.core_revealed=true;
 S.v9.pending={type:'v12-core'};v9SaveHub();
 const record=v.founder_archive;
 const ally=v12HasTrustedAlly(v);
 const canReverse=record&&ally&&v.absorbed.length>0&&!v.reverse_name_attempted;
 const nodes=[
  v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Đừng ngạc nhiên khi thấy ta hòa vào vách phù trận này. Ta tự giam mình tại Tầng Lõi suốt mấy trăm năm chỉ để ngăn Thiên Khắc chạm vào Ô Trống.”'),
  v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Giờ ngươi đã mang đủ sáu mảnh tới đây và biết hết sự thật... Ta chỉ hỏi một câu: ngươi còn muốn tiếp tục đi con đường này không?”'),
  v12Say('$LEAD',v12RoleOf(v.protagonist),'“Nếu ta đã đi tới tận Tầng Lõi, ta không quay lưng đâu. Ông hãy nói về cấu trúc tám vị trí và Nghi Thức Phản Danh đi.”'),
  v12Hint('Nghi Thức Phản Danh cần hồ sơ gốc ở Vạn Cốt, đồng đội tin cậy và ít nhất 1 mảnh đã hấp thụ (chỉ làm được 1 lần).'+(v.absorbed.length>=4?' Đã hấp thụ từ 4 mảnh trở lên: không thể phục hồi hoàn toàn quyền tự quyết.':'')),
 ];
 const buttons=[{l:'Hỏi Tạ Huyền về cấu trúc tám vị trí',f:()=>{v12Record('Đối thoại với Tạ Huyền về bảy quy luật và Ô Trống.');S.v9.pending=null;closePanel();v9SaveHub();}}];
 if(canReverse)buttons.unshift({l:'Thực hiện Nghi Thức Phản Danh',f:v12OpenReverseName});
 else buttons.push({l:'Chưa đủ điều kiện Phản Danh',d:true,f:()=>{}});
 openPanel('TẦNG LÕI · TẠ HUYỀN',nodes,buttons);
}
function v12OpenReverseName(){
 const v=v12State();
 const hasAlly=v12HasTrustedAlly(v);
 if(v.reverse_name_attempted||!v.founder_archive||!hasAlly||!v.absorbed.length){
  const reasons=[];
  if(v.reverse_name_attempted)reasons.push('Nghi Thức Phản Danh chỉ làm được một lần duy nhất.');
  if(!v.founder_archive)reasons.push('Chưa phục hồi hồ sơ gốc bảy người sáng lập tại Vạn Cốt Hoang Nguyên.');
  if(!hasAlly)reasons.push('Cần ít nhất một đồng đội tin cậy (khác nhân vật chính) hiểu rõ cái giá.');
  if(!v.absorbed.length)reasons.push('Ngươi chưa hấp thụ mảnh Thiên Danh nào để tự nguyện trả lại.');
  openPanel('CHƯA ĐỦ ĐIỀU KIỆN PHẢN DANH',[
   v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Chưa thể khởi động Nghi Thức Phản Danh lúc này được. '+reasons.join(' ')+'”')
  ],[
   {l:'Quay lại Tầng Lõi',f:v12CoreReveal},
   {l:'Rời Tầng Lõi để điều tra',f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}
  ]);
  return;
 }
 const nodes=[
  v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Hãy chọn một mảnh Thiên Danh ngươi từng hấp thụ. Nghi thức sẽ rút sạch kỹ năng lẫn căn cơ của mảnh ấy—đổi lại, một mảnh ký ức bị lẫn sẽ được trả về đúng chỗ.”'),
  v12Hint('Tự nguyện từ bỏ toàn bộ kỹ năng & chỉ số của 1 mảnh đã hấp thụ để chuộc lại nó.')
 ];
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
  v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi',v.autonomy_impaired
   ?'“Kỹ năng '+skill+' đã rời khỏi ngươi. Ký ức trở lại rồi—nhưng ngươi đã hấp thụ quá nhiều mảnh, dấu vết đại trận vẫn còn ăn sâu trong ý thức.”'
   :'“Kỹ năng '+skill+' đã được trả lại cho mảnh Thiên Danh. Những tạp niệm bị lẫn bắt đầu tách ra... Đó không phải phép xóa hậu quả, mà là một cái giá ngươi tự gánh.”'),
  v12Say('$LEAD',v12RoleOf(v.protagonist),'“Mất đi sức mạnh đó cũng không sao. Ít nhất đầu óc ta bây giờ thật sự là của chính mình.”')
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
 const nodes=lead==='Hàn Phong'
  ?[
   v12Say('Tàn Thanh','Người Giữ Nghi Lễ','“Khoan đã, Hàn Phong! Ô Trống đang mở ngay trước mắt cậu—vết ấn năm xưa cậu từ bỏ vẫn còn hằn trong đó.”'),
   v12Say('Hàn Phong','Kiếm tu','“Năm đó ta đánh đổi cả ký ức gia tộc để buông nó ra... Lần này, dấu vết cũ không có quyền quyết định thay ta.”'),
   v12Say('Tàn Thanh','Người Giữ Nghi Lễ','“Nhớ lấy: nó chỉ tìm người nhận ra khoảng trống mà không lấp bừa thứ khác vào. Nhận Dấu Tạm Quyền, tạm hoãn, hay đặt tên mình lên đó?”'),
   v12Hint('Giữ chỗ chỉ mở quyền nhìn thấy lịch sử bị xóa và can thiệp, không trao quyền sở hữu đại trận.')
  ]
  :[
   v12Say('Tàn Thanh','Người Giữ Nghi Lễ','“Kỳ lạ thật... Ô Trống không gọi kẻ mạnh nhất, mà đang hướng thẳng về phía '+lead+'. Kể cả dấu vết cũ của Hàn Phong cũng lùi sang một bên.”'),
   v12Say('$LEAD',v12RoleOf(lead),'“Giữ chỗ trong khoảng trống này có nghĩa là phải nghe lệnh đại trận sao?”'),
   v12Say('Tàn Thanh','Người Giữ Nghi Lễ','“Không. Nó chỉ cho ngươi quyền nhìn thấy phần lịch sử bị xóa và can thiệp vào bảy quy luật. Ngươi định nhận Dấu Tạm Quyền hay tạm hoãn?”'),
   v12Hint('Giữ chỗ chỉ cho phép can thiệp, không trao quyền sở hữu đại trận.')
  ];
 S.v9.pending={type:'v12-right-trial'};v9SaveHub();
 openPanel('THỬ NGHIỆM Ô TRỐNG',nodes,[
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
 const nodes=[];
 if(chapter===0){
  const ch0Lead={
   'Hàn Phong':[['Tàn Danh','Thực thể bị xóa tên','“Ngươi đã từng từ bỏ một lần rồi... Vì sao còn vác kiếm quay lại đây?”'],['Hàn Phong','Kiếm tu','“Ta không nhớ mình từng bỏ lại thứ gì. Nhưng ta không cần biết gia tộc mình là ai mới biết mình đang bảo vệ điều gì.”']],
   'Liễu Nguyệt':[['Liễu Nguyệt','Y tu','“Ngươi không phải bệnh nhân... cũng không phải người đã khuất.”'],['Tàn Danh','Thực thể bị xóa tên','“Vậy ngươi định dùng chiếc bình kia cứu thứ gì?”'],['Liễu Nguyệt','Y tu','“Ta chỉ không chịu giả vờ rằng những người bị xóa chưa từng tồn tại.”']],
   'Thạch Cương':[['Tàn Danh','Thực thể bị xóa tên','“Ngươi vẫn ôm khư khư lời thề với những kẻ không còn tên trên đời sao?”'],['Thạch Cương','Thể tu','“Lời thề của ta khắc trong lòng, không cần tờ sổ nào chứng giám.”']],
   'Diệm Linh':[['Diệm Linh','Hỏa tu','“Thứ sinh ra ngươi đâu phải linh khí tự nhiên—đó là dòng năng lượng rò rỉ từ đại trận!”'],['Tàn Danh','Thực thể bị xóa tên','“Ngươi nhìn ra dòng chảy, nhưng có hiểu thứ bị hút đi là gì không?”'],['Diệm Linh','Hỏa tu','“Chính vì chưa hiểu hết nên ta mới đi tìm tận gốc.”']],
   'Tạ Vân Chi':[['Tạ Vân Chi','Trận sư','“Trên Thiên Đồ, ta từng thấy ngươi xuất hiện trong cả ba kết cục khác nhau.”'],['Tàn Danh','Thực thể bị xóa tên','“Thế chẳng phải ngươi biết kết cục nào sẽ xảy ra rồi sao?”'],['Tạ Vân Chi','Trận sư','“Ta chỉ biết có những chuyện không nên bị viết sẵn trước khi người ta kịp chọn.”']]
  };
  (ch0Lead[v.protagonist]||ch0Lead['Hàn Phong']).forEach(d=>nodes.push(v12Say(d[0],d[1],d[2])));
 }
 (V12_CLIMAX_DIALOGUES[chapter]||[]).forEach(d=>nodes.push(v12Say(d[0],d[1],d[2])));
 nodes.push(v12Hint('Hấp thụ: nhận kỹ năng '+V12_FRAGMENT_INFO[chapter].skill+' & tăng căn cơ · Khôi phục: mở manh mối & vật liệu · Phong ấn: giữ nguyên trạng thái.'));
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
  // Sau khi đã đọc đủ 3 manh mối chính truyện của hồi hiện tại,
  // các điểm Dị Tượng ('E') còn lại trở thành sự kiện / Mê Trận Ký Tự roguelike.
  S.marks[y][x]=null;
  if(typeof v9Visit==='function')v9Visit('archive');
  if(typeof openAnomaly==='function')openAnomaly(false);
  else if(typeof v9SaveHub==='function'&&!C)v9SaveHub();
  return;
 }
 const entry=entries[index],key=chapter+':'+index;
 const scene=[];
 if(Array.isArray(entry.dialogue)&&entry.dialogue.length){
  entry.dialogue.forEach(d=>scene.push(v12Say(d[0],d[1],d[2])));
 }else{
  scene.push(v12Say('$LEAD',v12RoleOf(v.protagonist),entry.text));
 }
 const meta=entry;
 const leadQuest=entry.choices.find(c=>c.quest===v.protagonist);
 if(leadQuest){
  const lines={
   'Hàn Phong':'“Ta đã tự từ bỏ một lần rồi. Lần này ta sẽ tự quyết định—không phải vì dấu vết cũ, cũng chẳng vì ai bảo ta nên làm gì.”',
   'Liễu Nguyệt':'“Ta không thể gọi một người trở về bằng cách cướp mất tên của hàng nghìn người khác.”',
   'Thạch Cương':'“Một lời thề chỉ có ý nghĩa khi người nói được quyền giữ nó—hoặc tự tay rời khỏi nó.”',
   'Diệm Linh':'“Giới hạn không có nghĩa là không thể sửa. Ta sẽ chịu trách nhiệm tới cùng cho công thức mình viết ra.”',
   'Tạ Vân Chi':'“Nhìn thấy một kết quả không có nghĩa ta có quyền bắt người khác sống theo nó.”'
  };
  scene.push(v12Say(leadQuest.quest,v12RoleOf(leadQuest.quest),lines[leadQuest.quest]));
 }
 scene.push(v12Hint('Lựa chọn sẽ được ghi vào Biên Niên và ảnh hưởng trực tiếp tới tuyến đồng hành.'));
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
  v12Say('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Thiên Khắc đã hạ kiếm, nhưng bảy quy luật vẫn đang rạn từng nhịp. Ô Trống ngay trước mặt—chúng ta không còn đường lùi nữa.”'),
  v12Say('Thiên Khắc','Ý Chí Cân Bằng','“Hoặc ngươi cầm lấy Ô Trống giữ ổn định bằng cái giá cũ, hoặc đập nát đại trận chịu loạn lưu... Nếu ngươi thật sự tìm ra con đường thứ ba, hãy chứng minh ngay bây giờ.”'),
  v12Say('$LEAD',v12RoleOf(v.protagonist),'“Lựa chọn cuối cùng này không chỉ của riêng ta—nó mang theo lời hứa với từng người đã đi cùng ta tới đây.”'),
  v12Hint(choices.map(e=>e.name+': '+e.desc).join(' | ')+(!v12CanHumanEnding(v)?' · (Nhân Gian Tự Đạo cần đủ 7 mảnh, hồ sơ gốc Vạn Cốt, Linh Hỏa Tân Nguyên và 5 tuyến đồng hành tương ứng.)':''))
 ];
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
 const findClosest=allowed=>{
  let pick=null,dist=Infinity;
  for(let y=0;y<(S.marks||[]).length;y++)for(let x=0;x<(S.marks[y]||[]).length;x++){
   const mk=S.marks[y][x];
   if(!allowed.includes(mk)||S.seen?.[y]?.[x])continue;
   const d=Math.abs(x-S.p.x)+Math.abs(y-S.p.y);
   if(d<dist){dist=d;pick={x,y,mk};}
  }
  return pick;
 };
 target=findClosest(['E'])||findClosest(['Q','R','U','V','Y']);
 if(!target){msg('Truy Danh không tìm thấy dấu tích bị che giấu ở tầng này.');return;}
 v.traceFloorUses[S.floor]=true;
 S.seen[target.y][target.x]=1;
 msg('Truy Danh vang lên · phát hiện một điểm ký ức / dấu tích bị che giấu trên bản đồ.');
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
 return v12PendingBase();
};
const v12TileBase=tile;
tile=function(k,x,y){
 if(k==='E'){v12Story(x,y);return;}
 return v12TileBase(k,x,y);
};
v10Story=function(x,y){v12Story(x,y);};
v10Climax=function(){v12Climax();};
v9OpenEnding=v12OpenEnding;
v9FinishRun=v12FinishRun;
V9Core.availableEndings=v12AvailableEndings;
V9Core.endings=V12_V9_ENDINGS;
V9Core.chapters=V12_CHAPTERS.map(c=>({...c,entries:c.entries.map(e=>[e.title,e.text,e.choices[0].flag,e.choices[0].label,e.choices[1].flag,e.choices[1].label])}));

// Roster rules follow story.md and progressive-party.js:
// one selected protagonist starts the journey; the other four join later.
function v12SelectedStartIndex(){
 const selected=Array.from(openingRoster||[])[0];
 if(Number.isInteger(selected)&&HEROES[selected])return selected;
 const byName=HEROES.findIndex(hero=>hero.n===V12_PROTAGONIST);
 return byName>=0?byName:0;
}
V12_PROTAGONIST=HEROES[v12SelectedStartIndex()]?.n||'Hàn Phong';
START_HERO_INDICES=[v12SelectedStartIndex()];
newParty=function(){return [makeHero(v12SelectedStartIndex())].filter(Boolean);};

// Recruit in the repository's canonical character order, with a gradual
// floor gate. A character already selected as protagonist is skipped.
v11Candidate=function(){
 if(!S)return -1;
 const order=['Hàn Phong','Liễu Nguyệt','Diệm Linh','Thạch Cương','Tạ Vân Chi'];
 const owned=new Set([...(S.party||[]),...(S.reserve||[])].map(hero=>hero?.heroId||hero?.n).filter(Boolean));
 const count=owned.size;
 if(count>=5)return -1;
 const gates=[0,2,4,6,8];
 if(S.floor<(gates[count]??8))return -1;
 for(const name of order){
  if(owned.has(name))continue;
  const index=HEROES.findIndex(hero=>hero.n===name);
  if(index>=0)return index;
 }
 return -1;
};
v11Owned=function(){
 return new Set([...(S?.party||[]),...(S?.reserve||[])].map(hero=>hero?.heroId||hero?.n).filter(Boolean));
};

// Keep the opening selection screen, but only allow one protagonist.
renderOpeningScreen=function(){
 const host=$('start-heroes');if(!host)return;host.replaceChildren();
 HEROES.forEach((hero,index)=>{
  const selected=openingRoster.has(index),button=document.createElement('button');
  button.type='button';button.className='start-hero'+(selected?' selected':'');
  button.setAttribute('aria-pressed',String(selected));
  button.innerHTML='<span class="start-hero-mark">'+(selected?'★':'○')+'</span><span class="start-portrait"><img src="'+SPRU['h'+index]+'" alt="'+hero.n+'"></span><span class="start-hero-copy"><b class="start-hero-name">'+hero.n+'</b><small class="start-hero-role">'+hero.r+'</small><span class="start-hero-path">'+hero.path+'</span><span class="start-hero-style">'+hero.style+'</span><span class="start-hero-stats"><i>HP '+hero.hp+'</i><i>CÔNG '+hero.atk+'</i><i>THỦ '+hero.def+'</i><i>TỐC '+hero.spd+'</i></span></span>';
  button.onclick=()=>{
   openingRoster=new Set([index]);
   $('start-notice').textContent=hero.n+' là nhân vật chính duy nhất lúc khởi hành. Bốn người còn lại sẽ được gặp và kết giao trong các hồi sau.';
   renderOpeningScreen();
  };
  host.appendChild(button);
 });
 $('start-count').textContent=openingRoster.size+'/1';
 $('start-begin').disabled=openingRoster.size!==1;
 $('start-begin').setAttribute('aria-disabled',String(openingRoster.size!==1));
 const instruction=$('start-pick-title');if(instruction)instruction.textContent='Chọn nhân vật chính';
 const note=$('start-notice');
 if(note&&!note.textContent)note.textContent=(v9GetSave()?'⚠ Khởi hành mới sẽ ghi đè bản lưu cũ. ':'')+'Bắt đầu với một nhân vật. Bốn người còn lại sẽ xuất hiện ở những vùng đất khác nhau và chỉ gia nhập sau câu chuyện riêng.';
};
beginChosenRun=function(){
 if(openingRoster.size!==1)return;
 const index=v12SelectedStartIndex(),lead=HEROES[index].n;
 V12_PROTAGONIST=lead;START_HERO_INDICES=[index];C=null;
 $('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;$('start-screen').hidden=true;
 document.getElementById('hhl-talk-overlay')?.remove();
 document.body.classList.add('game-started');
 newGame(lead+' bắt đầu hành trình một mình tại Thanh Khâu Cổ Lâm. Bốn người còn lại chưa gia nhập; họ có những câu chuyện riêng ở các vùng đất phía trước.');
 S.v12=v12InitialState(lead);
 S.v12.party_mode='story_recruitment';
 S.v12.recruited={[lead]:true};
 S.v12.recruitment=Object.fromEntries(HEROES.map(hero=>[hero.n,hero.n===lead?4:0]));
 S.party=[makeHero(index)];S.reserve=[];
 S.recruited={[lead]:true};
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
 const g=d.game;
 const previous=[...(Array.isArray(g.party)?g.party:[]),...(Array.isArray(g.reserve)?g.reserve:[])];
 const byName=new Map();
 for(const hero of previous){
  const name=hero?.heroId||hero?.n;
  if(name)byName.set(name,hero);
 }
 const inferredIndex=Array.isArray(d.heroIndices)?d.heroIndices[0]:0;
 const protagonist=g.v12?.protagonist||d.protagonist||HEROES[inferredIndex]?.n||previous[0]?.n||'Hàn Phong';
 g.v12??=v12InitialState(protagonist);
 g.v12.protagonist=protagonist;
 g.v12.party_mode='story_recruitment';
 const previousNames=new Set(previous.map(hero=>hero?.heroId||hero?.n).filter(Boolean));
 const recorded=g.v12.recruited&&typeof g.v12.recruited==='object'?g.v12.recruited:{};
 const phases=g.v12.recruitment&&typeof g.v12.recruitment==='object'?g.v12.recruitment:{};
 const verifiedRecruits={ [protagonist]:true };

 // A companion counts as genuinely recruited only when the save records the
 // final invitation stage AND that character actually exists in the saved run.
 // This filters out the old V16 build which silently inserted all five heroes.
 for(const hero of HEROES){
  if(hero.n===protagonist)continue;
  const invited=recorded[hero.n]===true&&Number(phases[hero.n])>=4;
  if(invited&&previousNames.has(hero.n))verifiedRecruits[hero.n]=true;
 }
 g.v12.recruited=verifiedRecruits;
 g.v12.recruitment=Object.fromEntries(HEROES.map(hero=>[
  hero.n,hero.n===protagonist?4:(verifiedRecruits[hero.n]?4:Math.max(0,Math.min(3,Number(phases[hero.n])||0)))
 ]));
 const names=HEROES.filter(hero=>verifiedRecruits[hero.n]).map(hero=>hero.n);
 if(!names.includes(protagonist))names.unshift(protagonist);
 const averageLevel=Math.max(1,Math.round((previous.reduce((sum,hero)=>sum+(Number(hero?.lv)||1),0)||1)/Math.max(1,previous.length)));
 g.party=names.map(name=>{
  const index=HEROES.findIndex(hero=>hero.n===name);
  if(index<0)return null;
  const hero=byName.get(name)||makeHero(index,averageLevel);
  hero.heroId=name;hero.hero=true;hero.spr='h'+index;
  hero.base??={hp:HEROES[index].hp,atk:HEROES[index].atk,def:HEROES[index].def,spd:HEROES[index].spd};
  hero.eq??={w:null,a:null,f:null};hero.cult??={};
  recalc(hero);
  if(!Number.isFinite(hero.cur))hero.cur=hero.max;
  else hero.cur=Math.min(hero.cur,hero.max);
  return hero;
 }).filter(Boolean);
 g.reserve=[];
 g.recruited=Object.fromEntries(names.map(name=>[name,true]));
 d.heroIndices=names.map(name=>HEROES.findIndex(hero=>hero.n===name)).filter(index=>index>=0);
 return d;
}
const v12ContinueBase=v9Continue;
v9Continue=function(){
 let d=v9GetSave();if(!d)return;
 d=v12NormalizeSavedRun(d);
 V12_PROTAGONIST=d.game.v12.protagonist||'Hàn Phong';
 START_HERO_INDICES=[...(d.heroIndices||[])];
 v9Store(V9_SAVE,d);
 v12ContinueBase();
 if(S){
  S.v12.protagonist=V12_PROTAGONIST;
  if(!C){START_HERO_INDICES=S.party.map(hero=>HEROES.findIndex(item=>item.n===(hero.heroId||hero.n))).filter(index=>index>=0);v12Hud();v9SaveHub();}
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
if($('start-count'))$('start-count').textContent='1/1';
if($('start-notice'))$('start-notice').textContent='Chọn một nhân vật chính. Bốn người còn lại sẽ gia nhập dần qua những câu chuyện riêng.';
v12Hud();
renderOpeningScreen();

/* V16 gameplay extension is intentionally booted after every existing page script.
   This keeps V12 core definitions available first and lets V15/UI wrappers install
   before V16 wraps the final tile, glyph, paint and ending hooks. */
(()=>{
  const bootV16=()=>{
    /* Hồng Hoang Lộ V16 — playable narrative integration.
       Adds persistent founder legacies, Kỷ Trầm encounters, Ninh Chiêu investigation,
       voluntary Ô Trống candidacy, map marker Y and conditional epilogues.
       Existing V12/V15 progression and the three base endings are preserved. */
    (()=>{
      if(window.__HHL_THIEN_DANH_V16)return;
      window.__HHL_THIEN_DANH_V16=true;
      const HEROES=(window.HHL_CONFIG?.HERO_NAMES?[...window.HHL_CONFIG.HERO_NAMES]:['Hàn Phong','Liễu Nguyệt','Thạch Cương','Diệm Linh','Tạ Vân Chi']);
      const ZONES=(window.HHL_CONFIG?.ZONES?[...window.HHL_CONFIG.ZONES]:['Thanh Khâu Cổ Lâm','Hàn Uyên Băng Cốc','Xích Viêm Hỏa Vực','Vạn Cốt Hoang Nguyên','U Minh Huyết Hải','Cửu Thiên Lôi Trì','Táng Tiên Cấm Địa']);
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
      function isMemoryUnlocked(st){return LEGACIES.slice(0,6).filter(x=>!!st?.legacies?.[x.id]).length>=4;}
      function inEndingFlow(){return S?.v9?.pending?.type==='v12-ending';}
      function closeV16Sub(){if(inEndingFlow()){openBoard();return;}closePanel();}
      function closeV16Board(){if(inEndingFlow()){v12OpenEnding();return;}closePanel();}
      function hasHero(name){return name===S?.v12?.protagonist||(S?.party||[]).some(h=>(h.heroId||h.n)===name);}
      function node(speaker,role,line){const lead=S?.v12?.protagonist||'Hàn Phong';const sp=speaker==='Nhân vật chính'?lead:(speaker||'Tịch Lam');const box=document.createElement('section');box.className='v15-dialogue-line v16-dialogue-line';box.append(P_('b',sp),P_('small',role||'Đối thoại'),P_('p',line||''));return box;}
      function v16Hint(text){const p=P_('p',text||'','sm');p.dataset.vnHint='1';return p;}
      function nodesFrom(lines){return(lines||[]).filter(x=>!HEROES.includes(x[0])||hasHero(x[0])).map(x=>node(x[0],x[1],x[2]));}
      function save(){try{if(typeof v9SaveHub==='function'&&S?.v9&&!C)v9SaveHub();}catch(e){console.warn('[V16] save',e);}try{if(typeof v12SaveProgress==='function'&&S?.v9&&!C)v12SaveProgress();}catch(e){console.warn('[V16] progress save',e);}renderHUD();}
      function record(line){try{if(S?.v9&&typeof V9Core!=='undefined'&&V9Core.record)V9Core.record(S.v9,'V16 · '+line);}catch(e){}try{if(typeof msg==='function')msg('Biên Niên V16 · '+line);}catch(e){}}
      function openResult(title,lines){openPanel(title,nodesFrom(lines),[{l:inEndingFlow()?'Quay lại Biên Niên V16':'Tiếp tục',f:closeV16Sub}]);}
      function completeLegacy(item,choice){
        const st=state();if(!st||st.legacies[item.id])return;st.legacies[item.id]={choice:choice.id,chapter:currentChapter(),floor:S.floor||0};
        record('Đã ghi nhận di sản '+item.founder+' · '+item.name+' · '+choice.label+'.');save();
        openPanel('DI SẢN ĐÃ ĐƯỢC GHI NHẬN',[node('Tịch Lam','Sử quan trong chuông','“Một di sản không phải đáp án. Nó là bằng chứng để người đời sau tiếp tục chất vấn.”'),v16Hint(choice.result)],[{l:inEndingFlow()?'Quay lại Biên Niên V16':'Tiếp tục',f:closeV16Sub}]);
      }
      function openLegacy(id){
        const st=state(),item=LEGACIES.find(x=>x.id===id);if(!st||!item||item.chapter>currentChapter()||st.legacies[id])return;
        if(item.id==='thien_khac'&&!isMemoryUnlocked(st))return;
        openPanel(item.name,[...nodesFrom(item.lines),v16Hint(item.founder+' · '+item.place)],item.choices.map(c=>({l:c.label,f:()=>completeLegacy(item,c)})).concat([{l:'Chưa quyết định',f:closeV16Sub}]));
      }
      function openLegacyList(){
        const st=state(),ch=currentChapter(),memoryUnlocked=isMemoryUnlocked(st);
        const ready=LEGACIES.filter(x=>x.chapter<=ch&&!st.legacies[x.id]&&(x.id!=='thien_khac'||memoryUnlocked)),done=Object.keys(st.legacies).length;
        const nodes=[P_('p','BẢY DI SẢN · '+done+'/7 ĐÃ KHÁM PHÁ','sm'),P_('p','Mỗi di sản giữ lại một phần triết lý của người sáng lập. Không lựa chọn nào xóa được cái giá của hệ thống cũ.','item')];
        if(ch===6&&!memoryUnlocked&&!st.legacies.thien_khac)nodes.push(P_('p','Ký Ức Đầu Tiên của Thiên Khắc cần ít nhất 4/6 di sản của sáu người sáng lập còn lại để mở khóa.','sm'));
        ready.forEach(x=>nodes.push(P_('p','◇ Hồi '+(x.chapter+1)+' · '+x.founder+' · '+x.name,'sm')));if(!ready.length)nodes.push(P_('p','Không còn di sản phụ đang chờ trong các hồi đã mở.','sm'));
        const buttons=ready.map(x=>({l:'Khám phá · '+x.name,f:()=>openLegacy(x.id)}));buttons.push({l:'Quay lại Biên Niên V16',f:openBoard});openPanel('DI SẢN BẢY NGƯỜI SÁNG LẬP',nodes,buttons);
      }
      function completeKy(chapter,choice){
        const st=state();if(!st||st.kytram[chapter])return;st.kytram[chapter]={choice:choice.id,effect:choice.effect};
        if(choice.effect==='truth')st.kytramStats.truth++;if(choice.effect==='caution')st.kytramStats.caution++;if(choice.effect==='consent')st.kytramStats.consent++;
        if(choice.effect==='oversight')st.kytram.oversight=true;if(choice.effect==='no-oversight')st.kytram.oversight=false;
        record('Đối thoại Kỷ Trầm · Hồi '+(chapter+1)+' · '+choice.label+'.');save();
        openPanel('KỶ TRẦM · QUYẾT ĐỊNH ĐÃ GHI',[node('Kỷ Trầm','Chấp Danh Sứ','“Ta đã ghi nhớ câu trả lời hôm nay. Mong rằng đến cuối đường, các vị vẫn chịu trách nhiệm với nó.”'),v16Hint(choice.result)],[{l:inEndingFlow()?'Quay lại Biên Niên V16':'Tiếp tục',f:closeV16Sub}]);
      }
      function openKyScene(chapter){
        const st=state(),scene=KY_SCENES[chapter];if(!st||!scene||chapter>currentChapter()||st.kytram[chapter])return;
        if(chapter===6){const missing=[0,1,2,3,4,5].filter(i=>!st.kytram[i]);if(missing.length){openPanel('KỶ TRẦM · CHƯA ĐỦ LỜI CHỨNG',[node('Kỷ Trầm','Chấp Danh Sứ','“Ta chưa thể bàn chuyện giám sát cuối cùng khi các vị chưa đi hết sáu hồi trước. Hãy quay lại sau khi đã nghe đủ lời chứng.”'),v16Hint('Còn thiếu đối thoại Kỷ Trầm ở: '+missing.map(i=>'Hồi '+(i+1)).join(', '))],[{l:'Quay lại',f:openKyList}]);return;}}
        openPanel(scene.title,[...nodesFrom(scene.lines),v16Hint('Đối thoại cùng Kỷ Trầm · Hồi '+(chapter+1))],scene.choices.map(c=>({l:c.label,f:()=>completeKy(chapter,c)})).concat([{l:'Rời cuộc trò chuyện',f:closeV16Sub}]));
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
        save();openPanel('DẤU VẾT ĐÃ ĐƯỢC LƯU',[node('Tịch Lam','Sử quan trong chuông','“Một dấu vết không tự nói ra tên người. Nhưng khi đặt cạnh những dấu vết khác, nó sẽ trở thành lời chứng.”'),v16Hint(clue.title+' đã ghi nhận · Tiến độ Ninh Chiêu: '+st.ninhChieu.clues.length+'/5')],[{l:inEndingFlow()?'Quay lại Biên Niên V16':'Tiếp tục',f:closeV16Sub}]);
      }
      function openNinhWitness(clue){
        const lines=[['Người giữ quán','Nhân chứng thay thế','“Ta không còn nhớ người ấy, nhưng thói quen vẫn còn. Có thể tìm người từng sửa đồ vật này.”'],['Thợ thủ công','Nhân chứng thay thế','“Ta không nhớ khuôn mặt, nhưng dấu tay và cách sửa vẫn còn trên vật chứng.”'],['Tịch Lam','Sử quan','“Hai lời chứng không trả lại ký ức. Chúng chỉ giúp ta nối những gì còn sót.”']];
        openPanel('BIA ĐÁ MỜ · LỜI CHỨNG THAY THẾ',[...nodesFrom(lines),v16Hint('Đối chiếu lời chứng thay cho phần chữ đã mờ theo thời gian.')],[{l:'Đối chiếu hai lời chứng, phục hồi manh mối',f:()=>completeNinh(clue,'witness-reconstruction',true)},{l:'Quay lại',f:openNinhList}]);
      }
      function openNinhClue(id){
        const st=state(),clue=NINH_CLUES.find(x=>x.id===id),ch=currentChapter();if(!st||!clue||clue.chapter>ch||st.ninhChieu.clues.includes(id))return;
        if(ch>clue.chapter){
          openPanel('BIA ĐÁ MỜ · '+clue.title,[node('Tịch Lam','Sử quan trong chuông','“Vật chứng ở '+clue.place+' đã bị thời gian bào mờ mất nét khắc rồi. Hoặc ta dùng một phần linh liệu phục dựng trực tiếp, hoặc đi hỏi hai nhân chứng còn nhớ thói quen cũ.”'),v16Hint('Phục hồi trực tiếp tốn 1 vật liệu, hoặc hỏi nhân chứng miễn phí.')],
            [{l:'Dùng 1 vật liệu để phục hồi',d:(S.mats||0)<1,f:()=>{if((S.mats||0)<1)return;S.mats--;completeNinh(clue,'material-restoration',true);}},{l:'Tìm lời chứng thay thế (không tốn vật liệu)',f:()=>openNinhWitness(clue)},{l:'Quay lại',f:openNinhList}]);return;
        }
        openPanel(clue.title,[...nodesFrom(clue.lines),v16Hint(clue.place+' · Chọn chi tiết muốn ghi vào hồ sơ điều tra.')],[{l:clue.a,f:()=>completeNinh(clue,'memory-fragment-a',false)},{l:clue.b,f:()=>completeNinh(clue,'memory-fragment-b',false)},{l:'Quay lại',f:openNinhList}]);
      }
      function restoreNinh(){
        const st=state();if(!st||st.ninhChieu.restored||st.ninhChieu.clues.length<5)return;
        openPanel('BIÊN BẢN ĐẦU DANH',[...nodesFrom([
          ['Mặc Thư','Dấu lưu','“Ta đã giữ tên của những người được gửi lại. Nhưng ta không giữ được tên của người ghi chúng.”'],
          ['Ninh Chiêu','Hồi âm cuối','“Ta không cần các người đưa ta trở lại. Ta chỉ muốn danh sách ấy không còn nói dối.”'],
          ['Nhân vật chính','Người làm chứng','“Vậy hôm nay, ít nhất sẽ có một người được ghi nhận đúng.”'],
          ['Hàn Phong','Kiếm tu','“Không phải để lấp một khoảng trống. Để chứng minh khoảng trống ấy chưa bao giờ là không có gì.”']
        ]),v16Hint('Năm manh mối khôi phục danh tính lịch sử của Ninh Chiêu — không hồi sinh, chỉ trả lại sự thật.')],[{l:'Phục hồi tên Ninh Chiêu vào Biên Niên',f:()=>{
          st.ninhChieu.restored=true;st.ninhChieu.name='Ninh Chiêu';record('Biên Bản Đầu Danh · phục hồi danh tính Ninh Chiêu. Không hồi sinh; chỉ trả lại sự thật lịch sử.');
          save();openResult('NINH CHIÊU · ĐÃ ĐƯỢC GHI NHẬN',[['Mặc Thư','Người sáng lập','“Tên ấy đã trở về hồ sơ. Cái giá đã xảy ra không vì thế mà biến mất.”']]);
        }},{l:'Chưa ghép biên bản',f:openNinhList}]);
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
        openPanel('KHẾ ƯỚC DẪN DANH',[...nodesFrom([
          ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Ô Trống là vị trí ngoại lệ, không phải ngai vàng. Tờ Khế Ước Dẫn Danh này chỉ ghi nhận ngươi tự nguyện làm ứng viên có thời hạn—không ép đồng đội, và bất cứ lúc nào cũng có quyền từ bỏ.”'],
          ['Nhân vật chính','Người đứng trước Tầng Lõi','“Tức là ký tên vào đây không cho ta quyền ra lệnh, mà chỉ để chịu trách nhiệm giám sát trong một kỳ hạn thôi sao?”'],
          ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Đúng vậy. Nếu ngươi không muốn, cứ quay đi—không ai ép buộc cả.”']
        ]),v16Hint('Khế ước chỉ cấp tư cách ứng viên tạm thời, không tạo quyền lực vĩnh viễn và có thể hủy ở Hồi VII.')],
          [{l:'Đọc điều khoản và tiếp tục xác nhận',f:()=>{
            openPanel('XÁC NHẬN KHẾ ƯỚC',[node('Tạ Huyền','Kiến trúc sư Tầng Lõi','“Ta hỏi lại lần cuối: ngươi đã hiểu khế ước này không ban quyền độc tôn, không ràng buộc đồng đội và luôn có quyền rút lui chứ?”'),v16Hint('Xác nhận tự nguyện đăng ký ứng viên có thời hạn.')],
              [{l:'Tự nguyện ký làm ứng viên có thời hạn',f:()=>{
                st.contract.signed=true;st.contract.confirmed=true;st.contract.signedAtChapter=currentChapter();record('Khế Ước Dẫn Danh · nhân vật chính tự nguyện ghi tên làm ứng viên Ô Trống có thời hạn.');
                save();openResult('KHẾ ƯỚC ĐÃ ĐƯỢC GHI',[['Tịch Lam','Sử quan','“Đây chỉ là tư cách ứng viên. Ô Trống không thuộc về người ký.”']]);
              }},{l:'Từ chối ký',f:closeV16Sub}]);
          }},{l:'Không ký',f:closeV16Sub}]);
      }
      function openContractFinal(){
        const st=state();if(!st?.contract.signed||currentChapter()<6)return;
        openPanel('Ô TRỐNG · QUYẾT ĐỊNH CUỐI',[...nodesFrom([
          ['Tạ Huyền','Kiến trúc sư Tầng Lõi','“Trước khi chạm tay vào Tầng Lõi, tờ Khế Ước Dẫn Danh ngươi từng ký đang chờ lời quyết cuối cùng.”'],
          ['Kỷ Trầm','Chấp Danh Sứ','“Ngươi định phân tán quyền xác nhận, giữ vai trò ứng viên có thời hạn dưới sự giám sát độc lập, hay hủy bỏ hẳn khế ước?”']
        ]),v16Hint('Chọn số phận của Khế Ước Dẫn Danh trước khi bước vào kết cục thế giới.')],
          [{l:'Từ bỏ tư cách ứng viên, phân tán quyền xác nhận',f:()=>{
            st.contract.finalChoice='release';record('Khế Ước Dẫn Danh · tự nguyện từ bỏ tư cách ứng viên.');
            save();openResult('ĐÃ TỪ BỎ KHẾ ƯỚC',[['Hàn Phong','Người từng giữ Ô Trống','“Biết từ bỏ một vị trí cũng là cách giữ nó khỏi trở thành quyền lực.”']]);
          }},{l:'Giữ vai trò ứng viên trong thời hạn, chịu giám sát độc lập',f:()=>{
            st.contract.finalChoice='limited';record('Khế Ước Dẫn Danh · giữ tư cách ứng viên trong thời hạn có giám sát.');
            save();openResult('ỨNG VIÊN CÓ THỜI HẠN',[['Kỷ Trầm','Chấp Danh Sứ','“Ta sẽ giám sát. Nếu ngươi vượt giới hạn, ta có quyền công khai và yêu cầu dừng.”']]);
          }},{l:'Hủy khế ước',f:()=>{
            st.contract.finalChoice='cancelled';st.contract.signed=false;record('Khế Ước Dẫn Danh · hủy tư cách ứng viên.');
            save();openResult('KHẾ ƯỚC ĐÃ HỦY',[['Tạ Huyền','Kiến trúc sư','“Một lời từ chối được tôn trọng mới chứng minh khế ước là tự nguyện.”']]);
          }}]);
      }
      function openBoard(){
        const st=state();if(!st||!S?.v12||!S?.v9)return;
        const ch=currentChapter(),legacyDone=Object.keys(st.legacies).length,kyDone=Object.keys(st.kytram).filter(k=>k!=='oversight').length,clueDone=st.ninhChieu.clues.length;
        const memoryUnlocked=isMemoryUnlocked(st);
        const nodes=[P_('p','BIÊN NIÊN V16 · BIÊN NIÊN CỦA NHỮNG KẺ BỊ LÃNG QUÊN','sm'),P_('p','Hồi '+(ch+1)+' · '+ZONES[ch],'item'),P_('p','Di sản '+legacyDone+'/7 · Kỷ Trầm '+kyDone+'/7 · Ninh Chiêu '+clueDone+'/5','sm'),P_('p','V16 là tuyến phụ có lựa chọn và hệ quả. Ba kết thúc thế giới nền vẫn giữ nguyên; các biến thể chỉ mở khi đã có đủ bằng chứng và điều kiện.','sm')];
        if(ch===6&&!memoryUnlocked)nodes.push(P_('p','Ký Ức Đầu Tiên của Thiên Khắc chưa mở. Cần ít nhất 4/6 di sản của sáu người sáng lập còn lại.','sm'));
        if(st.ninhChieu.restored)nodes.push(P_('p','✓ Biên Bản Đầu Danh · Ninh Chiêu đã được ghi nhận, không hồi sinh.','item'));
        const buttons=[{l:'Đối thoại Kỷ Trầm · '+kyDone+'/7',f:openKyList},{l:'Khám phá bảy di sản · '+legacyDone+'/7',f:openLegacyList},{l:'Điều tra tuyến ẩn Ninh Chiêu · '+clueDone+'/5',f:openNinhList}];
        if(ch>=5&&(S.v12.fragments?.length||0)>=6)buttons.push({l:st.contract.signed?(ch>=6?'Quyết định Khế Ước Dẫn Danh':'Khế Ước đã ký · chờ Hồi VII'):'Khế Ước Dẫn Danh · Ứng viên Ô Trống',d:st.contract.signed&&ch<6,f:st.contract.signed?(ch>=6?openContractFinal:openBoard):openContract});
        else if(ch>=5)nodes.push(P_('p','Khế Ước Dẫn Danh chỉ xuất hiện sau khi sáu mảnh Thiên Danh mở quyền can thiệp Tầng Lõi.','sm'));
        if(ch===6&&memoryUnlocked&&!st.legacies.thien_khac)buttons.push({l:'Xem Ký Ức Đầu Tiên của Thiên Khắc',f:()=>openLegacy('thien_khac')});
        buttons.push({l:inEndingFlow()?'Quay lại Ô Trống Cuối Cùng':'Đóng Biên Niên V16',f:closeV16Board});openPanel('BIÊN NIÊN V16',nodes,buttons);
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
      window.__hhlV16EndingEnrich=function(nodes,buttons){
        const st=state();if(!st)return;
        nodes.push(P_('p','BIÊN NIÊN V16 · '+Object.keys(st.legacies).length+'/7 di sản · '+Object.keys(st.kytram).filter(k=>k!=='oversight').length+'/7 cuộc gặp Kỷ Trầm · '+st.ninhChieu.clues.length+'/5 manh mối Ninh Chiêu.','item'));
        ['human','break','eternal'].forEach(id=>{const v=variantFor(id),name=id==='human'?'Nhân Gian Tự Đạo':id==='break'?'Vạn Giới Phá Trận':'Thiên Đạo Vĩnh Tồn';nodes.push(P_('p',name+' · '+(v?('có thể mở biến thể '+v):'giữ kết cục nền'),'sm'));});
        if(st.contract.signed)nodes.push(P_('p','Khế Ước Dẫn Danh · '+(st.contract.finalChoice||'chưa quyết định ở Hồi VII'),'sm'));
        if(Array.isArray(buttons))buttons.push({l:'Mở Biên Niên V16',f:openBoard});
      };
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
  };
  if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',bootV16,{once:true});
  else bootV16();
})();
;

/* === MERGED MODULE: thien-danh-expanded.js === */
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
