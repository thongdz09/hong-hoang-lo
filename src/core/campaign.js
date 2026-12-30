
/* === MERGED MODULE: src/core/campaign-v12.js === */
/* Hồng Hoang Lộ — V10-V12 Map, Cutscene & Campaign Shell (extracted from index.html) */
(()=>{
const base=cutIn,TAU=Math.PI*2,cl=v=>Math.max(0,Math.min(1,v)),ez=v=>1-(1-cl(v))**3,rnd=i=>{const v=Math.sin(i*127.1+7)*43758.5;return v-Math.floor(v)};
const oc=document.createElement('canvas');oc.width=oc.height=64;
{const o=oc.getContext('2d'),r=o.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'#fff6d0');r.addColorStop(.35,'#ff9a2ecc');r.addColorStop(1,'#ff2a0000');o.fillStyle=r;o.fillRect(0,0,64,64)}
let g;
const al=a=>g.globalAlpha=cl(a),
line=(x,y,u,v,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()},
ring=(x,y,r,c,w,sy=1,n=0)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();if(n){for(let i=0;i<=n;i++)g.lineTo(x+r*Math.cos(i/n*TAU),y+r*Math.sin(i/n*TAU))}else g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke()},
poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(q=>g.lineTo(...q));g.fill()},
orb=(x,y,r,a)=>{al(a);g.drawImage(oc,x-r,y-r,r*2,r*2)},
burst=(x,y,q,R,c)=>{if(q<=0||q>=1)return;al(1-q);ring(x,y,R*.7*ez(q),c,24*(1-q)+2);ring(x,y,R*.45*ez(q),'#fff',8*(1-q)+1)};
// [chiến kỹ, tuyệt kỹ] theo thứ tự HEROES
const FX=[
[(t,x,y,R)=>{for(let k=0;k<3;k++){const q=cl(t*3.4-k);if(!q)continue;const a=[-.6,.65,-.05][k],L=R*.7*ez(q*2),c=Math.cos(a)*L,s=Math.sin(a)*L;al(1.2-q);line(x-c,y-s,x+c,y+s,22*(1-q)+3,'#3dffb0');line(x-c,y-s,x+c,y+s,6*(1-q)+1,'#fff')}},
(t,x,y,R,N)=>{for(let i=0;i<N;i++){const a=i/N*TAU+t*1.6,q=cl((t-.45-rnd(i)*.2)*4),r=R*(.3+(i%3)*.09)*(1-q*q);if(t*3<i/N||q>=1)continue;const c=Math.cos(a),s=Math.sin(a),px=x+c*r,py=y+s*r,L=R*.11;al(1);line(px,py,px-c*L,py-s*L,7,'#3dffb099');line(px,py,px-c*L,py-s*L,2,'#fff');line(px-s*8,py+c*8,px+s*8,py-c*8,3,'#e8c46a')}burst(x,y,(t-.7)/.3,R,'#3dffb0')}],
[(t,x,y,R,N)=>{for(let k=0;k<4;k++){const q=cl(t*1.8-k*.22);al(1-q);if(q)ring(x,y+R*.2,R*.5*q,'#7fd8ff',6*(1-q)+1,.32)}for(let i=0;i<N;i++){const q=(t*1.3+rnd(i))%1;al(Math.sin(q*Math.PI));g.fillStyle='#cff4ff';g.beginPath();g.arc(x+(rnd(i+9)-.5)*R*.7,y+R*.3-q*R*.65,2+rnd(i+3)*4,0,TAU);g.fill()}},
(t,x,y,R,N)=>{for(let l=0;l<3;l++){const n=8+l*2,o=ez(t*1.8-l*.25);for(let i=0;i<n;i++){g.save();g.translate(x,y+R*.1);g.rotate(i/n*TAU+l*.3+t*.5);const L=R*(.46-l*.11)*o;al(.5+l*.1);g.fillStyle=['#5fb8ff','#8ff0c4','#fff0f6'][l];g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.5,-L*.3,L,0);g.quadraticCurveTo(L*.5,L*.3,0,0);g.fill();g.restore()}}for(let i=0;i<N;i++){const q=(t+rnd(i))%1,u=x+(rnd(i+2)-.5)*R,v=y+R*.4-q*R*.9;al(1-q);line(u,v,u+6,v-9,5,'#9dffb0')}}],
[(t,x,y,R)=>{for(let k=0;k<3;k++){const q=cl(t*2-k*.3);al(1-q);if(q)ring(x,y,R*.6*q,'#ffcf6a',12*(1-q)+1,1,6)}for(let i=0;i<16;i++){const a=i/16*TAU,r=R*(.25+.05*Math.sin(t*40+i)),c=Math.cos(a),s=Math.sin(a),e=r+R*.13;al(ez(t*3));line(x+c*r,y+s*r,x+c*e,y+s*e,4,'#ff9d4a')}},
(t,x,y,R,N)=>{const q=cl(t/.6),m=y+R*.2-(1-q**3)*R*1.7,P=[[-.55,0],[-.25,-.35],[-.12,-.26],[.04,-.58],[.24,-.24],[.33,-.3],[.55,0],[.2,.14],[0,.24],[-.2,.14]].map(([a,b])=>[x+a*R,m+b*R]);al(1);poly(P,'#5d4a32');poly([P[3],P[4],P[8]],'#8a6d45');if(t>.6){const u=(t-.6)/.4;for(let i=0;i<N;i++){const a=rnd(i)*TAU,d=R*(.2+rnd(i+4)*.6)*ez(u),px=x+Math.cos(a)*d;al(1-u);line(x,y+R*.35,px,y+R*.35+Math.sin(a)*d*.35,3,'#ffcf6a');g.fillStyle='#b08a55';g.fillRect(px,y+Math.sin(a)*d,9,9)}burst(x,y+R*.2,u,R,'#ffb04a')}}],
[(t,x,y,R)=>{for(let i=0;i<8;i++)for(let k=0;k<6;k++){const q=cl(t*1.1-k*.03),a=i/8*TAU+q*2.4,r=R*.48*ez(q);orb(x+Math.cos(a)*r,y+Math.sin(a)*r,R*.075*(1-k/8),1-k/6)}},
(t,x,y,R,N,H)=>{for(let i=0;i<N*4;i++){const q=(t*1.7+rnd(i))%1,w=R*.36*(1-q*.6)*ez(t*3);orb(x+(rnd(i+5)-.5)*2*w+Math.sin(q*9+i)*9,H-q*H*ez(t*2),R*.11*(1-q)+4,1-q)}burst(x,y,(t-.65)/.35,R,'#ff6a2a')}],
[(t,x,y,R)=>{const s=R*.2;[4,9,2,3,5,7,8,1,6].forEach((n,i)=>{const q=cl(t*14-n);if(!q)return;const u=x+(i%3-1)*s*1.08,v=y+(Math.floor(i/3)-1)*s*1.08;al(q*.3);g.fillStyle='#e8c866';g.fillRect(u-s/2,v-s/2,s,s);al(q);g.strokeStyle='#ffe9a0';g.lineWidth=2;g.strokeRect(u-s/2,v-s/2,s,s);g.fillStyle='#fff';g.font=`${s*.4}px serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('一二三四五六七八九'[n-1],u,v)})},
(t,x,y,R)=>{const r=R*.45*ez(t*2),P=Array.from({length:12},(_,i)=>{const a=i/12*TAU+t*1.4;return[x+Math.cos(a)*r,y+Math.sin(a)*r]});P.forEach((p,i)=>{if(t*28<i)return;al(.9);line(...p,...P[(i+5)%12],2,'#d6b0ff');line(...p,...P[(i+3)%12],1,'#fff');orb(...p,9,1)});al(1);ring(x,y,r,'#d6b0ff',4);ring(x,y,r*1.12,'#ffe9a0',2,1,8);burst(x,y,(t-.7)/.3,R,'#c58aff')}]];
const D=Math.PI/180,pic=m=>m&&m.complete&&m.width&&g.drawImage(m,0,0,256,256),
Q=s=>s.split(';').map(x=>{const[t,...a]=x.split(' '),o={};a.forEach(p=>{const r=p.match(/([a-z]+)(.+)/);o[r[1]]=+r[2]});return[+t,o]}),
at=(K,t)=>{let i=1;while(i<K.length-1&&t>K[i][0])i++;const[t0,a]=K[i-1],[t1,b]=K[i],q=cl((t-t0)/(t1-t0)),e=q*q*(3-2*q),o={};for(const k in{...a,...b})o[k]=(a[k]||0)+((b[k]||0)-(a[k]||0))*e;return o},
HAND=[[162,165],[169,164],[169,172],[174,152],[168,158]],
bone=(L,a,b,c)=>{g.fillStyle=c;g.strokeStyle='#1a1420';g.lineWidth=1.6;g.beginPath();g.arc(0,0,a,Math.PI,0);g.lineTo(b,L);g.arc(0,L,b,0,Math.PI);g.closePath();g.fill();g.stroke();g.translate(0,L)},
dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},
arm=(x,y,a,b,h,ms,w,i)=>{g.save();g.translate(x,y);g.rotate(a*D);bone(23,8,6,h.robe);g.rotate(b*D);
 const r=(a+b)*D,wx=-Math.sin(r)*19,wy=Math.cos(r)*19,sw=Math.sin(ms/150)*5-6;g.save();g.rotate(-r);g.fillStyle=h.robe;g.strokeStyle=h.sash;g.lineWidth=2;g.beginPath();g.moveTo(0,-4);g.lineTo(wx,wy);g.quadraticCurveTo(wx*.7+sw,wy+20,sw,24);g.quadraticCurveTo(-5,14,0,-4);g.fill();g.stroke();g.restore();
 bone(20,6,5,h.robe);line(-6,-4,6,-4,3,h.sash);dot(0,4,5.5,'#ffdcc4');if(w){g.translate(0,4);g.rotate(-r+(w.a||0)*D);g.translate(-HAND[i][0],-HAND[i][1]);pic(w.m)}g.restore()},
leg=(x,y,a,b,h)=>{g.save();g.translate(x,y);g.rotate(a*D);bone(26,8,6,'#33293a');g.rotate(b*D);bone(23,6,4.5,h.trim);g.rotate(-(a+b)*D);g.fillStyle='#241b28';g.beginPath();g.ellipse(3,2,10,5.5,0,0,TAU);g.fill();line(-5,-3,6,-3,2,h.sash);g.restore()},
ribbon=(x,y,d,c,ms)=>{for(let j=1;j<=10;j++){const a=d+Math.sin(ms/160-j*.6)*.55,u=x+Math.cos(a)*9,v=y+Math.sin(a)*9;line(x,y,u,v,8-j*.7,c);x=u;y=v}},
rig=(m,p,i,cx,cy,sz,op,ms)=>{const h=HEROES[i],v=k=>p[k]||0,up=f=>{g.save();g.translate(129,170);g.rotate(v('t')*D);g.translate(-129,-170);f();g.restore()};
g.save();al(op);g.translate(cx,cy);g.scale(sz/256*Math.cos(v('s')),sz/256);g.translate(v('x')-129,v('y')-150);
up(()=>{pic(m.au);g.save();g.translate(129,90);g.rotate((Math.sin(ms/200)*4-v('t')*.4)*D);g.translate(-129,-90);pic(m.bh);g.restore();ribbon(108,128,2.5,h.sash,ms);ribbon(116,160,2.2,h.trim,ms+400);arm(108,122,v('b'),v('be'),h,ms)});
leg(118,172,v('bh'),v('bk'),h);leg(141,172,v('fh'),v('fk'),h);
const front=()=>arm(149,122,v('f'),v('fe'),h,ms+200,{m:m.wp,a:v('w')},i),high=Math.abs(v('f'))>125;
up(()=>{pic(m.tr);high&&front();g.save();g.translate(129,104);g.rotate(v('h')*D);g.translate(-129,-104);pic(m.hd);ms%1900<110&&pic(m.ey);g.restore();high||front()});g.restore()};
// mỗi người 3 lối đánh: thường, chiến kỹ, tuyệt kỹ. t thân, h đầu, f/fe tay trước, b/be tay sau, fh/fk bh/bk chân, x/y dời, s xoay, w vũ khí
const POSE=[
// Hàn Phong: kiếm nhanh, lướt
['0;.3 f45 fe60 w-50 t-8 b20;.55 f-95 fe-5 w40 t14 x30 fh-30 fk24 bh28 b60;.8 f-80 w55 t10 x26 fh-28 fk20 bh24 b50;1',
'0;.12 f-150 fe-25 w-30 t-8;.26 f-35 w80 t14 x24 fh-35 fk30 bh30 b70;.42 f40 fe60 w-60 t-10 x12;.56 f-140 w20 t8 x34 fh-40 fk34 bh26 b50;.68 f-170 fe-20 y-40 fh-60 fk90 bk-70 b120;.84 f-30 w95 t20 y10 x40 fh-45 fk50 bh40 bk-25 b90;1 f-20 w20 x14',
'0;.2 t6 y14 f20 fe60 w-20 b-30 be-120 fh-30 fk50 bh30 bk-50;.45 y-46 f-45 fe-30 w-40 b140 be20 fh-45 fk70 bk-40 h-8;.68 y-40 f-40 w-45 b160 fh-40 fk65 h-10;.76 y-8 t16 f-95 w60 b60 fh-30 fk30 bh28 h6;1 t6 f-70 w45 b30 bh14'],
// Liễu Nguyệt: múa quạt, mềm, tròn
['0;.25 f-40 fe-70 w-40 h8 t-6;.4 f-70 w30 h-6;.55 f-90 fe-20 w70 t8 x12 fh-15 fk20 b50;.75 f-80 w10 b40;1',
'0;.25 f-110 fe-45 w-30 b40 be40 t-6 h-8;.5 f-40 fe-60 w50 b100 t10 h12 y6 fh-20 fk35 bh15 bk-30;.78 f-140 w-20 b130 t-4 h-10 y-14 bk-45;1 f-90 b60',
'0;.18 f30 fe60 b-35 be-80 y10 fh-25 fk45 bh25 bk-45 h12;.35 f-100 w60 b100 y-26 fk80 s2.1;.55 f-130 w-40 b130 y-40 fk90 s6.283;.75 f-150 fe-30 b150 be30 y-30 s6.283 h-10 fk40;1 f-120 b110 s6.283'],
// Thạch Cương: quyền nặng, tấn thấp
['0;.35 f40 fe-90 b-30 be-60 t-12 x-8;.52 f-90 b50 be-70 t14 x36 fh-45 fk45 bh40 bk-10 y8;.8 f-88 t12 x32 fh-42 fk40 bh36 y8;1',
'0;.2 f-60 fe-100 b60 be100 y-10 fh-60 fk90;.35 fh-35 fk40 bh35 bk-40 y12 f-50 b50;.5 f-40 fe100 b40 be-100 y12 fh-35 fk40 bh35 bk-40;.62 f-100 fe-90 b100 be90 h-16 y10 fh-35 fk40 bh35 bk-40;.85 f-105 fe-95 b105 be95 h-18 y12 fh-36 fk42 bh36 bk-42;1 f-40 b40',
'0;.22 t14 y24 f30 fe-40 b-30 be40 fh-50 fk85 bh45 bk-80;.48 y-66 t-12 f-165 fe-25 b165 be25 fh-65 fk100 bh20 bk-90 h-10;.6 y-60 t-16 f-175 fe-35 b175 be35 fh-65 fk100 bk-85;.7 y22 t24 x18 f-35 b35 fh-55 fk70 bh55 bk-60 h12;1 y14 t14 f-30 b30 fh-40 fk50 bh36 bk-40'],
// Diệm Linh: xoay trượng, bay
['0;.3 f30 fe80 w-60 t-10 x-6;.55 f-90 w70 t12 x20 fh-25 fk18 bh22 b-30;.8 f-85 w70 x16;1',
'0;.2 f-60 fe-40 b30;.45 f-100 w360 b90 y-10;.65 f-140 fe-20 w720 b120 y-16 fh-25 fk45 t-8;.8 f-85 w800 b-40 t18 x20 fh-35 fk28 bh28;1 f-60 w720 b30',
'0;.2 f20 fe90 b-30 be-90 y12 h12 fh-30 fk50 bh30 bk-50;.42 y-34 f-60 b110 fk60 bk-30;.62 y-50 f-165 fe-10 w-30 b165 be15 h-16 t-10 fk45 bk-35;.74 y-6 f-80 w95 b60 t22 x22 fh-40 fk35 bh30 h6;1 f-70 w60 b45 t8 x10'],
// Tạ Vân Chi: bộ pháp cửu cung, kết ấn
['0;.3 f20 fe100 b-20 be-100 h8;.52 f-90 fe-10 w30 b-30 be-120 t8 x14 fh-20 fk16 bh20;.8 f-85 w30 b-30 be-120 x12;1',
'0;.15 x-24 fh-45 fk70 f-60 b60;.3 x-24 y8 fh-15 fk20 f30 fe110 b-30 be-110;.45 x24 bh45 bk-70 f-80 b80;.6 x24 y8 bh15 bk-20 f30 fe120 b-30 be-120;.8 f-110 fe-20 b110 be20 h-10 y-8 fh-20 fk30;1 f-70 b60',
'0;.2 f30 fe110 b-30 be-110 y8 h12;.45 f-90 b90 y-24 s3.14 fh-30 fk55;.62 f-155 fe-10 w-20 b155 be10 y-40 s6.283 h-12 fh-40 fk70 bk-30;.76 f-90 w40 b-50 be-60 y-6 s6.283 t18 x16 fh-40 fk38 bh30;1 f-75 b30 s6.283 t6']
].map(a=>a.map(Q));
const AMB=['#7dffb8','#bfeaff','#d0a468','#ff8a3a','#e3c2ff'];
const play=(i,mode,name,skill,col,tu)=>new Promise(done=>{
 document.getElementById('hsr')?.remove();
 const ult=mode==='ult',basic=mode==='basic',h=HEROES[i],k=basic?'single':(ult?h.ul:h.sk).k,o=document.createElement('div');o.id='hsr';o.style.setProperty('--c',col);
 o.innerHTML='<canvas></canvas><i style="top:0"></i><i style="bottom:0"></i><div><small></small><b></b></div><span>Chạm để bỏ qua</span>';
 const cv=o.querySelector('canvas'),W=cv.width=innerWidth,H=cv.height=innerHeight,R=Math.min(W,H),ctx=cv.getContext('2d'),ttl=o.querySelector('div');
 const load=s=>{const m=new Image();m.src=s;return m},m={};for(const key in PARTS['h'+i])m[key]=load(PARTS['h'+i][key]);
 const ts=(['healall','teamBuff'].includes(k)?S.party.filter(alive):['aoe','teamUlt','taunt'].includes(k)?C.foes.filter(alive):[tu||C.foes.find(alive)]).filter(Boolean).slice(0,4).map(u=>load(SPRU[u.spr]));
 ttl.children[0].textContent=name;ttl.children[1].textContent=skill;document.body.append(o);
 const K=POSE[i][basic?0:ult?2:1],intro=0,total=Math.max(650,(ult?4600:basic?1400:2700)/(globalThis.HHL9_SPEED||2)),hitAt=basic?.52:.72,t0=performance.now(),N=LOW_POWER_VISUAL?16:30,ally=['heal','healall','teamBuff'].includes(k);
 let over=false,hit=false;
 const end=()=>{if(over)return;over=true;o.remove();done()};
 o.onclick=end;setTimeout(end,total+500);
 const frame=now=>{if(over)return;const ms=Math.max(0,now-t0);if(ms>total)return end();
  g=ctx;al(1);g.globalCompositeOperation='source-over';
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#05060f');bg.addColorStop(.7,h.trim);bg.addColorStop(1,'#05060f');g.fillStyle=bg;g.fillRect(0,0,W,H);
  for(let j=0;j<N*2;j++){const q=(ms/(1400+rnd(j)*1600)+rnd(j+3))%1,px=rnd(j+7)*W+Math.sin(q*7+j)*18,py=i===2||i===1&&j%2?q*H:H*(1-q),r=2+rnd(j+11)*4;al(.7*Math.sin(q*Math.PI));
   g.save();g.translate(px,py);g.rotate(q*9+j);g.fillStyle=AMB[i];g.beginPath();i===2?g.rect(-r,-r,r*2,r*1.6):i===4?g.rect(-r*.7,-r*1.8,r*1.4,r*3.6):g.ellipse(0,0,r*(i===3?.7:1.8),r*.7,0,0,TAU);g.fill();g.restore()}
  if(ms<intro){const q=ms/intro,sz=R*(2.1-.6*ez(q));al(.25);dot(W/2,H*.45,R*.55,col);
   rig(m,at(Q('0;1 f-40 fe-70 b30 be30 h-8 t-4'),q),i,W*.5-(1-ez(q*2))*W*.15,H*.45+66*sz/256,sz,cl(q*5)*cl((1-q)*6),ms)}
  else{const a=cl((ms-intro)/(total-intro-250)),n=ts.length,z=Math.min(R*.34,W*.62/(n||1)),tx=W*.7,ty=H*.28,sz=Math.min(R*.74,H*.4),cx=W*.34,cy=H*.64,hq=cl((a-hitAt)*4);
   al(.8);const fy=cy+sz*.33;ring(cx,fy,sz*.36,col,3,.28);ring(cx,fy,sz*.27,AMB[i],1.5,.28);for(let j=0;j<8;j++){const u=ms/600+j*TAU/8;dot(cx+Math.cos(u)*sz*.315,fy+Math.sin(u)*sz*.088,3,AMB[i])}
   al(1);ts.forEach((u,j)=>{if(!u.complete)return;g.save();g.translate(Math.min(tx+(j-(n-1)/2)*z*.62,W-z/2),ty+(j%2)*z*.45);if(!ally&&hq>0&&hq<1){g.translate(Math.sin(hq*Math.PI)*16+Math.sin(ms/17)*6,0);g.rotate(.25*Math.sin(hq*Math.PI))}g.drawImage(u,-z/2,-z/2,z,z);g.restore()});
   g.globalCompositeOperation=ult&&i===2?'source-over':'lighter';
    if(basic){FX[i][0](cl(a*1.8),tx,ty,R*.32,N/2,H);}
   else FX[i][+ult](a,tx,ty,R*.5,N,H);
   g.globalCompositeOperation='source-over';
   const pose=q=>{const p=at(K,q);p.t=(p.t||0)+Math.sin(ms/260)*1.5;return p},p1=pose(a),p0=pose(a-.04);
   if(Math.abs((p1.f||0)-(p0.f||0))+Math.abs((p1.x||0)-(p0.x||0))>14)rig(m,p0,i,cx,cy,sz,.22,ms);
   rig(m,p1,i,cx,cy,sz,1,ms);
   if(hq>0&&hq<1){g.globalCompositeOperation='lighter';al(1-hq);for(let j=0;j<16;j++){const u=j/16*TAU+rnd(j),r=R*.3*ez(hq)*(.6+rnd(j+2));line(tx+Math.cos(u)*r*.5,ty+Math.sin(u)*r*.5,tx+Math.cos(u)*r,ty+Math.sin(u)*r,4*(1-hq)+1,j%2?'#fff':AMB[i])}ring(tx,ty,R*.35*ez(hq),col,6*(1-hq)+1);g.globalCompositeOperation='source-over'}
   if(a>hitAt){if(!hit){hit=true;o.animate([{translate:'0 0'},{translate:'-9px 5px'},{translate:'8px -6px'},{translate:'0 0'}],280)}al((ult?.6:.25)*(1-(a-hitAt)*9));g.fillStyle='#fff';g.fillRect(0,0,W,H)}}
  ttl.style.opacity=cl((ms-intro*.45)/180);
  requestAnimationFrame(frame)};
 requestAnimationFrame(frame);
});
cutIn=async function(src,name,skill,col,ms,tu,mode){
 const i=HEROES.findIndex(h=>h.n===name);
 if(!FX[i]||!PARTS['h'+i]||!['basic','skill','ult'].includes(mode)||matchMedia('(prefers-reduced-motion:reduce)').matches)return base.apply(this,arguments);
 return play(i,mode,name,skill,col||'#d8ae55',tu).catch(e=>{console.error(e);document.getElementById('hsr')?.remove()});
};
})();
;
// Khám phá trực tiếp và đội hình đi bộ.
let v10Trail=[],v10Path=[],v10Last=0,v10Phase=0,v10Owner=null;
const v10Layers={};
for(const id of Object.keys(V9Core.rooms))if(!['battle','elite','cache','market','refuge','archive','site'].includes(id))delete V9Core.rooms[id];
for(const id of ['relic','puzzle','secret'])delete V9Core.achievements[id];
V9Core.achievements.puzzle=['Giải trận','Giải đúng một mê trận.'];
V9Core.achievements.codex[1]='Khám phá 8 loại điểm và thử thách trên bản đồ.';
const v10Endings=V9Core.availableEndings;
V9Core.availableEndings=v=>{
  const list=v10Endings(v);
  if(v.flags.mercy>=2&&v.flags.records>=2&&v.flags.truth>=2)list.push(V9Core.endings[4]);
  return list;
};
function v10WalkLayers(key){
  if(!PARTS[key])return null;
  if(!v10Layers[key]){
    const layers={};for(const k of ['au','bl','ba','tr','hd','fl','fa','wp','fx']){
      const im=new Image();im.src=PARTS[key][k];layers[k]=im;
    }
    v10Layers[key]=layers;
  }
  const layers=v10Layers[key];return Object.values(layers).every(im=>im.complete&&im.naturalWidth)?layers:null;
}
const v10Mini=document.createElement('canvas');
v10Mini.id='v10-mini';v10Mini.width=164;v10Mini.height=164;
v10Mini.hidden=true;v10Mini.tabIndex=0;v10Mini.setAttribute('role','button');v10Mini.setAttribute('aria-label','Mở bản đồ khám phá');
document.body.appendChild(v10Mini);
function v10Minimap(){
  if(!S||!S.g||C||!document.body.classList.contains('game-started')){v10Mini.hidden=true;return;}
  v10Mini.hidden=false;
  const c=v10Mini.getContext('2d'),u=4;
  c.fillStyle='#100d09';c.fillRect(0,0,164,164);
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    if(!S.seen[y][x])continue;
    c.fillStyle=S.g[y][x]?'#8e7952':'#211b13';c.fillRect(x*u,y*u,u,u);
    if(S.marks[y][x]){c.fillStyle=S.marks[y][x]==='D'?'#bda1ff':'#f0c365';c.fillRect(x*u,y*u,u,u);}
  }
  for(const m of S.mons)if(S.seen[m.y][m.x]){c.fillStyle=m.boss?'#ff604c':'#cb7350';c.fillRect(m.x*u,m.y*u,u,u);}
  c.strokeStyle='#fff0b4';c.lineWidth=1;c.strokeRect(S.p.x*u-1,S.p.y*u-1,6,6);
  c.fillStyle='#fff0b4';c.fillRect(S.p.x*u,S.p.y*u,u,u);
}
function v10ResetTrail(){
  if(!S)return;
  VX=S.p.x;VY=S.p.y;v10Owner=S;v10Last=0;
  const start={x:VX,y:VY},dirs=[[-1,0],[0,1],[0,-1],[1,0]];
  function extend(path){
    if(path.length===4)return path;
    const p=path[path.length-1];
    for(const [dx,dy] of dirs){
      const x=p.x+dx,y=p.y+dy;
      if(!S.g[y]?.[x]||path.some(q=>q.x===x&&q.y===y))continue;
      const result=extend([...path,{x,y}]);if(result)return result;
    }
    return null;
  }
  v10Path=extend([start])||[start];v10Trail=v10Path.length===4?v10Path.map(p=>({...p})):Array.from({length:4},()=>({...start}));
}
function v10DrawParty(t,ts,cen){
  if(!S)return;
  if(!v10Trail.length)v10ResetTrail();
  const dt=v10Last?Math.min(.05,(t-v10Last)/1000):.016;v10Last=t;
  const head=v10Path[0];
  if(!head||Math.hypot(head.x-VX,head.y-VY)>.005)v10Path.unshift({x:VX,y:VY});
  // Lấy vị trí dọc đường đã đi để cả đội rẽ theo trưởng đội.
  let length=0;
  for(let i=1;i<v10Path.length;i++){
    const a=v10Path[i-1],b=v10Path[i],d=Math.hypot(b.x-a.x,b.y-a.y);
    if(length+d>4.2){const k=(4.2-length)/d;v10Path[i]={x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};v10Path.length=i+1;break;}
    length+=d;
  }
  v10Trail=Array.from({length:4},(_,i)=>{
    let remaining=i*.82;
    for(let j=1;j<v10Path.length;j++){
      const a=v10Path[j-1],b=v10Path[j],d=Math.hypot(b.x-a.x,b.y-a.y);
      if(d&&remaining<=d){const k=remaining/d;return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};}
      remaining-=d;
    }
    return {...v10Path[v10Path.length-1]};
  });
  const moving=Math.abs(VX-S.p.x)+Math.abs(VY-S.p.y)>.025;
  if(moving)v10Phase+=dt*11;
  const center=VIEW>>1;
  for(let i=S.party.length-1;i>=0;i--){
    const h=S.party[i];if(!h||!v10Trail[i])continue;
    const p=v10Trail[i],x=(p.x-VX+center+.5)*ts,y=(p.y-VY+center+.5)*ts;
    const img=SPR[h.spr];if(!img)continue;
    const z=ts*1.32,phase=v10Phase+i*.8,step=moving?Math.sin(phase):0,top=-z*.7;
    ctx.save();ctx.translate(x,y);ctx.scale(FACE,1);
    ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(0,z*.26,z*.28,z*.075,0,0,Math.PI*2);ctx.fill();
    const layers=v10WalkLayers(h.spr);
    if(layers){
      const draw=im=>ctx.drawImage(im,-z/2,top,z,z);
      draw(layers.au);
      // Hai chân xoay luân phiên quanh hông, phần thân giữ ổn định.
      for(let side=0;side<2;side++){
        const hipX=(side?1:-1)*z*.08,hipY=top+z*45/64,im=layers.bl,w=im.naturalWidth,hh=im.naturalHeight;
        ctx.save();ctx.translate(hipX,hipY);ctx.rotate(step*(side?1:-1)*.19);ctx.translate(-hipX,-hipY);
        ctx.drawImage(im,side*w/2,0,w/2,hh,-z/2+side*z/2,top,z/2,z);ctx.restore();
      }
      for(const k of ['ba','tr','hd','fl','fa','wp','fx'])draw(layers[k]);
    }else ctx.drawImage(img,-z/2,top,z,z);
    ctx.restore();
  }
  v10Minimap();
}
function v10Wake(){
  if(MAP_FRAME_ACTIVE||!S||C||$('map-area').hidden||document.hidden)return;
  MAP_FRAME_ACTIVE=true;requestAnimationFrame(v10Frame);
}
function v10Frame(t){
  if(!S||C||$('map-area').hidden||document.hidden){MAP_FRAME_ACTIVE=false;return;}
  const k=.27;if(S.p.x>VX+.04)FACE=1;else if(S.p.x<VX-.04)FACE=-1;
  VX+=(S.p.x-VX)*k;VY+=(S.p.y-VY)*k;
  for(const m of S.mons){m.vx??=m.x;m.vy??=m.y;m.vx+=(m.x-m.vx)*k;m.vy+=(m.y-m.vy)*k;}
  drawMap(t);
  const settled=Math.hypot(VX-S.p.x,VY-S.p.y)<.01&&S.mons.every(m=>Math.hypot(m.vx-m.x,m.vy-m.y)<.01);
  if(!settled)requestAnimationFrame(v10Frame);else MAP_FRAME_ACTIVE=false;
}
function v10Next(){
  document.body.classList.add('v9-active','v10-active');
  if(!S.v9){v9Finished=false;v9Decision=null;S.v9=V9Core.create(Date.now()>>>0);S.gold=45;S.mats=3;v9Ach('first');}
  else if(S.floor>=49){v9OpenEnding();return;}
  else V9Core.advance(S.v9);
  S.floor++;S.week=weekOf(S.floor);S.zone=zoneAt(S.floor).name;
  v9Meta.best=Math.max(v9Meta.best,S.floor);v9Check();v9SaveMeta();
  S.routeActive=false;S.routeChoosing=false;S.routeReturnToChoice=false;S.routeChoices=null;
  Object.assign(S,genFloor(S.floor));bakeMap();reveal();v10ResetTrail();
  V9Core.record(S.v9,'Bước vào '+S.zone+' · Tầng '+S.floor+'.');
  paint();v9SaveHub();v10Wake();
  if(floorInWeek(S.floor)===1){
    const ch=V9Core.chapters[S.week-1];
    const opening=S.floor===1?[P_('p','Bạn tỉnh dậy bên một chiếc chuông vỡ. Trên cổ tay là một dấu ấn chưa từng có. Từ sâu trong chuông, giọng Tịch Lam cất lên. Cô là sử quan đã mất thân xác, chỉ còn có thể đồng hành qua những trang ký ức.'),P_('p','Muốn tìm lại tên của mình và những người bị xóa khỏi thế giới, cả đội phải lần theo bản án qua bảy vùng đất. Mỗi lối xoáy được giữ bởi một thủ lĩnh.','sm')]:[];
    openPanel(ch.name,[...opening,...(S.floor===1?[]:[P_('p',ch.intro)]),P_('p',ch.boss,'sm')],[{l:'Tiếp tục khám phá',f:closePanel}]);
  }
}
async function v10End(code){
  if(!C)return;
  C.over=true;v9Decision=null;
  if(code==='lose'){sfx('lose');v9FinishRun(null);return;}
  v9ResolvingWin=true;
  try{
    const boss=C.foes.some(f=>f.boss),regionBoss=C.foes.some(f=>f.regionBoss),elite=C.foes.some(f=>f.elite),xp=C.xp;
    S.party.forEach(h=>{if(h.cult)h.cult.swordTarget=null;});
    addXp(xp);S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*.12)));
    if(boss)S.v9.tonics=2;
    C=null;restorePartyLane();$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
    document.getElementById('v11-cinema')?.remove();
    document.getElementById('han-sword-awakening')?.remove();
    if(document.activeElement&&typeof document.activeElement.blur==='function')document.activeElement.blur();
    if(elite)v9Ach('elite');if(boss)v9Ach('boss');
    S.v9.pending=null;
    if((boss||elite)&&S.runBoons)await chooseRunBoon('Chiến thắng');
    if(boss&&S.v9.chapter<6){
      S.party.forEach(h=>{h.base.atk+=8;h.base.hp+=45;h.base.def+=4;recalc(h);});
      if(S.v9.flags.mercy>=2)S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*.08)));
      v9RewardGate('normal');msg('Phá phong ấn · Cả đội tăng căn cơ.');
    }
    S.v9.pending=null;v9ResolvingWin=false;
    V9Core.record(S.v9,'Thắng trận · '+xp+' tu vi'+(boss?' · Phá phong ấn tầng.':'.'));
    if(regionBoss){
      S.v9.pending={type:'v10-climax',chapter:S.v9.chapter};v9ResolvingWin=false;
      paint();v9SaveHub();v10Climax();return;
    }
    paint();v9SaveHub();v10Wake();
  }finally{
    v9ResolvingWin=false;
    if(typeof v12Update==='function')v12Update();
  }
}
// Hậu quả ở cuối mỗi vùng nối trực tiếp với chặng tiếp theo.
const v10Climaxes=[
  ['Sơn Quân cúi đầu khi chuông ngừng ngân. Tịch Lam nhặt được một trang giấy lạnh buốt, trên đó có tên những người vừa trở về.','Gọi tên người mất tích','mercy','Chép dòng chữ trên chuông','records','Hàn Uyên là nơi cất bản án gốc.'],
  ['Huyền Giao trả lại trang án. Tịch Lam nhận ra nét chữ của mình trong phần bị sửa, dù cô chưa từng nhớ mình đã viết nó.','Hứa giữ kín tên người chép','pact','Đối chiếu nét mực với bản gốc','truth','Mực đỏ dẫn về lò lửa ở Xích Viêm.'],
  ['Viêm Xà rời lò. Cửu Đăng mở đường dẫn nhiệt phụ, còn người dân tự nguyện góp linh thạch để giữ thành phố ấm.','Cùng dân thành chia sẻ gánh nặng','pact','Ghi lại cách vận hành lò','records','Trong tro hiện ra đường đến thành không bóng.'],
  ['Quân Chủ Vạn Cốt nhớ lại tên mình khi nghe một lời thú nhận. Những bóng người trên tường lần lượt tìm về những chiếc bát trống.','Trả thẻ tên cho các gia đình','mercy','Đọc tên người đầu tiên bị xóa','truth','Tên ấy xuất hiện trong lời thề bên kia biển.'],
  ['Hải Chủ thôi gọi những lời thề cũ. Người lái đò trả giọng nói cho Tịch Lam, và cô nhớ mình từng tự xóa tên để bảo vệ cuốn sử.','Cùng viết một lời thề tự nguyện','pact','Giữ thư làm chứng cho Tịch Lam','records','Dòng nước rút đi, để lộ bậc thang lên Cửu Thiên.'],
  ['Lôi Tướng ngừng điều khiển cỗ máy. Qua những vết nứt, đội thấy nhiều phiên bản của mình đã đi đến đây rồi quay lại.','Cho những bản sao được nghỉ ngơi','mercy','Tìm nguyên nhân vòng lặp','truth','Tịch Lam nhớ ra trang trắng nằm ở Táng Tiên Cấm Địa.'],
  ['Tinh Uyên tan thành những chữ ký. Tịch Lam ngồi vào chiếc ghế trống, đặt bút trước trang giấy và chờ quyết định của cả đội.','Mời mọi người cùng viết','pact','Giữ ký ức của những người đã mất','mercy','Hãy đến lối xoáy cuối cùng để quyết định số phận trang giấy.']
];
function v10Climax(){
  const c=v10Climaxes[S.v9.chapter];
  openPanel('HỒI KẾT · '+V9Core.chapters[S.v9.chapter].name,[P_('p',c[0]),P_('p',c[5],'sm')],[1,3].map(i=>({l:c[i],f:()=>{
    V9Core.flag(S.v9,c[i+1]);V9Core.record(S.v9,c[i]);S.v9.pending=null;
    S.mats+=2;closePanel();v9SaveHub();v10Wake();
  }})));
}
const v10Pending=v9OpenPending;
v9OpenPending=function(){
  if(S?.v9?.pending?.type==='v10-climax'){v10Climax();return;}
  if(S?.v9?.pending?.type==='v10-site'){v10Site(S.v9.pending);return;}
  return v10Pending();
};
function v10Site(p){
  const site=V9Core.sites[S.v9.chapter][p.index],key=S.v9.chapter+':'+p.index;
  openPanel(site[0],[P_('p',site[1])],[2,5].map(i=>({l:site[i],f:()=>{
    S.marks[p.y][p.x]=null;V9Core.flag(S.v9,site[i+1]);v9SiteReward(site[i+2]);
    S.v9.sites??=[];v9Unique(S.v9.sites,key);v9Unique(v9Meta.sites,key);v9SaveMeta();v9Check();
    V9Core.record(S.v9,site[0]+' · '+site[i]);S.v9.pending=null;closePanel();v9SaveHub();
  }})));
}
function v10Story(x,y){
  const ch=V9Core.chapters[S.week-1],key='story'+S.week;
  if([2,4].includes(S.v9.step)){
    const index=[0,1].find(i=>!(S.v9.sites||[]).includes(S.v9.chapter+':'+i));
    if(index!==undefined){v9Visit('site');S.v9.pending={type:'v10-site',index,x,y};v9SaveHub();v10Site(S.v9.pending);return;}
  }
  const n=ch.entries.findIndex((_,i)=>!S.v9.lore.includes((S.week-1)+':'+i));
  if(n<0){S.marks[y][x]=null;openPanel('TÀNG THƯ',[P_('p','Bạn đã ghi lại mọi mảnh ký ức ở vùng này.')],[{l:'Rời đi',f:closePanel}]);return;}
  const e=ch.entries[n%ch.entries.length],id=(S.week-1)+':'+(n%ch.entries.length);
  const known=S.v9.lore.includes(id);
  openPanel(e[0],[P_('p',e[1])],known?[{l:'Rời đi',f:closePanel}]:[2,4].map(i=>({l:e[i+1],f:()=>{
    S.marks[y][x]=null;V9Core.flag(S.v9,e[i]);v9Unique(S.v9.lore,id);v9Unique(v9Meta.lore,id);v9SaveMeta();v9Ach('archive');v9Check();
    V9Core.record(S.v9,e[0]+' · '+e[i+1]);S.mats++;closePanel();v9SaveHub();
  }})));
}
const v10Tile=tile;
tile=function(k,x,y){
  const type={E:'archive',C:'cache',F:'refuge',S:'market'}[k];if(type)v9Visit(type);
  if(k==='E'){v10Story(x,y);return;}
  return v10Tile(k,x,y);
};
const v10Battle=startBattle;
startBattle=function(m){
  v9Visit(m.boss?'gate':'battle');
  S.v9.pending={type:'battle',gate:'normal'};
  v10Battle(m);
  if(C.foes.some(f=>f.elite))v9Visit('elite');
  for(const f of C.foes){f.hp=Math.round(f.hp*1.30);f.max=f.hp;f.atk=Math.round(f.atk*1.22);f.def=Math.round(f.def*1.15);f.spd+=12+(S.week-1)*2;}
  if(m.boss){
    C.foes[0].hp=Math.round(C.foes[0].hp*1.12*(1-Math.min(.1,Math.floor(S.v9.flags.truth/2)*.05)));
    C.foes[0].max=C.foes[0].hp;
  }
  C.xp=Math.round(C.xp*1.4);v9BattleTools();paint();v9SaveBattle('battle-start');
};
nextFloor=v10Next;end=v10End;wakeMapLoop=v10Wake;v9RenderHub=()=>{};
function v10FullMap(){
  if(typeof window.__hhlReconcileUI==='function')window.__hhlReconcileUI();
  if(!S||C||!S.g)return;
  if(S.open&&(S.v9?.pending||document.getElementById('hhl-talk-overlay')))return;
  const map=document.createElement('canvas');map.width=328;map.height=328;map.className='v10-full-map';
  const g=map.getContext('2d'),u=8;g.fillStyle='#100d09';g.fillRect(0,0,328,328);
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    if(!S.seen[y][x])continue;
    g.fillStyle=S.g[y][x]?'#8e7952':'#211b13';g.fillRect(x*u,y*u,u,u);
    if(S.marks[y][x]){g.fillStyle=S.marks[y][x]==='D'?'#bda1ff':'#f0c365';g.fillRect(x*u+2,y*u+2,4,4);}
  }
  for(const m of S.mons)if(S.seen[m.y][m.x]){g.fillStyle=m.boss?'#ff604c':'#cb7350';g.fillRect(m.x*u+1,m.y*u+1,6,6);}
  g.strokeStyle='#fff0b4';g.lineWidth=2;g.strokeRect(S.p.x*u-1,S.p.y*u-1,10,10);
  openPanel('BẢN ĐỒ KHÁM PHÁ',[map,P_('p','Trắng · Đội hình / Tím · Lối xoáy / Đỏ · Yêu thú / Vàng · Điểm khám phá, cốt truyện & kết giao','sm'),P_('p','Dùng phím mũi tên, WASD, nút hướng hoặc vuốt trên bản đồ để đi.','sm')],[{l:'Trở lại hành trình',f:closePanel}]);
}
openMap=v10FullMap;$('mapb').textContent='🗺 Bản đồ';$('mapb').onclick=()=>openMap();
v10Mini.onclick=v10FullMap;v10Mini.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();v10FullMap();}};
// V9 dùng cùng bộ lưu. Sau khi tiếp tục cần khôi phục vị trí đội hình.
const v10Paint=paint;
paint=function(){v10Paint();if(S&&S.v9){
  document.body.classList.add('v10-active');
  if(!C&&(v10Owner!==S||!v10Trail.length))v10ResetTrail();
  v10Minimap();v10Wake();
}};
;
// Hành trình, chiêu mộ và vật phẩm chiến đấu.
const V11_RECRUITS=[
 {place:'Bến Chuông Vỡ',line:'Hàn Phong từng canh chiếc chuông đầu tiên. Anh nhận ra dấu ấn trên tay bạn là nét kiếm của người đã biến mất khỏi sử sách.',join:'Tôi sẽ dẫn đường. Lần này tôi muốn biết mình đã bảo vệ ai.',gift:'Trao bản đồ đường kiếm',end:'Hàn Phong đặt kiếm bên chiếc chuông đã im, nhận việc ghi tên những người từng canh giữ.'},
 {place:'Suối Thanh Tâm',line:'Liễu Nguyệt chữa thương cho những người đi lạc. Cô giữ một lọ nước chứa tiếng gọi của em mình, người đã bị xóa khỏi ký ức.',join:'Cho tôi đi cùng. Nếu còn một tiếng gọi, tôi sẽ tìm được em ấy.',gift:'Tặng hai bình hồi linh',end:'Liễu Nguyệt nghe lại tiếng em trong dòng nước mới và mở một nơi chữa thương bên suối.'},
 {place:'Trạm Trấn Nhạc',line:'Thạch Cương giữ lối qua núi cho đoàn dân chạy nạn. Ông biết phong ấn được dựng bằng lời thề cưỡng ép.',join:'Đường này cần người đứng trước. Tôi đi cùng các vị.',gift:'Tặng một bình cứu viện',end:'Thạch Cương trở về sửa trạm núi, để người qua đường có chỗ nghỉ chân.'},
 {place:'Lò Tro Đỏ',line:'Diệm Linh từng chép công thức của lò thiên hỏa. Khi biết ký ức bị dùng làm nhiên liệu, cô đã giấu bản chép trong tro.',join:'Tôi sẽ tìm Cửu Đăng. Có một cách giữ lửa mà không lấy đi tên của ai.',gift:'Tặng hai ấn hỏa',end:'Diệm Linh cùng Cửu Đăng xây lò mới, dùng linh thạch được góp tự nguyện.'},
 {place:'Đài Cửu Cung',line:'Tạ Vân Chi phát hiện trận đồ trên trời thiếu một ô. Ô trống ấy là chỗ dành cho một người tự chọn số phận.',join:'Tôi sẽ giải trận đồ cùng các vị. Hãy để ô cuối do người sống quyết định.',gift:'Tặng một phù hộ mạch',end:'Tạ Vân Chi để trống ô cuối trong trận đồ, dạy học trò cách cùng nhau viết nó.'}
];
const V11_ITEMS={
 heal:{n:'Bình Thanh Tâm',icon:'✚',d:'Hồi 35% sinh lực tối đa cho một đồng đội.',type:'ally',price:24},
 team:{n:'Phù Hộ Mạch',icon:'✧',d:'Hồi 22% sinh lực tối đa cho mọi đồng đội còn sống.',type:'team',price:42},
 fire:{n:'Ấn Hỏa',icon:'✦',d:'Gây sát thương lên một địch theo Công của người dùng.',type:'enemy',price:32},
 revive:{n:'Ngọc Hoàn Sinh',icon:'◇',d:'Hồi sinh một đồng đội với 25% sinh lực.',type:'fallen',price:70}
};
function v11State(){
  if(!S)return null;
  S.v11??={seconds:0,nextWave:35,noise:0,tick:0,bonds:{},seenChapters:[],supplies:{heal:2,team:1,fire:2,revive:1}};
  return S.v11;
}
newParty=function(){return [makeHero(START_HERO_INDICES[0]??0)];};
const v11Gen=genFloor;
function v11Distances(g,x,y){
  const d=Array.from({length:ROWS},()=>Array(COLS).fill(-1)),q=[[x,y]];d[y][x]=0;
  for(let i=0;i<q.length;i++)for(const [dx,dy] of DIRS){const nx=q[i][0]+dx,ny=q[i][1]+dy;
    if(nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&g[ny][nx]&&d[ny][nx]<0){d[ny][nx]=d[q[i][1]][q[i][0]]+1;q.push([nx,ny]);}}
  return d;
}
function v11Owned(){return new Set([...S.party,...(S.reserve||[])].map(h=>h.heroId||h.n));}
function v11Candidate(){
  const owned=v11Owned(),count=owned.size;
  if(count>=5||S.floor<[0,2,4,6,8][count])return -1;
  return HEROES.findIndex(h=>!owned.has(h.n));
}
function v11Free(map,min,max){
  const d=v11Distances(map.g,map.p.x,map.p.y),list=[];
  for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++)if(d[y][x]>=min&&d[y][x]<=max&&!map.marks[y][x]&&!map.mons.some(m=>m.x===x&&m.y===y))list.push({x,y});
  return list;
}
genFloor=function(floor){
  const map=v11Gen(floor),v=v11State();
  // Giữ thủ lĩnh và đặt số quái ban đầu theo quy mô đội.
  const limit=Math.min(30,5+S.party.length*2+Math.floor(floor*.22)+Math.floor((v?.seconds||0)/70));
  let count=0;map.mons=map.mons.filter(m=>m.boss||++count<=limit);
  const index=v11Candidate();
  if(index>=0){const spots=v11Free(map,3,7);
    if(spots.length){const p=spots[rnd(spots.length)];map.marks[p.y][p.x]='R';map.recruitIndex=index;}}
  if(v){v.noise=0;v.tick=0;v.nextWave=v.seconds+35;}
  return map;
};
const v11NextBase=nextFloor;
nextFloor=function(){v11State();v11NextBase();};
function v11Recruit(x,y){
  const i=S.recruitIndex??v11Candidate(),h=HEROES[i],r=V11_RECRUITS[i];
  if(!h||v11Owned().has(h.n)){S.marks[y][x]=null;S.v9.pending=null;closePanel();return;}
  S.v9.pending={type:'v11-recruit',x,y};v9SaveHub();
  openPanel(r.place+' · '+h.n,[P_('p',r.line),P_('p','“'+r.join+'”'),P_('p',h.r+' · '+h.path+' · '+r.gift,'sm')],[
    {l:'Mời '+h.n+' đồng hành',f:()=>{
      const lv=Math.max(1,Math.round(S.party.reduce((n,a)=>n+a.lv,0)/S.party.length));
      const hero=makeHero(i,lv);S.reserve??=[];
      if(S.party.length<5)S.party.push(hero);else S.reserve.push(hero);
      S.marks[y][x]=null;S.v9.pending=null;S.recruited??={};S.recruited[h.n]=true;
      if(S.v12?.party_mode==='story_recruitment'){
        S.v12.recruited??={};S.v12.recruitment??={};
        S.v12.recruited[h.n]=true;S.v12.recruitment[h.n]=4;
      }
      const v=v11State();v.bonds[h.n]=1;
      const gift=[null,'heal','revive','fire','team'][i];if(gift)v.supplies[gift]=Math.min(9,(v.supplies[gift]||0)+1);else S.mats+=2;
      V9Core.record(S.v9,h.n+' gia nhập tại '+r.place+'.');rebuildPartyCards();closePanel();paint();v9SaveHub();
    }},{l:'Hẹn gặp lại',f:()=>{S.v9.pending=null;closePanel();v9SaveHub();}}
  ]);
}
const v11PendingBase=v9OpenPending;
v9OpenPending=function(){const p=S?.v9?.pending;if(p?.type==='v11-recruit'){v11Recruit(p.x,p.y);return;}return v11PendingBase();};
const v11TileBase=tile;
tile=function(k,x,y){if(k==='R'){v11Recruit(x,y);return;}return v11TileBase(k,x,y);};
const v11GlyphBase=glyph;
glyph=function(k,x,y,s){
  if(k!=='R')return v11GlyphBase(k,x,y,s);
  ctx.save();ctx.fillStyle='#152b28';ctx.beginPath();ctx.arc(x,y,s*.46,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#ffe2a0';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ffe2a0';ctx.font=`bold ${s*.57}px serif`;ctx.fillText('招',x,y);ctx.restore();
};
// Quái tuần tra và truy đuổi theo thời gian chơi đang hoạt động.
worldTick=function(){};
const v11MoveBase=move;
move=function(dx,dy){
  const old=S,p=S?{...S.p}:null;v11MoveBase(dx,dy);
  if(S===old&&S&&p&&(p.x!==S.p.x||p.y!==S.p.y)){const v=v11State();v.noise=2.5;v.heading={dx,dy};}
};
function v11Spawn(v){
  const map={g:S.g,p:S.p,marks:S.marks,mons:S.mons},spots=v11Free(map,9,25);
  const zone=zoneAt(S.floor),n=Math.min(5,2+Math.floor(S.floor/14),Math.max(0,Math.min(45,20+S.floor)-S.mons.length));
  let added=0;for(let i=0;i<n&&spots.length;i++){
    const p=spots.splice(rnd(spots.length),1)[0],m=spawnPackFoe(zone.foes[rnd(zone.foes.length)]);
    Object.assign(m,p);m.ai={homeX:p.x,homeY:p.y};S.mons.push(m);added++;
  }
  if(added)msg('Linh khí dao động. '+added+' yêu thú mới tiến vào vùng này.');
}
const v11Hud=document.createElement('div');v11Hud.id='v11-pressure';v11Hud.hidden=true;
$('worldline').after(v11Hud);
function v11UpdateHud(){
  const show=!!(S&&S.v11&&!C&&document.body.classList.contains('game-started'));v11Hud.hidden=!show;
  if(show){const v=S.v11;v11Hud.textContent='Hành tẩu '+Math.floor(v.seconds/60)+'p '+String(Math.floor(v.seconds%60)).padStart(2,'0')+'s · Yêu thú '+S.mons.length+' · Đợt tiếp sau '+Math.max(0,Math.ceil(v.nextWave-v.seconds))+'s · S/N/G/W/P Cốt truyện & Kết giao';}
}
function v11AiTick(){
  v11UpdateHud();
  if(!S||C||S.open||v9ResolvingWin||document.hidden||!document.body.classList.contains('game-started')||!S.g)return;
  if(document.getElementById('dt24-overlay')||document.getElementById('v22-cinema-stage')||document.getElementById('dt25-bad-ending-modal')||document.getElementById('hhl-talk-overlay')||document.getElementById('v22-settings-modal')||document.getElementById('v23-memories-overlay')||document.getElementById('v22-onboarding-overlay'))return;
  const v=v11State();v.seconds+=.7;v.tick++;v.noise=Math.max(0,v.noise-.7);
  if(v.seconds>=v.nextWave){v11Spawn(v);v.nextWave=v.seconds+35;v9SaveHub();}
  const cache=new Map(),dist=(x,y)=>{const k=x+','+y;if(!cache.has(k))cache.set(k,v11Distances(S.g,x,y));return cache.get(k);};
  const d=dist(S.p.x,S.p.y),occupied=new Set(S.mons.map(m=>m.x+','+m.y));let changed=false;
  for(const [index,m] of S.mons.entries()){
    if(m.boss)continue;
    const ai=m.ai??={homeX:m.x,homeY:m.y},range=Math.min(11,7+Math.floor(S.floor/14));
    const md=d[m.y][m.x],heard=v.noise>0&&md>=0&&md<=range+2;
    if((md>=0&&md<=range)||heard){
      let tx=S.p.x,ty=S.p.y;
      if(index%3===0&&md>3&&v.seconds>15&&v.noise>0&&v.heading){
        for(let j=0;j<2;j++){const x=tx+v.heading.dx,y=ty+v.heading.dy;if(!S.g[y]?.[x])break;tx=x;ty=y;}
      }
      ai.tx=tx;ai.ty=ty;ai.ttl=8;
    }
    else if(ai.ttl>0)ai.ttl--;else{delete ai.tx;delete ai.ty;}
    m.alert=ai.ttl>0;
    const options=DIRS.map(([dx,dy])=>({x:m.x+dx,y:m.y+dy})).filter(p=>p.x>=0&&p.y>=0&&p.x<COLS&&p.y<ROWS&&S.g[p.y][p.x]&&!occupied.has(p.x+','+p.y)&&(!S.marks[p.y][p.x]||S.marks[p.y][p.x]!=='D'));
    let dest=null;
    if(ai.ttl>0&&Number.isInteger(ai.tx)){
      const goal=dist(ai.tx,ai.ty),cur=goal[m.y][m.x];
      const closer=options.filter(p=>goal[p.y][p.x]>=0&&goal[p.y][p.x]<cur);
      if(closer.length)dest=closer.sort((a,b)=>goal[a.y][a.x]-goal[b.y][b.x])[0];
    }
    if(!dest&&options.length&&v.tick%2===0){
      const forward=options.filter(p=>p.x!==ai.lastX||p.y!==ai.lastY),pool=forward.length?forward:options;
      dest=pool[rnd(pool.length)];
    }
    if(!dest)continue;
    occupied.delete(m.x+','+m.y);m.vx??=m.x;m.vy??=m.y;ai.lastX=m.x;ai.lastY=m.y;m.x=dest.x;m.y=dest.y;
    occupied.add(m.x+','+m.y);changed=true;
    if(m.x===S.p.x&&m.y===S.p.y){startBattle(m);return;}
  }
  if(changed)v10Wake();
  if(v.tick%12===0)v9SaveHub();
  v11UpdateHud();
}
setInterval(v11AiTick,700);
function v11PackSize(m){
  const diff=typeof activeDifficulty==='function'?activeDifficulty():{packBonus:0};
  const n=S.party.length,t=v11State().seconds,extra=diff.packBonus||0;
  if(n<=1){
    if(m.boss)return Math.min(4,(m.regionBoss?3:2)+extra);
    if(extra>0)return Math.min(3,1+extra+(S.floor>=3?rnd(2):0));
    return (S.floor<=2&&t<60)?1:Math.min(2,1+(S.floor>=3?rnd(2):0));
  }
  return m.boss?Math.min(5,1+Math.floor(n/2)+Math.floor(t/300)+extra):Math.min(5,1+Math.floor((n-1)*.8)+rnd(2)+Math.floor(t/240)+extra);
}
function v11EliteChance(){
  const diff=typeof activeDifficulty==='function'?activeDifficulty():{eliteBonus:0};
  return Math.max(.02,Math.min(.95,.06+S.party.length*.045+v11State().seconds/1800+(diff.eliteBonus||0)));
}
const v11BattleBase=startBattle;
startBattle=function(m){
  const v=v11State();v11BattleBase(m);
  const diff=typeof activeDifficulty==='function'?activeDifficulty():{enemyHp:1,enemyAtk:1,enemyDef:1,enemySpdBonus:0,soloFloor:.48};
  const n=Math.max(1,Math.min(5,S.party.length)),t=v.seconds,pressure=1+Math.min(.5,t/1200);
  const soloMin=diff.soloFloor||.48;
  const hpMult=n===1?Math.max(soloMin,.48):[0,.48,.68,.86,1.0,1.12][n];
  const atkMult=n===1?Math.max(soloMin,.58):[0,.58,.76,.88,1.0,1.08][n];
  const defMult=n===1?Math.max(soloMin,.64):[0,.64,.78,.90,1.0,1.06][n];
  for(const f of C.foes){
    f.hp=Math.max(1,Math.round(f.hp*hpMult*pressure*(diff.enemyHp||1)));f.max=f.hp;
    f.atk=Math.max(1,Math.round(f.atk*atkMult*pressure*(diff.enemyAtk||1)));
    f.def=Math.max(1,Math.round(f.def*defMult*(diff.enemyDef||1)));
    f.spd=Math.max(5,Math.round((f.spd||20)+Math.min(15,Math.floor(t/60))+(diff.enemySpdBonus||0)));
    if(f.ward>0)f.ward=Math.max(1,Math.round(f.ward*hpMult*pressure*(diff.enemyHp||1)));
  }
  v9SaveBattle('battle-start');paint();
};
const v11EndBase=end;
end=async function(code){
  if(code==='win'&&C){
    const v=v11State(),ids=['heal','fire','team','revive'],id=ids[rnd(C.foes.some(f=>f.boss)?4:3)];
    v.supplies[id]=Math.min(9,(v.supplies[id]||0)+1);msg('Nhận '+V11_ITEMS[id].n+'.');
  }
  return v11EndBase(code);
};
const v11PaintBase=paint;
paint=function(){
  v11PaintBase();
  if(C&&S&&S.party.filter(h=>h.cur>0).length<2){
    const b=$('a4');b.disabled=true;b.innerHTML='<b>✦ Hợp Kích</b><small>Cần ít nhất 2 đồng đội còn sống</small>';
  }
};
function v11UseTargets(id){
  const item=V11_ITEMS[id];if(item.type==='enemy')return (C?.foes||[]).filter(alive).map(f=>({i:C.foes.indexOf(f),n:f.n}));
  if(item.type==='team')return [{i:-1,n:'Toàn đội'}];
  return S.party.map((h,i)=>({i,n:h.n})).filter(o=>item.type==='fallen'?S.party[o.i].cur<=0:S.party[o.i].cur>0);
}
function v11PickItem(id){
  const item=V11_ITEMS[id],v=v11State();if(!item||!v.supplies[id])return;
  const targets=v11UseTargets(id);
  if(!targets.length){msg('Không có mục tiêu phù hợp.');return;}
  openPanel(item.n,[P_('p',item.d),P_('p',C?'Dùng vật phẩm sẽ tiêu tốn lượt hiện tại.':'Chọn người nhận vật phẩm.','sm')],
    [...targets.map(t=>({l:t.n,f:()=>{
      if(C){if(!C.res||!C.cur)return;closePanel();doAct({item:id,target:t.i});}
      else{v11ApplyItem(id,t.i,null);closePanel();paint();v9SaveHub();}
    }})),{l:'Quay lại túi',f:v11Bag}]);
}
function v11Bag(){
  if(!S)return;const v=v11State(),can=!C||!!(C.cur&&C.res);
  const nodes=[P_('p',C?'Mỗi lần dùng vật phẩm tiêu tốn một lượt của tu sĩ đang hành động.':'Dùng bình hồi phục khi đang khám phá. Vật phẩm gây sát thương chỉ dùng trong giao chiến.','sm')];
  const buttons=[];
  for(const [id,it] of Object.entries(V11_ITEMS)){
    nodes.push(P_('p',it.icon+' '+it.n+' ×'+(v.supplies[id]||0)+' · '+it.d,'item'));
    buttons.push({l:'Dùng '+it.n,d:!can||!v.supplies[id]||(!C&&it.type==='enemy')||!v11UseTargets(id).length,f:()=>v11PickItem(id)});
  }
  buttons.push({l:'Đóng túi',f:closePanel});openPanel('VẬT PHẨM HỖ TRỢ',nodes,buttons);
}
const v11InvBase=invPanel;
invPanel=function(){
  if(C){v11Bag();return;}
  v11InvBase();$('pbtns').prepend(BTN('✧ Vật phẩm hỗ trợ',v11Bag));
};
function v11ApplyItem(id,index,h){
  const v=v11State(),it=V11_ITEMS[id];if(!it||!v.supplies[id])return false;
  if(!v11UseTargets(id).some(t=>t.i===index))return false;
  v.supplies[id]--;
  if(id==='fire'&&C){
    const f=C.foes[index],d=Math.round((h?.atk||35)*1.65+S.floor*3);
    dmgFoe(f,d,'crit');bossPhase(f);gainDao(4,'vật phẩm');msg(it.n+' gây '+d+' sát thương.');
  }else{
    const diff=typeof activeDifficulty==='function'?activeDifficulty():{supplyHealMult:1};
    const list=id==='team'?S.party.filter(a=>a.cur>0):[S.party[index]];
    for(const a of list){if(!a)continue;const amount=Math.max(1,Math.round(a.max*(id==='team'?.22:id==='revive'?.25:.35)*(diff.supplyHealMult||1)));
      a.cur=id==='revive'?Math.max(1,amount):Math.min(a.max,a.cur+amount);
      if(C)pop('h',S.party.indexOf(a),'+'+amount,'heal');
    }
    msg('Đã dùng '+it.n+'.');
  }
  sfx(id==='fire'?'hit':'heal');return true;
}
async function v11UseItem(h,action){
  if(!C)return;C.cur=null;C.sk=V11_ITEMS[action.item]?.n||'Vật phẩm';
  if(action.item==='fire'){
    const a=cardEl('h',S.party.indexOf(h)),b=cardEl('f',action.target);
    if(a&&b)await fxProj(ctrOf(a),ctrOf(b),'#ff823c',260,28);
  }
  if(v11ApplyItem(action.item,action.target,h)){
    const side=action.item==='fire'?'f':'h',i=action.target;
    const el=i>=0?cardEl(side,i):null;if(el)fxRing(ctrOf(el),action.item==='fire'?'#ff803e':'#77e8ba',110);
    if(action.item==='team')S.party.filter(a=>a.cur>0).forEach(a=>fxHeal(ctrOf(cardEl('h',S.party.indexOf(a)))));
    else if(action.item!=='fire'&&el)fxHeal(ctrOf(el));
    banner(C.sk+' · VẬT PHẨM');paint();await sleep(500);
  }
}
function v11Store(){
  const v=v11State(),costM=(typeof activeDifficulty==='function'?activeDifficulty().shopCostMult:1)||1;
  openPanel('QUẦY VẬT PHẨM',[P_('p','Linh thạch · '+S.gold+' · Mỗi loại tối đa 9 món.','sm')],
    [...Object.entries(V11_ITEMS).map(([id,it])=>{const price=Math.max(1,Math.round(it.price*costM));return {l:it.n+' · '+price+' linh thạch ('+v.supplies[id]+'/9)',d:S.gold<price||v.supplies[id]>=9,f:()=>{
      if(S.gold<price||v.supplies[id]>=9)return;S.gold-=price;v.supplies[id]++;paint();v11Store();
    }}; }),{l:'Quay lại cửa hàng',f:openShop}]);
}
openShop=function(){
  const costM=(typeof activeDifficulty==='function'?activeDifficulty().shopCostMult:1)||1;
  const gearPrice=Math.round(45*costM),matPrice=Math.round(20*costM);
  openPanel('TIỆM LỮ HÀNH',[P_('p','Thương tu bày linh dược và trang bị bên đường.'),P_('p','Linh thạch · '+S.gold,'sm')],[
    {l:'Mua vật phẩm hỗ trợ',f:v11Store},
    {l:'Trang bị ngẫu nhiên · '+gearPrice,d:S.gold<gearPrice,f:()=>{if(S.gold<gearPrice)return;S.gold-=gearPrice;addItem(mkItem(rollRarity()));paint();openShop();}},
    {l:'2 vật liệu · '+matPrice,d:S.gold<matPrice,f:()=>{if(S.gold<matPrice)return;S.gold-=matPrice;S.mats+=2;paint();openShop();}},
    {l:'Đóng cửa hàng',f:closePanel}]);
};
openRosterMenu=function(){
  if(!S||C)return;const v=v11State();
  const nodes=[P_('p','Đồng hành '+S.party.length+'/5 · Gặp người có dấu 招 trên bản đồ để mời họ gia nhập.','sm')];
  for(const h of [...S.party,...(S.reserve||[])])nodes.push(P_('p',h.n+' · '+h.r+' · '+V11_RECRUITS[HEROES.findIndex(a=>a.n===h.n)]?.place+' · Đồng hành '+(v.bonds[h.n]||0),'item'));
  const buttons=[];
  (S.reserve||[]).forEach((h,i)=>buttons.push({l:'Đưa '+h.n+' vào đội',f:()=>{
    if(S.party.length<5){S.party.push(S.reserve.splice(i,1)[0]);rebuildPartyCards();closePanel();paint();}else openSwapSlot(i);
  }}));
  buttons.push({l:'Đóng',f:closePanel});openPanel('ĐỒNG HÀNH',nodes,buttons);
};
$('rosterb').onclick=()=>openRosterMenu();
renderOpeningScreen=function(){
  const host=$('start-heroes');if(!host)return;host.replaceChildren();
  HEROES.forEach((h,i)=>{
    const selected=openingRoster.has(i),b=document.createElement('button');b.type='button';b.className='start-hero'+(selected?' selected':'');
    b.setAttribute('aria-pressed',String(selected));
    b.innerHTML=`<span class="start-hero-mark">${selected?'✓':'+'}</span><span class="start-portrait"><img src="${SPRU['h'+i]}" alt="${h.n}"></span><span class="start-hero-copy"><b class="start-hero-name">${h.n}</b><small class="start-hero-role">${h.r}</small><span class="start-hero-path">${h.path}</span><span class="start-hero-style">${h.style}</span><span class="start-hero-stats"><i>HP ${h.hp}</i><i>CÔNG ${h.atk}</i><i>THỦ ${h.def}</i></span></span>`;
    b.onclick=()=>{openingRoster=new Set([i]);$('start-notice').textContent='Đã chọn '+h.n+'. Đồng đội sẽ xuất hiện trong hành trình.';renderOpeningScreen();};host.appendChild(b);
  });
  $('start-count').textContent=openingRoster.size+'/1';$('start-begin').disabled=openingRoster.size!==1;
  $('start-begin').setAttribute('aria-disabled',String(openingRoster.size!==1));
};
renderOpeningScreen();

// Nhịp bước chân theo quãng đường đi, giữ thân và bóng sát mặt đất.
v10DrawParty=function(t,ts,cen){
  if(!S)return;if(!v10Trail.length||v10Owner!==S)v10ResetTrail();
  const head=v10Path[0]||{x:VX,y:VY},distance=Math.hypot(head.x-VX,head.y-VY);
  if(distance>.003){v10Path.unshift({x:VX,y:VY});v10Phase+=distance*5.6;}
  v10Last=t;let length=0;
  for(let i=1;i<v10Path.length;i++){
    const a=v10Path[i-1],b=v10Path[i],d=Math.hypot(b.x-a.x,b.y-a.y);
    if(length+d>4.2){const k=(4.2-length)/d;v10Path[i]={x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};v10Path.length=i+1;break;}length+=d;
  }
  for(let i=3;i>=0;i--){
    const h=S.party[i];if(!h)continue;let rem=i*.82,p=v10Path[v10Path.length-1];
    for(let j=1;j<v10Path.length;j++){
      const a=v10Path[j-1],b=v10Path[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d&&rem<=d){const k=rem/d;p={x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};break;}rem-=d;
    }
    const x=(p.x-VX+(VIEW>>1)+.5)*ts,y=(p.y-VY+(VIEW>>1)+.5)*ts,z=ts*1.32,L=-z/2,T=-z*.7;
    const moving=Math.hypot(VX-S.p.x,VY-S.p.y)>.02,step=moving?Math.sin(v10Phase-i*.6):0;
    ctx.save();ctx.translate(x,y);ctx.scale(FACE,1);
    ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(0,z*.26,z*.28,z*.075,0,0,Math.PI*2);ctx.fill();
    const layers=v10WalkLayers(h.spr),img=SPR[h.spr];
    if(layers){
      const draw=k=>ctx.drawImage(layers[k],L,T,z,z);draw('au');
      for(let side=0;side<2;side++){
        const s=side?step:-step,im=layers.bl,w=im.naturalWidth,hh=im.naturalHeight,px=(side?1:-1)*z*.08,py=T+z*45/64;
        ctx.save();ctx.translate(px,py-Math.max(0,s)*z*.012);ctx.rotate(s*.34);ctx.translate(-px,-py);
        ctx.drawImage(im,side*w/2,0,w/2,hh,L+side*z/2,T,z/2,z);ctx.restore();
      }
      ctx.save();ctx.translate(0,T+z*.69);ctx.rotate(step*.025);ctx.translate(0,-T-z*.69);
      for(const k of ['ba','tr','hd','fl'])draw(k);
      ctx.save();ctx.translate(z*.14,T+z*.48);ctx.rotate(-step*.10);ctx.translate(-z*.14,-T-z*.48);draw('fa');draw('wp');ctx.restore();
      draw('fx');ctx.restore();
    }else if(img)ctx.drawImage(img,L,T,z,z);
    ctx.restore();
  }
  v10Minimap();
};

const V11_ARCS=[
 ['Hàn Phong nhận ra vết nứt trên chuông là một đường kiếm của chính mình. Anh muốn hỏi người đã ra lệnh chém chuông.',
  'Anh tìm được lệnh cũ trong tro. Người ra lệnh là anh của một vòng lặp trước. Hàn Phong giữ lại chuôi kiếm để nhớ lời cảnh báo.',
  'Trước trang trắng, Hàn Phong tháo kiếm xuống. Anh muốn tên người canh chuông được ghi lại bằng chính tay họ.',
  'Giữ lệnh canh chuông làm chứng','records','Cho người canh tự quyết','pact'],
 ['Liễu Nguyệt nghe tiếng em trong băng. Cô sợ rằng mỗi lần chữa thương lại lấy đi một phần ký ức của em.',
  'Dòng nước ở Huyết Hải trả lại tiếng gọi. Liễu Nguyệt hiểu chiếc lọ chỉ giữ một lời nhắn, còn em cô đang chờ được nhớ tên.',
  'Liễu Nguyệt đặt lọ nước bên trang giấy. Cô xin một ngày mới cho những người từng bị xóa.',
  'Cùng tìm tên người mất','truth','An ủi những người chờ đợi','mercy'],
 ['Thạch Cương kể về trạm núi đã sập khi phong ấn đầu tiên được dựng. Ông cứu được dân nhưng không giữ được tên họ.',
  'Ở thành không bóng, ông tìm thấy những chiếc bát của đoàn dân. Ông muốn dựng lại trạm nghỉ bằng lời hứa tự nguyện.',
  'Ông đứng trước trang trắng, nhắc cả đội rằng một lời thề chỉ có nghĩa khi người nói được quyền rời đi.',
  'Hứa dựng lại trạm nghỉ','pact','Trả tên cho đoàn dân','mercy'],
 ['Diệm Linh nhận ra mực trên trang án được pha từ tro lò. Cô đã cất một bản công thức để cứu thành phố.',
  'Cửu Đăng gửi lại công thức lò mới. Diệm Linh đối chiếu từng nét để chứng minh ký ức không cần làm nhiên liệu.',
  'Cô đặt công thức cạnh trang trắng. Một lò lửa được nuôi bằng linh thạch có thể sáng mà không xóa ai.',
  'Sao lại công thức lò','records','Đọc nguồn gốc nét mực','truth'],
 ['Tạ Vân Chi vẽ lại đường đi của chuông. Ô trống trong trận đồ có cùng hình với dấu ấn của bạn.',
  'Dưới màn sấm, Tạ Vân Chi tìm thấy người gác máy. Chính ông đã để lại một ô trống cho lựa chọn tự nguyện.',
  'Tạ Vân Chi mở trận đồ cuối. Cô xóa đường nối cưỡng ép và chờ mọi người cùng điền phần còn lại.',
  'Giải nghĩa ô trống','truth','Cùng viết lời thề mới','pact']
];
const V11_ENDS={
 seal:'Tịch Lam khép bìa sổ. Chuông ngừng ngân và mùa mới đến đúng ngày, nhưng những trang bị xóa vẫn nằm sau phong ấn. Cô giữ chìa khóa để một ngày người sống có thể hỏi lại bản án.',
 rewrite:'Tịch Lam trao bút cho người đầu tiên bước vào phòng. Từ đó, mỗi làng tự ghi tên người của mình. Cỗ máy vẫn chạy, nhưng không còn quyền xóa một cuộc đời chỉ vì nó lệch khỏi bản án.',
 witness:'Cuốn sử sống đi qua bảy vùng đất. Mỗi người có thể đọc những khả năng đã mất và tự chọn cách kể câu chuyện của mình. Tịch Lam giữ cả những trang mà chính cô từng muốn quên.',
 pact:'Người hai bờ đặt tên dưới một minh ước có thể rút lại. Hải Chủ trả lời thề cũ về biển, và những con đò lại qua lại giữa hai bờ. Tịch Lam làm chứng cho chữ ký đầu tiên.',
 return:'Những người đã mất nhận lại trang giấy của mình. Một ngày chưa từng có mở ra, còn thế giới quên vòng lặp cũ. Bạn và những người từng đi cùng vẫn nhớ, đủ để kể lại con đường ấy.'
};
const V11_PERSONAL=[
 ['Hàn Phong treo lệnh cũ cạnh chuông để người sau đọc được.','Hàn Phong lập lời thề mới với những người canh chuông, để mỗi người được tự chọn nhiệm vụ.'],
 ['Liễu Nguyệt lần theo tên em trong những trang được trả lại.','Liễu Nguyệt dựng một mái hiên đón những người còn nhớ tiếng gọi từ băng.'],
 ['Thạch Cương khắc tên đoàn dân lên trạm núi đã dựng lại.','Thạch Cương mở trạm nghỉ cho bất kỳ ai muốn tự nguyện góp sức.'],
 ['Diệm Linh sao công thức lò vào sử sống.','Diệm Linh tìm ra nét mực đầu tiên và đối chiếu nó với tro của lò mới.'],
 ['Tạ Vân Chi chép lại đường nối cuối của trận đồ.','Tạ Vân Chi mời người gác máy cùng viết lời thề cho ô trống.']
];
const v11OpenBase=openPanel;
openPanel=function(title,nodes,buttons){
  const chapter=V9Core.chapters.findIndex(c=>c.name===title);
  if(S?.v9&&chapter>=0){
    const v=v11State();v.decisions??={};
    const owned=[...S.party,...(S.reserve||[])],h=owned[chapter%owned.length],i=HEROES.findIndex(x=>x.n===h.n),arc=V11_ARCS[i];
    if(arc){
      const stage=Math.min(2,Math.floor(chapter/3));
      nodes=[...nodes,P_('p',h.n+' · '+arc[stage],'item')];
      if(!v.decisions[chapter])buttons=[...buttons,{l:'Trò chuyện với '+h.n,f:()=>v11Talk(chapter,h,arc)}];
    }
  }
  if(S?.v9&&title.startsWith('HỒI KẾT')){
    const h=S.party[0];nodes=[...nodes,P_('p','“Chúng ta đã đi qua nơi tên người bị xóa. Giờ hãy để người sống quyết định điều còn lại.” · '+h.n,'sm')];
  }
  return v11OpenBase(title,nodes,buttons);
};
function v11Talk(chapter,h,arc){
  const v=v11State();v.decisions??={};
  openPanel('BÊN ĐƯỜNG · '+h.n,[P_('p',arc[Math.min(2,Math.floor(chapter/3))]),P_('p','Bạn muốn cùng người đồng hành làm gì?','sm')],
    [3,5].map(i=>({l:arc[i],f:()=>{
      if(!v.decisions[chapter]){
        v.decisions[chapter]=arc[i];v.bonds[h.n]=(v.bonds[h.n]||0)+1;v.choices??={};v.choices[h.n]=arc[i+1];
        V9Core.flag(S.v9,arc[i+1]);V9Core.record(S.v9,h.n+' · '+arc[i]);
        if(arc[i+1]==='mercy')v.supplies.heal=Math.min(9,v.supplies.heal+1);
        else S.mats+=1;
      }
      closePanel();paint();v9SaveHub();
    }})).concat([{l:'Quay lại',f:()=>{closePanel();}}]));
}
const v11FinishBase=v9FinishRun;
v9FinishRun=function(ending){
  if(ending&&S){
    const v=v11State(),people=[...S.party,...(S.reserve||[])];
    const lines=people.map(h=>{const i=HEROES.findIndex(x=>x.n===h.n),choice=v.choices?.[h.n];
      return V11_RECRUITS[i]?.end+(choice&&V11_ARCS[i]?[V11_PERSONAL[i][choice===V11_ARCS[i][4]?0:1]]:'');}).filter(Boolean);
    ending={...ending,desc:ending.desc+' '+(V11_ENDS[ending.id]||'')+' '+lines.join(' ')};
  }
  return v11FinishBase(ending);
};

// Hoạt cảnh nhiều lớp, với nhịp và đường chuyển động riêng cho từng đạo nghiệp.
const V11_PALETTES=[['#081b19','#216c52','#70ffc2','#d4ffd9'],['#08182d','#215681','#79dfff','#e3fbff'],['#201710','#745635','#e7b86b','#fff0c4'],['#280d0b','#8e2917','#ff7234','#ffe6a1'],['#181329','#49346f','#bd9aff','#fff0bc']];
const V11_POSES=[
 [ [[0,0,0,0,0,0],[.3,-.06,.01,-12,-38,-12],[.58,.12,-.04,18,65,24],[.8,.15,-.02,25,72,15],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.28,-.08,.02,-17,-55,-16],[.51,.04,-.04,12,38,15],[.68,.16,-.02,29,90,26],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.22,-.08,-.04,-18,-62,-22],[.46,-.02,-.10,-27,-85,-15],[.67,.19,-.02,32,100,30],[.82,.13,.01,18,65,16],[1,0,0,0,0,0]] ],
 [ [[0,0,0,0,0,0],[.34,-.02,0,-6,-30,3],[.62,.08,-.01,8,45,-5],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.3,-.03,0,-12,-58,5],[.62,.04,-.04,14,72,-8],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.24,-.02,-.06,-18,-80,-8],[.48,.02,-.08,12,55,6],[.72,.08,-.04,18,82,-5],[1,0,0,0,0,0]] ],
 [ [[0,0,0,0,0,0],[.28,-.04,.03,-12,-32,-18],[.59,.09,.03,17,45,22],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.3,-.06,.02,-18,-54,-25],[.65,.04,.03,24,76,32],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.25,-.08,.03,-24,-70,-28],[.49,-.05,-.03,-12,-85,-16],[.7,.15,.04,34,98,35],[1,0,0,0,0,0]] ],
 [ [[0,0,0,0,0,0],[.32,-.03,-.01,-8,-42,-10],[.62,.08,0,14,60,18],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.24,-.04,-.02,-15,-80,-12],[.48,.01,-.04,7,40,8],[.69,.13,0,25,95,24],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.23,-.07,-.05,-22,-105,-18],[.46,-.03,-.10,-30,-135,-12],[.7,.16,0,34,110,28],[1,0,0,0,0,0]] ],
 [ [[0,0,0,0,0,0],[.33,-.02,0,-8,-35,-5],[.65,.06,0,10,52,8],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.25,-.04,-.02,-16,-75,-8],[.48,.03,-.04,12,55,10],[.72,.07,0,17,85,12],[1,0,0,0,0,0]],
   [[0,0,0,0,0,0],[.22,-.05,-.07,-20,-95,-12],[.46,.04,-.10,18,70,10],[.7,.09,-.04,25,115,16],[1,0,0,0,0,0]] ]
];
const v11Clamp=x=>Math.max(0,Math.min(1,x)),v11Rand=i=>{const x=Math.sin(i*127.1+31.7)*43758.5453;return x-Math.floor(x);};
function v11Pose(i,mode,t){
  const k=V11_POSES[i][mode==='basic'?0:mode==='skill'?1:2];let j=0;
  while(j<k.length-2&&k[j+1][0]<t)j++;
  const a=k[j],b=k[j+1],q=v11Clamp((t-a[0])/(b[0]-a[0]));const e=q*q*(3-2*q);
  return a.map((v,n)=>n?v+(b[n]-v)*e:t);
}
function v11Ring(g,x,y,r,col,w=2,ratio=1,sides=0,angle=0){
  if(r<=0)return;g.strokeStyle=col;g.lineWidth=w;g.beginPath();
  if(sides){for(let i=0;i<=sides;i++){const a=angle+i*Math.PI*2/sides;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*ratio);}}
  else g.ellipse(x,y,r,r*ratio,0,0,Math.PI*2);g.stroke();
}
function v11Line(g,x,y,X,Y,col,w=2){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();}
function v11Glow(g,x,y,r,col){
  if(r<=0)return;const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'#ffffff');a.addColorStop(.15,col);a.addColorStop(1,'transparent');
  g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2);
}
function v11Shard(g,x,y,r,a,col){
  g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.32,0);g.lineTo(0,r*.7);g.lineTo(-r*.28,0);g.closePath();g.fill();g.restore();
}
function v11Effect(g,i,mode,t,x,y,X,Y,r,cols,ally){
  const [,,c,white]=cols,charge=v11Clamp((t-.08)/.38),q=v11Clamp((t-.43)/.32),hit=v11Clamp((t-.73)/.27),N=Math.round((mode==='ult'?48:mode==='skill'?28:15)*(LOW_POWER_VISUAL?.65:1));
  const mix=(a,b,u)=>a+(b-a)*u;g.save();g.globalCompositeOperation='lighter';
  if(i===0){ // Kiếm khí và các lưỡi kiếm hội tụ
    const count=mode==='ult'?16:mode==='skill'?6:2;
    for(let k=0;k<count;k++){
      const a=-Math.PI*.9+k/(count-1)*Math.PI*1.4,px=x+Math.cos(a)*r*.22,py=y+Math.sin(a)*r*.24;
      const p=v11Clamp(q*1.38-k/count*.30),s=1-p,bx=s*s*px+2*s*p*(x+X)*.5+p*p*X,
        by=s*s*py+2*s*p*(Math.min(y,Y)-r*.26)+p*p*Y;
      if(charge>0&&p<1){const angle=Math.atan2(Y-(Math.min(y,Y)-r*.26),X-(x+X)*.5);
        g.save();g.translate(bx,by);g.rotate(p>0?angle:Math.PI/2+a*.22);g.globalAlpha=charge;
        v11Line(g,-r*.18,0,r*.055,0,c,Math.max(2,r*.013));
        g.fillStyle=white;g.beginPath();g.moveTo(-r*.015,-r*.015);g.lineTo(r*.12,0);g.lineTo(-r*.015,r*.015);g.closePath();g.fill();
        v11Line(g,-r*.02,-r*.035,-r*.02,r*.035,c,3);g.restore();}
    }
    v11Ring(g,x,y+r*.30,r*.20*charge,c,2,.3,6,t*2);
  }else if(i===1&&ally){ // Thủy hoàn và cánh hoa chữa thương
    for(let k=0;k<5;k++){const p=(charge*.65+k*.19+hit*.5)%1;v11Ring(g,X,Y+r*.16,r*(.04+p*.30),c,2,.28);}
    for(let k=0;k<N;k++){
      const p=(v11Rand(k+3)+t*.65)%1,a=k*2.399+t*2,rad=r*(.08+.29*v11Rand(k+9));
      const px=X+Math.cos(a)*rad,py=Y+rad*.3-p*r*.58;
      g.save();g.translate(px,py);g.rotate(a);g.fillStyle=k%3?c:white;g.beginPath();g.ellipse(0,0,r*.012,r*.028,0,0,Math.PI*2);g.fill();g.restore();
    }
    v11Glow(g,X,Y,r*(.08+.12*hit),c);
  }else if(i===1){
    for(let k=0;k<5;k++){const p=v11Clamp(q*1.5-k*.11);v11Ring(g,mix(x,X,p),mix(y,Y,p),r*(.04+.04*charge),c,3,.75);}
  }else if(i===2&&ally){
    for(let k=0;k<4;k++)v11Ring(g,x,y,r*(.08+k*.035)*charge,c,3,.85,6,t*(k%2?1:-1));
  }else if(i===2){ // Trụ đá trồi lên, xung chấn và mảnh đá
    v11Ring(g,x,y+r*.30,r*.24*charge,c,4,.28,8,t);
    for(let k=0;k<7;k++){
      const a=k*2.399,p=v11Clamp(q*1.6-k*.065),px=mix(x,X,p)+Math.cos(a)*r*.09,py=mix(y,Y,p)+r*.15;
      if(p>0){const h=r*.17*p,w=r*.035;g.fillStyle='#806343';g.beginPath();g.moveTo(px-w,py);g.lineTo(px-w,py-h);g.lineTo(px,py-h-w);g.lineTo(px+w,py-h);g.lineTo(px+w,py);g.closePath();g.fill();
        g.fillStyle=c;g.beginPath();g.moveTo(px,py-h-w);g.lineTo(px+w,py-h);g.lineTo(px+w*.35,py);g.lineTo(px,py-h);g.closePath();g.fill();}
    }
  }else if(i===3){ // Hỏa ấn và dòng lửa xoắn
    for(let k=0;k<3;k++)v11Ring(g,x,y,r*(.06+k*.045)*charge,c,2,.72,6,t*(k%2?3:-3));
    for(let k=0;k<N;k++){
      const p=v11Clamp(q*1.35-v11Rand(k)*.32),a=k*2.399+t*13,rad=r*(.02+.07*v11Rand(k+2))*Math.sin(p*Math.PI);
      if(p>0&&p<1){const px=mix(x,X,p)+Math.cos(a)*rad,py=mix(y,Y,p)+Math.sin(a)*rad;
        v11Glow(g,px,py,r*.035,c);v11Shard(g,px,py,r*.026,Math.PI/2,c);}
    }
  }else if(i===4){ // Trận đồ nhiều tầng và đường nối
    const cx=ally?X:mix(x,X,.5),cy=ally?Y:y;
    for(let k=0;k<5;k++){
      const rad=r*(.04+k*.045)*Math.max(charge,q),a=t*(k%2?2:-2)+k;
      v11Ring(g,cx,cy,rad,c,2,.7,k%2?3:6,a);
      if(rad>0)for(let n=0;n<6;n++){const b=a+n*Math.PI/3;v11Glow(g,cx+Math.cos(b)*rad,cy+Math.sin(b)*rad*.7,r*.018,white);}
    }
    v11Line(g,x,y,X,Y,c,Math.max(1,r*.007*q));
  }
  if(hit>0){
    v11Ring(g,X,Y,r*(.04+hit*.24),white,Math.max(1,5*(1-hit)),.67,i===4?6:0,t*2);
    for(let k=0;k<N;k++){
      const a=k*2.399+v11Rand(k)*.4,rad=r*(.06+.30*v11Rand(k+4))*hit;
      const px=X+Math.cos(a)*rad,py=Y+Math.sin(a)*rad*.65;
      g.globalAlpha=1-hit;v11Shard(g,px,py,r*(.009+.018*v11Rand(k+7)),a,c);
    }
  }
  g.restore();
}
function v11Actor(g,i,pose,x,y,z,t){
  const layers=v10WalkLayers('h'+i),img=SPR['h'+i],[,dx,dy,rot,arm,leg]=pose;
  g.save();g.translate(x+dx*z,y+dy*z);g.rotate(rot*Math.PI/180*.42);
  const L=-z/2,T=-z*.78;
  if(!layers){if(img)g.drawImage(img,L,T,z,z);g.restore();return;}
  const draw=k=>g.drawImage(layers[k],L,T,z,z);
  draw('au');
  for(let side=0;side<2;side++){
    const px=(side?1:-1)*z*.08,py=T+z*.70,im=layers.bl,w=im.naturalWidth,hh=im.naturalHeight;
    g.save();g.translate(px,py);g.rotate(leg*(side?1:-1)*Math.PI/180);g.translate(-px,-py);
    g.drawImage(im,side*w/2,0,w/2,hh,L+side*z/2,T,z/2,z);g.restore();
  }
  draw('ba');draw('tr');draw('hd');draw('fl');
  g.save();const ax=z*.13,ay=T+z*.50;g.translate(ax,ay);g.rotate(arm*Math.PI/180*.65);g.translate(-ax,-ay);
  draw('fa');draw('wp');g.restore();draw('fx');g.restore();
}
function v11Portrait(g,i,W,H,t,mode,p){
  const end=mode==='ult'?.42:mode==='skill'?.32:.22,alpha=Math.min(v11Clamp(t*16),v11Clamp((end-t)*12)),img=SPR['h'+i];
  if(!alpha||!img)return;
  const q=v11Clamp(t/end),edge=W*(.38+.06*q),h=img.height,w=img.width;
  g.save();g.globalAlpha=alpha;g.beginPath();g.moveTo(0,H*.08);g.lineTo(edge+W*.10,H*.08);g.lineTo(edge-W*.07,H*.79);g.lineTo(0,H*.79);g.closePath();g.clip();
  const bg=g.createLinearGradient(0,0,edge,H*.8);bg.addColorStop(0,p[1]);bg.addColorStop(1,p[0]);g.fillStyle=bg;g.fillRect(0,0,edge+W*.12,H);
  const z=Math.min(W*.43,H*.60),src=w*.50;
  g.drawImage(img,w*.25,h*.04,src,h*.48,-W*.015,H*.12,z,z);
  g.globalAlpha=alpha*.38;for(let j=0;j<12;j++)v11Line(g,0,H*(.10+j*.055),edge,H*(.07+j*.055),p[2],1);
  g.restore();g.save();g.globalAlpha=alpha;v11Line(g,edge+W*.10,H*.08,edge-W*.07,H*.79,p[3],3);g.restore();
}
const v11CutBase=cutIn;
cutIn=async function(src,name,skill,col,ms,target,mode){
  const i=HEROES.findIndex(h=>h.n===name);
  if(i<0||!['basic','skill','ult'].includes(mode))return v11CutBase.apply(this,arguments);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  return new Promise(resolve=>{
    document.getElementById('v11-cinema')?.remove();
    const root=document.createElement('div');root.id='v11-cinema';root.setAttribute('role','presentation');
    const cv=document.createElement('canvas'),title=document.createElement('div'),skip=document.createElement('button');
    title.className='v11-cinema-title';title.innerHTML='<small></small><strong></strong>';
    title.children[0].textContent=name+' · '+({basic:'ĐÁNH THƯỜNG',skill:'ĐẠO THUẬT',ult:'TUYỆT KỸ'}[mode]);title.children[1].textContent=skill;
    skip.className='v11-skip';skip.textContent='Bỏ qua';root.append(cv,title,skip);document.body.append(root);
    const W=innerWidth,H=innerHeight,dpr=Math.min(LOW_POWER_VISUAL?1.25:1.5,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    const speed=globalThis.HHL9_SPEED||2,dur=Math.max(850,({basic:1700,skill:3600,ult:5800}[mode])/speed),start=performance.now();
    const kind=mode==='basic'?'single':(mode==='skill'?HEROES[i].sk:HEROES[i].ul).k;
    const ally=['heal','healall','teamBuff','teamUlt','taunt'].includes(kind);
    const targets=ally?(kind==='heal'?[target||S.party[0]]:kind==='taunt'?[S.party.find(h=>h.n===name)]:S.party.filter(alive)):
      (['aoe'].includes(kind)?C.foes.filter(alive):[target||C.foes.find(alive)]);
    const shown=ally?targets.filter(u=>u&&u.n!==name):targets, self=ally&&!shown.length;
    let done=false,frame=0;const finish=()=>{if(done)return;done=true;cancelAnimationFrame(frame);clearTimeout(timer);removeEventListener('keydown',key,true);root.remove();resolve();};
    const key=e=>{if(e.key==='Escape'){e.stopPropagation();finish();}};
    root.onclick=finish;addEventListener('keydown',key,true);const timer=setTimeout(finish,dur+900);
    function render(now){
      if(done)return;const t=v11Clamp((now-start)/dur);if(t>=1){finish();return;}
      const p=V11_PALETTES[i],r=Math.min(W,H),x=W*.29,y=H*.53,X=self?x:W*.75,Y=self?y:H*.43,impact=v11Clamp((t-.73)/.27);
      g.save();g.clearRect(0,0,W,H);
      const bg=g.createLinearGradient(0,0,W*.7,H);bg.addColorStop(0,p[0]);bg.addColorStop(.58,p[1]);bg.addColorStop(1,p[0]);g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.save();g.translate(W*.5,H*.48);const zoom=1+Math.sin(t*Math.PI)*(mode==='ult'?.12:.065);g.scale(zoom,zoom);g.translate(-W*.5,-H*.48);
      // Lớp nền và các đường chuyển động tạo chiều sâu.
      g.globalAlpha=.26;for(let k=0;k<22;k++){
        const a=v11Rand(k)*W,b=(v11Rand(k+4)*H+t*H*.32)%H;
        v11Line(g,a,b,a+W*.10,b-H*.04,p[2],1+v11Rand(k+8)*2);
      }
      g.globalAlpha=.48;for(let k=0;k<6;k++)v11Ring(g,x,H*.75,r*(.08+k*.055),p[2],2,.19,i===4?6:0,t*.4);
      g.globalAlpha=1;v11Glow(g,x,y,r*.42,p[1]);
      for(let k=0;k<(LOW_POWER_VISUAL?24:45);k++){
        const q=(v11Rand(k+7)+t*(.15+v11Rand(k)*.2))%1,px=v11Rand(k+9)*W,py=H*(1-q);
        g.globalAlpha=Math.sin(q*Math.PI)*.65;v11Shard(g,px,py,2+v11Rand(k+3)*r*.008,t*3+k,p[2]);
      }
      g.globalAlpha=1;
      const pose=v11Pose(i,mode,t),z=r*(mode==='ult'?.77:.68);
      v11Actor(g,i,pose,x,y+r*.20,z,t);
      const list=shown.filter(Boolean),n=list.length||1;
      list.forEach((u,k)=>{
        const xx=X+(k-(n-1)/2)*Math.min(r*.18,W*.16/n*2),yy=Y+(k%2)*r*.10;
        const img=SPR[u.spr];if(img){g.save();g.globalAlpha=.88;const zz=r*(n>2?.23:.31);g.drawImage(img,xx-zz/2+impact*r*.035,yy-zz*.48,zz,zz);g.restore();}
      });
      v11Effect(g,i,mode,t,x+r*.07,y,X,Y,r,p,ally);
      g.restore();v11Portrait(g,i,W,H,t,mode,p);
      const bar=H*.055;g.fillStyle='#07070bd9';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
      g.strokeStyle=p[2];g.globalAlpha=.65;g.lineWidth=2;g.beginPath();g.moveTo(0,H-bar);g.lineTo(W,H-bar);g.stroke();g.restore();
      title.style.opacity=String(v11Clamp(t*8)*v11Clamp((1-t)*8));frame=requestAnimationFrame(render);
    }
    frame=requestAnimationFrame(render);
  });
};

// Lưu thủ công và trở về màn hình chờ tại các thời điểm an toàn.
const v12Bar=document.createElement('div');v12Bar.id='v12-session-tools';
const v12Footer=document.createElement('div');v12Footer.className='v12-session-footer';
function v12Controls(host){
  const save=document.createElement('button'),home=document.createElement('button'),status=document.createElement('span');
  save.type=home.type='button';save.textContent='💾 Lưu';home.textContent='⌂ Về màn hình chờ';
  home.title='Lưu tiến trình rồi về màn hình chờ';status.className='v12-session-status';status.setAttribute('role','status');
  save.onclick=()=>v12Save(false);home.onclick=()=>v12Save(true);
  host.append(save,home,status);return {save,home,status};
}
const v12Top=v12Controls(v12Bar),v12Bottom=v12Controls(v12Footer);
$('worldline').parentElement.prepend(v12Bar);
function v12CanSave(){
  return !!(S?.v9&&!v9Finished&&!v9ResolvingWin&&(!C||(!C.over&&C.cur&&typeof C.res==='function'&&v9Decision)));
}
function v12Update(){
  const can=v12CanSave();
  for(const c of [v12Top,v12Bottom]){
    c.save.disabled=c.home.disabled=!can;
    c.save.title=c.home.title=can?'Lưu tại vị trí hoặc lượt hiện tại':'Hãy đợi đến lượt chọn hành động của tu sĩ';
  }
  v12Footer.hidden=!can||!S?.open;
}
function v12Notice(text){v12Top.status.textContent=text;v12Bottom.status.textContent=text;}
function v12Save(goHome){
  if(!v12CanSave()){v12Notice('Hãy đợi đến lượt chọn hành động của tu sĩ.');return;}
  if(C)v9SaveBattle('battle-turn');else v9SaveHub();
  let ok=false;
  try{const d=JSON.parse(localStorage.getItem(V9_SAVE)||'null');ok=!!(v9StorageOK&&d&&Date.now()-d.savedAt<5000);}catch(e){}
  if(!ok){
    v12Notice('Trình duyệt không lưu được lâu dài. Bạn có thể xuất bản lưu trong menu.');
    if(!goHome||!hhlConfirm('Chỉ có bản lưu trong phiên này. Vẫn về màn hình chờ?'))return;
  }
  if(goHome){v9Home();v12Notice('Đã về màn hình chờ. Chọn Tiếp tục để chơi tiếp.');v12Update();return;}
  v12Notice('Đã lưu tiến trình.');
}
const v12OpenBase=openPanel;
openPanel=function(...args){
  const result=v12OpenBase(...args);
  if(S&&!v9Finished){$('pbtns').after(v12Footer);v12Update();}
  return result;
};
const v12PaintBase=paint;
paint=function(){v12PaintBase();v12Update();};
v12Update();

// Hoạt cảnh riêng cho đòn thường, đạo thuật và tuyệt kỹ.
const v13Ease=x=>{x=v11Clamp(x);return x*x*(3-2*x);};
const v13Mix=(a,b,t)=>a+(b-a)*t;
function v13Poly(g,points,fill,stroke,w=.008){
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
  if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke();}
}
function v13Arc(g,x,y,rx,ry,a,b,col,w){
  g.beginPath();g.ellipse(x,y,Math.max(.001,rx),Math.max(.001,ry),0,a,b);g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke();
}
function v13Sweep(g,x,y,scale,angle,col,white){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
  g.beginPath();g.moveTo(-.36,.17);g.bezierCurveTo(-.12,-.33,.20,-.32,.35,-.14);
  g.bezierCurveTo(.10,-.23,-.14,-.07,-.36,.17);g.fillStyle=col;g.fill();
  g.beginPath();g.moveTo(-.28,.08);g.bezierCurveTo(-.03,-.26,.16,-.27,.31,-.16);
  g.bezierCurveTo(.09,-.22,-.08,-.12,-.28,.08);g.fillStyle=white;g.fill();g.restore();
}
function v13Spark(g,x,y,p,col,white,count=12){
  if(p<=0||p>=1)return;
  g.save();g.globalAlpha=1-p;v11Glow(g,x,y,.08+.17*p,col);
  for(let k=0;k<count;k++){
    const a=k*2.399,rad=(.05+.22*v11Rand(k+11))*p,dx=Math.cos(a),dy=Math.sin(a);
    v11Line(g,x+dx*rad,y+dy*rad*.8,x+dx*(rad+.045*(1-p)),y+dy*(rad+.045*(1-p))*.8,k%3?col:white,.008*(1-p)+.001);
  }g.restore();
}
function v13Lotus(g,x,y,r,col,white,turn=0){
  if(r<.005)return;
  g.save();g.translate(x,y);g.rotate(turn);
  for(let k=0;k<8;k++){
    g.save();g.rotate(k*Math.PI/4);g.beginPath();g.moveTo(0,0);
    g.bezierCurveTo(-r*.38,-r*.36,-r*.17,-r*.82,0,-r);
    g.bezierCurveTo(r*.17,-r*.82,r*.38,-r*.36,0,0);
    g.strokeStyle=k%2?col:white;g.lineWidth=.009;g.stroke();g.restore();
  }g.restore();
}
function v13Basic(g,i,t,dx,dy,col,white){
  // Một chuyển động ngắn, không có trận đồ hay đạn phép.
  const q=v13Ease((t-.15)/.40),hit=v11Clamp((t-.49)/.40);
  const x=dx*q,y=dy*q,angles=[-.52,.30,0,.66,-.25];
  g.save();g.globalAlpha=Math.min(1,t*15,(1-t)*8);
  if(i===2){
    v13Arc(g,x-.07,y,.18,.23,-1.3,1.3,col,.025);
    v13Poly(g,[[x-.14,y-.12],[x-.05,y-.17],[x+.02,y-.03],[x-.08,y+.13]],'#a28c68',white,.008);
  }else if(i===1){
    for(let k=0;k<3;k++)v13Arc(g,x-.10,y,.18+k*.045,.16+k*.03,-1.0,.65, k?col:white,.009);
  }else{
    v13Sweep(g,x,y,.75,angles[i]+q*.55,col,white);
  }
  v13Spark(g,dx,dy,hit,col,white,7);g.restore();
}
function v13Skill(g,i,t,dx,dy,targets,col,white,ally){
  const charge=v13Ease((t-.06)/.27),q=v13Ease((t-.27)/.45),hit=v11Clamp((t-.68)/.30);
  g.save();g.globalCompositeOperation='lighter';
  if(i===0){
    // Ba đường kiếm khí xuất hiện lần lượt.
    for(let k=0;k<3;k++){
      const p=v11Clamp(q*1.5-k*.22);
      if(p>0&&p<1)v13Sweep(g,dx*p,dy*p,.92-k*.10,-.8+k*.75,col,white);
    }
    v13Arc(g,0,0,.13*charge,.10*charge,-2,1,col,.012);
  }else if(i===1){
    const [x,y]=targets[0]||[dx,dy];
    v13Lotus(g,x,y,.19*charge,col,white,q*.5);
    for(let k=0;k<9;k++){
      const p=(t*1.1+k/9)%1,a=k*2.4;
      v11Glow(g,x+Math.cos(a)*.13,y+.15-p*.43,.018,col);
    }
  }else if(i===2){
    for(let k=0;k<3;k++)v13Arc(g,0,.09,.13+k*.07,.055+k*.025,0,Math.PI*2,col,.012*(1-k*.18));
    for(let k=0;k<4;k++){
      const x=(k-1.5)*.07,y=.12,h=.15*charge;
      v13Poly(g,[[x-.035,y],[x-.035,y-h],[x,y-h-.035],[x+.035,y-h],[x+.035,y]],'#87603a',col,.008);
    }
  }else if(i===3){
    v13Arc(g,0,0,.14*charge,.14*charge,0,Math.PI*2,col,.012);
    for(let k=0;k<18;k++){
      const p=v11Clamp(q*1.3-v11Rand(k)*.30),a=(k/17-.5)*.75;
      const x=dx*p,y=dy*p+Math.sin(a)*p*.42-Math.sin(p*Math.PI)*.10;
      if(p>0&&p<1){v11Glow(g,x,y,.034,col);v13Sweep(g,x,y,.14,a,col,white);}
    }
  }else{
    const radius=.22*charge;
    for(let k=0;k<3;k++)v11Ring(g,0,.04,radius*(1-k*.22),col,.009,.65,k===1?3:6,t*(k%2?2:-2));
    for(const [x,y] of targets){v11Line(g,0,.04,x,y,col,.009);v11Ring(g,x,y,.07*q,white,.008,.7,6,t);}
  }
  if(!ally&&i!==2)for(const [x,y] of targets)v13Spark(g,x,y,hit,col,white,14);
  g.restore();
}
function v13Ultimate(g,i,t,dx,dy,targets,col,white,ally){
  const rise=v13Ease(t/.36),release=v13Ease((t-.30)/.48),hit=v11Clamp((t-.72)/.28);
  g.save();g.globalCompositeOperation='lighter';
  if(i===0){
    // Kiếm quang từ trên cao hội tụ vào một điểm.
    for(let k=0;k<19;k++){
      const a=k*2.399,ox=Math.cos(a)*(.12+.22*v11Rand(k)),oy=-.34-v11Rand(k+5)*.25;
      const p=v11Clamp(release*1.32-k/19*.25),x=dx+ox*(1-p),y=dy+oy*(1-p)-.05;
      g.save();g.translate(x,y);g.rotate(Math.atan2(-oy,-ox));
      v11Line(g,-.12*rise,0,.025,0,col,.013);v11Line(g,-.06*rise,0,.035,0,white,.006);g.restore();
    }
    v13Arc(g,0,-.12,.24*rise,.10*rise,0,Math.PI*2,col,.012);
  }else if(i===1){
    for(const [x,y] of targets){
      for(let k=0;k<3;k++)v13Lotus(g,x,y,.24*rise*(1-k*.23),col,white,t*(k%2?1:-1));
      for(let k=0;k<12;k++){
        const a=k*Math.PI/6,p=(t*.8+k/12)%1;
        v11Glow(g,x+Math.cos(a)*.15,y+.18-p*.50,.020,col);
      }
    }
    for(let k=0;k<3;k++)v13Arc(g,dx,dy+.13,.10+release*(.18+k*.10),.05+release*(.07+k*.04),0,Math.PI*2,col,.009);
  }else if(i===2){
    // Khối núi ánh sáng giáng xuống theo chiều dọc.
    const y=dy-.55+release*.55,x=dx;
    v13Poly(g,[[x-.32,y+.06],[x-.20,y-.15],[x-.08,y-.34],[x+.04,y-.23],[x+.14,y-.30],[x+.33,y+.06]],'#70553a',col,.015);
    v13Poly(g,[[x-.20,y-.15],[x-.08,y-.34],[x+.04,y-.23],[x-.04,y-.12]],'#c4a56d',white,.008);
    for(let k=0;k<3;k++)v13Arc(g,dx,dy+.12,.10+release*(.13+k*.12),.035+release*(.045+k*.035),0,Math.PI*2,col,.015);
  }else if(i===3){
    // Vết nứt trên trời và dòng lửa phủ xuống chiến trường.
    const y=-.34+.08*rise;
    for(let k=0;k<3;k++){
      g.beginPath();g.moveTo(dx-.46,y);
      for(let j=1;j<=8;j++)g.lineTo(dx-.46+j*.115,y+(v11Rand(j+k*9)-.5)*.10);
      g.strokeStyle=k?col:white;g.lineWidth=.009+(2-k)*.009;g.stroke();
    }
    for(let k=0;k<24;k++){
      const p=v11Clamp(release*1.35-v11Rand(k+4)*.30),x=dx+(v11Rand(k+8)-.5)*.84;
      if(p>0){const yy=y+p*(dy-y+.12);v11Glow(g,x,yy,.044,col);v11Line(g,x,yy-.10,x,yy,white,.009);}
    }
  }else{
    // Trận thiên la phủ toàn sân bằng lưới và các điểm giao nhau.
    const cx=dx*.5,cy=dy+.04,rad=.48*rise;
    for(let k=0;k<5;k++)v11Ring(g,cx,cy,rad*(1-k*.16),k%2?white:col,.011,.48,k%2?3:6,t*(k%2?1:-1));
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6+t*.35,x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad*.48;
      v11Line(g,cx,cy,x,y,col,.006);v11Glow(g,x,y,.025,white);
    }
    for(const [x,y] of targets)v11Ring(g,x,y,.11*rise,white,.01,.8,6,t);
  }
  if(!ally)for(const [x,y] of targets)v13Spark(g,x,y,hit,col,white,24);
  g.restore();
}
function v13Backdrop(g,W,H,i,mode,t,p,x,y,r){
  const [dark,mid,col,white]=p;
  const bg=g.createLinearGradient(0,0,W*.55,H);
  bg.addColorStop(0,dark);bg.addColorStop(.65,mode==='basic'?dark:mid);bg.addColorStop(1,dark);
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(mode==='basic'){
    // Góc máy sát và nền lướt ngang cho đòn cận chiến.
    const floor=g.createLinearGradient(0,H*.60,0,H);
    floor.addColorStop(0,dark);floor.addColorStop(1,mid);g.fillStyle=floor;g.fillRect(0,H*.66,W,H*.34);
    g.save();g.globalAlpha=.23;
    for(let k=0;k<13;k++){
      const yy=H*(.12+v11Rand(k+3)*.66),xx=((v11Rand(k+6)-t*.48+1)%1)*W;
      v11Line(g,xx,yy,xx+W*(.08+v11Rand(k)*.16),yy-H*.016,col,1+v11Rand(k+2)*2);
    }
    g.restore();return;
  }
  g.save();g.globalAlpha=mode==='ult'?.55:.28;
  if(mode==='ult'){
    // Các tia hướng vào tâm thay đổi theo thời điểm mở tuyệt kỹ.
    const cx=W*.63,cy=H*.43;
    for(let k=0;k<32;k++){
      const a=k*Math.PI/16+t*.12,rr=r*(.30+v11Rand(k)*.28);
      v11Line(g,cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,cx+Math.cos(a)*r*1.5,cy+Math.sin(a)*r*1.5,col,1+v11Rand(k+5)*3);
    }
    g.translate(cx,cy);g.scale(r,r);
    for(let k=0;k<3;k++)v11Ring(g,0,0,.30+k*.13,col,.004,1,i===4?6:i===2?4:0,t*(k%2?1:-1));
  }else{
    g.translate(x,y);g.scale(r,r);
    if(i===1){for(let k=0;k<4;k++)v13Arc(g,0,0,.18+k*.09,.12+k*.065,0,Math.PI*2,col,.004);}
    else if(i===2){for(let k=0;k<5;k++)v11Line(g,-.4,.12+k*.045,.85,.12+k*.045,col,.005);}
    else if(i===3){for(let k=0;k<12;k++){const xx=-.3+k*.09;v11Line(g,xx,.3,xx+.12,-.38,col,.004);}}
    else for(let k=0;k<3;k++)v11Ring(g,0,0,.22+k*.12,col,.004,.8,i===4?6:0,t*.3);
  }
  g.restore();
}
const v13CutBase=cutIn;
cutIn=async function(src,name,skill,col,ms,target,mode){
  const i=HEROES.findIndex(h=>h.n===name);
  if(i<0||!['basic','skill','ult'].includes(mode))return v13CutBase.apply(this,arguments);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  return new Promise(resolve=>{
    document.getElementById('v11-cinema')?.remove();
    const root=document.createElement('div');root.id='v11-cinema';root.className='v13-'+mode;
    root.setAttribute('role','presentation');
    const cv=document.createElement('canvas'),title=document.createElement('div'),skip=document.createElement('button');
    title.className='v11-cinema-title';title.innerHTML='<small></small><strong></strong>';
    title.children[0].textContent=name+' · '+({basic:'ĐÁNH THƯỜNG',skill:'PHÁP THUẬT',ult:'TUYỆT KỸ'}[mode]);
    title.children[1].textContent=skill;
    skip.className='v11-skip';skip.textContent='Bỏ qua';root.append(cv,title,skip);document.body.append(root);
    const W=innerWidth,H=innerHeight,r=Math.min(W,H),dpr=Math.min(LOW_POWER_VISUAL?1.25:1.5,devicePixelRatio||1);
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    const dur=Math.max(540,({basic:1150,skill:3100,ult:5600}[mode])/(globalThis.HHL9_SPEED||2)),start=performance.now();
    const combo=skill.includes('HỢP KÍCH');
    const kind=mode==='basic'||combo?'single':(mode==='skill'?HEROES[i].sk:HEROES[i].ul).k;
    const ally=!combo&&['heal','healall','teamBuff','teamUlt','taunt'].includes(kind);
    const units=ally?(kind==='heal'?[target||S.party[0]]:kind==='taunt'?[S.party.find(h=>h.n===name)]:S.party.filter(alive)):
      (kind==='aoe'||combo?C.foes.filter(alive):[target||C.foes.find(alive)]);
    const list=units.filter(Boolean),self=ally&&list.every(u=>u.n===name);
    const x=W*.27,y=H*.52,X=self?x:W*.75,Y=self?y:H*.43;
    const points=list.map((u,k)=>ally&&u.n===name?[x,y]:[
      X+(k-(list.length-1)/2)*Math.min(r*.18,W*.30/Math.max(1,list.length)),
      Y+(k%2)*r*.08
    ]);
    let done=false,frame=0;
    const finish=()=>{if(done)return;done=true;cancelAnimationFrame(frame);clearTimeout(timer);removeEventListener('keydown',key,true);root.remove();resolve();};
    const key=e=>{if(e.key==='Escape'){e.stopPropagation();finish();}};
    root.onclick=finish;addEventListener('keydown',key,true);const timer=setTimeout(finish,dur+900);
    function render(now){
      if(done)return;const t=v11Clamp((now-start)/dur);if(t>=1){finish();return;}
      try{
      const p=V11_PALETTES[i],dx=(X-x)/r,dy=(Y-y)/r,pts=points.map(([a,b])=>[(a-x)/r,(b-y)/r]);
      g.save();g.clearRect(0,0,W,H);v13Backdrop(g,W,H,i,mode,t,p,x,y,r);
      const pulse=Math.sin(t*Math.PI),zoom=1+pulse*(mode==='ult'?.16:mode==='skill'?.055:.025);
      const shake=mode==='basic'?Math.sin(t*90)*r*.009*v11Clamp(1-Math.abs(t-.55)*20):0;
      g.save();g.translate(W*.5+shake,H*.48);g.scale(zoom,zoom);g.translate(-W*.5,-H*.48);
      if(mode!=='basic'){g.save();g.globalAlpha=mode==='ult'?.58:.28;v11Glow(g,x,y,r*(mode==='ult'?.40:.25),p[2]);g.restore();}
      const lunge=mode==='basic'?Math.sin(v13Ease((t-.12)/.55)*Math.PI)*r*.10:0;
      const pose=v11Pose(i,mode,t),z=r*(mode==='ult'?.78:mode==='skill'?.68:.66);
      v11Actor(g,i,pose,x+lunge,y+r*.20,z,t);
      list.forEach((u,k)=>{
        if(ally&&u.n===name)return;
        const img=SPR[u.spr];if(!img)return;
        const [xx,yy]=points[k],zz=r*(list.length>2?.22:.30);
        g.save();g.globalAlpha=.92;g.drawImage(img,xx-zz/2,yy-zz*.48,zz,zz);g.restore();
      });
      g.save();g.translate(x,y);g.scale(r,r);
      if(combo){
        const q=v13Ease(t),cx=dx*.55,cy=dy*.5;
        for(let k=0;k<6;k++)v11Ring(g,cx,cy,(.07+k*.05)*q,p[2],.01,.65,6,t*(k%2?1:-1));
        pts.forEach(([a,b])=>v13Spark(g,a,b,v11Clamp((t-.6)/.4),p[2],p[3],20));
      }else if(mode==='basic')v13Basic(g,i,t,dx,dy,p[2],p[3]);
      else if(mode==='skill')v13Skill(g,i,t,dx,dy,pts,p[2],p[3],ally);
      else v13Ultimate(g,i,t,dx,dy,pts,p[2],p[3],ally);
      g.restore();g.restore();
      if(mode!=='basic')v11Portrait(g,i,W,H,t,mode,p);
      if(mode==='ult'){
        const flash=v11Clamp(1-Math.abs(t-.76)*27);
        if(flash>0){g.fillStyle='rgba(255,240,202,'+(flash*.42)+')';g.fillRect(0,0,W,H);}
        g.fillStyle='#07070bd9';g.fillRect(0,0,W,H*.05);g.fillRect(0,H*.95,W,H*.05);
      }
      g.restore();title.style.opacity=String(v11Clamp(t*9)*v11Clamp((1-t)*8));
      frame=requestAnimationFrame(render);
      }catch(error){console.warn('Bỏ qua hoạt cảnh khi có lỗi',error);finish();}
    }
    frame=requestAnimationFrame(render);
  });
};
// Nếu trình duyệt không hỗ trợ một hiệu ứng, tiếp tục lượt chơi và đóng lớp phủ.
const v13SafeCut=cutIn;
cutIn=async function(...args){
  try{return await v13SafeCut.apply(this,args);}
  catch(error){document.getElementById('v11-cinema')?.remove();console.warn('Bỏ qua hoạt cảnh khi có lỗi',error);}
};

// Bản đồ nằm trong luồng trang trên điện thoại để không che nút.
const v14Card=document.createElement('section');
v14Card.id='v14-map-card';v14Card.hidden=true;
const v14Label=document.createElement('strong'),v14Hint=document.createElement('small'),v14Open=document.createElement('button');
v14Label.textContent='Bản đồ khu vực';
v14Hint.textContent='Vàng · Bạn / Đỏ · Yêu thú / Tím · Lối xoáy';
v14Open.type='button';v14Open.textContent='Mở bản đồ lớn';v14Open.onclick=()=>v10FullMap();
v14Card.append(v14Label,v10Mini,v14Hint,v14Open);
$('map-area').after(v14Card);
const v14Minimap=v10Minimap;
v10Minimap=function(){v14Minimap();v14Card.hidden=v10Mini.hidden;};
;
// V12: cutscene điện ảnh + đồ họa 2.5D
(()=>{
const TAU=Math.PI*2,cl=v=>Math.max(0,Math.min(1,v)),sm=v=>(v=cl(v))*v*(3-2*v),mix=(a,b,u)=>a+(b-a)*u;
const cache={},part=(key,k)=>cache[key+k]||(cache[key+k]=Object.assign(new Image(),{src:PARTS[key]?.[k]||''}));
const seg=(t,K)=>{let j=0;while(j<K.length-2&&K[j+1][0]<=t)j++;return[K[j],K[j+1],cl((t-K[j][0])/(K[j+1][0]-K[j][0]))];};
const blank=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.ceil(w),height:Math.ceil(h)});
const sil=(src,col,c=blank(src.width,src.height))=>{const q=c.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);q.drawImage(src,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,c.width,c.height);return c;};

const base=cutIn;
window.__HHL_PRE_V12_CUT=base;
cutIn=async function(src,name,skill,col,ms,target,mode){
  const i=HEROES.findIndex(h=>h.n===name),key='h'+i;
  if(i<0||!['basic','skill','ult'].includes(mode)||skill.includes('HỢP KÍCH')||!SPR[key])return base.apply(this,arguments);
  const spd=globalThis.HHL9_SPEED||2;
  if(spd>=4&&mode==='basic')return Promise.resolve();
  // Keep cinematic skill cutscenes visible even when the OS prefers reduced motion.
  const h=HEROES[i],kind=mode==='basic'?'single':(mode==='skill'?h.sk:h.ul).k,ally=['heal','healall','teamBuff','teamUlt','taunt'].includes(kind);
  const list=(ally?(kind==='heal'?[target||S.party[0]]:kind==='taunt'?[S.party.find(u=>u.n===name)]:S.party.filter(alive)):(kind==='aoe'?C.foes.filter(alive):[target||C.foes.find(alive)])).filter(Boolean);
  document.getElementById('v11-cinema')?.remove();
  const root=document.createElement('div');root.id='v11-cinema';root.className='v13-'+mode;
  root.innerHTML='<canvas></canvas><div class="v11-cinema-title"><small></small><strong></strong></div><button class="v11-skip">Bỏ qua</button>';
  document.body.append(root);
  const cv=root.firstChild,title=root.children[1];title.children[0].textContent=name;title.children[1].textContent=skill;
  const W=innerWidth,H=innerHeight,r=Math.min(W,H),dpr=Math.min(LOW_POWER_VISUAL?1.25:1.5,devicePixelRatio||1),big=mode!=='basic';
  cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d'),p=V11_PALETTES[i],img=SPR[key];
  const x=W*.27,y=H*.52,self=ally&&list.every(u=>u.n===name),X=self?x:W*.75,Y=self?y:H*.43,z=r*(mode==='ult'?.78:.68);
  const pts=list.map((u,k)=>ally&&u.n===name?[x,y]:[X+(k-(list.length-1)/2)*Math.min(r*.18,W*.3/list.length),Y+(k%2)*r*.08]);
  const rel=pts.map(([a,b])=>[(a-x)/r,(b-y)/r]),fs0=r*(list.length>2?.24:.34);
  const A=blank(z*2*dpr,z*2*dpr),ag=A.getContext('2d'),RIM=blank(A.width,A.height),INK=blank(A.width,A.height);
  const foes=list.map(u=>{const im=SPR[u.spr];if(!im||(ally&&u.n===name))return null;const c=blank(256,256);c.getContext('2d').drawImage(im,0,0,256,256);return{c,w:sil(c,'#fff'),k:sil(c,'#000')};});
  const hx=x,hy=y+r*.2-z*.46,mx=(x+X)/2,my=H*.48;
  const CAM=big?[[0,hx,hy,1.6,0],[.16,x,y+r*.18,2.3,-.14],[.4,hx,hy+z*.06,1.7,.05],[.401,x+r*.06,y,1.35,.04],[.56,mx,my,.96,0],[.69,X,Y,1.55,.08],[.8,X,Y,1.7,.05],[1,mx,my,1.04,0]]
    :[[0,W/2,H/2,1,0],[.4,x+r*.1,y,1.18,-.03],[.56,X,Y,1.45,.05],[1,W/2,H/2,1,0]];
  const WARP=big?[[0,0],[.16,.1],[.4,.36],[.56,.62],[.7,.75],[.8,.77],[1,1]]:[[0,0],[.5,.55],[.62,.57],[1,1]];
  const I=big?.7:.55,minDur=spd>=4?(mode==='ult'?900:650):(big?1500:500);
  const dur=Math.max(minDur,{basic:1100,skill:4400,ult:7200}[mode]/spd);
  // Audio is triggered by the original cutscene timeline; visuals remain untouched.
  const cutAudio={intro:false,dash:false,impact:false,after:false};
  const cutSound=key=>{if(MUTE)return;try{sfx(key);}catch(error){console.warn('Cutscene sound skipped:',error);}};

  // nhân vật: tóc sau bay, chớp mắt
  const paint=(pose,a,blink)=>{const[,dx,dy,rot]=pose;
    const layer=(im,sw)=>{if(!im.naturalWidth)return;ag.save();ag.translate(z+dx*z,z*1.3+dy*z);ag.rotate(rot*Math.PI/180*.42);ag.translate(0,-z*.5);ag.rotate(sw);ag.drawImage(im,-z/2,-z*.28,z,z);ag.restore();};
    layer(part(key,'bh'),Math.sin(a*22)*.03);v11Actor(ag,i,pose,z,z*1.3,z,a);if(blink)layer(part(key,'ey'),0);};
  part(key,'bh');part(key,'ey');
  return new Promise(done=>{
    let frame,over=false;const t0=performance.now();
    const end=()=>{if(over)return;over=true;cancelAnimationFrame(frame);clearTimeout(tm);removeEventListener('keydown',esc,true);root.remove();done();};
    const esc=e=>{if(e.key==='Escape'){e.stopPropagation();end();}};
    root.onclick=end;addEventListener('keydown',esc,true);const tm=setTimeout(end,dur+900);
    const draw=now=>{
      if(over)return;const t=cl((now-t0)/dur);if(t>=1)return end();
      // Layered cues: opening charge, attack movement, impact and optional ultimate tail.
      if(!cutAudio.intro&&t>=.10){cutAudio.intro=true;if(ally)cutSound('heal');else if(mode==='ult')cutSound('alert');}
      if(!cutAudio.dash&&t>=.40){cutAudio.dash=true;if(!ally)cutSound(mode==='basic'?'swing':'skill');}
      if(!cutAudio.impact&&t>=I){cutAudio.impact=true;if(ally)cutSound('heal');else cutSound(mode==='ult'?'crit':mode==='skill'?'brk':'hit');}
      if(!cutAudio.after&&mode==='ult'&&t>=Math.min(.96,I+.10)){cutAudio.after=true;if(!ally)cutSound('brk');}
      try{
      const[w0,w1,wq]=seg(t,WARP),a=mix(w0[1],w1[1],wq),pose=v11Pose(i,mode,a);
      const[c0,c1,cq]=seg(t,CAM),[,fx,fy,zm,roll]=c0.map((v,n)=>mix(v,c1[n],sm(cq)));
      const hit=cl((t-I)/.18),shk=t>I?(1-hit)*r*.035:0,sx=Math.sin(t*190)*shk,sy=Math.cos(t*233)*shk;
      const screen=()=>g.setTransform(dpr,0,0,dpr,0,0);
      const cam=d=>{screen();g.translate(W/2+sx*d,H/2+sy*d);g.rotate(roll*d);const s=Math.max(.9,1+(zm-1)*d);g.scale(s,s);g.translate(-mix(W/2,fx,d),-mix(H/2,fy,d));};
      screen();v13Backdrop(g,W,H,i,mode,a,p,x,y,r);
      // núi xa nhiều lớp (parallax)
      for(let L=0;L<3;L++){cam(.15+L*.2);g.globalAlpha=.35+L*.2;g.fillStyle=p[L===1?1:0];g.beginPath();g.moveTo(-W,H*2);for(let k=-8;k<=24;k++)g.lineTo(k*W/14,H*(.5+L*.07)-v11Rand(k*3+L*41+50)*H*(.2-L*.05));g.lineTo(W*2,H*2);g.fill();}
      // sàn phối cảnh
      cam(1);g.globalAlpha=1;const hz=y+r*.06,fl=g.createLinearGradient(0,hz,0,H);fl.addColorStop(0,p[1]);fl.addColorStop(1,p[0]);g.fillStyle=fl;g.fillRect(-W,hz,W*3,H);
      g.globalAlpha=.3;for(let k=-12;k<=12;k++)v11Line(g,W/2+k*W*.03,hz,W/2+k*W*.32,H*1.3,p[2],1);
      for(let k=0;k<9;k++){const q=((k+a*4)%9)/9;v11Line(g,-W,hz+q*q*H*.6,W*2,hz+q*q*H*.6,p[2],1);}g.globalAlpha=1;
      foes.forEach((f,k)=>{if(!f)return;const[u,v]=pts[k],s=fs0,kn=t>I&&!ally?Math.sin(hit*Math.PI)*r*.05:0;
        g.fillStyle='#0008';g.beginPath();g.ellipse(u,v+s*.48,s*.38,s*.09,0,0,TAU);g.fill();g.drawImage(f.c,u-s/2+kn,v-s*.48,s,s);
        if(t>I&&!ally){g.globalAlpha=1-cl(hit*2);g.drawImage(f.w,u-s/2+kn,v-s*.48,s,s);g.globalAlpha=1;}});
      const lunge=big?0:Math.sin(sm((a-.12)/.55)*Math.PI)*r*.14,ax=x+lunge,ay=y+r*.2;
      g.fillStyle='#0009';g.beginPath();g.ellipse(ax,ay+z*.2,z*.28,z*.055,0,0,TAU);g.fill();
      ag.setTransform(1,0,0,1,0,0);ag.clearRect(0,0,A.width,A.height);ag.setTransform(dpr,0,0,dpr,0,0);
      paint(pose,a,big&&t>.24&&t<.29);sil(A,p[2],RIM);
      const put=(c,ox,oy,al)=>{g.globalAlpha=al;g.drawImage(c,ax-z+ox,ay-z*1.3+oy,z*2,z*2);g.globalAlpha=1;};
      if(!big||(t>.4&&t<I))for(let k=3;k;k--)put(RIM,-k*z*.06,0,.24/k*(big?1:lunge/(r*.14))); // tàn ảnh
      put(RIM,-3,-3,.85);put(A,0,0,1); // viền sáng
      g.save();g.translate(x,y);g.scale(r,r);const dx=(X-x)/r,dy=(Y-y)/r;
      if(!big)v13Basic(g,i,a,dx,dy,p[2],p[3]);else(mode==='skill'?v13Skill:v13Ultimate)(g,i,a,dx,dy,rel,p[2],p[3],ally);
      g.restore();
      if(t>I){g.globalAlpha=1-hit;for(let k=0;k<3;k++)v11Ring(g,X,Y+r*.14,r*(.05+(hit+k*.12)*.6),p[3],6*(1-hit)+1,.3);g.globalAlpha=1;}
      // tàn lửa tiền cảnh
      cam(1.6);g.globalCompositeOperation='lighter';
      for(let k=0,n=LOW_POWER_VISUAL?14:28;k<n;k++){const q=(v11Rand(k+31)+a*(.5+v11Rand(k)))%1;g.globalAlpha=Math.sin(q*Math.PI)*.35;v11Glow(g,v11Rand(k+7)*W*1.4-W*.2,H*(1.1-q*1.2),r*(.006+v11Rand(k+13)**3*.05),p[2]);}
      g.globalCompositeOperation='source-over';g.globalAlpha=1;screen();
      const rays=(al,c)=>{g.globalAlpha=al;g.fillStyle=c;const R=Math.hypot(W,H),at=(q,d)=>[W/2+Math.cos(q)*d,H/2+Math.sin(q)*d];for(let k=0;k<44;k++){const q=k*TAU/44+v11Rand(k+Math.floor(t*60))*.1;g.beginPath();g.moveTo(...at(q,r*(.42+v11Rand(k*7+Math.floor(t*30))*.3)));g.lineTo(...at(q-.018,R));g.lineTo(...at(q+.018,R));g.fill();}g.globalAlpha=1;};
      if(big&&t>.56&&t<I)rays(.5*sm((t-.56)/.1),p[3]);
      const vg=g.createRadialGradient(W/2,H/2,r*.3,W/2,H/2,Math.hypot(W,H)*.6);vg.addColorStop(0,'#0000');vg.addColorStop(1,'#000c');g.fillStyle=vg;g.fillRect(0,0,W,H);
      // lệch màu sau va chạm
      if(t>I&&hit<1){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=.4*(1-hit);const o=(1-hit)*14*dpr;g.drawImage(cv,o,0);g.drawImage(cv,-o,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;screen();}
      // khung va chạm kiểu manga
      if(big&&!ally&&t>=I&&t<I+.04){const inv=t<I+.02;g.fillStyle=inv?'#fff':'#08040a';g.fillRect(0,0,W,H);rays(1,inv?'#000':p[2]);
        cam(1);g.drawImage(sil(A,inv?'#000':'#fff',INK),ax-z,ay-z*1.3,z*2,z*2);
        foes.forEach((f,k)=>{if(f)g.drawImage(inv?f.k:f.w,pts[k][0]-fs0/2,pts[k][1]-fs0*.48,fs0,fs0);});screen();}
      // cận cảnh đôi mắt
      if(big&&t<.16){const q=t/.16,bH=Math.min(W*.46,H*.36),bW=bH*2.3,top=H/2-bH/2,sk=bH*.18;
        g.fillStyle='#030205';g.fillRect(0,0,W,H);g.save();g.beginPath();g.moveTo(0,top+sk);g.lineTo(W,top-sk*.3);g.lineTo(W,top+bH-sk);g.lineTo(0,top+bH+sk*.3);g.clip();
        g.fillStyle=p[1];g.fillRect(0,0,W,H);
        const paintedEye=window.HHL_PORTRAIT_CACHE&&window.HHL_PORTRAIT_CACHE[i];
        const s=1.04+q*.12,dw=bW*s,dh=bH*s,ex=(W-dw)/2+(1-sm(q*3))*W*.6,ey=(H-dh)/2,lid=part(key,'ey');
        if(paintedEye&&paintedEye.complete&&paintedEye.naturalWidth){
          const pw=Math.max(W*1.04,dw*1.15),ph=dh*1.15,px=(W-pw)/2+(1-sm(q*3))*W*.35,py=(H-ph)/2;
          g.drawImage(paintedEye,paintedEye.naturalWidth*.16,paintedEye.naturalHeight*.24,paintedEye.naturalWidth*.68,paintedEye.naturalHeight*.22,px,py,pw,ph);
        }else{
          const crop=im=>g.drawImage(im,im.width*.385,im.height*.265,im.width*.23,im.height*.1,ex,ey,dw,dh);
          crop(img);if(q<.55&&lid.naturalWidth)crop(lid);
        }
        g.globalAlpha=.35;for(let k=0;k<16;k++){const ly=top+v11Rand(k)*bH,lx=W-((v11Rand(k+5)+t*14)%1)*W*1.6;v11Line(g,lx,ly,lx+W*.35,ly,p[3],1.5);}g.globalAlpha=1;
        if(q>.55){const f=Math.sin(cl((q-.55)/.45)*Math.PI);g.globalCompositeOperation='lighter';for(const n of[.36,.64]){const u=ex+dw*n,v=ey+dh*.52;v11Glow(g,u,v,bH*.16*f,p[2]);v11Line(g,u-bW*.2*f,v,u+bW*.2*f,v,'#fff',2);v11Line(g,u,v-bH*.3*f,u,v+bH*.3*f,'#fff',1.5);}g.globalCompositeOperation='source-over';}
        g.restore();v11Line(g,0,top+sk,W,top-sk*.3,p[3],3);v11Line(g,0,top+bH+sk*.3,W,top+bH-sk,p[3],3);}
      // tên chiêu đập xuống
      if(big&&t>I+.06){const q=sm((t-I-.06)/.09),fs=Math.min(W*.095,56);g.save();g.translate(W/2,H*.8);g.scale(2.4-1.4*q,2.4-1.4*q);g.globalAlpha=q*cl((1-t)*12);g.font='900 '+fs+'px serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=fs*.16;g.strokeStyle=p[0];g.strokeText(skill,0,0,W*.92);g.shadowColor=p[2];g.shadowBlur=24;g.fillStyle=p[3];g.fillText(skill,0,0,W*.92);g.restore();}
      if(big){const b=H*.09*sm(t*10)*sm((1-t)*9);g.fillStyle='#000';g.fillRect(0,0,W,b);g.fillRect(0,H-b,W,b);
        const cut=Math.max(1-Math.abs(t-.16)/.018,1-Math.abs(t-.4)/.018);if(cut>0){g.fillStyle='rgba(255,255,255,'+cut*.85+')';g.fillRect(0,0,W,H);}}
      title.style.opacity=big?cl((t-.17)*12)*cl((I-t)*12):cl(t*9)*cl((1-t)*8);
      frame=requestAnimationFrame(draw);
      }catch(e){
        console.warn('Cutscene 2.5D gặp lỗi, chuyển sang cutscene dự phòng:',e);
        end();
        try{base.apply(null,[src,name,skill,col,ms,target,mode]);}
        catch(fallbackError){console.error('Cutscene dự phòng cũng gặp lỗi:',fallbackError);}
      }
    };
    frame=requestAnimationFrame(draw);
  });
};

// ===== BẢN ĐỒ 2.5D =====
const R=10,UP=14,DN=7,MG=blank((2*R+1)*T,(UP+DN+1)*T),mg=MG.getContext('2d'),flat=drawMap;
const open=(x,y)=>!!S.g[y]?.[x];
const draw25=now=>{
  const t=now||performance.now(),ts=size/VIEW*1.08,k=.72,F=22,cx=size/2,cy=size*.57,px=VX+.5,py=VY+.5,x0=Math.floor(VX)-R,y0=Math.floor(VY)-UP,P=zoneAt(S.floor).pal,step=LOW_POWER_VISUAL?3:2;
  const pr=(wx,wy,h=0)=>{const s=1/(1-(wy-py)/F);return[cx+(wx-px)*ts*s,cy+(wy-py)*ts*k*s-h*ts*s,s];};
  const quad=(c,...q)=>{ctx.fillStyle=c;ctx.beginPath();for(const v of q)ctx.lineTo(v[0],v[1]);ctx.fill();};
  const shadow=(X,Y,w)=>{ctx.fillStyle='rgba(0,0,0,.42)';ctx.beginPath();ctx.ellipse(X,Y,w,w*.3,0,0,TAU);ctx.fill();};
  const items=[];
  mg.fillStyle='#050403';mg.fillRect(0,0,MG.width,MG.height);
  for(let y=Math.max(0,y0);y<Math.min(ROWS,y0+UP+DN+1);y++)for(let x=Math.max(0,x0);x<Math.min(COLS,x0+2*R+1);x++){
    if(!S.seen[y][x])continue;
    mg.drawImage(MA,x*T,y*T,T,T,(x-x0)*T,(y-y0)*T,T,T);
    if(S.marks[y][x])items.push([y+.7,()=>{const[X,Y,s]=pr(x+.5,y+.7),q=ts*s;shadow(X,Y,q*.25);glyph(S.marks[y][x],X,Y-q*.38+Math.sin(t*.003+x)*q*.04,q*.8);}]);
    if(!S.g[y][x]&&(open(x,y+1)||open(x,y-1)||open(x-1,y)||open(x+1,y)))items.push([y+1,()=>{
      const h=.62,a=pr(x,y,h),b=pr(x+1,y,h),c=pr(x+1,y+1,h),d=pr(x,y+1,h),e=pr(x+1,y+1),f=pr(x,y+1);
      ctx.globalAlpha=y>py&&Math.abs(x+.5-px)<1.2?.55:1;
      if(open(x+1,y)&&x+1<px){const n=pr(x+1,y);quad(P.w,b,c,e,n);quad('#0009',b,c,e,n);}
      if(open(x-1,y)&&x>px){const n=pr(x,y);quad(P.w,a,d,f,n);quad('#0009',a,d,f,n);}
      if(open(x,y+1)){quad(P.w,d,c,e,f);quad('#0006',d,c,e,f);}
      quad(P.w2,a,b,c,d);quad('#0003',a,b,c,d);v11Line(ctx,d[0],d[1],c[0],c[1],'rgba(255,236,196,.3)',1);ctx.globalAlpha=1;}]);
  }
  ctx.fillStyle='#070605';ctx.fillRect(0,0,size,size);
  for(let Y=0;Y<size;Y+=step){const u=(Y+step/2-cy)/(ts*k),s=1+u/F,sy=(py-y0+u/s)*T,sh=step*T/(ts*k*s*s);
    if(s>.35&&sy-sh/2>=0&&sy+sh/2<=MG.height)ctx.drawImage(MG,0,sy-sh/2,MG.width,sh,cx-(px-x0)*ts*s,Y,MG.width/T*ts*s,step+.7);}
  for(const m of S.mons){
    if(!S.seen[m.y][m.x]||Math.hypot(m.x-S.p.x,m.y-S.p.y)>3.2)continue;
    const mx=m.vx??m.x,my=m.vy??m.y;if(mx>m.x+.04)m.f=-1;else if(mx<m.x-.04)m.f=1;
    items.push([my+.75,()=>{const[X,Y,s]=pr(mx+.5,my+.75),q=ts*s*(m.boss?2:1.3),b=Math.abs(Math.sin(t*.005+m.x))*q*.04;
      shadow(X,Y,q*.3);ctx.save();ctx.translate(X,Y-b);ctx.scale(m.f||1,1);ctx.drawImage(SPR[m.spr],-q/2,-q*.86,q,q);ctx.restore();
      if(m.alert){ctx.fillStyle='#ff5a3c';ctx.font='bold '+ts*.5+'px serif';ctx.fillText('!',X+q*.36,Y-q*.8);}}]);
  }
  v10DrawParty(t,0,0); // cập nhật đường đi v10Path
  const partyLen=Math.max(1,S.party?.length||1);
  const trail=Array.from({length:partyLen},(_,i)=>{let rem=i*.68;for(let j=1;j<v10Path.length;j++){const a=v10Path[j-1],b=v10Path[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d&&rem<=d){const q=rem/d;return{x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q};}rem-=d;}return v10Path[v10Path.length-1]||{x:VX,y:VY};});
  const moving=Math.abs(VX-S.p.x)+Math.abs(VY-S.p.y)>.025;
  for(let i=partyLen-1;i>=0;i--){const h=S.party[i],p=trail[i];if(!h||!p||!SPR[h.spr])continue;
    items.push([p.y+.75+(partyLen-1-i)*.001,()=>{const[X,Y,s]=pr(p.x+.5,p.y+.75),z=ts*1.45*s,st=moving?Math.sin(v10Phase-i*.6):0,L=v10WalkLayers(h.spr),top=-z*.7;
      shadow(X,Y,z*.27);ctx.save();ctx.translate(X,Y-z*.26-Math.abs(st)*z*.035);ctx.scale(FACE,1);
      const d=im=>im.naturalWidth&&ctx.drawImage(im,-z/2,top,z,z);
      if(L){d(L.au);d(part(h.spr,'bh'));
        for(let n=0;n<2;n++){const lx=(n?1:-1)*z*.08,ly=top+z*45/64,w=L.bl.naturalWidth;ctx.save();ctx.translate(lx,ly);ctx.rotate(st*(n?1:-1)*.19);ctx.translate(-lx,-ly);ctx.drawImage(L.bl,n*w/2,0,w/2,L.bl.naturalHeight,-z/2+n*z/2,top,z/2,z);ctx.restore();}
        ['ba','tr','hd','fl','fa','wp','fx'].forEach(q=>d(L[q]));}
      else ctx.drawImage(SPR[h.spr],-z/2,top,z,z);
      ctx.restore();}]);
  }
  ctx.textAlign='center';ctx.textBaseline='middle';
  items.sort((a,b)=>a[0]-b[0]).forEach(v=>v[1]());
  const small=matchMedia('(max-width: 760px)').matches,ly=cy-ts*.5,lt=ctx.createRadialGradient(cx,ly,ts,cx,ly,ts*6);
  lt.addColorStop(0,'rgba(255,190,110,.14)');lt.addColorStop(.5,'rgba(0,0,0,'+(small?.1:.3)+')');lt.addColorStop(1,'rgba(0,0,0,'+(small?.55:.9)+')');ctx.fillStyle=lt;ctx.fillRect(0,0,size,size);
  const haze=ctx.createLinearGradient(0,0,0,size*.35);haze.addColorStop(0,'#070605');haze.addColorStop(1,'#07060500');ctx.fillStyle=haze;ctx.fillRect(0,0,size,size*.35);
  for(let n=0;n<18;n++){ctx.fillStyle='rgba(255,220,150,'+(.15+.2*v11Rand(n))+')';ctx.beginPath();ctx.arc((v11Rand(n+2)*size+t*.006*(1+v11Rand(n)))%size,(v11Rand(n+9)*size-t*.004*(1+v11Rand(n+3))%size+size)%size,1+v11Rand(n+4)*1.5,0,TAU);ctx.fill();}
};
drawMap=now=>{try{draw25(now);}catch(e){console.warn(e);drawMap=flat;flat(now);}};
})();
;

/* === MERGED MODULE: src/core/core-patches.js === */
/* Hồng Hoang Lộ — Cutscene Fallback, UI Audio & Biome Scene Patches */
/* V17: do not silently lose a skill cutscene; use prior renderer if V12 setup fails. */
(()=>{
  const v12=cutIn;
  cutIn=async function(...args){
    try{return await v12.apply(this,args);}
    catch(error){
      console.error('Không khởi tạo được cutscene 2.5D; chuyển sang renderer dự phòng.',error);
      document.getElementById('v11-cinema')?.remove();
      const fallback=window.__HHL_PRE_V12_CUT;
      if(typeof fallback==='function'){
        try{return await fallback.apply(this,args);}
        catch(fallbackError){console.error('Renderer dự phòng lỗi:',fallbackError);}
      }
      throw error;
    }
  };
})();
;
/* One light jade-like tick for every UI button; map movement uses the stronger footstep cue. */
(()=>{
  document.addEventListener('click',event=>{
    const el=event.target instanceof Element?event.target.closest('button,[role="button"],a[href]'):null;
    if(!el||el.disabled||el.matches('[data-d]')||el.closest('#v11-cinema'))return;
    try{if(typeof sfx==='function')sfx('ui');}catch(error){console.debug('UI audio unavailable:',error);}
  },true);
})();
;
(()=>{
 const field=document.getElementById('battlefield');
 if(!field||field.dataset.hhlSceneReady==='illustrated-v2')return;
 field.dataset.hhlSceneReady='illustrated-v2';
 const SCENES={"forest":"\n<circle cx=\"1260\" cy=\"135\" r=\"72\" fill=\"#d9edaa\" opacity=\".13\"/>\n<path d=\"M0 390Q180 265 360 345T760 335T1180 320T1600 355V520H0Z\" fill=\"#314c36\"/>\n<path d=\"M0 420Q210 340 430 390T860 365T1260 390T1600 360V560H0Z\" fill=\"#203c2b\"/>\n<g class=\"hhl-leaves\" fill=\"#152e24\"><path d=\"M70 520Q92 338 55 160Q110 220 115 285Q137 116 180 56Q205 202 184 300Q240 190 274 175Q258 315 218 520Z\"/><path d=\"M1330 520Q1365 310 1320 145Q1385 198 1405 265Q1430 98 1480 38Q1515 210 1484 300Q1540 220 1585 198Q1575 350 1530 520Z\"/><path d=\"M380 490Q390 345 365 245Q420 275 445 350Q465 228 500 178Q530 290 505 390L555 505Z\" opacity=\".7\"/></g>\n<g fill=\"#315c39\" stroke=\"#6e8e4d\" stroke-opacity=\".28\" stroke-width=\"8\"><path d=\"M0 260Q70 95 205 175Q300 38 420 155Q525 38 640 190Q735 76 820 214Q690 300 560 265Q390 335 220 285Q95 325 0 260Z\"/><path d=\"M1020 245Q1080 80 1195 165Q1300 30 1400 160Q1510 48 1600 175V310Q1450 340 1315 288Q1150 335 1020 245Z\"/></g>\n<g fill=\"#527b45\" opacity=\".7\"><circle cx=\"180\" cy=\"194\" r=\"75\"/><circle cx=\"300\" cy=\"155\" r=\"88\"/><circle cx=\"424\" cy=\"202\" r=\"70\"/><circle cx=\"1170\" cy=\"196\" r=\"83\"/><circle cx=\"1330\" cy=\"160\" r=\"90\"/><circle cx=\"1480\" cy=\"190\" r=\"78\"/></g>\n<g fill=\"none\" stroke=\"#809b55\" stroke-width=\"7\" opacity=\".62\"><path d=\"M255 0Q300 130 260 260T315 430\"/><path d=\"M1115 0Q1050 120 1115 220T1070 380\"/><path d=\"M620 0Q580 120 640 220\" stroke-width=\"4\"/></g>\n<g fill=\"#8cbd64\" opacity=\".8\"><path d=\"M0 455Q100 385 210 444Q300 382 390 454Q470 400 570 455V520H0Z\"/><path d=\"M1040 455Q1140 390 1240 450Q1350 380 1435 448Q1520 390 1600 448V530H1040Z\"/></g>\n<g fill=\"#13251d\" opacity=\".95\"><path d=\"M730 390V265L800 205L870 265V390Z\"/><path d=\"M710 270L800 184L890 270Z\" fill=\"#263b2a\"/><path d=\"M775 390V305H825V390Z\" fill=\"#0c1712\"/></g>\n<g fill=\"none\" stroke=\"#a8c96d\" stroke-width=\"3\" opacity=\".35\"><path d=\"M0 525Q380 485 780 520T1600 500\"/><path d=\"M0 550Q410 515 800 548T1600 530\"/></g>","ice":"\n<path d=\"M0 370L130 225L215 295L365 80L495 275L610 158L760 325L900 95L1055 280L1200 125L1350 285L1470 170L1600 300V530H0Z\" fill=\"#476d83\"/>\n<path d=\"M0 405L145 285L230 350L370 140L490 330L610 215L760 365L900 155L1050 335L1200 190L1350 350L1480 240L1600 350V555H0Z\" fill=\"#8bb7c8\"/>\n<g fill=\"#d9f3f4\"><path d=\"M365 80L337 186L370 162L405 210L495 275L430 255L390 225L368 260L342 199Z\"/><path d=\"M900 95L872 220L902 190L945 244L1055 280L980 258L925 230L900 270L880 215Z\"/><path d=\"M1200 125L1170 240L1203 215L1240 260L1350 285L1285 275L1225 252L1200 285L1182 235Z\"/></g>\n<g fill=\"none\" stroke=\"#c8f3ff\" stroke-width=\"20\" opacity=\".28\"><path d=\"M0 120Q250 40 470 115T900 90T1600 105\"/><path d=\"M-80 165Q200 82 450 160T930 145T1660 145\" stroke-width=\"9\"/></g>\n<g fill=\"#b8e5ef\" opacity=\".7\"><path d=\"M0 320L55 430L95 330L125 462L170 335L210 435L260 330L300 460L340 350V520H0Z\"/><path d=\"M1260 330L1300 445L1340 330L1380 465L1425 320L1470 448L1510 335L1550 455L1600 350V520H1260Z\"/></g>\n<path d=\"M0 435Q210 385 420 430T820 415T1230 430T1600 405V700H0Z\" fill=\"#b7dce5\"/><path d=\"M0 485Q260 430 490 485T970 465T1400 480T1600 465V700H0Z\" fill=\"#6a9bad\"/>\n<g fill=\"none\" stroke=\"#d8f7ff\" stroke-width=\"5\" opacity=\".72\"><path d=\"M180 520L260 565L235 615L330 670\"/><path d=\"M650 475L590 535L645 575L600 650\"/><path d=\"M1160 490L1080 535L1110 590L1025 650\"/><path d=\"M1370 505L1440 560L1410 620L1510 670\"/></g>\n<g fill=\"#e5fbff\" opacity=\".75\"><path d=\"M90 445l22-42 20 42z\"/><path d=\"M1480 455l30-58 26 58z\"/><path d=\"M520 470l18-34 18 34z\"/></g>","lava":"\n<circle cx=\"1190\" cy=\"185\" r=\"122\" fill=\"#ff8a36\" opacity=\".12\"/>\n<path d=\"M0 400L130 320L245 360L390 270L510 360L660 290L780 360L950 250L1080 340L1220 215L1370 335L1500 265L1600 315V550H0Z\" fill=\"#422421\"/>\n<path d=\"M600 480L760 260L875 115L1000 265L1170 480Z\" fill=\"#211819\"/><path d=\"M760 260L875 115L1000 265L952 242L910 270L878 224L842 270Z\" fill=\"#a94626\"/><path d=\"M854 180Q875 150 900 180Q915 203 890 224Q870 214 854 180Z\" fill=\"#ff9c43\"/>\n<g fill=\"#301818\"><path d=\"M0 445L90 330L135 445L210 350L275 465L330 375L405 470V565H0Z\"/><path d=\"M1160 470L1245 345L1295 470L1385 325L1455 480L1520 375L1600 470V575H1160Z\"/></g>\n<path d=\"M0 515Q250 475 420 520T800 495T1180 520T1600 480V700H0Z\" fill=\"#251414\"/><path d=\"M710 700Q760 615 820 565Q875 530 925 500Q900 565 960 700Z\" fill=\"#d95122\"/><path d=\"M730 700Q780 620 833 580Q850 564 875 550Q835 615 900 700Z\" fill=\"#ffbd49\" opacity=\".8\"/><path d=\"M0 615Q180 585 330 620T650 608\" fill=\"none\" stroke=\"#ed5b23\" stroke-width=\"18\" opacity=\".7\"/><path d=\"M1060 700Q1090 630 1170 595T1350 575Q1270 640 1305 700Z\" fill=\"#be3c1e\"/>\n<g fill=\"none\" stroke=\"#ff9442\" stroke-width=\"6\"><path d=\"M80 565L130 620L100 700\"/><path d=\"M430 560L390 620L445 680\"/><path d=\"M1040 560L985 625L1020 690\"/><path d=\"M1480 550L1435 600L1490 660\"/></g>\n<g fill=\"#ffb45a\"><circle cx=\"300\" cy=\"240\" r=\"5\"/><circle cx=\"520\" cy=\"180\" r=\"4\"/><circle cx=\"1080\" cy=\"250\" r=\"6\"/><circle cx=\"1380\" cy=\"160\" r=\"4\"/></g>","ruins":"\n<circle cx=\"1320\" cy=\"175\" r=\"84\" fill=\"#eed4a0\" opacity=\".22\"/>\n<path d=\"M0 390L180 315L320 360L470 270L600 355L760 300L900 360L1050 260L1210 355L1370 285L1600 350V560H0Z\" fill=\"#504538\"/>\n<g fill=\"#71634c\" stroke=\"#b09a73\" stroke-opacity=\".32\" stroke-width=\"8\"><path d=\"M90 505V245H150V505Z\"/><path d=\"M65 248L120 185L175 248Z\"/><path d=\"M250 510V310H300V510Z\"/><path d=\"M225 312L275 265L325 312Z\"/><path d=\"M1280 500V220H1345V500Z\"/><path d=\"M1250 225L1312 155L1375 225Z\"/><path d=\"M1440 515V320H1490V515Z\"/><path d=\"M1418 325L1465 276L1512 325Z\"/></g>\n<g fill=\"none\" stroke=\"#c8b58f\" stroke-width=\"24\" opacity=\".72\"><path d=\"M360 375V250Q520 55 680 250V370\"/><path d=\"M390 365V260Q520 115 650 260V365\" stroke-width=\"9\"/></g>\n<g fill=\"#96866a\"><path d=\"M0 460L120 420L220 465L280 410L370 480L440 440L520 485V560H0Z\"/><path d=\"M1080 460L1170 405L1250 465L1360 415L1430 475L1520 420L1600 470V575H1080Z\"/></g>\n<path d=\"M0 515Q220 470 410 515T800 500T1200 518T1600 490V700H0Z\" fill=\"#554735\"/>\n<g fill=\"none\" stroke=\"#d5c39c\" stroke-width=\"13\" opacity=\".75\"><path d=\"M180 555q50-85 100 0q-50 80-100 0Z\"/><path d=\"M1240 570q55-90 110 0q-55 85-110 0Z\"/><path d=\"M690 590q42-70 84 0q-42 65-84 0Z\"/></g>\n<g fill=\"#b9a784\" opacity=\".78\"><path d=\"M570 490l48-65 48 65z\"/><path d=\"M950 505l60-90 62 90z\"/><path d=\"M1510 510l35-55 35 55z\"/></g>\n<g fill=\"none\" stroke=\"#d2bf98\" stroke-width=\"3\" opacity=\".38\"><path d=\"M0 610Q400 565 800 612T1600 590\"/><path d=\"M0 650Q400 610 800 652T1600 635\"/></g>","blood":"\n<circle cx=\"1190\" cy=\"190\" r=\"112\" fill=\"#d85b69\" opacity=\".8\"/><circle cx=\"1190\" cy=\"190\" r=\"145\" fill=\"#d85b69\" opacity=\".13\"/>\n<path d=\"M0 350L130 290L260 340L390 270L550 350L700 285L820 335L980 250L1110 330L1280 275L1440 330L1600 275V520H0Z\" fill=\"#341a2a\"/><path d=\"M0 420Q180 385 340 425T700 410T1060 430T1370 405T1600 420V590H0Z\" fill=\"#552335\"/>\n<g fill=\"#1a111d\" stroke=\"#6d2e41\" stroke-width=\"8\"><path d=\"M115 500Q150 330 120 245Q180 290 185 355Q205 230 240 190Q250 330 220 500Z\"/><path d=\"M1350 520Q1380 345 1350 270Q1410 310 1425 375Q1450 235 1495 190Q1510 345 1480 520Z\"/><path d=\"M420 480Q450 365 425 305Q475 335 490 390Q505 300 535 265Q555 380 525 480Z\" opacity=\".75\"/></g>\n<g fill=\"none\" stroke=\"#b94a60\" stroke-width=\"9\" opacity=\".65\"><path d=\"M170 275L90 215M175 300L260 240M1430 325L1350 250M1440 300L1530 235\"/><path d=\"M470 360L390 300M490 370L560 310\"/></g>\n<path d=\"M0 475Q230 445 420 480T800 465T1170 485T1600 455V700H0Z\" fill=\"#501d32\"/><path d=\"M0 530Q240 500 420 530T800 520T1180 535T1600 505\" fill=\"none\" stroke=\"#e75b72\" stroke-width=\"10\" opacity=\".45\"/>\n<g fill=\"none\" stroke=\"#dc6178\" stroke-width=\"4\" opacity=\".65\"><path d=\"M1080 310V470M1120 325V485M1160 340V495M1200 322V490M1240 345V480\"/><path d=\"M0 590Q260 560 480 590T900 580T1320 590T1600 570\"/></g>\n<g fill=\"#ec8590\" opacity=\".62\"><circle cx=\"300\" cy=\"300\" r=\"7\"/><circle cx=\"680\" cy=\"245\" r=\"5\"/><circle cx=\"970\" cy=\"355\" r=\"6\"/><circle cx=\"1510\" cy=\"310\" r=\"5\"/></g>","storm":"\n<circle cx=\"800\" cy=\"150\" r=\"145\" fill=\"#aaa6ff\" opacity=\".1\"/>\n<g class=\"hhl-clouds\" fill=\"#282747\" opacity=\".95\"><path d=\"M0 230Q80 110 220 160Q300 45 440 140Q560 45 690 160Q810 65 940 170Q1060 65 1190 155Q1320 55 1450 160Q1540 120 1600 175V360H0Z\"/><path d=\"M0 290Q170 185 340 245T720 250T1080 235T1440 250T1600 220V395H0Z\" fill=\"#40396a\"/></g>\n<path d=\"M0 390L150 310L280 365L420 300L560 370L700 320L850 380L990 290L1150 370L1310 300L1460 365L1600 320V510H0Z\" fill=\"#5c5790\" opacity=\".82\"/>\n<g fill=\"#302d55\" stroke=\"#7772af\" stroke-width=\"8\"><path d=\"M180 505L260 425L340 505L300 555H220Z\"/><path d=\"M1220 485L1320 375L1430 485L1390 545H1260Z\"/><path d=\"M680 450L800 330L920 450L880 505H720Z\"/></g>\n<g fill=\"#8177bb\" opacity=\".8\"><path d=\"M720 330L800 210L880 330Z\"/><path d=\"M750 330V255H850V330Z\"/><path d=\"M775 255L800 210L825 255Z\"/></g>\n<g fill=\"none\" stroke=\"#d7d3ff\" stroke-width=\"12\" stroke-linejoin=\"round\" opacity=\".9\"><path d=\"M260 70L220 165L280 198L195 330\"/><path d=\"M1240 35L1300 145L1255 190L1350 320\" stroke-width=\"8\"/><path d=\"M800 5L760 100L820 145L775 240\" stroke-width=\"6\"/></g>\n<path d=\"M0 525Q250 485 450 520T850 500T1250 525T1600 500V700H0Z\" fill=\"#252342\"/>\n<g fill=\"#655e9d\"><path d=\"M0 525L150 490L250 535L360 490L470 545V600H0Z\"/><path d=\"M1120 540L1240 485L1320 535L1440 480L1600 535V610H1120Z\"/></g>\n<g fill=\"none\" stroke=\"#b7b0ff\" stroke-width=\"4\" opacity=\".48\"><path d=\"M0 605Q400 560 800 605T1600 590\"/><path d=\"M0 650Q400 610 800 650T1600 635\"/></g>","void":"\n<g fill=\"#c5a4ff\" opacity=\".9\"><circle cx=\"260\" cy=\"90\" r=\"3\"/><circle cx=\"420\" cy=\"175\" r=\"5\"/><circle cx=\"680\" cy=\"70\" r=\"3\"/><circle cx=\"1050\" cy=\"115\" r=\"4\"/><circle cx=\"1370\" cy=\"80\" r=\"3\"/><circle cx=\"1510\" cy=\"225\" r=\"5\"/><circle cx=\"900\" cy=\"250\" r=\"3\"/></g>\n<ellipse cx=\"820\" cy=\"260\" rx=\"420\" ry=\"150\" fill=\"none\" stroke=\"#8f6ab8\" stroke-width=\"18\" opacity=\".24\" transform=\"rotate(-16 820 260)\"/><ellipse cx=\"820\" cy=\"260\" rx=\"330\" ry=\"110\" fill=\"none\" stroke=\"#d2a6ff\" stroke-width=\"4\" opacity=\".32\" transform=\"rotate(-16 820 260)\"/>\n<path d=\"M0 390L180 320L330 350L500 245L650 355L800 270L970 350L1140 225L1300 350L1450 270L1600 330V540H0Z\" fill=\"#211b34\"/>\n<g fill=\"#332744\" stroke=\"#9b79bd\" stroke-opacity=\".35\" stroke-width=\"7\"><path d=\"M110 480L160 205L215 480Z\"/><path d=\"M135 205L160 135L188 205Z\"/><path d=\"M1320 490L1385 170L1450 490Z\"/><path d=\"M1350 170L1385 95L1420 170Z\"/><path d=\"M600 430L660 245L720 430Z\"/><path d=\"M625 245L660 170L695 245Z\"/></g>\n<g fill=\"#5c456f\" stroke=\"#b897db\" stroke-width=\"5\"><path d=\"M680 360L800 240L920 360L880 410H720Z\"/><path d=\"M730 240L800 145L870 240Z\"/><path d=\"M765 365V285H835V365Z\"/></g>\n<g fill=\"none\" stroke=\"#ad8cda\" stroke-width=\"11\" opacity=\".65\"><path d=\"M0 450L190 510L330 455L470 530L625 465\"/><path d=\"M960 465L1110 520L1260 450L1415 515L1600 445\"/></g>\n<path d=\"M0 530Q250 485 440 525T820 505T1200 530T1600 500V700H0Z\" fill=\"#181323\"/>\n<g fill=\"#473354\" stroke=\"#a987cc\" stroke-width=\"5\"><path d=\"M230 535L300 475L375 535L355 565H250Z\"/><path d=\"M1110 540L1190 465L1270 540L1240 575H1140Z\"/></g>\n<g fill=\"none\" stroke=\"#d5b9ff\" stroke-width=\"3\" opacity=\".55\"><path d=\"M0 615Q400 565 800 615T1600 590\"/><path d=\"M0 665Q400 620 800 665T1600 640\"/></g>"};
 const THEMES={
  forest:{top:'#122a25',mid:'#335b42',low:'#526d46',floor:'#203727',glow:'#bbdc76',fog:'#a9cc83'},
  ice:{top:'#102c43',mid:'#4e829c',low:'#a8d4e0',floor:'#45788e',glow:'#a5efff',fog:'#d2f6ff'},
  lava:{top:'#210f17',mid:'#61251f',low:'#c75c2a',floor:'#532018',glow:'#ff8a32',fog:'#ff9b54'},
  ruins:{top:'#28251e',mid:'#65543d',low:'#998363',floor:'#66543b',glow:'#e4c895',fog:'#d5c29e'},
  blood:{top:'#1c0d19',mid:'#572235',low:'#8d384d',floor:'#4b1d30',glow:'#e65c75',fog:'#ce6475'},
  storm:{top:'#111329',mid:'#36365f',low:'#6e68a1',floor:'#302d55',glow:'#b9b2ff',fog:'#b9b5f4'},
  void:{top:'#080812',mid:'#21192f',low:'#49325c',floor:'#251a32',glow:'#c39aff',fog:'#a78acb'}
 };
 function build(biome){
  const key=SCENES[biome]?biome:'forest',p=THEMES[key];
  const defs='<defs>'+
   '<linearGradient id="hSky" x2="0" y2="1"><stop stop-color="'+p.top+'"/><stop offset=".66" stop-color="'+p.mid+'"/><stop offset="1" stop-color="'+p.low+'"/></linearGradient>'+
   '<linearGradient id="hFloor" x2="0" y2="1"><stop stop-color="'+p.floor+'"/><stop offset="1" stop-color="#08090d"/></linearGradient>'+
   '<radialGradient id="hHaze"><stop stop-color="'+p.glow+'" stop-opacity=".30"/><stop offset="1" stop-color="'+p.glow+'" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="hDepth" x2="0" y2="1"><stop stop-color="#101319" stop-opacity="0"/><stop offset="1" stop-color="#05070a" stop-opacity=".78"/></linearGradient>'+
   '<filter id="hSoft"><feGaussianBlur stdDeviation="18"/></filter></defs>';
  const ground='<path d="M0 470Q240 425 470 460T900 455T1280 465T1600 440V700H0Z" fill="url(#hFloor)"/>'+
   '<path d="M0 510Q360 470 780 510T1600 488" fill="none" stroke="'+p.glow+'" stroke-opacity=".20" stroke-width="5"/>'+
   '<path d="M800 480L-60 700M800 480L260 700M800 480L540 700M800 480L1060 700M800 480L1340 700M800 480L1660 700" fill="none" stroke="'+p.glow+'" stroke-opacity=".12" stroke-width="3"/>'+
   '<path d="M0 590Q400 540 800 585T1600 560V700H0Z" fill="#090b0d" opacity=".25"/>';
  const motes=Array.from({length:22},(_,i)=>{const x=(i*197+71)%1580+10,y=70+(i*83)%390,r=2+(i%3);return '<circle class="hhl-particle" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+p.glow+'" opacity="'+(.22+(i%4)*.1)+'"/>';}).join('');
  return '<svg viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" role="presentation">'+defs+
   '<rect width="1600" height="700" fill="url(#hSky)"/><ellipse cx="800" cy="320" rx="900" ry="260" fill="url(#hHaze)"/>'+
   '<g class="hhl-back">'+SCENES[key]+'</g>'+ground+
   '<rect width="1600" height="700" fill="url(#hDepth)"/>'+
   '<g class="hhl-atmo" opacity=".22"><ellipse cx="420" cy="410" rx="440" ry="95" fill="'+p.fog+'" filter="url(#hSoft)"/><ellipse cx="1260" cy="430" rx="390" ry="90" fill="'+p.fog+'" filter="url(#hSoft)"/></g>'+
   '<g>'+motes+'</g></svg>';
 }
 const scene=document.createElement('div');scene.className='hhl-scene3d';scene.setAttribute('aria-hidden','true');field.insertBefore(scene,field.firstChild);
 let active='';
 function apply(){const biome=field.dataset.biome||'forest';if(active===biome)return;active=biome;scene.dataset.biome=biome;scene.innerHTML=build(biome);}
 new MutationObserver(apply).observe(field,{attributes:true,attributeFilter:['data-biome']});
 apply();window.addEventListener('pageshow',apply,{passive:true});
})();
;

/* === MERGED MODULE: progressive-party.js === */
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
  const DIFF_CHOICE_KEY='hhl_difficulty_choice_v28';
  function getChosenDifficulty(){
    const modes=window.HHL_CONFIG?.DIFFICULTY_MODES;
    if(window.__hhlChosenDifficulty&&modes?.[window.__hhlChosenDifficulty])return window.__hhlChosenDifficulty;
    try{
      const saved=localStorage.getItem(DIFF_CHOICE_KEY);
      if(saved&&modes?.[saved]){window.__hhlChosenDifficulty=saved;return saved;}
    }catch(_){}
    window.__hhlChosenDifficulty='standard';
    return 'standard';
  }
  function renderDifficultyPicker(){
    const host=$('start-difficulty');
    const cfg=window.HHL_CONFIG;
    if(!host||!cfg?.DIFFICULTY_ORDER||!cfg?.DIFFICULTY_MODES)return;
    const chosenId=getChosenDifficulty();
    const active=cfg.DIFFICULTY_MODES[chosenId]||cfg.DIFFICULTY_MODES.standard;
    const cardsHtml=cfg.DIFFICULTY_ORDER.map(id=>{
      const d=cfg.DIFFICULTY_MODES[id];
      const sel=id===chosenId;
      return '<button type="button" class="start-diff-card'+(sel?' selected':'')+(id==='hell'?' is-hell':'')+'" data-diff="'+id+'" aria-pressed="'+sel+'" style="--diff-col:'+d.color+'">'+
        '<div class="start-diff-top"><span class="start-diff-icon">'+d.icon+'</span><b>'+d.name+'</b></div>'+
        '<small>'+d.short+'</small>'+
      '</button>';
    }).join('');
    const hellTags=chosenId==='hell'
      ?'<div class="start-diff-tags"><span>⚔ Quái ×1.88 HP / ×1.72 Công</span><span>🛡 +2 Phá Thế · 3 SP / 1 Đạo Lệnh</span><span>⚡ Bỏ đỡ tụ lực: Xuyên 45% Thủ & 40% Khiên</span><span>🔥 Vòng 6+ Cuồng Nộ</span><span>🔒 Khóa Tự Đánh</span><span>💎 Thưởng +35% LT · +30% EXP Công Pháp</span></div>'
      :chosenId==='hard'
        ?'<div class="start-diff-tags"><span>⚔ Quái ×1.42 HP / ×1.38 Công</span><span>🛡 +1 Phá Thế · 4 SP</span><span>⚡ Bỏ đỡ tụ lực: Xuyên 25% Thủ & mất 10 Linh lực</span><span>💎 Thưởng +15% LT & EXP Công Pháp</span></div>'
        :'';
    host.innerHTML=
      '<div class="start-diff-head"><b>⚔ CHỌN CHẾ ĐỘ ĐỘ KHÓ</b><span style="color:'+active.color+'">'+active.badge+'</span></div>'+
      '<div class="start-diff-grid">'+cardsHtml+'</div>'+
      '<div class="start-diff-detail'+(chosenId==='hell'?' is-hell':'')+'" style="border-color:'+active.color+'66">'+
        '<p>'+active.desc+'</p>'+hellTags+
      '</div>';
    host.querySelectorAll('[data-diff]').forEach(btn=>{
      btn.onclick=()=>{
        const id=btn.dataset.diff;
        window.__hhlChosenDifficulty=id;
        try{localStorage.setItem(DIFF_CHOICE_KEY,id);}catch(_){}
        renderDifficultyPicker();
      };
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',renderDifficultyPicker,{once:true});
  else setTimeout(renderDifficultyPicker,0);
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
    renderDifficultyPicker();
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
    const idx=mainIndex(),lead=HEROES[idx].n;
    const chosenDiff=getChosenDifficulty();
    const diffMeta=window.HHL_CONFIG?.getDifficulty?.(chosenDiff);
    V12_PROTAGONIST=lead;START_HERO_INDICES=[idx];C=null;
    $('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;$('start-screen').hidden=true;
    document.body.classList.add('game-started');
    newGame(lead+' bắt đầu hành trình ['+(diffMeta?.badge||'TU HÀNH')+'] một mình tại Thanh Khâu Cổ Lâm.');
    S.difficulty=chosenDiff;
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
;

/* === MERGED MODULE: cutscene.js === */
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
;

/* === MERGED MODULE: src/core/han-phong-sword.js === */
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
