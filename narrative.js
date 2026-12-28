/* Hồng Hoang Lộ — narrative progression V1
   Main story, protagonist memories and companion recruitment become separate quest lines. */
(()=>{
  if(window.__HHL_NARRATIVE_V1)return;
  window.__HHL_NARRATIVE_V1=true;

  const HHL_MAIN_SPEAKERS=[
    ['Người đốn củi Vạn','Lão giữ rễ','Tiểu đồng chuông'],
    ['Đứa trẻ trong băng','Nữ sử quan Tịch Lam','Người trú đông'],
    ['Thợ rèn Cửu Đăng','Người giữ lò','Bóng người trong tro'],
    ['Người bán bát','Kẻ thu tên','Người canh cổng'],
    ['Người lái đò','Người đưa thư','Kẻ giữ lời thề'],
    ['Người đo sấm','Bản sao của đội','Người gác máy'],
    ['Người chép trang đầu','Tịch Lam','Bốn dấu ấn']
  ];

  const HHL_HERO_ARCS=[
    {
      title:'Vết kiếm không tên',
      hook:'Hàn Phong nhận ra những đường kiếm trong khu rừng này giống hệt kiếm ý của mình. Anh không nhớ ai đã dạy mình, chỉ nhớ một lời dặn: đừng để tiếng chuông gọi đúng tên người đã khuất.',
      scenes:[
        {title:'Dấu kiếm dưới rễ',speaker:'Hàn Phong',role:'Kiếm tu · ký ức thứ nhất',lines:['Hàn Phong dừng trước một vết chém trên rễ cổ thụ. Đường kiếm không rộng, không sâu, nhưng đã cắt đứt tiếng ngân bên trong thân cây.','“Ta từng dùng chính chiêu này. Nhưng người dạy ta nó… vì sao ta không nhớ được?”'],a:'Chạm tay lên vết kiếm, để kiếm ý tự trả lời',b:'Ghi lại đường kiếm, chưa vội truy tìm chủ nhân',fa:'truth',fb:'records'},
        {title:'Người đứng dưới chuông',speaker:'Bà lão giữ rừng',role:'Nhân chứng · ký ức thứ hai',lines:['Bà lão nhìn thanh kiếm của Hàn Phong rất lâu. Bà kể từng có một người canh chuông, đứng suốt ba ngày ba đêm để ngăn tiếng chuông gọi tên dân làng.','“Người ấy không chết ở đây. Người ấy đã tự xóa tên mình để tiếng chuông không tìm được đường về.”'],a:'Hỏi bà lão về người canh chuông',b:'Hỏi vì sao Hàn Phong mang kiếm ý ấy',fa:'truth',fb:'pact'},
        {title:'Nhát kiếm cuối cùng',speaker:'Tàn ảnh trong chuông',role:'Ký ức · mảnh cuối',lines:['Một bóng người không có khuôn mặt xuất hiện trong tiếng chuông. Hàn Phong nhớ lại: người ấy đã trao thanh kiếm cho anh, rồi tự chém đứt tên mình khỏi bản ghi của khu rừng.','Hàn Phong siết chuôi kiếm. “Ta không phải người được chọn để giết ông ấy. Ta là người đã hứa sẽ nhớ ông ấy.”'],a:'Tìm lại tên người đã truyền kiếm',b:'Giữ lời hứa, dù tên ấy chưa thể trở về',fa:'truth',fb:'mercy'}
      ],
      finale:{speaker:'Hàn Phong',role:'Lời thề trước cổng',lines:['Ba mảnh ký ức ghép lại thành một sự thật: Hàn Phong từng được người canh chuông cứu khỏi lần xóa tên đầu tiên. Người ấy mất tên, còn Hàn Phong mang theo kiếm ý của ông.','Hàn Phong nhìn con đường phía trước. Anh không còn muốn chỉ tìm lại quá khứ; anh muốn tự quyết định mình sẽ bảo vệ điều gì.'],a:'Khắc lời thề lên kiếm: không để ai bị xóa tên lần nữa',b:'Giữ lời thề trong lòng, không để quá khứ trói buộc hiện tại',fa:'pact',fb:'mercy'}
    },
    {
      title:'Dòng nước còn nhớ',
      hook:'Liễu Nguyệt nghe thấy một tiếng gọi từ dòng suối, dù nàng chưa từng đặt chân đến khu rừng này.',
      scenes:[
        {title:'Giọt nước không tan',speaker:'Liễu Nguyệt',role:'Y tu · ký ức thứ nhất',lines:['Một giọt nước đọng trên tay Liễu Nguyệt không chịu khô. Trong đó có tiếng một cô bé gọi nàng là tỷ tỷ.','Nàng khẽ nói: “Ta đã tìm tiếng gọi này qua rất nhiều dòng sông.”'],a:'Lắng nghe giọt nước',b:'Niêm phong nó để tránh mất kiểm soát',fa:'mercy',fb:'records'},
        {title:'Bát thuốc thứ hai',speaker:'Người hái thuốc',role:'Nhân chứng · ký ức thứ hai',lines:['Người hái thuốc nhớ một nữ tu từng chia phần thuốc cuối cùng cho hai đứa trẻ. Một đứa sống sót, một đứa biến mất cùng tiếng chuông.','Liễu Nguyệt nhận ra chiếc bát thuốc ấy thuộc về mình.'],a:'Hỏi nơi đứa trẻ còn sống đang ở',b:'Tìm dấu vết của người đã biến mất',fa:'mercy',fb:'truth'},
        {title:'Tên trong dòng chảy',speaker:'Tiếng nói dưới suối',role:'Ký ức · mảnh cuối',lines:['Dòng nước trả lại một cái tên đã bị xóa. Liễu Nguyệt chưa thể nhìn thấy người mang tên ấy, nhưng đã biết mình không hề tưởng tượng ra tiếng gọi.','Nàng quyết định sẽ không ép dòng nước trả lời thêm.'],a:'Ghi tên ấy vào sổ cứu người',b:'Để dòng nước giữ tên cho đến ngày gặp lại',fa:'records',fb:'mercy'}
      ],
      finale:{speaker:'Liễu Nguyệt',role:'Lời hẹn trước cổng',lines:['Liễu Nguyệt đã hiểu tiếng gọi không phải lời cầu cứu, mà là dấu vết của một người vẫn đang chờ được nhớ tới.','Nàng quyết định tiếp tục đi, để một ngày có thể gọi đúng cái tên ấy.'],a:'Giữ lại tên trong sổ hành y',b:'Gửi tên theo dòng nước, chờ ngày gặp lại',fa:'records',fb:'mercy'}
    },
    {
      title:'Lời thề dưới núi',
      hook:'Thạch Cương cảm nhận được một lời thề cũ đang đè lên mặt đất.',
      scenes:[
        {title:'Dấu chân trên đá',speaker:'Thạch Cương',role:'Thể tu · ký ức thứ nhất',lines:['Một phiến đá có dấu chân của người từng đứng chắn trước đoàn dân chạy nạn. Thạch Cương nhận ra dáng đứng ấy giống hệt thế thủ của mình.','“Ta đã từng đứng ở đây… hay có người đã dạy ta phải đứng như vậy?”'],a:'Thử thế đứng trên phiến đá',b:'Đọc lời khắc ở mặt sau',fa:'truth',fb:'records'},
        {title:'Đoàn người không trở lại',speaker:'Người đưa tin',role:'Nhân chứng · ký ức thứ hai',lines:['Người đưa tin kể về một đoàn người được hộ tống qua núi. Người hộ vệ cuối cùng ở lại giữ đường, nhưng tên ông không còn trên bia tưởng niệm.'],a:'Tìm bia tưởng niệm',b:'Hỏi người đưa tin về người sống sót',fa:'records',fb:'mercy'},
        {title:'Trọng lượng của lời thề',speaker:'Bóng hộ vệ',role:'Ký ức · mảnh cuối',lines:['Bóng hộ vệ không xin Thạch Cương thay mình canh giữ ngọn núi. Ông chỉ muốn biết liệu người đời sau có còn tự nguyện bảo vệ nhau hay không.'],a:'Nhận lời bảo vệ người yếu thế',b:'Trả lời rằng lời thề phải do mỗi người tự chọn',fa:'pact',fb:'truth'}
      ],
      finale:{speaker:'Thạch Cương',role:'Lời thề trước cổng',lines:['Thạch Cương hiểu sức mạnh không nằm ở việc gánh thay mọi người, mà ở việc đứng cạnh họ khi họ tự lựa chọn.'],a:'Khắc lời thề hộ đạo lên phiến đá',b:'Để phiến đá trống cho người sau tự viết',fa:'pact',fb:'mercy'}
    },
    {
      title:'Ngọn lửa không ăn ký ức',
      hook:'Diệm Linh nhìn thấy trong tro tàn một công thức lửa không cần thiêu đốt tên người.',
      scenes:[
        {title:'Tro còn ấm',speaker:'Diệm Linh',role:'Pháp tu · ký ức thứ nhất',lines:['Tro dưới chân vẫn ấm dù lò đã tắt. Diệm Linh nhận ra đây là tro của một trận hỏa luyện thất bại.','“Có người đã thử đốt lời nguyền thay vì đốt ký ức.”'],a:'Dùng linh hỏa soi tro',b:'Gom tro để lưu lại công thức',fa:'truth',fb:'records'},
        {title:'Trang công thức cháy dở',speaker:'Thợ rèn già',role:'Nhân chứng · ký ức thứ hai',lines:['Thợ rèn già nói từng có một nữ pháp tu đốt bản công thức cuối cùng để ngăn lò thiên hỏa nuốt cả thành. Ông vẫn giữ nửa trang còn lại.'],a:'Ghép hai nửa công thức',b:'Hỏi vì sao người ấy chọn phá hủy nó',fa:'truth',fb:'mercy'},
        {title:'Lửa có người giữ',speaker:'Tàn ảnh trong lò',role:'Ký ức · mảnh cuối',lines:['Linh hỏa hiện hình thành bàn tay đang che cho một đứa trẻ. Diệm Linh hiểu ngọn lửa kia được nuôi bằng sự tự nguyện, không phải sinh mạng.'],a:'Mang công thức đi sửa lại',b:'Để lò tắt, chờ người đời sau lựa chọn',fa:'pact',fb:'mercy'}
      ],
      finale:{speaker:'Diệm Linh',role:'Lời thề trước cổng',lines:['Diệm Linh không còn muốn tìm một ngọn lửa mạnh nhất. Nàng muốn tìm cách để sức mạnh không phải đổi bằng ký ức của người khác.'],a:'Theo đuổi công thức hỏa luyện mới',b:'Giữ công thức như lời cảnh tỉnh',fa:'truth',fb:'records'}
    },
    {
      title:'Ô trống trong trận đồ',
      hook:'Tạ Vân Chi nhận ra trận đồ của khu rừng thiếu một vị trí, nhưng không có ai dám đặt tên cho nó.',
      scenes:[
        {title:'Một nét trận bị khuyết',speaker:'Tạ Vân Chi',role:'Trận tu · ký ức thứ nhất',lines:['Tạ Vân Chi vẽ lại trận đồ trên nền đất. Mỗi đường đều khép kín, trừ một ô trống không thể lấp bằng linh lực.'],a:'Đo linh lực quanh ô trống',b:'Giữ nguyên khoảng khuyết',fa:'truth',fb:'records'},
        {title:'Người sửa trận',speaker:'Đạo đồng',role:'Nhân chứng · ký ức thứ hai',lines:['Đạo đồng kể rằng một trận sư đã từ chối hoàn thiện trận đồ vì nó buộc một người sống phải hy sinh ý chí của mình.'],a:'Tìm bản thiết kế cũ',b:'Hỏi ai đã ra lệnh hoàn thiện trận',fa:'truth',fb:'pact'},
        {title:'Vị trí dành cho người sống',speaker:'Tàn ảnh trận sư',role:'Ký ức · mảnh cuối',lines:['Tàn ảnh nói ô trống không phải sai sót. Nó dành cho người đến sau, để không một trận đồ nào được quyền quyết định thay tất cả.'],a:'Ghi lại ô trống như một quy tắc',b:'Để người sau tự quyết định cách hoàn thiện',fa:'records',fb:'mercy'}
      ],
      finale:{speaker:'Tạ Vân Chi',role:'Lời thề trước cổng',lines:['Tạ Vân Chi quyết định không lấp ô trống. Một trận đồ tốt phải có chỗ cho người sống tự chọn vị trí của mình.'],a:'Giữ ô trống làm quy tắc của trận',b:'Trao quyền đặt nét cuối cho đồng đội',fa:'records',fb:'pact'}
    }
  ];

  const HHL_RECRUIT_ARCS=[
    {
      meet:{speaker:'Hàn Phong',role:'Kiếm tu · người lữ hành',lines:['Hàn Phong không tin người lạ dễ dàng. Anh nhận ra thanh kiếm của bạn mang dấu vết một môn phái đã biến mất.','“Ta không cần thêm một lời mời. Ta cần biết người trước mặt có hiểu mình đang bước vào chuyện gì không.”']},
      witness:{speaker:'Người gác cầu',role:'Nhân chứng',lines:['Người gác cầu kể Hàn Phong từng chắn trước một đoàn người bị yêu thú truy đuổi. Anh không nhận công, chỉ hỏi xem có ai bị mất tên hay không.','Người ấy giữ lại một mảnh vỏ kiếm có khắc nửa lời thề.']},
      proof:{speaker:'Đứa trẻ bên miếu',role:'Người giữ vật chứng',lines:['Đứa trẻ trả lại nửa mảnh vỏ kiếm. Nó kể Hàn Phong đã giao vật này cho người canh miếu, dặn chỉ trao cho người thật sự muốn nghe câu chuyện.']},
      ending:{speaker:'Hàn Phong',role:'Quyết định đồng hành',lines:['Hàn Phong nhìn lại vật chứng rồi tra kiếm vào vỏ. “Ta vẫn chưa nhớ hết. Nhưng lần này, ta muốn tự mình đi tìm câu trả lời.”']}
    },
    {
      meet:{speaker:'Liễu Nguyệt',role:'Y tu · người giữ suối',lines:['Liễu Nguyệt đang chữa trị cho những người bị tiếng chuông làm rối loạn ký ức. Nàng không thể rời suối khi họ còn chưa tỉnh.','“Nếu muốn ta cùng đi, hãy giúp ta tìm hiểu vì sao nước ở đây nhớ được những cái tên mà con người đã quên.”']},
      witness:{speaker:'Ông Mộc · người giữ bến',role:'Nhân chứng',lines:['Ông Mộc nói một giỏ thuốc đã trôi ngược dòng, trên quai có dấu bùa của người từng chữa cho dân làng. Ông không biết ai đã đánh rơi nó, nhưng nhớ tiếng một đứa trẻ gọi mẹ giữa đêm.','Liễu Nguyệt cần biết giỏ thuốc đã đi qua tay ai trước khi mất tích.']},
      proof:{speaker:'A Ninh · đứa trẻ được cứu',role:'Người giữ vật chứng',lines:['A Ninh tỉnh lại và nhận ra chiếc bình thuốc. Em kể chị gái đã dùng phần thuốc cuối cùng cứu em, rồi đi tìm những người bị mất tên.','A Ninh trao lại mảnh giấy ghi tên người chị, nhưng xin đừng để tiếng chuông nghe thấy.']},
      ending:{speaker:'Liễu Nguyệt',role:'Quyết định đồng hành',lines:['Liễu Nguyệt đã giao lại việc chăm sóc người bệnh cho ông Mộc và A Ninh. Nàng không đi vì mang ơn, mà vì muốn tự tìm người thân và chữa lành nguồn nước.']}
    },
    {
      meet:{speaker:'Thạch Cương',role:'Thể tu · người hộ vệ',lines:['Thạch Cương đang giữ một lối núi cho đoàn dân đi qua. Ông từ chối rời vị trí khi chưa biết con đường phía trước có an toàn.','“Muốn ta đi cùng, trước hết hãy nói chuyện với những người đang dựa vào tảng đá này để sống.”']},
      witness:{speaker:'Trưởng đoàn tị nạn',role:'Nhân chứng',lines:['Trưởng đoàn kể cây cầu đá chỉ còn một trụ. Thạch Cương đã giữ nó suốt đêm, nhưng dân làng không muốn ông tiếp tục tự hy sinh.','Họ cần một cách gia cố mà không buộc một người phải đứng canh mãi mãi.']},
      proof:{speaker:'Người thợ đá',role:'Người giữ vật chứng',lines:['Người thợ đá tìm được bản vẽ cũ: trụ cầu có thể được gia cố bằng ba chốt đá, nhưng phải có người cùng nhau đặt chúng.','Ông trao bản vẽ cho bạn và đề nghị để Thạch Cương tự quyết định.']},
      ending:{speaker:'Thạch Cương',role:'Quyết định đồng hành',lines:['Khi cây cầu được sửa, Thạch Cương mới rời vị trí. Ông hiểu bảo vệ không có nghĩa là một mình gánh tất cả.']}
    },
    {
      meet:{speaker:'Diệm Linh',role:'Pháp tu · người giữ lò',lines:['Diệm Linh đang cố giữ một lò hỏa không thiêu đốt ký ức. Nàng không muốn rời đi khi công thức vẫn còn thiếu.','“Nếu muốn ta đồng hành, hãy tìm người biết lò này đã lấy đi thứ gì và vì sao nó vẫn cháy.”']},
      witness:{speaker:'Thợ rèn Cửu Đăng',role:'Nhân chứng',lines:['Cửu Đăng thừa nhận ông từng đốt một trang công thức để cứu cả xưởng. Ông giữ lại một mẫu tro, nhưng không biết nó có còn dùng được hay không.']},
      proof:{speaker:'Cô bé giữ tro',role:'Người giữ vật chứng',lines:['Cô bé kể người thợ đầu tiên đã để lại một công thức dùng linh thạch góp tự nguyện. Cô trao mảnh công thức còn thiếu, nhưng muốn Diệm Linh tự quyết định có tiếp tục hay không.']},
      ending:{speaker:'Diệm Linh',role:'Quyết định đồng hành',lines:['Diệm Linh đã tìm được con đường sửa lò mà không cần lấy ký ức làm nhiên liệu. Nàng quyết định rời xưởng để tìm những nơi khác đang dùng sai cách.']}
    },
    {
      meet:{speaker:'Tạ Vân Chi',role:'Trận tu · người giải trận',lines:['Tạ Vân Chi đang khảo sát một trận đồ có ô trống. Nàng không tin lời giải của một người đứng ngoài có thể thay thế việc nghe những người sống trong trận.','“Hãy tìm cho ta hai người đã từng sửa trận này. Ta muốn nghe cả điều họ đồng ý lẫn điều họ phản đối.”']},
      witness:{speaker:'Đạo đồng',role:'Nhân chứng',lines:['Đạo đồng giữ một bản trận đồ cũ. Nó thiếu một nét cuối, nhưng người trước đã cấm bất cứ ai tự ý bổ sung.']},
      proof:{speaker:'Trận sư già',role:'Người giữ vật chứng',lines:['Trận sư già nói ô trống dành cho một người chưa xuất hiện. Nếu tự lấp vào, trận đồ sẽ biến lựa chọn thành mệnh lệnh. Ông giao bản đồ cho Tạ Vân Chi.']},
      ending:{speaker:'Tạ Vân Chi',role:'Quyết định đồng hành',lines:['Tạ Vân Chi quyết định giữ ô trống và đi tìm những người có thể cùng viết nét cuối. Nàng muốn kiểm chứng trận đồ bằng lựa chọn của người sống.']}
    }
  ];

  function hhlState(){
    if(!S)return null;
    if(typeof v11State==='function')v11State();
    S.v11.storySeededFloors??=[];
    S.v11.storyLog??=[];
    S.v11.recruitQuest??=null;
    if(!S.v11.heroStory&&S.party&&S.party[0]){
      S.v11.heroStory={heroId:S.party[0].heroId||S.party[0].n,clues:[],choices:[],resolved:false,outcome:null};
    }
    return S.v11;
  }
  function hhlHeroIndex(){
    const hs=hhlState()?.heroStory;
    const id=hs?.heroId||S?.party?.[0]?.heroId||S?.party?.[0]?.n;
    return Math.max(0,HEROES.findIndex(h=>h.n===id));
  }
  function hhlMainCount(week){
    const v=S?.v9;if(!v)return 0;
    return [0,1,2].filter(i=>(v.lore||[]).includes(String(week-1)+':'+i)).length;
  }
  function hhlMainMissing(week){
    const v=S?.v9;if(!v)return [0,1,2];
    return [0,1,2].filter(i=>!(v.lore||[]).includes(String(week-1)+':'+i));
  }
  function hhlDistance(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);}
  function hhlPlace(map,key,min,max){
    if(!map||!map.g||!map.p||!map.marks||typeof v11Free!=='function')return null;
    const spots=v11Free(map,min||4,max||18);
    if(!spots.length)return null;
    const pick=spots[Math.floor(Math.random()*spots.length)];
    map.marks[pick.y][pick.x]=key;
    return pick;
  }
  function hhlCountMark(map,key){
    let n=0;
    if(!map?.marks)return n;
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(map.marks[y][x]===key)n++;
    return n;
  }
  function hhlFindMark(map,key){
    if(!map?.marks)return null;
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(map.marks[y][x]===key)return{x,y};
    return null;
  }
  function hhlClearMark(x,y){
    if(S?.marks?.[y])S.marks[y][x]=null;
  }
  function hhlSeedMap(map,floor){
    if(!map||!map.marks||!map.g)return;
    const st=hhlState();if(!st)return;
    const floorNo=floor||S.floor||1,week=weekOf(floorNo),firstOfChapter=floorInWeek(floorNo)===1;
    const seedKey=String(floorNo);
    if(st.storySeededFloors.includes(seedKey))return;

    if(firstOfChapter&&S.v9){
      const ch=V9Core.chapters[week-1];
      const remaining=hhlMainMissing(week).length;
      let converted=0;
      for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
        if(map.marks[y][x]==='E'){
          if(converted<remaining){map.marks[y][x]='Q';converted++;}
          else map.marks[y][x]=null;
        }
      }
      while(converted<remaining){
        if(!hhlPlace(map,'Q',5,16))break;
        converted++;
      }
      if(ch&&converted<remaining){
        console.warn('Narrative map has fewer open cells than required story markers.');
      }
    }

    if(floorNo===1){
      const hs=st.heroStory||(st.heroStory={heroId:S.party?.[0]?.heroId||S.party?.[0]?.n,clues:[],choices:[],resolved:false});
      const left=Math.max(0,3-(hs.clues||[]).length);
      let have=hhlCountMark(map,'H');
      while(have<left){
        if(!hhlPlace(map,'H',5,16))break;
        have++;
      }
    }

    const rq=st.recruitQuest;
    let candidate=-1;
    if(rq&&!rq.joined)candidate=rq.heroIndex;
    else if(typeof v11Candidate==='function')candidate=v11Candidate();
    const existingR=hhlFindMark(map,'R');
    if(candidate>=0){
      map.recruitIndex=candidate;
      if(!existingR)hhlPlace(map,'R',5,14);
      const active=st.recruitQuest;
      if(active&&!active.joined){
        if(active.phase===1&&!hhlFindMark(map,'U'))hhlPlace(map,'U',6,16);
        if(active.phase===2&&!hhlFindMark(map,'V'))hhlPlace(map,'V',6,16);
      }
    }
    st.storySeededFloors.push(seedKey);
  }

  const hhlBaseGenFloor=genFloor;
  genFloor=function(floor){
    const map=hhlBaseGenFloor(floor);
    hhlSeedMap(map,floor);
    return map;
  };

  function hhlSpeakerCard(speaker,role,lines,kind){
    const wrap=document.createElement('div');wrap.className='hhl-dialogue';
    const head=document.createElement('div');head.className='hhl-dialogue-head';
    const seal=document.createElement('div');seal.className='hhl-dialogue-seal';seal.textContent=kind==='memory'?'記':kind==='main'?'史':kind==='recruit'?'緣':'道';
    const names=document.createElement('div');names.className='hhl-dialogue-names';
    const name=document.createElement('strong');name.textContent=speaker||'Người vô danh';
    const subtitle=document.createElement('small');subtitle.textContent=role||'Nhân chứng';
    names.append(name,subtitle);head.append(seal,names);wrap.append(head);
    const body=document.createElement('div');body.className='hhl-dialogue-lines';
    (Array.isArray(lines)?lines:[lines]).forEach(line=>{
      const p=document.createElement('p');p.textContent=line;body.append(p);
    });
    wrap.append(body);
    return wrap;
  }
  function hhlTag(text){
    const p=document.createElement('div');p.className='hhl-story-tag';p.textContent=text;return p;
  }
  function hhlLog(text){
    const st=hhlState();if(!st)return;
    st.storyLog.push({floor:S.floor||1,week:S.week||1,text:String(text),at:Date.now()});
    if(st.storyLog.length>80)st.storyLog.splice(0,st.storyLog.length-80);
  }
  function hhlSave(){
    if(typeof v9SaveHub==='function'&&S&&!C)v9SaveHub();
  }
  function hhlOpenMainLore(x,y){
    if(!S?.v9)return;
    const week=S.week||1,ch=V9Core.chapters[week-1];
    if(!ch)return;
    const n=ch.entries.findIndex((_,i)=>!(S.v9.lore||[]).includes((week-1)+':'+i));
    if(n<0){
      hhlClearMark(x,y);
      openPanel('TÀNG THƯ ĐÃ GHI',[hhlSpeakerCard('Tàn ảnh Tịch Lam','Dư âm của chính truyện',['Những ghi chép quan trọng của khu vực này đã được lưu. Không còn manh mối mới ở đây.'],'main')],[{l:'Đóng sổ',f:closePanel}]);
      return;
    }
    const entry=ch.entries[n],id=(week-1)+':'+n;
    const speaker=HHL_MAIN_SPEAKERS[week-1]?.[n]||'Nhân chứng vô danh';
    const options=[
      {label:entry[3],flag:entry[2]},
      {label:entry[5],flag:entry[4]}
    ];
    const nodes=[
      hhlTag('CHÍNH TRUYỆN · '+ch.place.toUpperCase()+' · MANH MỐI '+(n+1)+'/3'),
      hhlSpeakerCard(speaker,'Nhân chứng của '+ch.place,[entry[1]],'main'),
      P_('p','Lời nói này sẽ được lưu vào nhật ký. Lựa chọn của bạn còn ảnh hưởng đến dấu ấn trắc ẩn, sự thật và lời thề.','sm')
    ];
    openPanel(entry[0],nodes,options.map((o,i)=>({l:o.label,f:()=>{
      if(!S?.v9)return;
      hhlClearMark(x,y);
      v9Unique(S.v9.lore,id);v9Unique(v9Meta.lore,id);
      V9Core.flag(S.v9,o.flag);V9Core.record(S.v9,entry[0]+' · '+o.label);
      S.mats=(S.mats||0)+1;v9Ach('archive');v9Check();
      hhlLog(speaker+': '+entry[0]+' — '+o.label);
      hhlSave();closePanel();
    }})));
  }

  function hhlOpenHeroMemory(x,y){
    const st=hhlState(),hs=st?.heroStory;if(!hs)return;
    const index=hhlHeroIndex(),arc=HHL_HERO_ARCS[index]||HHL_HERO_ARCS[0];
    const next=[0,1,2].find(i=>!(hs.clues||[]).includes(i));
    if(next===undefined){
      hhlClearMark(x,y);
      openPanel('KÝ ỨC ĐÃ ĐỦ',[hhlSpeakerCard(arc.title,'Hồ sơ nhân vật',['Nhân vật đã nhớ lại cả ba mảnh ký ức của chương đầu. Hãy đến cổng sau khi hạ thủ lĩnh để nghe lời kết của tuyến truyện này.'],'memory')],[{l:'Khép lại ký ức',f:closePanel}]);
      return;
    }
    const scene=arc.scenes[next];
    openPanel(scene.title,[
      hhlTag('KÝ ỨC NHÂN VẬT · '+arc.title.toUpperCase()+' · '+(next+1)+'/3'),
      hhlSpeakerCard(scene.speaker,scene.role,scene.lines,'memory'),
      P_('p','Đây là ký ức riêng của nhân vật khởi đầu, không phải nhiệm vụ chính tuyến.','sm')
    ],[
      {l:scene.a,f:()=>hhlResolveHeroMemory(x,y,next,scene,scene.fa)},
      {l:scene.b,f:()=>hhlResolveHeroMemory(x,y,next,scene,scene.fb)}
    ]);
  }
  function hhlResolveHeroMemory(x,y,index,scene,flag){
    const st=hhlState(),hs=st.heroStory;if(!hs)return;
    hhlClearMark(x,y);
    v9Unique(hs.clues,index);hs.choices[index]=flag;
    if(S.v9)V9Core.flag(S.v9,flag);
    const arc=HHL_HERO_ARCS[hhlHeroIndex()]||HHL_HERO_ARCS[0];
    const text=arc.title+' · '+scene.title;
    V9Core.record(S.v9,text+' · '+(flag==='truth'?'truy tìm sự thật':flag==='records'?'ghi lại ký ức':flag==='pact'?'giữ lời thề':'chọn lòng trắc ẩn'));
    hhlLog(scene.speaker+': '+scene.title);
    if(hs.clues.length>=3)hs.ready=true;
    hhlSave();closePanel();
  }

  function hhlJournalSection(title,items){
    const box=document.createElement('section');box.className='hhl-journal-section';
    const h=document.createElement('h3');h.textContent=title;box.append(h);
    items.forEach(item=>{
      const row=document.createElement('div');row.className='hhl-journal-row';
      const mark=document.createElement('span');mark.className=item.done?'done':'pending';mark.textContent=item.done?'✓':'◇';
      const text=document.createElement('div');text.className='hhl-journal-copy';
      const b=document.createElement('strong');b.textContent=item.title;
      const small=document.createElement('small');small.textContent=item.desc|| (item.done?'Đã ghi vào nhật ký':'Chưa khám phá');
      text.append(b,small);row.append(mark,text);box.append(row);
    });
    return box;
  }
  function hhlOpenJournal(){
    if(!S)return;
    const st=hhlState(),week=S.week||1,ch=V9Core.chapters[(week-1)]||V9Core.chapters[0];
    const main=(ch.entries||[]).map((e,i)=>({title:e[0],done:(S.v9?.lore||[]).includes((week-1)+':'+i),desc:'Manh mối '+(i+1)+' · '+(((S.v9?.lore||[]).includes((week-1)+':'+i))?'Đã tìm hiểu':'Còn nằm đâu đó trong khu vực')}));
    const arc=HHL_HERO_ARCS[hhlHeroIndex()]||HHL_HERO_ARCS[0],hs=st.heroStory;
    const memories=arc.scenes.map((scene,i)=>({title:scene.title,done:(hs?.clues||[]).includes(i),desc:scene.role}));
    const nodes=[
      hhlTag('NHẬT KÝ HỒNG HOANG · TUẦN '+week),
      hhlSpeakerCard('Tịch Lam','Sử quan đồng hành',[ch.intro,ch.boss],'main'),
      hhlJournalSection('I · CHÍNH TRUYỆN · '+hhlMainCount(week)+'/3',main),
      hhlJournalSection('II · '+arc.title.toUpperCase()+' · '+(hs?.clues?.length||0)+'/3',memories)
    ];
    const rq=st.recruitQuest;
    if(rq&&!rq.joined){
      const recruit=V11_RECRUITS[rq.heroIndex]||{place:'Đồng hành',line:'Một người đang chờ được lắng nghe.'};
      const phaseText=['Chưa bắt đầu','Đang tìm nhân chứng','Đang xác minh vật chứng','Đã đủ điều kiện để kết giao'][rq.phase]||'Đang tiến hành';
      nodes.push(hhlJournalSection('III · HÀNH TRÌNH KẾT GIAO',[{title:recruit.place+' · '+HEROES[rq.heroIndex]?.n,done:rq.phase>=3,desc:phaseText+' · '+recruit.line}]));
    }else{
      nodes.push(hhlJournalSection('III · HÀNH TRÌNH KẾT GIAO',[{title:'Đồng hành kế tiếp',done:false,desc:'Hãy trò chuyện với NPC có dấu kết giao trên bản đồ. Không ai tự động gia nhập chỉ vì được chạm mặt.'}]));
    }
    const log=(st.storyLog||[]).slice(-6).reverse();
    if(log.length){
      const box=document.createElement('section');box.className='hhl-journal-section';
      const head=document.createElement('h3');head.textContent='DẤU VẾT VỪA GHI';box.append(head);
      log.forEach(entry=>{const p=document.createElement('p');p.className='hhl-journal-log';p.textContent='T'+entry.floor+' · '+entry.text;box.append(p);});
      nodes.push(box);
    }
    openPanel('NHẬT KÝ HÀNH TRÌNH',nodes,[{l:'Đóng nhật ký',f:closePanel}]);
  }

  function hhlRenderTrack(){
    const el=document.getElementById('hhl-story-track');
    if(!el)return;
    const visible=!!(S&&S.v9&&S.v11&&document.body.classList.contains('game-started')&&!C);
    el.hidden=!visible;
    if(!visible)return;
    const week=S.week||1,main=hhlMainCount(week),st=hhlState(),hs=st.heroStory;
    const arc=HHL_HERO_ARCS[hhlHeroIndex()]||HHL_HERO_ARCS[0];
    const recruit=st.recruitQuest;
    const title=el.querySelector('.hhl-track-title'),summary=el.querySelector('.hhl-track-summary'),hero=el.querySelector('.hhl-track-hero'),side=el.querySelector('.hhl-track-side');
    if(title)title.textContent='HỒI '+week+' · '+(V9Core.chapters[week-1]?.name||'Hành trình');
    if(summary)summary.textContent='Chính truyện '+main+'/3 manh mối';
    if(hero)hero.textContent=arc.title+' · '+(hs?.clues?.length||0)+'/3 ký ức'+(hs?.resolved?' · Đã khép lại':'');
    if(side){
      if(recruit&&!recruit.joined){
        const phase=['','Tìm nhân chứng thứ nhất','Tìm người giữ vật chứng','Quay lại để kết giao'][recruit.phase]||'Đang điều tra';
        side.textContent='Kết giao · '+(HEROES[recruit.heroIndex]?.n||'Đồng hành')+' · '+phase;
      }else side.textContent='Gặp NPC có dấu kết giao để mở một hành trình riêng';
    }
  }

  function hhlMissingGate(){
    const miss=[];
    const week=S.week||1;
    if(floorInWeek(S.floor)===1){
      const mainMissing=hhlMainMissing(week);
      if(mainMissing.length){
        const ch=V9Core.chapters[week-1];
        miss.push({title:'Chính truyện '+hhlMainCount(week)+'/3',desc:'Cần tìm: '+mainMissing.map(i=>ch.entries[i][0]).join(' · ')});
      }
    }
    if(S.floor===1){
      const hs=hhlState().heroStory,arc=HHL_HERO_ARCS[hhlHeroIndex()]||HHL_HERO_ARCS[0];
      if((hs?.clues||[]).length<3)miss.push({title:'Ký ức nhân vật '+(hs?.clues?.length||0)+'/3',desc:'Cần tìm: '+arc.scenes.filter((_,i)=>!(hs?.clues||[]).includes(i)).map(x=>x.title).join(' · ')});
    }
    return miss;
  }
  function hhlOpenGate(x,y,dx,dy){
    const missing=hhlMissingGate(),st=hhlState(),hs=st.heroStory;
    if(missing.length){
      const list=document.createElement('div');list.className='hhl-gate-list';
      missing.forEach(item=>{
        const row=document.createElement('div');row.className='hhl-gate-missing';
        const b=document.createElement('strong');b.textContent=item.title;
        const p=document.createElement('small');p.textContent=item.desc;
        row.append(b,p);list.append(row);
      });
      openPanel('CỔNG CHƯA CHẤP NHẬN',[hhlSpeakerCard('Tàn ảnh nơi cổng','Phong ấn ký ức',['Thủ lĩnh đã bị đánh bại, nhưng cánh cổng vẫn không mở. Nơi này không đòi thêm sức mạnh; nó đòi những điều đã bị bỏ lại phải được hiểu đúng.'],'main'),list,P_('p','Hãy mở Nhật ký để xem các manh mối còn thiếu. Các dấu truyện có biểu tượng riêng trên bản đồ.','sm')],[
        {l:'Mở nhật ký cốt truyện',f:hhlOpenJournal},
        {l:'Quay lại điều tra',f:closePanel}
      ]);
      return;
    }
    const arc=HHL_HERO_ARCS[hhlHeroIndex()]||HHL_HERO_ARCS[0];
    if(S.floor===1&&!hs.resolved){
      const f=arc.finale;
      openPanel(f.role,[
        hhlTag('KẾT THÚC HỒI ĐẦU · '+arc.title.toUpperCase()),
        hhlSpeakerCard(f.speaker,f.role,f.lines,'memory'),
        P_('p','Lựa chọn này khép lại chương ký ức đầu tiên và sẽ được lưu trong nhật ký nhân vật.','sm')
      ],[
        {l:f.a,f:()=>{
          hs.resolved=true;hs.outcome='a';V9Core.flag(S.v9,f.fa);
          V9Core.record(S.v9,arc.title+' · '+f.a);hhlLog(f.speaker+' · '+f.a);
          S.mats=(S.mats||0)+1;hhlSave();closePanel();
          setTimeout(()=>hhlOpenGate(x,y,dx,dy),90);
        }},
        {l:f.b,f:()=>{
          hs.resolved=true;hs.outcome='b';V9Core.flag(S.v9,f.fb);
          V9Core.record(S.v9,arc.title+' · '+f.b);hhlLog(f.speaker+' · '+f.b);
          S.gold=(S.gold||0)+15;hhlSave();closePanel();
          setTimeout(()=>hhlOpenGate(x,y,dx,dy),90);
        }}
      ]);
      return;
    }
    const currentChapter=V9Core.chapters[(S.week||1)-1];
    const destination=floorInWeek(S.floor)===WEEK_FLOORS?(V9Core.chapters[S.week]?.place||'vùng đất kế tiếp'):(currentChapter.place+' · tầng '+(S.floor+1));
    openPanel('CỔNG BÍ CẢNH · ĐÃ MỞ',[
      hhlSpeakerCard('Tịch Lam','Sử quan đồng hành',['Ta đã hiểu vì sao cổng chỉ mở sau khi câu chuyện được kể trọn vẹn. Thủ lĩnh giữ con đường, nhưng ký ức mới cho biết chúng ta đang đi đâu.','Phía trước là '+destination+'. Đừng chỉ tìm kẻ mạnh hơn; hãy lắng nghe những người sống ở nơi đó.'],'main'),
      hhlTag('ĐÃ HẠ THỦ LĨNH · ĐÃ THU THẬP MANH MỐI CẦN THIẾT')
    ],[
      {l:'Bước qua cổng',f:()=>{
        closePanel();
        setTimeout(()=>hhlBaseMove(dx,dy),90);
      }},
      {l:'Xem lại nhật ký',f:hhlOpenJournal}
    ]);
  }

  function hhlBeginRecruit(x,y,index){
    const recruit=HHL_RECRUIT_ARCS[index]||HHL_RECRUIT_ARCS[0];
    const info=V11_RECRUITS[index]||{place:'Địa điểm kết giao',line:'Một người đang chờ được lắng nghe.'};
    const st=hhlState();
    if(st.recruitQuest&&st.recruitQuest.heroIndex===index){
      hhlShowRecruitNPC(x,y,index);
      return;
    }
    openPanel(info.place+' · CUỘC GẶP ĐẦU',[
      hhlTag('KẾT GIAO · CHƯA PHẢI CHIÊU MỘ'),
      hhlSpeakerCard(recruit.meet.speaker,recruit.meet.role,recruit.meet.lines,'recruit'),
      P_('p','Một cuộc gặp chỉ mở ra câu chuyện. Nhân vật sẽ không gia nhập đội cho đến khi bạn hiểu hoàn cảnh và hoàn thành những việc họ đang vướng mắc.','sm')
    ],[
      {l:'Ở lại tìm hiểu câu chuyện',f:()=>{
        st.recruitQuest={heroIndex:index,phase:1,trust:0,joined:false,origin:{x,y},startedFloor:S.floor,startedWeek:S.week,choices:[]};
        hhlLog('Bắt đầu hành trình kết giao với '+HEROES[index].n+'.');
        const pos=hhlPlace(S,'U',5,16);
        if(!pos)msg('Chưa tìm được vị trí cho nhân chứng. Hãy khám phá thêm một vùng đất.');
        hhlSave();closePanel();
      }},
      {l:'Tạm biệt, sẽ quay lại sau',f:closePanel}
    ]);
  }
  function hhlShowRecruitNPC(x,y,index){
    const st=hhlState(),q=st.recruitQuest,recruit=HHL_RECRUIT_ARCS[index]||HHL_RECRUIT_ARCS[0];
    if(!q||q.heroIndex!==index){hhlBeginRecruit(x,y,index);return;}
    if(q.phase===1){
      openPanel('CUỘC HẸN CHƯA XONG',[
        hhlSpeakerCard(recruit.meet.speaker,recruit.meet.role,['Ta vẫn đang chờ tin từ nhân chứng. Hãy tìm dấu trò chuyện trên bản đồ rồi quay lại.'],'recruit'),
        hhlTag('TIẾN ĐỘ · 1/2 CUỘC GẶP PHỤ')
      ],[{l:'Đi tìm nhân chứng',f:closePanel}]);
      return;
    }
    if(q.phase===2){
      openPanel('CÒN THIẾU VẬT CHỨNG',[
        hhlSpeakerCard(recruit.meet.speaker,recruit.meet.role,['Ta đã nghe lời nhân chứng, nhưng vẫn cần xác minh chuyện ấy từ người trực tiếp giữ vật chứng.'],'recruit'),
        hhlTag('TIẾN ĐỘ · 2/2 CUỘC GẶP PHỤ')
      ],[{l:'Đi tìm người giữ vật chứng',f:closePanel}]);
      return;
    }
    const ending=recruit.ending;
    openPanel('LỜI MỜI ĐỒNG HÀNH · '+HEROES[index].n,[
      hhlTag('KẾT GIAO · ĐÃ HOÀN THÀNH CÂU CHUYỆN'),
      hhlSpeakerCard(ending.speaker,ending.role,ending.lines,'recruit'),
      P_('p','Nhân vật đã tự đưa ra quyết định. Bạn có thể mời họ đi cùng hoặc để họ tiếp tục con đường riêng.','sm')
    ],[
      {l:'Mời '+HEROES[index].n+' đồng hành',f:()=>hhlJoinRecruit(x,y,index)},
      {l:'Để họ ở lại, hẹn gặp sau',f:closePanel}
    ]);
  }
  function hhlRecruitWitness(x,y){
    const q=hhlState()?.recruitQuest;if(!q||q.phase!==1)return;
    const index=q.heroIndex,recruit=HHL_RECRUIT_ARCS[index]||HHL_RECRUIT_ARCS[0];
    openPanel(recruit.witness.speaker+' · LỜI KỂ',[
      hhlTag('HÀNH TRÌNH KẾT GIAO · CUỘC GẶP 1/2'),
      hhlSpeakerCard(recruit.witness.speaker,recruit.witness.role,recruit.witness.lines,'recruit')
    ],[
      {l:'Tin lời nhân chứng và giúp đỡ',f:()=>hhlAdvanceRecruit(x,y,1,'trust')},
      {l:'Yêu cầu thêm bằng chứng',f:()=>hhlAdvanceRecruit(x,y,1,'proof')}
    ]);
  }
  function hhlRecruitProof(x,y){
    const q=hhlState()?.recruitQuest;if(!q||q.phase!==2)return;
    const index=q.heroIndex,recruit=HHL_RECRUIT_ARCS[index]||HHL_RECRUIT_ARCS[0];
    openPanel(recruit.proof.speaker+' · VẬT CHỨNG',[
      hhlTag('HÀNH TRÌNH KẾT GIAO · CUỘC GẶP 2/2'),
      hhlSpeakerCard(recruit.proof.speaker,recruit.proof.role,recruit.proof.lines,'recruit'),
      P_('p','Bạn đã nghe lời kể và kiểm chứng bằng vật chứng. Bây giờ hãy quay lại người muốn đồng hành để nghe quyết định của họ.','sm')
    ],[
      {l:'Ghi nhận vật chứng và quay lại',f:()=>hhlAdvanceRecruit(x,y,2,'verified')}
    ]);
  }
  function hhlAdvanceRecruit(x,y,phase,choice){
    const st=hhlState(),q=st.recruitQuest;if(!q)return;
    hhlClearMark(x,y);
    q.choices.push(choice);q.trust=(q.trust||0)+(choice==='trust'?1:0);
    q.phase=phase===1?2:3;
    const pos=phase===1?hhlPlace(S,'V',5,16):null;
    if(phase===1&&!pos)msg('Vật chứng sẽ xuất hiện khi bạn sang khu vực mới.');
    hhlLog((HEROES[q.heroIndex]?.n||'Đồng hành')+' · '+(phase===1?'đã gặp nhân chứng':'đã xác minh vật chứng'));
    V9Core.record(S.v9,'Kết giao '+HEROES[q.heroIndex].n+' · '+(phase===1?'nghe nhân chứng':'xác minh vật chứng')+'.');
    hhlSave();closePanel();
  }
  function hhlJoinRecruit(x,y,index){
    const st=hhlState(),q=st.recruitQuest;
    if(!q||q.heroIndex!==index||q.phase!==3)return;
    const hero=makeHero(index,Math.max(1,Math.round(S.party.reduce((n,a)=>n+a.lv,0)/Math.max(1,S.party.length))));
    S.reserve??=[];S.recruited??={};
    if(S.party.length<4)S.party.push(hero);else S.reserve.push(hero);
    S.recruited[HEROES[index].n]=true;
    st.bonds??={};st.bonds[HEROES[index].n]=1+(q.trust||0);
    const gift=[null,'heal','revive','fire','team'][index];
    if(gift)st.supplies[gift]=Math.min(9,(st.supplies[gift]||0)+1);else S.mats=(S.mats||0)+2;
    hhlClearMark(x,y);st.recruitQuest=null;S.recruitIndex=-1;
    V9Core.record(S.v9,HEROES[index].n+' gia nhập sau một hành trình kết giao.');
    hhlLog(HEROES[index].n+' đã tự nguyện đồng hành.');
    rebuildPartyCards();hhlSave();closePanel();paint();
  }

  v11Candidate=function(){
    const owned=v11Owned(),count=owned.size;
    if(count>=5)return -1;
    const unlock=[0,1,8,15,22][count]??99;
    if((S?.floor||0)<unlock)return -1;
    return HEROES.findIndex(h=>!owned.has(h.n));
  };
  v11Recruit=function(x,y){
    const q=hhlState()?.recruitQuest;
    const index=q?.heroIndex??(Number.isInteger(S?.recruitIndex)&&S.recruitIndex>=0?S.recruitIndex:v11Candidate());
    if(index<0||!HEROES[index])return;
    hhlBeginRecruit(x,y,index);
  };
  const hhlBasePending=v9OpenPending;
  v9OpenPending=function(){
    if(S?.v9?.pending?.type==='v11-recruit'){
      const p=S.v9.pending;S.v9.pending=null;v11Recruit(p.x,p.y);return;
    }
    return hhlBasePending();
  };

  const hhlBaseTile=tile;
  tile=function(k,x,y){
    if(k==='Q'){hhlOpenMainLore(x,y);return;}
    if(k==='H'){hhlOpenHeroMemory(x,y);return;}
    if(k==='R'){v11Recruit(x,y);return;}
    if(k==='U'){hhlRecruitWitness(x,y);return;}
    if(k==='V'){hhlRecruitProof(x,y);return;}
    if(k==='E'&&S?.v9){
      const week=S.week||1,done=[0,1,2].every(i=>(S.v9.lore||[]).includes((week-1)+':'+i));
      if(done){
        S.marks[y][x]=null;v9Visit('archive');openEvent(EV[rnd(EV.length)]);return;
      }
    }
    return hhlBaseTile(k,x,y);
  };

  const hhlBaseGlyph=glyph;
  glyph=function(k,x,y,size){
    if(['Q','H','R','U','V'].includes(k)){
      ctx.save();
      const color=k==='Q'?'#8de1dc':k==='H'?'#e8c67b':k==='R'?'#f2d99a':k==='U'?'#a7d2b9':'#d7a8de';
      ctx.fillStyle='rgba(9,14,14,.92)';ctx.beginPath();ctx.arc(x,y,size*.48,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle=color;ctx.lineWidth=Math.max(1.5,size*.055);ctx.stroke();
      ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold '+Math.max(9,size*.62)+'px serif';
      ctx.fillText(k==='Q'?'S':k==='H'?'K':k==='R'?'G':k==='U'?'N':'V',x,y+size*.015);
      ctx.restore();return;
    }
    return hhlBaseGlyph(k,x,y,size);
  };

  function hhlEnsureCurrentMap(){
    if(!S||!S.marks||!S.g)return;
    hhlSeedMap(S,S.floor||1);
  }
  function hhlInstallTrack(){
    if(document.getElementById('hhl-story-track'))return;
    const track=document.createElement('section');track.id='hhl-story-track';track.hidden=true;
    track.innerHTML='<div class="hhl-track-top"><div><small>HỒ SƠ TRUYỆN</small><strong class="hhl-track-title"></strong></div><button type="button" class="hhl-track-open">Nhật ký</button></div><div class="hhl-track-summary"></div><div class="hhl-track-hero"></div><div class="hhl-track-side"></div><div class="hhl-track-legend">S · Chính truyện　 K · Ký ức　 G · Gặp đồng hành　 N · Nhân chứng　 V · Vật chứng</div>';
    track.querySelector('button').addEventListener('click',hhlOpenJournal);
    const hud=document.getElementById('v11-pressure');
    if(hud)hud.after(track);else document.querySelector('.wrap')?.insertBefore(track,document.getElementById('map-area'));
  }

  const style=document.createElement('style');
  style.id='hhl-narrative-style';
  style.textContent=[
    '#hhl-story-track{margin:7px 0 3px;padding:10px 12px;border:1px solid rgba(130,190,166,.38);border-left:3px solid #78bfa8;border-radius:10px;background:linear-gradient(115deg,rgba(19,45,39,.94),rgba(17,22,20,.94));box-shadow:inset 0 1px 0 #d8f5dc18,0 5px 16px #0005;color:#e4ead7}',
    '#hhl-story-track[hidden]{display:none!important}',
    '.hhl-track-top{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.hhl-track-top small{display:block;color:#9fc8b2;font-size:9px;letter-spacing:.18em}',
    '.hhl-track-title{display:block;color:#f0d89d;font-size:13px;letter-spacing:.04em}',
    '.hhl-track-open{min-height:32px;padding:4px 12px;font-size:11px;border-color:#8eaa8b;background:linear-gradient(180deg,#304639,#172b24);color:#e6f1d8}',
    '.hhl-track-summary,.hhl-track-hero,.hhl-track-side{font-size:11px;color:#d4d5bd;margin-top:4px;line-height:1.45}',
    '.hhl-track-hero{color:#e8c98b}.hhl-track-side{color:#aac5b7}.hhl-track-legend{margin-top:5px;padding-top:5px;border-top:1px solid #d9bd7b22;color:#91a99a;font-size:9px;letter-spacing:.02em}',
    '.hhl-dialogue{border:1px solid rgba(206,177,119,.32);border-radius:11px;padding:12px;background:linear-gradient(140deg,rgba(48,42,29,.78),rgba(17,20,18,.96));box-shadow:inset 0 1px 0 #fff2}',
    '.hhl-dialogue-head{display:flex;align-items:center;gap:10px;margin-bottom:9px}',
    '.hhl-dialogue-seal{width:38px;height:38px;display:grid;place-items:center;flex:none;border:1px solid #d5b675;border-radius:10px;background:radial-gradient(circle,#5d5034,#211d17);color:#f0d18d;font-size:21px}',
    '.hhl-dialogue-names{display:flex;flex-direction:column;gap:2px}.hhl-dialogue-names strong{font-size:14px;color:#ffe6ad}.hhl-dialogue-names small{font-size:10px;color:#a9c2b2;letter-spacing:.08em}',
    '.hhl-dialogue-lines p{margin:7px 0;color:#e9e0ca;font-size:13px;line-height:1.7}.hhl-dialogue-lines p+p{padding-top:6px;border-top:1px solid #d9bd7b1f}',
    '.hhl-story-tag{margin:2px 0 8px;color:#95c8bd;font-size:9px;font-weight:800;letter-spacing:.16em}',
    '.hhl-gate-list{display:grid;gap:7px;margin:8px 0}',
    '.hhl-gate-missing{padding:9px 10px;border-radius:8px;border:1px solid #a87c493f;background:#2a2118;display:flex;flex-direction:column;gap:3px}',
    '.hhl-gate-missing strong{color:#f2ca8b;font-size:12px}.hhl-gate-missing small{color:#d2c6a9;font-size:10px;line-height:1.45}',
    '.hhl-journal-section{margin:10px 0;padding:10px;border:1px solid #b89a633b;border-radius:9px;background:#161d19}',
    '.hhl-journal-section h3{margin:0 0 7px;color:#e8c98d;font-size:11px;letter-spacing:.12em}',
    '.hhl-journal-row{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px solid #fff1}',
    '.hhl-journal-row:first-of-type{border-top:0}',
    '.hhl-journal-row>span{width:18px;flex:none;font-weight:900;color:#c89b57}.hhl-journal-row>span.done{color:#83c6a5}',
    '.hhl-journal-copy{display:flex;flex-direction:column;gap:2px}.hhl-journal-copy strong{color:#ead9b5;font-size:12px}.hhl-journal-copy small{color:#acb4a2;font-size:10px;line-height:1.4}',
    '.hhl-journal-log{margin:5px 0;color:#b9c9b9;font-size:10px;line-height:1.5}',
    '@media(max-width:700px){#hhl-story-track{padding:8px 9px}.hhl-track-title{font-size:12px}.hhl-track-summary,.hhl-track-hero,.hhl-track-side{font-size:10px}.hhl-dialogue{padding:10px}.hhl-dialogue-lines p{font-size:12px}}'
  ].join('\n');
  document.head.append(style);
  hhlInstallTrack();

  const hhlBaseMove=move;
  move=function(dx,dy){
    if(S&&!C&&!S.open&&!S.routeActive){
      const nx=S.p.x+dx,ny=S.p.y+dy;
      if(nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&S.g[ny]?.[nx]&&S.marks[ny][nx]==='D'&&!S.mons.some(m=>m.boss)){
        hhlOpenGate(nx,ny,dx,dy);return;
      }
    }
    return hhlBaseMove(dx,dy);
  };

  const hhlBaseNextFloor=nextFloor;
  nextFloor=function(){
    const before=S?.floor||0;
    hhlBaseNextFloor();
    if(S&&!C&&floorInWeek(S.floor)===1&&S.floor!==before){
      const floorNow=S.floor;
      setTimeout(()=>{
        if(!S||S.floor!==floorNow||C)return;
        const ch=V9Core.chapters[(S.week||1)-1];
        const arc=HHL_HERO_ARCS[hhlHeroIndex()]||HHL_HERO_ARCS[0];
        const heroLine=S.floor===1?arc.hook:'Những người sống trong vùng đất này đang giữ các phần ký ức khác nhau. Hãy trò chuyện, đối chiếu lời kể và ghi lại điều bạn tin là đúng.';
        openPanel('HỒI '+(S.week||1)+' · '+ch.name,[
          hhlSpeakerCard('Tịch Lam','Sử quan đồng hành',[ch.intro,ch.boss],'main'),
          hhlSpeakerCard(HEROES[hhlHeroIndex()]?.n||'Nhân vật chính','Tuyến ký ức riêng',[heroLine],'memory'),
          hhlTag('MỞ NHẬT KÝ ĐỂ THEO DÕI CHÍNH TRUYỆN VÀ CÁC TUYẾN NHÂN VẬT')
        ],[{l:'Bắt đầu điều tra',f:closePanel}]);
      },100);
    }
  };

  const hhlBasePaint=paint;
  paint=function(){
    hhlEnsureCurrentMap();
    hhlBasePaint();
    hhlRenderTrack();
  };
  console.info('Hồng Hoang Lộ narrative progression loaded.');
})();