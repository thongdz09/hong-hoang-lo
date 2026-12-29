/* Lớp điện ảnh 3 hồi bọc quanh cutIn cũ (giữ nguyên hoạt cảnh khớp tay chân) */
(()=>{
const base=cutIn,TAU=Math.PI*2;
const rnd=i=>{const x=Math.sin(i*91.7+3.1)*43758.5;return x-Math.floor(x)};
const out=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3);
let skipped=false;
document.addEventListener('click',e=>{if(e.target.closest?.('.v11-skip'))skipped=true},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')skipped=true},true);

function layer(){
  const el=document.createElement('div'),cv=document.createElement('canvas'),g=cv.getContext('2d');
  el.style.cssText='position:fixed;inset:0;z-index:2147483000;touch-action:none';
  cv.style.cssText='width:100%;height:100%';el.append(cv);document.body.append(el);
  el.onclick=()=>skipped=true;
  const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2);
  cv.width=W*d;cv.height=H*d;
  const paint=(f,t)=>{g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);g.save();f(g,W,H,t);g.restore()};
  return {el,paint,play:(ms,f)=>new Promise(done=>{
    const t0=performance.now(),guard=setTimeout(done,ms+600);
    const step=now=>{const t=Math.max(0,(now-t0)/ms);
      if(skipped||t>=1||!el.isConnected){clearTimeout(guard);return done()}
      try{paint(f,t)}catch(e){console.warn(e);return done()}
      requestAnimationFrame(step)};
    requestAnimationFrame(step)})};
}
const line=(g,a,b,c,d,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const ring=(g,x,y,r,w,col,sy=1)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(x,y,Math.max(0,r),Math.max(0,r*sy),0,0,TAU);g.stroke()};
const dot=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fill()};

function intro(img,name,skill,col,ult){return(g,W,H,t)=>{
  const S=Math.min(W,H),e=out(t*2.2),x=W*.5,y=H*.44;
  g.fillStyle='#06080af0';g.fillRect(0,0,W,H);
  g.globalAlpha=.26;g.fillStyle=col;g.beginPath();
  g.moveTo(0,H*.72);g.lineTo(W*e,H*.18);g.lineTo(W*e,H*.56);g.lineTo(0,H);g.fill();g.globalAlpha=1;
  for(let i=0;i<50;i++){const px=(rnd(i)*W+t*W*(2+rnd(i+9)*3))%(W*1.4)-W*.2;line(g,px,rnd(i+5)*H,px+S*.22,rnd(i+5)*H,1+rnd(i+2)*1.8,'#ffecc230')}
  g.shadowColor=col;g.shadowBlur=22;
  for(let k=0;k<(ult?3:2);k++)ring(g,x,y,S*(.28+k*.085)*e,1.8,col);
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font=`${S*.055}px serif`;
  [...'☰☱☲☳☴☵☶☷'].forEach((c,i)=>{const a=i*TAU/8+t*1.8;g.fillText(c,x+Math.cos(a)*S*.40*e,y+Math.sin(a)*S*.40*e)});
  if(img.complete&&img.naturalWidth){
    const h=S*(.66+t*.06),w=h*img.naturalWidth/img.naturalHeight;
    const dx=x-w/2-(1-e)*W*.55,dy=y-h/2;
    g.save();
    g.beginPath();
    g.roundRect(dx,dy,w,h,18);
    g.clip();
    g.drawImage(img,dx,dy,w,h);
    const fade=g.createLinearGradient(0,dy,0,dy+h);
    fade.addColorStop(0,'rgba(6,8,10,0.18)');
    fade.addColorStop(0.68,'rgba(6,8,10,0)');
    fade.addColorStop(1,'rgba(6,8,10,0.72)');
    g.fillStyle=fade;g.fillRect(dx,dy,w,h);
    g.restore();
    g.strokeStyle=col;g.lineWidth=2.5;
    g.beginPath();g.roundRect(dx,dy,w,h,18);g.stroke();
  }
  for(let i=0;i<55;i++){const q=(t*2+rnd(i))%1,a=rnd(i+7)*TAU,r=S*.58*(1-q);dot(g,x+Math.cos(a)*r,y+Math.sin(a)*r,q*3.5,col)}
  g.font=`700 ${Math.min(S*.092,W*1.45/Math.max(6,skill.length))}px "Cormorant Garamond","Noto Serif",serif`;
  const cw=[...skill].map(c=>g.measureText(c).width);let cx=x-cw.reduce((a,b)=>a+b,0)/2;
  [...skill].forEach((c,i)=>{const p=out(t*5-1-i*.08);if(p>0){const yy=H*.82-(1-p)*S*.16;g.globalAlpha=p;g.lineWidth=6;g.strokeStyle='#050608';g.strokeText(c,cx+cw[i]/2,yy);g.fillStyle='#fff4d6';g.fillText(c,cx+cw[i]/2,yy)}cx+=cw[i]});
  g.globalAlpha=1;g.font=`600 ${S*.036}px "Be Vietnam Pro","Noto Serif",sans-serif`;g.fillStyle='#e5c782';g.fillText(name.toUpperCase(),x,H*.90);
  if(ult&&t>.9){g.globalAlpha=(t-.9)*10;g.fillStyle='#fff6df';g.fillRect(0,0,W,H)}
}}

