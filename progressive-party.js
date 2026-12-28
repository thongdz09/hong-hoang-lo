/* Progressive party campaign: one chosen protagonist, four story-earned companions. */
(()=>{
  if(window.__HHL_PROGRESSIVE_PARTY)return;
  window.__HHL_PROGRESSIVE_PARTY=true;
  const ORDER=[
    {name:'Hàn Phong',chapter:0,place:'Thanh Khâu Cổ Lâm'},
    {name:'Liễu Nguyệt',chapter:1,place:'Hàn Uyên Băng Cốc'},
    {name:'Diệm Linh',chapter:2,place:'Xích Viêm Hỏa Vực'},
    {name:'Thạch Cương',chapter:3,place:'Vạn Cốt Hoang Nguyên'},
    {name:'Tạ Vân Chi',chapter:5,place:'Cửu Thiên Lôi Trì'}
  ];
  const indexOf=name=>HEROES.findIndex(h=>h.n===name);
  function mainIndex(){
    const chosen=[...(openingRoster||[])][0];
    if(Number.isInteger(chosen)&&HEROES[chosen])return chosen;
    const name=V12_PROTAGONIST||'Hàn Phong';
    const idx=indexOf(name);return idx>=0?idx:0;
  }
  openingRoster=new Set([mainIndex()]);
  function ensureRosterState(){
    if(!S)return;
    S.v12??=v12InitialState(V12_PROTAGONIST);
    const v=S.v12;
    v.party_mode='story_recruitment';
    v.recruited??={};
    v.recruitment??={};
    const lead=v.protagonist||V12_PROTAGONIST||'Hàn Phong';
    v.protagonist=lead;
    for(const hero of HEROES){
      if(typeof v.recruitment[hero.n]!=='number')v.recruitment[hero.n]=hero.n===lead?4:0;
    }
    v.recruited[lead]=true;
    S.recruited??={};
    S.recruited[lead]=true;
    return v;
  }
  function createHero(index,level){
    const hero=makeHero(index,level);
    if(!hero.heroId)hero.heroId=HEROES[index].n;
    return hero;
  }
  newParty=function(){
    const i=mainIndex();
    return [createHero(i)];
  };
  renderOpeningScreen=function(){
    const host=$('start-heroes');if(!host)return;
    host.replaceChildren();
    HEROES.forEach((h,i)=>{
      const selected=openingRoster.has(i),b=document.createElement('button');
      b.type='button';b.className='start-hero'+(selected?' selected':'');
      b.setAttribute('aria-pressed',String(selected));
      b.innerHTML='<span class="start-hero-mark">'+(selected?'★':'○')+'</span><span class="start-portrait"><img src="'+SPRU['h'+i]+'" alt="'+h.n+'"></span><span class="start-hero-copy"><b class="start-hero-name">'+h.n+'</b><small class="start-hero-role">'+h.r+'</small><span class="start-hero-path">'+h.path+'</span><span class="start-hero-style">'+h.style+'</span><span class="start-hero-stats"><i>HP '+h.hp+'</i><i>CÔNG '+h.atk+'</i><i>THỦ '+h.def+'</i><i>TỐC '+h.spd+'</i></span></span>';
      b.onclick=()=>{
        openingRoster=new Set([i]);
        const notice=$('start-notice');
        if(notice)notice.textContent=h.n+' sẽ là nhân vật chính và là người duy nhất trong đội lúc bắt đầu. Những người còn lại phải gặp và kết giao trên hành trình.';
        renderOpeningScreen();
      };
      host.appendChild(b);
    });
    const count=$('start-count');
    if(count)count.textContent=openingRoster.size===1?'1/1':'0/1';
    const begin=$('start-begin');
    if(begin){begin.disabled=openingRoster.size!==1;begin.setAttribute('aria-disabled',String(openingRoster.size!==1));}
    const title=$('start-pick-title');if(title)title.textContent='Chọn nhân vật chính';
    const note=$('start-notice');
    if(note&&!note.textContent)note.textContent='Bắt đầu với một nhân vật. Bốn đồng đội còn lại sẽ xuất hiện trong các hồi sau và chỉ gia nhập sau những câu chuyện riêng.';
  };
  beginChosenRun=function(){
    if(openingRoster.size!==1)return;
    if(v9GetSave()&&!hhlConfirm('Tạo hành trình mới sẽ thay thế bản lưu hiện tại. Tiếp tục?'))return;
    const idx=mainIndex(),lead=HEROES[idx].n;
    V12_PROTAGONIST=lead;START_HERO_INDICES=[idx];C=null;
    $('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;$('start-screen').hidden=true;
    document.body.classList.add('game-started');
    newGame(lead+' bắt đầu hành trình một mình tại Thanh Khâu Cổ Lâm. Bốn người còn lại chưa gia nhập; họ có cuộc sống và câu chuyện riêng ở những vùng đất phía trước.');
    S.v12=v12InitialState(lead);
    S.v12.party_mode='story_recruitment';
    S.v12.recruited={[lead]:true};
    S.v12.recruitment=Object.fromEntries(HEROES.map(h=>[h.n,h.n===lead?4:0]));
    S.party=[createHero(idx)];S.reserve=[];
    S.recruited={[lead]:true};
    rebuildPartyCards();paint();VFX.ensure();v12Hud();v9SaveHub();
  };
  const rebuildBase=rebuildPartyCards;
  rebuildPartyCards=function(){
    rebuildBase();
    const host=$('party');
    if(host)host.style.setProperty('--hhl-party-count',String(Math.max(1,S?.party?.length||1)));
  };
  const partyStyle=document.createElement('style');
  partyStyle.id='hhl-progressive-party-layout';
  partyStyle.textContent=[
    '#party{grid-template-columns:repeat(var(--hhl-party-count,1),minmax(0,1fr))!important}',
    '#party .card{max-width:100%;min-width:0}',
    '@media(min-width:900px){#party .card{max-width:190px}}',
    '@media(max-width:700px){#party{grid-template-columns:repeat(var(--hhl-party-count,1),minmax(0,1fr))!important}}'
  ].join('\n');
  document.head.append(partyStyle);
  const continueBase=v9Continue;
  v9Continue=function(){
    continueBase();
    if(!S)return;
    const legacyPartyMode=S.v12?.party_mode!=='story_recruitment';
    if(!legacyPartyMode&&C){
      ensureRosterState();
      START_HERO_INDICES=S.party.map(h=>indexOf(h.heroId||h.n)).filter(i=>i>=0);
      return;
    }
    if(legacyPartyMode&&C){
      C=null;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
      S.open=false;
    }
    const previous=[...(S.party||[]),...(S.reserve||[])],known=new Map();
    for(const h of previous)if(h)known.set(h.heroId||h.n,h);
    const v=ensureRosterState();
    if(legacyPartyMode){
      v.recruited={[v.protagonist]:true};
      v.recruitment=Object.fromEntries(HEROES.map(h=>[h.n,h.n===v.protagonist?4:0]));
      v.party_mode='story_recruitment';
      v.v15??={version:15,tasks:{},taskChoices:{},scenes:[],sceneQueue:[],activeScene:null,flags:{}};
      v.v15.tasks??={};v.v15.taskChoices??={};v.v15.scenes??=[];v.v15.sceneQueue??=[];v.v15.flags??={};
    }
    const names=HEROES.filter(h=>v.recruited[h.n]).map(h=>h.n);
    if(!names.includes(v.protagonist))names.unshift(v.protagonist);
    const avg=Math.max(1,Math.round((previous.reduce((n,h)=>n+(Number(h.lv)||1),0)||1)/Math.max(1,previous.length)));
    S.party=names.filter((n,i)=>names.indexOf(n)===i).map(name=>{
      const i=indexOf(name),old=known.get(name);
      return old||createHero(i,avg);
    }).filter(Boolean);
    S.reserve=[];
    S.recruited=Object.fromEntries(names.map(n=>[n,true]));
    START_HERO_INDICES=S.party.map(h=>indexOf(h.heroId||h.n)).filter(i=>i>=0);
    rebuildPartyCards();paint();v12Hud();v9SaveHub();
  };
  openRosterMenu=function(){
    if(!S||C)return;
    const v=ensureRosterState(),nodes=[
      P_('p','ĐỘI HÌNH HIỆN TẠI · '+S.party.length+'/5','item'),
      P_('p','Chỉ nhân vật đã trải qua sự kiện kết giao mới xuất hiện trong đội và tham gia chiến đấu. Chạm vào thành viên để xem hồ sơ tu vi.','sm')
    ];
    for(const h of S.party){
      const b=BTN('✓ '+h.n+' · '+h.r+' · '+cultShort(h)+' · Xem chi tiết ›',()=>openCharacterDetails(h));
      b.style.width='100%';b.style.margin='3px 0';b.style.textAlign='left';
      nodes.push(b);
    }
    nodes.push(P_('h3','NHỮNG NGƯỜI CHƯA GIA NHẬP'));
    let pendingCount=0;
    for(const item of ORDER){
      if(v.recruited[item.name])continue;
      pendingCount++;
      const phase=v.recruitment[item.name]||0;
      const stage=['Chưa gặp (dấu G)','Đã gặp · cần nhân chứng (dấu W)','Đã có nhân chứng · cần vật chứng (dấu P)','Đã xác minh · chờ lời mời (dấu G)'][phase]||'Chưa gặp';
      nodes.push(P_('p','◇ '+item.name+' · '+item.place+' · '+stage,'sm'));
    }
    if(!pendingCount)nodes.push(P_('p','Cả năm người đã hội tụ trong đội hình.','sm'));
    openPanel('ĐỘI HÌNH VÀ QUAN HỆ',nodes,[{l:'Đóng',f:closePanel}]);
  };
  if($('rosterb'))$('rosterb').onclick=()=>openRosterMenu();
  if($('start-notice'))$('start-notice').textContent='Chọn một nhân vật chính. Hành trình bắt đầu với đúng một người.';
  if($('start-count'))$('start-count').textContent='1/1';
  renderOpeningScreen();
  console.info('HHL progressive party loaded: solo start and story-based recruitment.');
})();