/* Hồng Hoang Lộ — Progressive Solo Start Guard & Save Status Sync */
(()=>{
  function install(){
    const start=$('start-begin');
    if(start&&!start.dataset.hhlSoloGuard){
      const fresh=start.cloneNode(true);
      fresh.dataset.hhlSoloGuard='1';
      start.replaceWith(fresh);
      fresh.addEventListener('click',()=>{
        const selected=Array.from(openingRoster||[]);
        if(selected.length!==1){
          $('start-notice').textContent='Hãy chọn đúng một nhân vật chính trước khi khởi hành.';
          return;
        }
        const index=selected[0],lead=HEROES[index]?.n;
        if(!lead)return;
        const previousRun=S;
        const startRun=beginChosenRun;
        if(typeof startRun!=='function')return;
        startRun();
        // Enforce the story.md opening rule only after a new run was actually
        // created (not when the confirmation dialog was cancelled).
        if(!S||S===previousRun||C||!document.body.classList.contains('game-started'))return;
        const current=(S.party||[]).find(hero=>(hero.heroId||hero.n)===lead);
        S.party=[current||makeHero(index)];
        S.reserve=[];
        S.recruited={[lead]:true};
        S.v12??=v12InitialState(lead);
        S.v12.protagonist=lead;
        S.v12.party_mode='story_recruitment';
        S.v12.recruited={[lead]:true};
        S.v12.recruitment=Object.fromEntries(HEROES.map(hero=>[hero.n,hero.n===lead?4:0]));
        START_HERO_INDICES=[index];
        if(typeof rebuildPartyCards==='function')rebuildPartyCards();
        if(typeof paint==='function')paint();
        if(typeof v12Hud==='function')v12Hud();
        if(typeof v9SaveHub==='function')v9SaveHub();
      });
    }
    const saveNew=$('save-new');
    if(saveNew&&!saveNew.dataset.hhlSoloGuard){
      const fresh=saveNew.cloneNode(true);
      fresh.dataset.hhlSoloGuard='1';
      saveNew.replaceWith(fresh);
      fresh.addEventListener('click',()=>{
        const leadName=typeof V12_PROTAGONIST==='string'?V12_PROTAGONIST:'Hàn Phong';
        let index=HEROES.findIndex(hero=>hero.n===leadName);
        if(index<0)index=0;
        openingRoster=new Set([index]);
        START_HERO_INDICES=[index];
        $('start-notice').textContent=(typeof v9GetSave==='function'&&v9GetSave()?'⚠ Khởi hành mới sẽ ghi đè bản lưu cũ. ':'')+'Chọn một nhân vật chính. Bốn người còn lại sẽ gia nhập qua các tuyến cốt truyện riêng.';
        renderOpeningScreen();
        showStartView('start-selection');
      });
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
;
(()=>{const sync=()=>{try{if(typeof v9RefreshStatus==='function')v9RefreshStatus();else if(typeof refreshSaveStatus==='function')refreshSaveStatus();}catch(e){console.warn('Không thể đồng bộ trạng thái bản lưu:',e);}};if(document.readyState==='complete')sync();else window.addEventListener('load',sync,{once:true});})();
