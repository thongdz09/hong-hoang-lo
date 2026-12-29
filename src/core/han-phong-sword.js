/* Hồng Hoang Lộ — Han Phong Sword Intent V2 Module */
(function(){
  if(window.__HHL_HAN_PHONG_SWORD_V2)return;
  window.__HHL_HAN_PHONG_SWORD_V2=true;
  var originalInitCult=initCult;
  initCult=function(h){
    var d=originalInitCult(h);
    var defaults={swordAwakened:false,swordCollectedTotal:0,swordPending:false,swordAwakenSerial:0};
    Object.keys(defaults).forEach(function(k){if(d[k]===undefined)d[k]=defaults[k];});
    return d;
  };
  var originalResetCultivationBattle=resetCultivationBattle;
  resetCultivationBattle=function(){
    originalResetCultivationBattle.apply(this,arguments);
    (S&&S.party?S.party:[]).forEach(function(h){
      var d=initCult(h);
      d.swordStacks=0;d.swordTarget=null;d.swordAwakened=false;d.swordCollectedTotal=0;d.swordPending=false;d.swordAwakenSerial=0;
      h._hanImmediateTurns=0;h._swordBatchHits=[];h._swordBatchWasSkill=false;
      h._swordChainResolving=false;h._swordFreeHitsRemaining=0;
    });
  };
  Object.assign(HEROES[0].sk,{n:"Kiếm Khí Tam Trảm",k:"multi",m:.5,d:"3 nhát chém đơn mục tiêu · mỗi nhát có thể tích Kiếm Ý"});
  if(S&&S.party)S.party.concat(S.reserve||[]).forEach(function(h){if(h.n==="Hàn Phong")h.sk=HEROES[0].sk;});

  function hanBladeCap(tier){return tier>=3?999:3;}
  function hanCard(h){var i=S&&S.party?S.party.indexOf(h):-1;return i>=0?document.querySelectorAll("#party .card")[i]:null;}
  function hanSyncOne(h){
    if(!h||h.n!=="Hàn Phong")return;
    var card=hanCard(h);if(!card)return;
    var rig=card.querySelector(".rig");if(!rig)return;
    var st=initCult(h),active=!!st.swordAwakened&&st.swordStacks>0;
    card.classList.toggle("han-sword-awakened",active);
    var blades=rig.querySelector(".han-intent-blades");
    if(!blades){blades=document.createElement("div");blades.className="han-intent-blades";rig.appendChild(blades);}
    var eyes=rig.querySelector(".han-eye-glow");
    if(!eyes){eyes=document.createElement("div");eyes.className="han-eye-glow";eyes.innerHTML="<i></i><i></i>";rig.appendChild(eyes);}
    var count=rig.querySelector(".han-sword-count");
    if(!count){count=document.createElement("span");count.className="han-sword-count";rig.appendChild(count);}
    if(active){
      var shown=Math.min(24,st.swordStacks||0),html="";
      for(var i=0;i<shown;i++){
        var col=i%6,row=Math.floor(i/6),x=10+col*15.5,y=8+row*9,rot=(col-2.5)*-8;
        html+='<i style="left:'+x+'%;top:'+y+'%;height:'+(39-row*2)+'%;--blade-rot:'+rot+'deg;animation-delay:'+((i%5)*-.19)+'s"></i>';
      }
      blades.innerHTML=html;
      count.textContent=(st.swordStacks||0)+" KIẾM";
      count.title="Số tầng Kiếm Ý đang duy trì";
    }else{
      blades.innerHTML="";count.textContent="";
    }
  }
  function hanSyncAll(){
    if(!S||!S.party)return;
    S.party.forEach(hanSyncOne);
  }
  var originalPaint=paint;
  paint=function(){
    var out=originalPaint.apply(this,arguments);
    try{hanSyncAll();}catch(e){console.warn("Hàn Phong visual sync:",e);}
    return out;
  };
  var originalCultStatusLabel=cultStatusLabel;
  cultStatusLabel=function(h){
    if(h&&h.n==="Hàn Phong"){
      var d=initCult(h),tier=cultTier(h),cap=tier>=3?"∞":"3";
      var state=d.swordAwakened?"THỨC TỈNH":"TỤ KIẾM";
      var bonus=d.swordAwakened?Math.round((tier>=4?.25:.15)*100*(d.swordStacks||0)):0;
      return "Kiếm Ý "+(d.swordStacks||0)+"/"+cap+" · "+state+(bonus?" · +"+bonus+"% chí mạng":"");
    }
    return originalCultStatusLabel.apply(this,arguments);
  };

  function hanAwakeningCinematic(h){
    var old=document.getElementById("han-sword-awakening");
    if(old)old.remove();
    var root=document.createElement("div");root.id="han-sword-awakening";
    var src=SPRU&&SPRU.h0?SPRU.h0:"";
    root.innerHTML='<div class="han-awake-title">KIẾM Ý · THỨC TỈNH<small>THANH LIÊN KIẾM ĐẠO · TÂM KIẾM HỢP NHẤT</small></div>'+
      '<div class="han-awake-face"><img alt="" src="'+src+'"><i></i><i></i></div>'+
      '<img class="han-awake-full" alt="" src="'+src+'">'+
      '<div class="han-awake-floating"><i style="left:12%;transform:rotate(-24deg)"></i><i style="left:44%;transform:rotate(0deg)"></i><i style="left:76%;transform:rotate(24deg)"></i></div>'+
      '<div class="han-awake-drawn"></div><div class="han-awake-ring"></div>';
    document.body.appendChild(root);
    var done=false;
    function cleanup(){if(done)return;done=true;root.remove();}
    root.addEventListener("click",cleanup);
    setTimeout(cleanup,1660);
    var card=hanCard(h);
    if(card){
      setTimeout(function(){
        card.animate([{transform:"translateX(0) scale(1)"},{transform:"translateX(-28px) scale(1.04)",offset:.45},{transform:"translateX(-18px) scale(1)"}],{duration:480,easing:"cubic-bezier(.2,.8,.2,1)"});
      },850);
    }
  }
  function awakenSwordIntent(h){
    var d=initCult(h);
    if(d.swordAwakened||d.swordStacks<3)return;
    d.swordAwakened=true;d.swordPending=false;d.swordAwakenSerial=(d.swordAwakenSerial||0)+1;
    // Thức tỉnh đồng thời kéo Hàn Phong lên hành động kế tiếp.
    // Chuỗi chí mạng của pháp thuật hiện tại vẫn chạy liền trong lần thi triển.
    h._hanImmediateTurns=(h._hanImmediateTurns||0)+1;
    banner("KIẾM Ý THỨC TỈNH · ĐOẠT TIÊN CƠ");
    msg("Kiếm Ý thức tỉnh: Hàn Phong được ưu tiên hành động ngay sau chuỗi chém này, trước đồng đội và yêu thú.");
    sfx("ult");
    try{paint();}catch(e){}
    hanAwakeningCinematic(h);
  }
  function giantSwordAnimation(delay){
    setTimeout(function(){
      var old=document.getElementById("han-giant-sword-fx");if(old)old.remove();
      var fx=document.createElement("div");fx.id="han-giant-sword-fx";
      fx.innerHTML='<div class="han-giant-blade"></div><div class="han-giant-ground"></div>';
      document.body.appendChild(fx);setTimeout(function(){fx.remove();},760);
    },delay||0);
  }
  function giantSwordStrike(h){
    if(!C||!C.foes)return;
    giantSwordAnimation(0);
    var targets=C.foes.filter(alive),damage=Math.max(1,Math.round(h.atk*.76));
    if(!targets.length)return;
    banner("LUYỆN HƯ · THIÊN KIẾM GIÁNG LÂM");
    targets.forEach(function(f){dmgFoe(f,damage,"crit");});
    msg("Một thanh kiếm khổng lồ xé tầng mây đâm xuống, quét toàn bộ chiến trường; mỗi yêu thú chịu "+damage+" sát thương.");
  }
  function addSwordLayers(h,amount){
    var d=initCult(h),tier=cultTier(h),before=d.swordCollectedTotal||0;
    var gain=Math.max(0,amount|0);
    if(!gain)return;
    d.swordCollectedTotal=before+gain;
    d.swordStacks=Math.min(hanBladeCap(tier),(d.swordStacks||0)+gain);
    d.swordPending=d.swordStacks>=3;
    if(tier>=5){
      var from=Math.floor(before/3),to=Math.floor(d.swordCollectedTotal/3);
      for(var group=from;group<to;group++)giantSwordStrike(h);
    }
    // Thức tỉnh ngay tại ngưỡng 3 tầng, kể cả khi đang ở giữa chuỗi chí mạng nối đòn.
    if(!d.swordAwakened&&d.swordStacks>=3)awakenSwordIntent(h);
  }
  function finishSwordSequence(h){
    if(!h||h.n!=="Hàn Phong")return;
    var d=initCult(h);
    if(!d.swordAwakened&&d.swordStacks>=3)awakenSwordIntent(h);
    else if(d.swordAwakened&&d.swordStacks<=0){
      d.swordAwakened=false;d.swordStacks=0;d.swordPending=false;
      banner("KIẾM Ý TẠM TÀNG");msg("Ba tầng kiếm ý đã tiêu hao. Hàn Phong trở về trạng thái thường, tiếp tục tích kiếm ý qua những nhát chém kế tiếp.");
      try{paint();}catch(e){}
    }
  }
  var originalAfterCultHit=afterCultHit;
  afterCultHit=function(h,f,wasAlive,d,eff,cr,isFreeTrioHit){
    if(!h||h.n!=="Hàn Phong")return originalAfterCultHit.apply(this,arguments);
    var tier=cultTier(h),st=initCult(h),isCrit=cr>1;
    if(st.swordAwakened){
      // Ba nhát Tam Liên được bảo đảm chí mạng không tiêu hao kiếm.
      // Những chí mạng tiếp nối sau đó tiêu hao từng tầng đang duy trì.
      if(isCrit&&!isFreeTrioHit){
        st.swordStacks=Math.max(0,(st.swordStacks||0)-1);
        if(st.swordStacks<=0){
          st.swordStacks=0;st.swordAwakened=false;st.swordPending=false;
          msg("Ba tầng Kiếm Ý đã dùng hết. Chuỗi liên trảm vẫn tiếp tục nếu còn chí mạng; Kiếm Ý mới bắt đầu tích lại từ 0.");
        }
      }
    }else{
      // Trong một chuỗi liên trảm, mỗi nhát tiếp theo chỉ tích 1 tầng mới.
      // Khi kết thúc chuỗi, những lần thi triển bình thường vẫn dùng quy tắc
      // tích tầng theo cảnh giới (chí mạng từ Trúc Cơ tích 3 tầng).
      var layers=h._swordChainResolving?1:((isCrit&&tier>=1)?3:1);
      addSwordLayers(h,layers);
    }
  };

  var originalHitFoe=hitFoe;
  hitFoe=function(f,h,m){
    if(!h||h.n!=="Hàn Phong")return originalHitFoe.apply(this,arguments);
    if(!alive(f))return false;

    var wasAlive=f.hp>0,tier=cultTier(h),state=initCult(h);
    var wasAwakened=!!state.swordAwakened;
    var eff=BEATS[h.el]===f.e?1.5:(BEATS[f.e]===h.el?0.75:1);
    var freeTrioHit=!!(h._swordEmpoweredAction&&h._cultSkill==="skill"&&tier>=2&&(h._swordFreeHitsRemaining||0)>0);
    if(freeTrioHit)h._swordFreeHitsRemaining--;
    var freeTrioFinished=freeTrioHit&&(h._swordFreeHitsRemaining||0)===0;

    var critChance=affv(h,"crit");
    if(wasAwakened)critChance+=(tier>=4?0.25:0.15)*(state.swordStacks||0);
    var isCrit=freeTrioHit||!!h._swordForcedCrit||Math.random()<Math.min(1,Math.max(0,critChance));
    var overflow=tier>=4?Math.max(0,critChance*100-100):0;
    var critDamage=1.5+affv(h,"critDmg");
    if(wasAwakened){
      critDamage+=(tier>=4?0.70:0.50)*(state.swordStacks||0);
      if(tier>=4)critDamage+=overflow*0.05;
    }
    var cr=isCrit?critDamage:1,mult=1;
    mult*=1.08+boonRank("sword")*0.08;
    if(C.teamBuff)mult*=1+(C.teamBuff.damage||0);
    var pen=0;
    if(f.elite&&f.trait==="hardened"&&f.hp>f.max*0.5)mult*=0.90;
    if(C.mod&&C.mod.id==="bloodMoon")mult*=1.03;
    var damage=Math.max(1,Math.round((h.atk*m*mult*(0.9+Math.random()*0.2)-f.def*0.5*(1-pen))*eff*(f.vuln?1.25:1)*cr));

    dmgFoe(f,damage,eff>1||isCrit?"crit":"");
    gainDao(Math.max(2,Math.min(8,Math.round(damage/95))),"gây sát thương");
    bossPhase(f);
    var ls=Math.round(damage*affv(h,"lifesteal"));
    if(ls>0){h.cur=Math.min(h.max,h.cur+ls);pop("h",S.party.indexOf(h),"+"+ls,"heal");}
    if(eff>1&&--f.tough<=0){f.stun=true;f.tough=f.maxT;sfx("brk");msg(f.n+" bị phá thế, mất lượt tiếp theo!");}
    sfx(isCrit||eff>1?"crit":"hit");
    msg(h.n+" gây "+damage+" sát thương lên "+f.n+(eff>1?" (khắc chế)":"")+(isCrit?" (chí mạng ×"+cr.toFixed(2)+")":"")+".");
    if(alive(f))applyEl(f,h.el);
    afterCultHit(h,f,wasAlive,damage,eff,cr,freeTrioHit);
    applyGearHitEffects(h,f,damage,cr);

    h._swordLastHitCrit=isCrit;
    if(!h._swordChainResolving&&h._cultSkill==="skill"){
      h._swordBatchWasSkill=true;
      if(!Array.isArray(h._swordBatchHits))h._swordBatchHits=[];
      h._swordBatchHits.push({
        crit:isCrit,wasAwakened:wasAwakened,
        awakenedAfterHit:!!initCult(h).swordAwakened,
        freeTrioHit:freeTrioHit,freeTrioFinished:freeTrioFinished,
        target:f,mult:m
      });
    }
    if(!h._swordChainResolving&&!(h._swordBatchSkill&&h._cultSkill==="skill"))finishSwordSequence(h);
    if(!h._swordChainResolving)paint();
    return isCrit;
  };

  var originalCutIn=cutIn;
  cutIn=function(src,name,skill,col,ms,target,mode){
    var currentHan=S&&S.party?S.party.find(function(u){return u.n==="Hàn Phong"&&u._swordEmpoweredAction&&u._cultSkill==="skill";}):null;
    if(name==="Hàn Phong"&&mode==="skill"&&currentHan&&cultTier(currentHan)<2){
      return Promise.resolve();
    }
    return originalCutIn.apply(this,arguments);
  };
  async function resolveHanSwordChains(h){
    var events=Array.isArray(h._swordBatchHits)?h._swordBatchHits:[];
    var starters=events.filter(function(e){
      var awakenedDuringOrBeforeHit=e.wasAwakened||e.awakenedAfterHit;
      return e.crit&&awakenedDuringOrBeforeHit&&(!e.freeTrioHit||e.freeTrioFinished);
    });
    if(!starters.length)return;

    // The initial skill may contain several scripted slashes. Continue from
    // its final critical slash once, rather than starting multiple turn-like
    // sub-sequences for each hit in that same animation.
    var event=starters[starters.length-1],lastCrit=true,count=0,target=event.target;
    while(lastCrit&&count<256&&C&&!C.over){
      if(!target||!alive(target)){
        target=C.foes.filter(alive).sort(function(a,b){return a.hp/a.max-b.hp/b.max;})[0]||null;
      }
      if(!target)break;
      var hi=S.party.indexOf(h),fi=C.foes.indexOf(target);
      if(hi<0||fi<0)break;

      banner("KIẾM Ý · LIÊN TRẢM");
      await strike("h",hi,"f",fi,EL[h.el]||"#64e6a5","melee");

      var oldSkill=h._cultSkill,oldAction=h._cultAction;
      h._swordChainResolving=true;
      h._swordLastHitCrit=false;
      h._cultSkill="skill";h._cultAction="single";
      try{hitFoe(target,h,event.mult);}
      finally{
        h._cultSkill=oldSkill;h._cultAction=oldAction;
        h._swordChainResolving=false;
      }
      lastCrit=!!h._swordLastHitCrit;
      target=alive(target)?target:null;
      count++;
      await sleep(65);
    }
    if(count>=256&&lastCrit)msg("Liên trảm đã chạm giới hạn an toàn của trận chiến; Kiếm Ý mới vẫn được giữ nguyên.");
  }

  var originalHeroTurn=heroTurn;
  heroTurn=async function(h){
    if(!h||h.n!=="Hàn Phong")return originalHeroTurn.apply(this,arguments);
    var normalSkill=HEROES[0]&&HEROES[0].sk?HEROES[0].sk:{n:"Kiếm Khí Tam Trảm",k:"multi",m:0.5,d:"3 nhát chém đơn mục tiêu · mỗi nhát có thể tích Kiếm Ý"};
    var extraTurns=0;
    h._hanImmediateTurns=h._hanImmediateTurns||0;

    // Hàn Phong giải quyết liên trảm trước; sau đó lượt thức tỉnh được
    // thực hiện ngay tại đây, trước khi run() chuyển sang nhân vật/quái kế tiếp.
    while(alive(h)&&C&&!C.over){
      var st=initCult(h),tier=cultTier(h);
      var awakenedAtTurnStart=!!st.swordAwakened&&((st.swordStacks||0)>0);
      h.sk=Object.assign({},normalSkill);
      h._swordEmpoweredAction=awakenedAtTurnStart;
      h._swordBatchSkill=true;
      h._swordFreeHitsRemaining=0;
      h._swordBatchHits=[];
      h._swordBatchWasSkill=false;
      h._swordChainResolving=false;

      if(awakenedAtTurnStart){
        if(tier>=2){
          h.sk.k="multi";h.sk.m=0.66;h.sk.n="Kiếm Ý · Tam Liên Trảm";
          h.sk.d="Ba nhát chắc chắn chí mạng; sau đó liên trảm ngay khi tiếp tục chí mạng";
          h._swordFreeHitsRemaining=3;
        }else{
          h.sk.k="single";h.sk.m=1.8;h.sk.n="Kiếm Ý · Nhất Kiếm Phá Không";
          h.sk.d="Một nhát chém cường hóa; chí mạng sẽ nối đòn cho đến khi hụt chí mạng";
        }
      }

      try{
        await originalHeroTurn.apply(this,arguments);
        if(h._swordBatchWasSkill&&C&&!C.over&&!result())await resolveHanSwordChains(h);
      }finally{
        h.sk=Object.assign({},normalSkill);
        h._swordEmpoweredAction=false;h._swordBatchSkill=false;
        h._swordForcedCrit=false;h._swordFreeHitsRemaining=0;
        h._swordChainResolving=false;
        h._swordBatchHits=[];
        finishSwordSequence(h);
      }

      if(result()){
        h._hanImmediateTurns=0;
        break;
      }
      if(h._hanImmediateTurns>0&&alive(h)&&extraTurns<12){
        h._hanImmediateTurns--;
        extraTurns++;
        banner("KIẾM Ý · ĐOẠT LƯỢT");
        msg("Hàn Phong tự đẩy lên đầu hàng hành động và ra tay ngay; không phải chờ lượt đồng đội hay yêu thú.");
        continue;
      }
      if(extraTurns>=12&&h._hanImmediateTurns>0){
        h._hanImmediateTurns=0;
        msg("Đã chặn số lượt ưu tiên quá lớn để giữ ổn định trận chiến.");
      }
      break;
    }
  };

  var originalCultInfoRole=ROLE_KITS["Kiếm Tu"];
  ROLE_KITS["Kiếm Tu"]={
    main:"Kiếm Ý Luân Hồi",
    core:"Mỗi lần Hàn Phong gây sát thương sẽ tích Kiếm Ý. Đủ ba tầng, hắn rút kiếm thức tỉnh: mắt lam mở ra, ba thanh kiếm xanh lục hiện sau lưng và bản thân lùi khỏi giao tranh. Khi thức tỉnh, mỗi tầng tăng chí mạng và sát thương chí mạng; chí mạng nối đòn liên tục, mỗi đòn chí mạng tiêu hao một thanh kiếm. Hết kiếm vẫn tiếp tục chuỗi chí mạng để tích lại, đủ ba tầng sẽ thức tỉnh lần nữa.",
    subs:[
      ["Luyện Khí · Kiếm Ý Sơ Khai","Pháp thuật Kiếm Khí Tam Trảm chém ba nhát vào một mục tiêu. Mỗi lần gây sát thương tích một tầng Kiếm Ý; đủ ba tầng lập tức bước vào trạng thái thức tỉnh, giữ tối đa ba tầng."],
      ["Trúc Cơ · Kiếm Tâm Khai Nhãn","Khi chưa thức tỉnh, mỗi đòn chí mạng lập tức tích ba tầng Kiếm Ý. Khi thức tỉnh, mỗi tầng tăng 15% tỷ lệ chí mạng và 50% sát thương chí mạng; pháp thuật đổi thành một nhát chém cường hóa có hệ số 1.8."],
      ["Kim Đan · Tam Liên Chí Mạng","Khi đang thức tỉnh, pháp thuật cường hóa biến thành ba nhát chém liên tiếp, cả ba bảo đảm chí mạng và không tiêu hao tầng Kiếm Ý."],
      ["Nguyên Anh · Vạn Kiếm Tùy Tâm","Bỏ giới hạn ba tầng. Mỗi tầng được giữ thành một thanh kiếm sau lưng; mỗi đòn chí mạng khi chưa thức tỉnh có thể tích ba tầng. Ba nhát pháp thuật cùng chí mạng có thể tích chín tầng Kiếm Ý."],
      ["Hóa Thần · Kiếm Tâm Thiên Nhãn","Mỗi tầng Kiếm Ý tăng 25% tỷ lệ chí mạng và 70% sát thương chí mạng. Tỷ lệ chí mạng vượt 100% được chuyển hóa: mỗi 1% vượt mức tăng thêm 5% sát thương chí mạng."],
      ["Đăng Thiên · Thiên Kiếm Giáng Lâm","Cứ tích thêm mỗi ba tầng Kiếm Ý, một thanh kiếm khổng lồ lập tức từ trên trời đâm xuống, gây sát thương diện rộng cho toàn bộ kẻ địch. Thiên Kiếm kích hoạt ngay lúc đủ tầng, không cần chờ thức tỉnh."]
    ]
  };
  var milestones=[
    ["Kiếm Ý · Nhất Niệm Khai Phong","Mỗi lần Hàn Phong gây sát thương tích một tầng. Kiếm Khí Tam Trảm chém ba nhát; đủ ba tầng tự động thức tỉnh, rút kiếm và gọi ba thanh kiếm xanh lục sau lưng."],
    ["Kiếm Tâm · Lam Mâu Khai Nhãn","Khi chưa thức tỉnh, mỗi đòn chí mạng lập tức tích ba tầng. Khi thức tỉnh, mỗi tầng tăng 15% tỷ lệ chí mạng và 50% sát thương chí mạng; pháp thuật đổi thành một nhát chém cường hóa hệ số 1.8."],
    ["Kim Đan · Tam Liên Kiếm Vũ","Pháp thuật cường hóa thành ba nhát chém liên tục, cả ba chắc chắn chí mạng và không tiêu hao tầng Kiếm Ý."],
    ["Nguyên Anh · Vạn Kiếm Tùy Tâm","Mở giới hạn tích tầng. Mỗi tầng tương ứng một thanh kiếm sau lưng; mỗi đòn chí mạng khi chưa thức tỉnh tích ba tầng, vì vậy ba nhát pháp thuật cùng chí mạng có thể tạo chín tầng."],
    ["Hóa Thần · Kiếm Tâm Thiên Nhãn","Mỗi tầng tăng 25% tỷ lệ chí mạng và 70% sát thương chí mạng. Phần tỷ lệ chí mạng vượt 100% chuyển thành sát thương chí mạng theo tỷ lệ 1:5."],
    ["Đăng Thiên · Thiên Kiếm Giáng Lâm","Mỗi khi tổng tầng Kiếm Ý tích lũy vượt thêm một bội số của ba, Thiên Kiếm khổng lồ lập tức giáng xuống, gây sát thương diện rộng. Kích hoạt ngay trong lúc tích tầng."]
  ];
  CULT_MILESTONES.forEach(function(ms,i){
    ms.theme["Kiếm Tu"]=milestones[i][0];
    ms.roles["Kiếm Tu"]=milestones[i][1];
  });
  function updatedCultLabel(h){
    var d=initCult(h),tier=cultTier(h),cap=tier>=3?"∞":"3";
    return "Kiếm Ý "+(d.swordStacks||0)+"/"+cap+" · "+(d.swordAwakened?"THỨC TỈNH":"TỤ KIẾM");
  }
  var oldOpenCharacterDetails=openCharacterDetails;
  openCharacterDetails=function(h){
    if(h&&h.n==="Hàn Phong"){
      var info=cultInfo(h.lv),nodes=[];
      var stat=calcStats(h,h.eq),cs=initCult(h);
      nodes.push(P_("p",h.n+" · "+h.r+" · "+h.path,"sm"));
      var statCard=P_("div",undefined,"cult-char-card");
      statCard.innerHTML="<b>"+info.label+"</b><br>Công "+stat.atk+" · Thủ "+stat.def+" · Máu "+h.cur+"/"+stat.hp+" · Tốc "+stat.spd+"<br>Linh thức "+h.xp+"/"+need(h.lv)+" · "+info.phase+characterCritStatsMarkup(h);
      nodes.push(statCard);
      nodes.push(P_("p","Sở trường: tích Kiếm Ý qua từng nhát chém, thức tỉnh với kiếm xanh sau lưng, nối chuỗi chí mạng và gọi Thiên Kiếm khi đột phá Đăng Thiên.","sm"));
      var live=P_("section",undefined,"cult-milestone unlocked");
      live.innerHTML='<div class="cult-ms-top"><b>◎ KIẾM Ý ĐANG VẬN HÀNH</b><span class="cult-ms-state">'+(cs.swordAwakened?"THỨC TỈNH":"TỤ KIẾM")+'</span></div><div class="sm">Kiếm Ý: '+(cs.swordStacks||0)+' tầng · Đã tích trong trận: '+(cs.swordCollectedTotal||0)+' tầng. '+(cs.swordAwakened?"Mỗi tầng đang tăng chí mạng và sát thương chí mạng; chí mạng tiêu hao một kiếm, trừ khi pháp thuật Tam Liên ở Kim Đan trở lên.":"Gây sát thương để tích tầng; đủ ba tầng sẽ thức tỉnh.")+'</div>';
      nodes.push(live);
      CULT_MILESTONES.forEach(function(ms,i){
        var unlocked=info.tier>=i,desc=ms.roles["Kiếm Tu"];
        var card=P_("section",undefined,"cult-milestone"+(unlocked?" unlocked":""));
        card.innerHTML='<div class="cult-ms-top"><b>'+(i+1)+". "+ms.realm+" · "+ms.theme["Kiếm Tu"]+'</b><span class="cult-ms-state">'+(unlocked?"ĐÃ KHAI NGỘ":"CHƯA MỞ")+'</span></div><div class="sm">'+desc+'</div>';
        nodes.push(card);
      });
      var kit=ROLE_KITS["Kiếm Tu"];
      if(kit){
        var main=P_("section",undefined,"cult-milestone unlocked");
        main.innerHTML='<div class="cult-ms-top"><b>✦ CƠ CHẾ CHÍNH · '+kit.main+'</b><span class="cult-ms-state">TRỤC SỨC MẠNH</span></div><div class="sm">'+kit.core+'</div>';
        nodes.push(main);
        kit.subs.forEach(function(sub,i){
          var unlocked=info.tier>=i,card=P_("section",undefined,"cult-milestone"+(unlocked?" unlocked":""));
          card.innerHTML='<div class="cult-ms-top"><b>'+(i+1)+". "+sub[0]+'</b><span class="cult-ms-state">'+(unlocked?"ĐÃ KHAI NGỘ":"CHƯA MỞ")+'</span></div><div class="sm">'+sub[1]+'</div>';
          nodes.push(card);
        });
      }
      openPanel("HỒ SƠ TU VI · HÀN PHONG",nodes,[{l:"Đóng",f:closePanel}]);
      return;
    }
    return oldOpenCharacterDetails.apply(this,arguments);
  };
  window.hanPhongSwordIntentV2={addSwordLayers:addSwordLayers,finish:finishSwordSequence};
  console.info("Hàn Phong Kiếm Ý V2 đã nạp.");
})();