/* Tuyệt chiêu riêng: 0 kiếm, 1 sen thủy, 2 núi, 3 hỏa, 4 trận đồ */
function finale(k,col,ult){return(g,W,H,t)=>{
  const S=Math.min(W,H),x=W/2,y=H*.52,n=ult?1:.5,hit=t>.55,q=out((t-.55)/.45);
  g.globalAlpha=t>.85?(1-t)/.15:1;g.fillStyle='#060812d9';g.fillRect(0,0,W,H);
  if(hit){const s=(1-q)*S*.04;g.translate((Math.random()-.5)*s,(Math.random()-.5)*s)}
  g.shadowColor=col;g.shadowBlur=14;
  if(k===0){
    for(let i=0;i<90*n;i++){const a=i*2.4+t*2,r=S*(.15+rnd(i)*.7)*(1-out(t*1.8-rnd(i+3)*.35))+S*.02,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r,c=Math.cos(a),s=Math.sin(a);
      line(g,px,py,px+c*S*.09,py+s*S*.09,3,'#e9fff6');line(g,px+c*S*.07-s*9,py+s*S*.07+c*9,px+c*S*.07+s*9,py+s*S*.07-c*9,3,col)}
    if(hit)[-.7,.55,0].forEach((a,i)=>{const L=Math.max(W,H)*out((t-.55-i*.07)*6),c=Math.cos(a)*L,s=Math.sin(a)*L;if(L>0){line(g,x-c,y-s,x+c,y+s,18*(1-q)+2,col);line(g,x-c,y-s,x+c,y+s,6*(1-q)+1,'#fff')}});
  }else if(k===1){
    for(let r=2;r>=0;r--)for(let i=0;i<10;i++){const a=i*TAU/10+r*.3+t*.6,L=S*(.13+r*.09)*out(t*1.7-r*.12);g.fillStyle=['#fff0f6','#a8ecff','#4fb8d8'][r]+'cc';g.beginPath();g.ellipse(x+Math.cos(a)*L*.6,y+Math.sin(a)*L*.35,L*.55,L*.18,Math.atan2(Math.sin(a)*.6,Math.cos(a)),0,TAU);g.fill()}
    for(let i=0;i<5;i++)ring(g,x,y+S*.15,S*((t*1.5+i/5)%1)*.8,3,'#9fe8ff88',.3);
    for(let i=0;i<80*n;i++)dot(g,rnd(i)*W,H-((t*1.3+rnd(i+4))%1)*H,1+rnd(i+8)*4,'#c8ffd8cc');
  }else if(k===2){
    const my=-H*.7+(y+H*.7)*Math.pow(Math.min(1,t/.55),3),m=S*(ult?.55:.35);
    g.fillStyle='#6d5b45';g.beginPath();[[-1,.3],[-.55,-.2],[-.3,-.05],[0,-.75],[.3,-.2],[.55,-.35],[1,.3]].forEach(p=>g.lineTo(x+p[0]*m,my+p[1]*m));g.fill();
    if(hit){for(let i=0;i<14;i++){let px=x,py=y+m*.3;for(let j=1;j<6;j++){const nx=x+Math.cos(i*TAU/14)*j*S*.14*q+(rnd(i*9+j)-.5)*40,ny=y+m*.3+Math.sin(i*TAU/14)*j*S*.05*q;line(g,px,py,nx,ny,7-j,'#ffc45a');px=nx;py=ny}}
      for(let i=0;i<50*n;i++){const a=-rnd(i)*Math.PI,v=S*(.3+rnd(i+1)*.7);dot(g,x+Math.cos(a)*v*q,y+m*.3+Math.sin(a)*v*q+q*q*S*.4,3+rnd(i+2)*9,'#9b8366')}}
  }else if(k===3){
    for(let i=0;i<(ult?14:7);i++){const p=out(t*2-rnd(i)*.6),tx=W*rnd(i+2),px=tx-(1-p)*W*.5,py=y+S*.2-(1-p)*H;if(p<1){line(g,px-S*.14,py-S*.2,px,py,8,'#ff5a1f99');dot(g,px,py,9,'#ffe08a')}}
    if(hit){const w=S*(ult?.5:.3)*q*(1+Math.sin(t*60)*.08),gr=g.createLinearGradient(x-w,0,x+w,0);['#ff2a0000','#ff7a18','#fff3b0','#ff7a18','#ff2a0000'].forEach((c,i)=>gr.addColorStop(i/4,c));g.fillStyle=gr;g.fillRect(x-w,0,w*2,H)}
    for(let i=0;i<120*n;i++)dot(g,rnd(i)*W+Math.sin(t*9+i)*14,H-((t*1.6+rnd(i+6))%1)*H,1+rnd(i+3)*3.5,i%2?'#ffb02e':'#ff4d1f');
  }else{
    const p=[],s=S*.24;for(let i=0;i<9;i++)p.push([x+(i%3-1)*s,y+(Math.floor(i/3)-1)*s*.7]);
    p.forEach((a,i)=>{const on=out(t*3-i*.12);ring(g,a[0],a[1],s*.22*on,3,col,.7);p.slice(i+1).forEach(b=>{if(t>.35&&Math.hypot(a[0]-b[0],a[1]-b[1])<s*1.3)line(g,a[0],a[1],b[0],b[1],hit?3:1,'#d8fff0aa')})});
    ring(g,x,y,S*.5*out(t*2),4,col,.7);
    if(hit)p.forEach((a,i)=>{let px=a[0],py=0;for(let j=1;j<=7;j++){const nx=a[0]+(j<7?(Math.random()-.5)*50:0),ny=a[1]*j/7;if(ult||i%2==0)line(g,px,py,nx,ny,3*(1-q)+.5,'#fff');px=nx;py=ny}});
  }
  if(hit){for(let i=0;i<3;i++)ring(g,x,y,S*out(q-i*.15),10*(1-q),'#fff');
    if(q<.3){g.globalAlpha=1-q/.3;g.fillStyle='#fff';g.fillRect(-20,-20,W+40,H+40)}}
}}

