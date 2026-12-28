/* Đồng bộ lối chơi với story.md (mục 1, 6–8). Nạp sau cùng. */
(()=>{
  const boot=()=>{
    // Mục 1: đồng hành chỉ vào đội qua chuỗi 4 bước, bỏ chiêu mộ cũ theo mốc tầng.
    v11Candidate=()=>-1;
    v11Recruit=(x,y)=>{if(S.marks?.[y])S.marks[y][x]=null;S.v9.pending=null;closePanel();paint();v9SaveHub();};

    // Mục 8: đồng minh của Phản Danh phải là người khác, không tính nhân vật chính.
    const needAlly=fn=>function(...args){
      const trust=S?.v12?.companion_trust,lead=S?.v12?.protagonist,keep=trust?.[lead];
      if(trust)trust[lead]=0;
      try{return fn.apply(this,args);}
      finally{if(trust){trust[lead]=keep||0;v9SaveHub();}}
    };
    v12CoreReveal=needAlly(v12CoreReveal);
    v12OpenReverseName=needAlly(v12OpenReverseName);

    // Mục 7: từ mảnh thứ năm, Vạn Giới Tịch Danh xóa dần bản đồ đã khám phá.
    const baseMove=move;
    move=function(dx,dy){
      const run=S,x=S?.p?.x,y=S?.p?.y;
      const out=baseMove.apply(this,arguments);
      const v=S?.v12;
      if(S!==run||!v||C||!S.seen||v.fragments.length<5||(S.p.x===x&&S.p.y===y))return out;
      const limit=v.reverse_name_done?60:30; // Phản Danh trả lại một phần ký ức
      v.erasureSteps=(v.erasureSteps||0)+1;
      if(v.erasureSteps<limit)return out;
      v.erasureSteps=0;
      S.seen.forEach((row,j)=>row.forEach((_,i)=>{if(Math.abs(i-S.p.x)+Math.abs(j-S.p.y)>4)row[i]=0;}));
      paint();msg('Vạn Giới Tịch Danh · những nơi ở xa vừa bị xóa khỏi ký ức của bạn.');v9SaveHub();
      return out;
    };
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
