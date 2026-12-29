/* Đồng bộ lối chơi với story.md (mục 1, 6–8).
   V22 Refactor:
   - Đăng ký quy tắc xóa bản đồ Vạn Giới Tịch Danh qua State Bus window.HHL_HOOKS
     thay vì ghi đè trực tiếp window.move.
   - Logic kiểm tra đồng minh khác nhân vật chính cho Nghi Thức Phản Danh đã được
     đưa thẳng vào v12CoreReveal & v12OpenReverseName (bỏ wrapper needAlly). */
(()=>{
  const boot=()=>{
    // Mục 1: đồng hành chỉ vào đội qua chuỗi 4 bước, bỏ chiêu mộ cũ theo mốc tầng.
    v11Candidate=()=>-1;
    v11Recruit=(x,y)=>{if(S.marks?.[y])S.marks[y][x]=null;S.v9.pending=null;closePanel();paint();v9SaveHub();};

    // Mục 7: từ mảnh thứ năm, Vạn Giới Tịch Danh xóa dần bản đồ đã khám phá.
    const onAfterMove=(ctx)=>{
      const run=ctx?.state||(typeof S!=='undefined'?S:null);
      const v=run?.v12;
      if(!run||!v||(typeof C!=='undefined'&&C)||!run.seen||v.fragments.length<5)return;
      const limit=v.reverse_name_done?60:30; // Phản Danh trả lại một phần ký ức
      v.erasureSteps=(v.erasureSteps||0)+1;
      if(v.erasureSteps<limit)return;
      v.erasureSteps=0;
      run.seen.forEach((row,j)=>row.forEach((_,i)=>{if(Math.abs(i-run.p.x)+Math.abs(j-run.p.y)>4)row[i]=0;}));
      if(typeof paint==='function')paint();
      if(typeof msg==='function')msg('Vạn Giới Tịch Danh · những nơi ở xa vừa bị xóa khỏi ký ức của bạn.');
      if(typeof v9SaveHub==='function')v9SaveHub();
    };

    if(window.HHL_HOOKS&&typeof window.HHL_HOOKS.register==='function'){
      window.HHL_HOOKS.register('afterMove','story-rules-van-gioi-erasure',onAfterMove,40);
    }else if(typeof move==='function'){
      const baseMove=move;
      move=function(dx,dy){
        const run=S,x=S?.p?.x,y=S?.p?.y;
        const out=baseMove.apply(this,arguments);
        if(S===run&&run?.p&&(run.p.x!==x||run.p.y!==y))onAfterMove({state:run});
        return out;
      };
    }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