cutIn=async function(src,name,skill,col,ms,target,mode){
  const k=HEROES.findIndex(h=>h.n===name);
  const speed=Number(globalThis.HHL9_SPEED)||2;
  if(k<0||(mode!=='skill'&&mode!=='ult')||speed>=4||matchMedia('(prefers-reduced-motion: reduce)').matches)return base.apply(this,arguments);
  const ult=mode==='ult',img=new Image();
  const paintedSrc=typeof window.HHL_HERO_PORTRAIT==='function'?window.HHL_HERO_PORTRAIT(k):src;
  img.src=paintedSrc||src;skipped=false;
  const scale=Math.max(1,speed);
  const L=layer();
  try{
    await L.play(Math.round((ult?1600:850)/scale),intro(img,name,String(skill),col,ult));
    if(skipped)return;
    L.el.style.pointerEvents='none';
    let live=true;const t0=performance.now();
    const amb=now=>{if(!live)return;L.paint((g,W,H)=>{const t=(now-t0)/1000;for(let i=0;i<(ult?55:25);i++){g.globalAlpha=.6;dot(g,(rnd(i)*W+Math.sin(t*2+i)*30),H-((t*(.15+rnd(i+1)*.35)+rnd(i+2))%1)*H,1+rnd(i+3)*3,col)}});requestAnimationFrame(amb)};
    requestAnimationFrame(amb);
    try{await base.apply(this,arguments)}finally{live=false}
    L.el.style.pointerEvents='auto';
    if(!skipped)await L.play(Math.round((ult?1800:900)/scale),finale(k,col,ult));
  }finally{L.el.remove()}
};
})();
