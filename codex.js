/* Hồng Hoang Lộ — Codex thuật ngữ cốt truyện.
   Các mô tả bám theo story.md; nhấn thuật ngữ được gạch chân trong hội thoại để tra cứu. */
(()=>{
  if(window.__HHL_CODEX__)return;
  window.__HHL_CODEX__=true;

  const CODEX={
    'Hồng Hoang':{
      group:'GIỚI THIỆU THẾ GIỚI',
      body:'Hồng Hoang là thế giới nơi người chơi lần theo những dấu vết bị xóa khỏi lịch sử, gặp các nhân chứng và khám phá sự thật đằng sau Thiên Danh Đại Trận. Mỗi vùng đất lưu giữ một phần ký ức khác nhau; lời kể, hồ sơ và vật chứng cần được đối chiếu thay vì tin ngay vào một nguồn duy nhất.',
      note:'Hành trình đi qua bảy khu vực và mở dần các tuyến ký ức của nhân vật chính cùng những người đồng hành.'
    },
    'Thiên Danh Đại Trận':{
      group:'CƠ CHẾ THẾ GIỚI',
      body:'Đại trận do bảy người sáng lập tạo ra để duy trì thế giới. Theo thời gian, cơ chế vận hành biến thành hệ thống cưỡng ép, dùng tên tuổi, ký ức và sự tồn tại của sinh linh làm nguồn năng lượng.',
      note:'Đây là vấn đề trung tâm mà hành trình tìm cách giải quyết.'
    },
    'Ô Trống':{
      group:'VỊ TRÍ THỨ TÁM',
      body:'Vị trí ngoại lệ thứ tám của Thiên Danh Đại Trận. Nó không tên, không chủ nhân và không thuộc về bất kỳ người sáng lập nào. Ô Trống không phải vật phẩm, huyết mạch hay quyền lực độc quyền của Hàn Phong.',
      note:'Người giữ Ô Trống cần nhận ra những tồn tại bị xóa, thấy mâu thuẫn trong lịch sử và giữ được ý chí độc lập.'
    },
    'Xóa Sử':{
      group:'TẦNG XÓA TÊN · I',
      body:'Tên một người biến mất khỏi sách vở, bia đá và hồ sơ. Người từng gặp họ vẫn có thể còn nhớ.',
      note:'Dấu hiệu trong Hồi I: một người chồng biến mất khỏi sổ hộ tịch, nhưng vợ ông vẫn nhớ rõ.'
    },
    'Xóa Tâm':{
      group:'TẦNG XÓA TÊN · II',
      body:'Người thân và người quen mất ký ức trực tiếp về người bị xóa. Đôi khi chỉ còn cảm xúc mơ hồ hoặc cảm giác đang chờ đợi ai đó.',
      note:'Đây là tầng tác động vào ký ức của những người từng gắn bó.'
    },
    'Xóa Thế':{
      group:'TẦNG XÓA TÊN · III',
      body:'Ký ức tập thể không còn ghi nhận người đó từng tồn tại. Sự vắng mặt trở thành điều bình thường trong nhận thức chung.',
      note:'Trong cơ chế xóa tên, đây là tầng sâu nhất được ghi nhận trong hồ sơ cốt truyện.'
    },
    'Bảy người sáng lập':{
      group:'LỊCH SỬ ĐẠI TRẬN',
      body:'Bảy người đã tạo ra Thiên Danh Đại Trận và đặt nền tảng cho bảy vị trí quy luật. Di sản và lựa chọn của họ vẫn chi phối thế giới hiện tại.',
      note:'Hồ sơ gốc của họ là một trong những chìa khóa để mở ra kết cục Nhân Gian Tự Đạo.'
    },
    'Thiên Khắc':{
      group:'NGƯỜI SÁNG LẬP',
      body:'Một trong bảy người sáng lập. Thiên Khắc từng cứu thế giới trong tình thế khẩn cấp, nhưng dần biến giải pháp tạm thời thành cơ chế cưỡng ép kéo dài.',
      note:'Động cơ ban đầu và hậu quả về sau của hắn cần được nhìn nhận đồng thời.'
    },
    'Mảnh Thiên Danh':{
      group:'VẬT CHỨNG',
      body:'Những mảnh ghi dấu và lưu trữ sự thật liên quan đến cấu trúc Thiên Danh Đại Trận. Thu thập chúng mở thêm hồ sơ và đường tiếp cận Tầng Lõi.',
      note:'Sáu mảnh được nhắc đến trong hành trình mở đường tới Tạ Huyền và Nghi Thức Phản Danh.'
    },
    'Truy Danh':{
      group:'PHƯƠNG THỨC ĐIỀU TRA',
      body:'Hướng điều tra lần theo dấu vết tên tuổi, hồ sơ, nhân chứng và vật chứng để tìm lại một sự tồn tại đã bị đại trận tác động.',
      note:'Đối chiếu nhiều nguồn ký ức giúp phân biệt sự thật với lịch sử đã bị sửa đổi.'
    },
    'Nghi Thức Phản Danh':{
      group:'NGHI THỨC',
      body:'Nghi thức liên quan đến việc đảo ngược cơ chế truy vết và xóa tên của Thiên Danh Đại Trận. Tạ Huyền cùng những mảnh Thiên Danh giữ vai trò mở đường tiếp cận nghi thức.',
      note:'Đây là một mắt xích quan trọng ở giai đoạn cuối hành trình.'
    },
    'Tầng Lõi':{
      group:'CẤU TRÚC ĐẠI TRẬN',
      body:'Khu vực lõi của Thiên Danh Đại Trận. Tạ Huyền đã hòa ý thức vào Tầng Lõi để ngăn Thiên Khắc sửa đổi Ô Trống.',
      note:'Sáu mảnh Thiên Danh mở đường đến Tạ Huyền.'
    },
    'Họ Giữ Danh':{
      group:'GIA TỘC HÀN PHONG',
      body:'Gia tộc của Hàn Phong, không nổi tiếng về chiến lực mà nổi tiếng vì lưu giữ danh chứng cho những người bị Thiên Danh Đại Trận truy vết.',
      note:'Mẹ Hàn Phong, Tống Nhược Lan, từng ghi lại lời kể của những gia đình có người bị Xóa Sử.'
    },
    'Nhân Gian Tự Đạo':{
      group:'KẾT CỤC',
      body:'Một hướng tái cấu trúc Thiên Danh Đại Trận dựa trên sự đồng thuận và một hệ thống mới. Người giữ Ô Trống trở thành điểm cân bằng ngoài bảy quy luật.',
      note:'Cái giá được ghi trong hồ sơ: một lần khởi động cực lớn và người giữ Ô Trống chịu Xóa Sử cùng Xóa Thế một phần.'
    },
    'Vạn Giới Phá Trận':{
      group:'KẾT CỤC',
      body:'Người chơi phá hủy Thiên Danh Đại Trận. Những linh hồn bị giữ làm nhiên liệu được giải phóng, nhưng bảy quy luật ổn định thế giới cũng sụp đổ.',
      note:'Các vùng đất chồng lấn và linh khí hỗn loạn; đồng đội tự chọn nơi ở lại bảo vệ.'
    },
    'Thiên Đạo Vĩnh Tồn':{
      group:'KẾT CỤC',
      body:'Người chơi chấp nhận đề nghị của Thiên Khắc và trở thành người điều phối Ô Trống. Thế giới ổn định, nhưng cơ chế hiến tên cưỡng ép vẫn tồn tại.',
      note:'Đây là lựa chọn duy trì trật tự hiện tại với cái giá rất lớn.'
    }
  };
  window.HHL_CODEX=CODEX;

  const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const terms=Object.keys(CODEX).sort((a,b)=>b.length-a.length);
  const pattern=new RegExp(terms.map(escapeRegExp).join('|'),'giu');
  let activeObserver=null;

  function openCatalog(){
    close();
    const root=document.createElement('div');
    root.id='hhl-codex-modal';root.className='hhl-codex-backdrop';
    root.innerHTML='<section class="hhl-codex-card hhl-codex-index" role="dialog" aria-modal="true" aria-labelledby="hhl-codex-title"><div class="hhl-codex-top"><span>THƯ KHỐ · BÁCH KHOA</span><button type="button" class="hhl-codex-close" aria-label="Đóng">✕</button></div><h2 id="hhl-codex-title">Mục lục thuật ngữ</h2><p class="hhl-codex-index-hint">Chọn một khái niệm để đọc hồ sơ.</p><div class="hhl-codex-index-list"></div></section>';
    root.querySelector('.hhl-codex-close').addEventListener('click',close);
    root.addEventListener('click',event=>{if(event.target===root)close();});
    root.addEventListener('keydown',event=>{if(event.key==='Escape'){event.stopPropagation();close();}});
    const list=root.querySelector('.hhl-codex-index-list');
    for(const [term,entry] of Object.entries(CODEX)){
      const button=document.createElement('button');button.type='button';button.className='hhl-codex-index-item';
      const name=document.createElement('b');name.textContent=term;
      const group=document.createElement('small');group.textContent=entry.group;
      button.append(name,group);button.addEventListener('click',()=>open(term));list.append(button);
    }
    document.body.appendChild(root);root.querySelector('.hhl-codex-close').focus();
  }
  function close(){
    document.getElementById('hhl-codex-modal')?.remove();
  }
  function open(term){
    const entry=CODEX[term];if(!entry)return;
    close();
    const root=document.createElement('div');
    root.id='hhl-codex-modal';
    root.className='hhl-codex-backdrop';
    root.innerHTML='<section class="hhl-codex-card" role="dialog" aria-modal="true" aria-labelledby="hhl-codex-title"><div class="hhl-codex-top"><span>THƯ KHỐ · BÁCH KHOA</span><button type="button" class="hhl-codex-close" aria-label="Đóng">✕</button></div><small class="hhl-codex-group"></small><h2 id="hhl-codex-title"></h2><p class="hhl-codex-body"></p><p class="hhl-codex-note"></p><div class="hhl-codex-actions"><button type="button" class="hhl-codex-catalog">📚 Mục lục ('+Object.keys(CODEX).length+' mục)</button><button type="button" class="hhl-codex-done">Đã rõ</button></div></section>';
    root.querySelector('.hhl-codex-group').textContent=entry.group;
    root.querySelector('h2').textContent=term;
    root.querySelector('.hhl-codex-body').textContent=entry.body;
    root.querySelector('.hhl-codex-note').textContent=entry.note;
    root.querySelector('.hhl-codex-catalog').addEventListener('click',openCatalog);
    root.querySelectorAll('.hhl-codex-close,.hhl-codex-done').forEach(button=>button.addEventListener('click',close));
    root.addEventListener('click',event=>{if(event.target===root)close();});
    root.addEventListener('keydown',event=>{if(event.key==='Escape'){event.stopPropagation();close();}});
    document.body.appendChild(root);
    root.querySelector('.hhl-codex-close').focus();
  }
  window.HHLCodex={open,openCatalog,close,entries:CODEX};
  document.getElementById('menu-codex')?.addEventListener('click',()=>open('Hồng Hoang'));

  function linkTerms(target){
    if(!target||target.dataset.typing==='1')return;
    const raw=target.textContent||'';
    if(target.dataset.hhlCodexSource===raw)return;
    target.dataset.hhlCodexSource=raw;
    pattern.lastIndex=0;
    const fragment=document.createDocumentFragment();
    let last=0,match;
    while((match=pattern.exec(raw))){
      if(match.index>last)fragment.append(document.createTextNode(raw.slice(last,match.index)));
      const canonical=terms.find(term=>term.toLocaleLowerCase('vi')===match[0].toLocaleLowerCase('vi'))||match[0];
      const button=document.createElement('button');
      button.type='button';button.className='hhl-codex-term';
      button.textContent=match[0];button.dataset.codexTerm=canonical;
      button.setAttribute('aria-label','Tra cứu '+canonical);
      fragment.append(button);last=match.index+match[0].length;
    }
    if(last<raw.length)fragment.append(document.createTextNode(raw.slice(last)));
    if(last||fragment.childNodes.length)target.replaceChildren(fragment);
  }
  function observeDialogue(root){
    const target=root?.querySelector('.hhl-talk-text');if(!target)return;
    activeObserver?.disconnect();
    linkTerms(target);
    activeObserver=new MutationObserver(()=>linkTerms(target));
    activeObserver.observe(target,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['data-typing']});
    const actions=root.querySelector('.hhl-talk-top-actions');
    if(actions&&!actions.querySelector('.hhl-codex-open')){
      const button=document.createElement('button');
      button.type='button';button.className='hhl-codex-open';button.textContent='📚 Bách khoa';
      button.addEventListener('click',event=>{event.stopPropagation();openCatalog();});
      actions.prepend(button);
    }
  }
  document.addEventListener('click',event=>{
    const termButton=event.target.closest?.('.hhl-codex-term');
    if(!termButton)return;
    event.preventDefault();event.stopPropagation();
    open(termButton.dataset.codexTerm);
  },true);

  if(window.HHLTalk?.show){
    const baseShow=window.HHLTalk.show;
    window.HHLTalk.show=function(){
      const result=baseShow.apply(this,arguments);
      observeDialogue(document.getElementById('hhl-talk-overlay'));
      return result;
    };
  }
  const style=document.createElement('style');
  style.id='hhl-codex-style';
  style.textContent=[
    '.hhl-codex-term{display:inline;padding:0;border:0;border-radius:2px;background:transparent;color:#f4d48d;font:inherit;font-weight:800;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;cursor:pointer}',
    '.hhl-codex-term:hover{color:#fff0bf;text-decoration-style:solid}',
    '.hhl-codex-open{border:1px solid #8f805d;border-radius:7px;background:#292318;color:#f0d9a5;padding:6px 9px;font:700 10px system-ui;cursor:pointer}',
    '.hhl-codex-backdrop{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:18px;background:#02050bd9;backdrop-filter:blur(5px)}',
    '.hhl-codex-card{width:min(560px,100%);padding:19px;border:1px solid #9a8050;border-radius:15px;background:linear-gradient(145deg,#1e2526,#101619 68%,#211b15);box-shadow:0 20px 65px #000b;color:#eee5d1}',
    '.hhl-codex-top{display:flex;align-items:center;justify-content:space-between;color:#c6a66b;font:800 10px system-ui;letter-spacing:.16em}',
    '.hhl-codex-close{border:1px solid #74694f;border-radius:7px;background:#25241f;color:#f6e6c2;padding:5px 9px;cursor:pointer}',
    '.hhl-codex-index-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;max-height:min(58vh,520px);overflow:auto;margin-top:12px}',
    '.hhl-codex-index-item{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px;border:1px solid #5f695d;border-radius:8px;background:#17211f;color:#f0e4c9;text-align:left;cursor:pointer}',
    '.hhl-codex-index-item:hover{border-color:#c1a36b;background:#242c26}',
    '.hhl-codex-index-item small{color:#9db9a9;font-size:9px;letter-spacing:.05em}',
    '.hhl-codex-index-hint{margin:0;color:#b4c2b4;font:12px/1.5 system-ui}',
    '.hhl-codex-group{display:block;margin-top:17px;color:#8ebba8;font:800 10px system-ui;letter-spacing:.12em}',
    '.hhl-codex-card h2{margin:7px 0 12px;color:#f1d49a;font:800 clamp(19px,4vw,25px) system-ui}',
    '.hhl-codex-body{margin:0;color:#eee7d8;font:15px/1.7 system-ui}',
    '.hhl-codex-note{margin:13px 0 0;padding:10px 12px;border-left:2px solid #8fb5a0;background:#15221f;color:#c9d8cb;font:12px/1.6 system-ui}',
    '.hhl-codex-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;flex-wrap:wrap}',
    '.hhl-codex-catalog{border:1px solid #6b7d70;border-radius:8px;background:#1b2724;color:#d6e9df;padding:9px 14px;font-weight:700;cursor:pointer}',
    '.hhl-codex-catalog:hover{border-color:#9fc1b0;background:#243530}',
    '.hhl-codex-done{border:1px solid #967b4d;border-radius:8px;background:#3b3020;color:#f7e3b7;padding:9px 17px;font-weight:800;cursor:pointer;margin-left:auto}',
    '@media(max-width:560px){.hhl-codex-card{padding:15px}.hhl-codex-body{font-size:14px}.hhl-codex-index-list{grid-template-columns:1fr}}'
  ].join('\n');
  document.head.appendChild(style);
  console.info('HHL Codex ready: clickable story terms are enabled.');
})();