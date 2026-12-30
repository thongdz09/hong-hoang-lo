/* Hồng Hoang Lộ — Core Game Engine (extracted from index.html) */
// Hộp xác nhận ngay trong trang (khung xem trước chặn confirm()): bấm lần 2 để đồng ý
let hhlAsk={m:'',t:0,timer:0};
function hhlConfirm(m){
  if(hhlAsk.m===m&&Date.now()-hhlAsk.t<12000){
    if(hhlAsk.timer)clearTimeout(hhlAsk.timer);
    hhlAsk={m:'',t:0,timer:0};document.getElementById('hhl-ask')?.remove();return true;
  }
  if(hhlAsk.timer)clearTimeout(hhlAsk.timer);
  hhlAsk={m,t:Date.now(),timer:0};document.getElementById('hhl-ask')?.remove();
  const d=document.createElement('div');d.id='hhl-ask';d.setAttribute('role','alert');
  d.textContent='⚠ '+m+' Bấm nút đó lần nữa (trong 12 giây) để xác nhận.';
  d.style.cssText='position:fixed;left:12px;right:12px;bottom:22px;margin:auto;max-width:480px;z-index:2147482900;padding:13px 16px;border:2px solid #ffd574;border-radius:10px;background:linear-gradient(135deg,#3d1e12,#1c110b);color:#fff2cc;font:700 14px/1.4 system-ui;text-align:center;box-shadow:0 12px 34px #000c,0 0 20px rgba(255,213,116,.4);pointer-events:none';
  document.body.append(d);hhlAsk.timer=setTimeout(()=>d.remove(),12000);return false;
}
;
const $=id=>document.getElementById(id);
const COLS=41,ROWS=41,VIEW=11,T=24,DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const EL={'Hỏa':'#d9622f','Mộc':'#5f9e5a','Thủy':'#4a86c5','Thổ':'#b8945a'};
const LOW_POWER_VISUAL = (() => {
  const mem = Number(navigator.deviceMemory || 0), cores = Number(navigator.hardwareConcurrency || 0);
  return matchMedia('(max-width: 760px)').matches || matchMedia('(pointer: coarse)').matches || (mem > 0 && mem <= 4) || (cores > 0 && cores <= 4);
})();
const BEATS={'Hỏa':'Mộc','Mộc':'Thổ','Thổ':'Thủy','Thủy':'Hỏa'};
const REACT={'Hỏa|Mộc':{n:'Thiêu Đốt',k:'burn'},'Hỏa|Thủy':{n:'Hơi Nước',k:'steam'},'Hỏa|Thổ':{n:'Nham Hóa',k:'vuln'},'Mộc|Thủy':{n:'Sinh Cơ',k:'heal'},'Mộc|Thổ':{n:'Trói Buộc',k:'weak'},'Thủy|Thổ':{n:'Đông Cứng',k:'stun'}};
const PAL=[
 {a:'#4f6b3a',b:'#587744',d:'#34472a',f:'#e8d27a',w:'#1d2a16',w2:'#2f4424'},
 {a:'#3d5a5a',b:'#466666',d:'#2b4343',f:'#9fd3c7',w:'#14201f',w2:'#213330'},
 {a:'#6b5f4a',b:'#746752',d:'#4d4333',f:'#c9b58a',w:'#2a2219',w2:'#3d3228'}
];
const RAR=[{n:'Phàm',c:'#9a9180'},{n:'Linh',c:'#6fb35f'},{n:'Huyền',c:'#5aa0e0'},{n:'Bảo',c:'#b07ce0'},{n:'Thần',c:'#d9a441'}];
// Dòng phụ có cấp riêng: mỗi lần cường hóa, toàn bộ dòng hiện có tăng một bậc,
// đồng thời mở thêm một dòng mới cho tới tối đa bốn dòng.
const AFF={
 atkPct:{t:'Công',v:0.045,p:'%'},defPct:{t:'Phòng ngự',v:0.045,p:'%'},hpPct:{t:'Sinh lực',v:0.055,p:'%'},spdPct:{t:'Tốc độ',v:0.035,p:'%'},
 crit:{t:'Chí mạng',v:0.055,p:'%'},critDmg:{t:'Sát thương chí mạng',v:0.12,p:'%'},lifesteal:{t:'Hút máu',v:0.025,p:'%'},thorns:{t:'Phản đòn',v:0.06,p:'%'},energy:{t:'Năng lượng',v:2,p:'/lượt'},guard:{t:'Giảm đòn',v:0.04,p:'%'},atkFlat:{t:'Công căn bản',v:4,p:''},defFlat:{t:'Phòng ngự căn bản',v:3,p:''},hpFlat:{t:'Sinh lực căn bản',v:20,p:''},spdFlat:{t:'Tốc độ căn bản',v:2,p:''}
};
const AFK=Object.keys(AFF);
const BASE={w:['Kiếm','Đao','Trượng','Cung'],a:['Đạo Bào','Giáp Da','Y Phục'],f:['Ngọc Bội','Chuông Đồng','Phù Triện']};
const SLOT={w:'Vũ khí',a:'Áo',f:'Phụ kiện'};
const SUB_POOL={
  w:['atkPct','lifesteal','crit','critDmg'],
  a:['defPct','defFlat','hpPct','hpFlat','spdPct','guard','thorns'],
  f:['spdPct','spdFlat','energy','hpPct']
};
const GEAR_SETS={
  lotus:{name:'Thanh Liên Kiếm Tông',owner:'Hàn Phong',pieces:{w:'Thanh Liên Kiếm',a:'Thanh Liên Đạo Bào',f:'Thanh Liên Kiếm Bội'},two:{atkPct:.08,crit:.08},twoText:'Công +8%, Tỷ lệ chí mạng +8%.',threeText:'Khi đánh chí mạng, gọi Kiếm Ảnh đánh bồi 35% Công (mỗi vòng tối đa một lần).'},
  moon:{name:'Thủy Nguyệt Linh Y',owner:'Liễu Nguyệt',pieces:{w:'Nguyệt Tâm Linh Trượng',a:'Thủy Nguyệt Tiên Y',f:'Linh Tuyền Ngọc Bội'},two:{spdPct:.09,hpPct:.07,energy:2},twoText:'Tốc độ +9%, Sinh lực +7%, hồi thêm 2 Năng lượng mỗi lượt.',threeText:'Mỗi lần chữa trị, người được hồi máu nhận thêm Linh Thuẫn bằng 8% Sinh lực tối đa.'},
  mountain:{name:'Trấn Nhạc Kim Thân',owner:'Thạch Cương',pieces:{w:'Trấn Nhạc Quyền Sáo',a:'Bất Động Kim Giáp',f:'Sơn Hà Hộ Phù'},two:{defPct:.12,hpPct:.10},twoText:'Phòng ngự +12%, Sinh lực +10%.',threeText:'Giảm thêm 12% sát thương nhận vào và phản kích một lần mỗi vòng khi bị tấn công.'},
  flame:{name:'Xích Viêm Phần Thiên',owner:'Diệm Linh',pieces:{w:'Xích Diệm Pháp Trượng',a:'Phần Thiên Hỏa Y',f:'Tam Muội Hỏa Châu'},two:{atkPct:.10,critDmg:.16},twoText:'Công +10%, Sát thương chí mạng +16%.',threeText:'Kỹ năng diện rộng gây thêm Hỏa Bạo, thiêu đốt mục tiêu trong 2 lượt.'},
  formation:{name:'Cửu Cung Thiên La',owner:'Tạ Vân Chi',pieces:{w:'Cửu Cung Trận Bút',a:'Thiên La Trận Y',f:'Bát Quái Trận Bàn'},two:{spdPct:.10,energy:3},twoText:'Tốc độ +10%, hồi thêm 3 Năng lượng mỗi lượt.',threeText:'Cửu Cung Trận và Thiên La Đại Trận kéo dài thêm 1 lượt, đồng thời tăng thêm 8 Tốc độ cho đội.'},
  thunder:{name:'Tử Điện Lôi Tôn',owner:'Bộ đặc biệt',pieces:{w:'Tử Điện Lôi Nhận',a:'Lôi Vân Huyền Giáp',f:'Thiên Lôi Châu'},two:{spdPct:.10,atkPct:.06},twoText:'Tốc độ +10%, Công +6%.',threeText:'Mỗi đòn đánh thứ ba phóng Lôi Kích lan sang toàn bộ địch còn sống, gây 32% Công.'},
  void:{name:'Hư Không Vô Tướng',owner:'Bộ đặc biệt',pieces:{w:'Hư Không Đoạn Nhận',a:'Vô Tướng Huyền Bào',f:'Hư Linh Ngọc'},two:{crit:.06,critDmg:.18},twoText:'Tỷ lệ chí mạng +6%, Sát thương chí mạng +18%.',threeText:'Mỗi đòn đánh thứ ba tạo Hư Ảnh truy kích kẻ địch yếu nhất, gây 42% Công.'},
  immortal:{name:'Trường Sinh Bất Diệt',owner:'Bộ đặc biệt',pieces:{w:'Trường Sinh Mộc Kiếm',a:'Bất Diệt Linh Khải',f:'Vạn Thọ Ngọc'},two:{hpPct:.12,defPct:.07,guard:.04},twoText:'Sinh lực +12%, Phòng ngự +7%, Giảm sát thương +4%.',threeText:'Lần đầu nhận sát thương trong mỗi vòng, tự hồi 4.5% Sinh lực tối đa.'}
};
const GEAR_SET_IDS=Object.keys(GEAR_SETS);
const MC={D:'#8fb8ff',S:'#c4452f',C:'#c98a3a',E:'#9a7ad0',L:'#e8b84a',M:'#8f9aa3',F:'#e0622f'};
const HEROES=[
 {n:'Hàn Phong',r:'Kiếm Tu',path:'Thanh Liên Kiếm Đạo',style:'Ngự kiếm · tụ kiếm khí · lấy sát phạt mở đường',el:'Mộc',hp:240,atk:50,def:12,spd:104,robe:'#2f6b5e',trim:'#1d4a40',sash:'#c9a45c',hair:'#1a1510',long:0,acc:'sword',
  sk:{n:'Kiếm Khí Tam Trảm',k:'multi',m:0.5,d:'3 nhát, 1 mục tiêu'},ul:{n:'Vạn Kiếm Quy Tông',k:'single',m:3.65,d:'Một mục tiêu · sát thương đơn thể cực cao'}},
 {n:'Liễu Nguyệt',r:'Y Tu',path:'Thủy Nguyệt Y Đạo',style:'Dẫn thủy linh khí · chữa thương · thanh trừ dị độc',el:'Thủy',hp:210,atk:34,def:10,spd:100,robe:'#dfe9ef',trim:'#4a86c5',sash:'#4a86c5',hair:'#2a2420',long:1,acc:'fan',
  sk:{n:'Thanh Tâm Chú',k:'heal',m:0.3,d:'Hồi 30% máu người yếu nhất'},ul:{n:'Vạn Mộc Hồi Xuân',k:'healall',m:0.22,d:'Hồi 22% máu cả đội'}},
 {n:'Thạch Cương',r:'Thể Tu',path:'Trấn Nhạc Thể Đạo',style:'Luyện gân cốt · dưỡng khí huyết · lấy thân hộ đạo',el:'Thổ',hp:300,atk:38,def:22,spd:92,robe:'#6e6457',trim:'#4a4238',sash:'#b8945a',hair:'#3a3028',long:0,acc:'shield',
  sk:{n:'Khiêu Khích',k:'taunt',m:0,d:'Địch nhắm vào mình 2 lượt'},ul:{n:'Thái Sơn Áp Đỉnh',k:'single',m:2.8,d:'Một mục tiêu, sát thương lớn'}},
 {n:'Diệm Linh',r:'Pháp Tu',path:'Xích Viêm Pháp Đạo',style:'Ngưng hỏa thành ấn · dẫn linh thi triển đạo thuật',el:'Hỏa',hp:200,atk:62,def:8,spd:108,robe:'#8a2e1f',trim:'#d9622f',sash:'#f0c35a',hair:'#1a1010',long:1,acc:'staff',
  sk:{n:'Hỏa Vân Bát Hoang',k:'aoe',m:0.88,d:'Đánh toàn bộ kẻ địch, đặt Pháp Ấn lên từng mục tiêu · hồi chiêu ngắn'},ul:{n:'Phần Thiên Liệt Diễm',k:'aoe',m:2,d:'Toàn bộ kẻ địch, sát thương lớn'}},
 {n:'Tạ Vân Chi',r:'Trận Tu',path:'Cửu Cung Trận Đạo',style:'Bố trí trận đồ · khuếch đại linh lực · điều phối thế trận',el:'Mộc',hp:232,atk:35,def:13,spd:112,robe:'#514568',trim:'#8a75b5',sash:'#d4b46c',hair:'#262033',long:1,acc:'formation',
  sk:{n:'Cửu Cung Trận',k:'teamBuff',m:0,d:'Toàn đội +16% sát thương, +8% giảm sát thương và +10 Tốc trong 2 lượt; tích Trận Văn'},ul:{n:'Thiên La Đại Trận',k:'teamUlt',m:0,d:'Cường hóa toàn đội 3 lượt, gây trận kích toàn sân và chọn 1 đồng đội được đẩy lượt'}}
];
const MONS=[
 {n:'Sói Hoang',spr:'wolf',art:'wolf',col:'#6f6a64',e:'Mộc',hp:90,atk:20,def:6,spd:95},
 {n:'Thạch Quái',spr:'golem',art:'golem',col:'#8c8270',e:'Thổ',hp:130,atk:16,def:14,spd:70},
 {n:'Thủy Xà',spr:'snake',art:'snake',col:'#4f8a4a',e:'Thủy',hp:80,atk:24,def:8,spd:110},
 {n:'Hỏa Điểu',spr:'bird',art:'bird',col:'#c4552f',e:'Hỏa',hp:85,atk:22,def:7,spd:120},
 {n:'Băng Nha Lang',spr:'icewolf',art:'wolf',col:'#8fcbdc',e:'Thủy',hp:112,atk:25,def:10,spd:112},
 {n:'Băng Cốt Cự Nhân',spr:'icegolem',art:'golem',col:'#8db8c9',e:'Thủy',hp:158,atk:20,def:18,spd:68},
 {n:'Sương Linh',spr:'wraith',art:'wraith',col:'#91c9d9',e:'Thủy',hp:92,atk:28,def:7,spd:118},
 {n:'Tuyết Ưng',spr:'frostbird',art:'bird',col:'#b8e3ed',e:'Thủy',hp:98,atk:28,def:8,spd:126},
 {n:'Nham Giáp Ma',spr:'magma',art:'golem',col:'#bc5834',e:'Hỏa',hp:170,atk:25,def:18,spd:65},
 {n:'Tro Tàn Xà',spr:'embersnake',art:'snake',col:'#d16b3f',e:'Hỏa',hp:108,atk:34,def:9,spd:116},
 {n:'Hỏa Ngục Lang',spr:'magmawolf',art:'wolf',col:'#bd5433',e:'Hỏa',hp:128,atk:32,def:10,spd:108},
 {n:'Liệt Diệm Điểu',spr:'phoenix',art:'bird',col:'#e07839',e:'Hỏa',hp:105,atk:35,def:8,spd:132},
 {n:'Bạch Cốt Chiến Lang',spr:'bonewolf',art:'wolf',col:'#c5b99b',e:'Thổ',hp:145,atk:30,def:16,spd:92},
 {n:'Oán Linh',spr:'bonewraith',art:'wraith',col:'#b2a8a0',e:'Thổ',hp:115,atk:34,def:10,spd:116},
 {n:'Cốt Dực Điểu',spr:'bonebird',art:'bird',col:'#d1c3a3',e:'Thổ',hp:125,atk:33,def:12,spd:120},
 {n:'Huyết Hà Xà',spr:'bloodsnake',art:'snake',col:'#a13f4f',e:'Hỏa',hp:155,atk:38,def:13,spd:112},
 {n:'Huyết Dực Bức',spr:'bloodbat',art:'bat',col:'#9d3342',e:'Hỏa',hp:120,atk:42,def:9,spd:138},
 {n:'Lôi Giác Thú',spr:'stormwolf',art:'wolf',col:'#867bb8',e:'Thủy',hp:158,atk:42,def:15,spd:118},
 {n:'Thiên Lôi Thạch Tướng',spr:'thundergolem',art:'golem',col:'#8b8bc3',e:'Thủy',hp:205,atk:34,def:24,spd:76},
 {n:'Tử Điện Điểu',spr:'stormbird',art:'bird',col:'#978bd1',e:'Thủy',hp:138,atk:45,def:11,spd:142},
 {n:'Lôi Xà',spr:'stormserpent',art:'snake',col:'#797ac1',e:'Thủy',hp:132,atk:44,def:12,spd:130},
 {n:'Táng Tiên Khôi',spr:'tombgolem',art:'golem',col:'#9e8f83',e:'Thổ',hp:220,atk:42,def:28,spd:72},
 {n:'Tàn Hồn Cổ Tiên',spr:'ancientwraith',art:'wraith',col:'#a58dba',e:'Hỏa',hp:155,atk:52,def:15,spd:132},
 {n:'Hư Không Ma Điểu',spr:'voidbird',art:'bird',col:'#79648f',e:'Thủy',hp:172,atk:48,def:14,spd:145}
];
const BOSS={n:'Huyết Long Ma Tôn',spr:'dragon',art:'dragon',col:'#8a1f1a',e:'Hỏa',hp:420,atk:34,def:18,spd:100,boss:true};
const monster=n=>MONS.find(m=>m.n===n);
const ZONES=[
 {name:'Thanh Khâu Cổ Lâm',desc:'Cổ thụ che trời, dây leo ăn linh khí và yêu thú rình rập trong sương.',terrain:'forest',pal:{a:'#456c43',b:'#63814d',d:'#263d2b',f:'#b9d77a',w:'#101b18',w2:'#1e3026'},battle:['#334b3a','#5b6441','#1b291d'],foes:['Sói Hoang','Thạch Quái','Thủy Xà','Hỏa Điểu'].map(monster),boss:{n:'Thanh Khâu Sơn Quân',spr:'dragonforest',art:'dragon',col:'#577b43',e:'Mộc',hp:590,atk:42,def:23,spd:112,boss:true}},
 {name:'Hàn Uyên Băng Cốc',desc:'Băng hà vĩnh cửu, sương lạnh đóng cứng linh lực và bước chân.',terrain:'ice',pal:{a:'#547f91',b:'#79a8b5',d:'#294858',f:'#d8f4ff',w:'#0b1824',w2:'#183448'},battle:['#2d5269','#7697a3','#172d3a'],foes:['Băng Nha Lang','Băng Cốt Cự Nhân','Sương Linh','Tuyết Ưng'].map(monster),boss:{n:'Băng Uyên Huyền Giao',spr:'dragonice',art:'dragon',col:'#7ab8d1',e:'Thủy',hp:760,atk:55,def:30,spd:118,boss:true}},
 {name:'Xích Viêm Hỏa Vực',desc:'Dung nham rạn nứt mặt đất, từng đợt hỏa triều thiêu đốt linh mạch.',terrain:'lava',pal:{a:'#713c2c',b:'#a44b2d',d:'#381918',f:'#ffd16a',w:'#160b0b',w2:'#341613'},battle:['#783822','#bd6631','#32130e'],foes:['Nham Giáp Ma','Tro Tàn Xà','Hỏa Ngục Lang','Liệt Diệm Điểu'].map(monster),boss:{n:'Cửu Đầu Viêm Xà',spr:'dragonfire',art:'dragon',col:'#d05b28',e:'Hỏa',hp:980,atk:70,def:34,spd:126,boss:true}},
 {name:'Vạn Cốt Hoang Nguyên',desc:'Bình nguyên xương trắng, tàn tích cổ chiến trường và tiếng gọi của vong linh.',terrain:'ruins',pal:{a:'#766b57',b:'#94846a',d:'#42392e',f:'#d8c49b',w:'#171512',w2:'#2c2922'},battle:['#5b5247','#86765d','#28221b'],foes:['Bạch Cốt Chiến Lang','Táng Tiên Khôi','Oán Linh','Cốt Dực Điểu'].map(monster),boss:{n:'Vạn Cốt Quân Chủ',spr:'dragonbone',art:'dragon',col:'#a99b83',e:'Thổ',hp:1250,atk:88,def:44,spd:118,boss:true}},
 {name:'U Minh Huyết Hải',desc:'Huyết vụ bao phủ đầm lầy, sát khí ngưng tụ thành yêu vật.',terrain:'blood',pal:{a:'#653545',b:'#8c3d4c',d:'#301522',f:'#ef8990',w:'#120910',w2:'#2a1020'},battle:['#4e2638','#823d4f','#210e18'],foes:['Huyết Hà Xà','Huyết Dực Bức','Oán Linh','Bạch Cốt Chiến Lang'].map(monster),boss:{n:'Huyết Hải Ma Chủ',spr:'dragonblood',art:'dragon',col:'#a72c47',e:'Hỏa',hp:1650,atk:112,def:52,spd:132,boss:true}},
 {name:'Cửu Thiên Lôi Trì',desc:'Lôi vân không tan, từng đạo tử điện giáng xuống các đài đá cổ.',terrain:'storm',pal:{a:'#514c79',b:'#71679b',d:'#28243f',f:'#c7c7ff',w:'#0c0b1b',w2:'#1c1935'},battle:['#3a3766','#6c6597','#17172c'],foes:['Lôi Giác Thú','Thiên Lôi Thạch Tướng','Tử Điện Điểu','Lôi Xà'].map(monster),boss:{n:'Cửu Thiên Lôi Chủ',spr:'dragonstorm',art:'dragon',col:'#887ed2',e:'Thủy',hp:2100,atk:140,def:65,spd:146,boss:true}},
 {name:'Táng Tiên Cấm Địa',desc:'Cổ điện sụp đổ giữa hư không, nơi đạo tắc vỡ nát và tiên thi ngủ yên.',terrain:'void',pal:{a:'#55445f',b:'#80628a',d:'#251d31',f:'#d7b8ff',w:'#090811',w2:'#21152d'},battle:['#392744','#76527c','#160f20'],foes:['Táng Tiên Khôi','Tàn Hồn Cổ Tiên','Hư Không Ma Điểu','Lôi Giác Thú'].map(monster),boss:{n:'Táng Tiên Cổ Đế',spr:'dragonvoid',art:'dragon',col:'#9b79b8',e:'Hỏa',hp:2750,atk:178,def:82,spd:158,boss:true}}
];
const WEEK_FLOORS=7;
const weekOf=floor=>Math.floor((floor-1)/WEEK_FLOORS)+1;
const floorInWeek=floor=>((floor-1)%WEEK_FLOORS)+1;
const zoneAt=floor=>ZONES[Math.floor((floor-1)/WEEK_FLOORS)%ZONES.length];
// V6.1: độ khó tăng theo tuần rõ rệt, nhưng không tăng tuyến tính đơn điệu.
const weekGrowth=week=>{const n=Math.max(0,week-1);return{hp:1+0.25*n+0.025*n*n,atk:1+0.19*n+0.012*n*n,def:1+0.16*n+0.01*n*n};};
function activeDifficulty(){
  const fallback={id:'standard',name:'Tu Hành',badge:'⚔️ TU HÀNH',color:'#f2cf7c',enemyHp:1.05,enemyAtk:1.08,enemyDef:1,enemySpdBonus:0,toughBonus:0,packBonus:0,eliteBonus:0,minEliteFloor:99,soloFloor:0.52,startSp:5,startTac:2,round1Mercy:0.88,hitCapSingle:0.84,hitCapAoe:0.76,healMult:1,supplyHealMult:1,shopCostMult:1,goldMult:1,manualExpMult:1,manualDropBonus:0,smartFocus:false,chargeDefPen:0,chargeShieldPen:0,unguardedChargeBonus:0,chargeDrainEn:0,perfectGuardMult:0.42,perfectGuardRiposteBonus:0,perfectGuardEnergy:0,resistDmgMult:0.75,resistWardPct:0,shamanHealPct:0.16,shamanCleanse:false,guardianWardPct:0.16,guardianAtkBuff:0,enrageRound:0,bossEnrageRound:0,lockAutoBattle:false};
  try{return window.HHL_CONFIG?.getDifficulty?.(typeof S!=='undefined'?S:null)||fallback;}catch(_){return fallback;}
}
const EV=[
 {t:'Ông lão bán bí tịch',d:'Một lão già ngồi bên đường, mời bạn mua một cuốn bí tịch cũ.',o:[
   {l:'Mua với 25 linh thạch',c:25,f:()=>{addXp(40);return 'Cả đội đọc bí tịch và nhận 40 linh thức tu vi.';}},
   {l:'Bỏ qua',c:0,f:()=>'Bạn lặng lẽ đi tiếp.'}]},
 {t:'Hòn đá huyền thiết',d:'Một khối đá ánh kim nằm giữa lối đi.',o:[
   {l:'Trả 15 linh thạch để mở',c:15,f:()=>{S.mats+=3;return 'Đá mở ra, bạn lấy được 3 vật liệu.';}},
   {l:'Đập vỡ bằng sức (không tốn linh thạch)',c:0,f:()=>{S.party.forEach(h=>{if(h.cur>0)h.cur=Math.max(1,h.cur-Math.round(h.max*0.15));});S.mats+=1;return 'Đá vỡ, bạn lấy được 1 vật liệu nhưng cả đội bị thương 15% máu.';}}]},
 {t:'Suối linh tuyền',d:'Dòng suối trong vắt, linh khí lan tỏa trên mặt nước.',o:[
   {l:'Múc 10 linh thạch để uống',c:10,f:()=>{S.party.forEach(h=>{if(h.cur>0)h.cur=Math.min(h.max,h.cur+Math.round(h.max*0.4));});return 'Cả đội hồi 40% máu.';}},
   {l:'Bỏ qua',c:0,f:()=>'Bạn đi tiếp.'}]},
 {t:'Kẻ lạ mặt bán bùa',d:'Một người áo đen chìa ra một lá bùa còn ấm.',o:[
   {l:'Mua với 30 linh thạch',c:30,f:()=>{addItem(mkItem(rollRarity()));return 'Bạn nhận được một trang bị ngẫu nhiên.';}},
   {l:'Từ chối',c:0,f:()=>'Người áo đen biến mất trong sương.'}]},
 {t:'Mật thất bị phong ấn',d:'Cánh cửa đá khắc phù văn cổ, có một ổ khóa linh lực.',o:[
   {l:'Mở khóa với 20 linh thạch',c:20,f:()=>{addItem(mkItem(Math.max(1,rollRarity())));S.mats+=2;const d=window.HHL_DAOTANG?.onChestOpen?.('cache',S);return d?.dropped&&d.manual?`Bên trong có trang bị, 2 vật liệu và bí tịch [${d.quality?.badge||'Hoàng'}] ${d.manual.name}!`:'Bên trong có một trang bị có hiệu ứng và 2 vật liệu.';}},
   {l:'Không mở',c:0,f:()=>'Bạn quay đi.'}]}
];
const REALMS=['Luyện Khí','Trúc Cơ','Kim Đan','Nguyên Anh','Hóa Thần','Đăng Thiên'];
const MAX_CULT=REALMS.length*9;
const need=lv=>Math.floor(25*lv+10+2.2*Math.pow(lv,1.32));
function cultInfo(lv){
  const safe=Math.max(1,Math.min(MAX_CULT,lv||1)),tier=Math.floor((safe-1)/9),stage=(safe-1)%9+1;
  const phase=stage<=3?'Sơ kỳ':stage<=6?'Trung kỳ':'Hậu kỳ';
  const realm=REALMS[tier]||'Đăng Thiên';
  const mini=stage<=3?'Tiểu cảnh giới thứ nhất':stage<=6?'Tiểu cảnh giới thứ hai':'Tiểu cảnh giới thứ ba';
  const complete=stage===9;
  return{tier,stage,phase,mini,complete,realm,label:`${realm} · ${phase}${complete?' · Viên mãn':''} (${stage}/9)`,short:`${realm} ${phase}${complete?' · Viên mãn':''}`};
}
const cultLabel=h=>cultInfo(h.lv).label;
const cultShort=h=>cultInfo(h.lv).short;
function growthStats(base,lv){
  const rank=Math.max(0,lv-1),tier=Math.floor(rank/9),stage=(rank%9)+1;
  // Cứ đủ ba tầng tu vi sẽ hoàn thành một tiểu cảnh giới và nhận thêm chỉ số căn cơ.
  const miniSteps=Math.floor(stage/3);
  return{
    atk:base.atk+rank*4+tier*28+miniSteps*4,
    def:base.def+rank*2+tier*14+miniSteps*2,
    hp:base.hp+rank*18+tier*120+miniSteps*24,
    spd:base.spd+Math.floor(rank/3)+tier*4+miniSteps
  };
}
function ensureGearSet(it){
  if(!it)return null;
  if(!GEAR_SETS[it.setId])it.setId=GEAR_SET_IDS[Math.abs(Number(it.id)||0)%GEAR_SET_IDS.length];
  return it.setId;
}
const itName=it=>`${RAR[Math.max(0,Math.min(4,it.r))].n} ${it.n}`;
// Tất cả trang bị có đúng hai dòng chính; chỉ số tăng theo phẩm chất.
const ist=it=>{const k=1+0.62*it.r,o={};if(it.s==='w'){o.atk=Math.round(7*k);o.spd=Math.round(2*k);}if(it.s==='a'){o.def=Math.round(4.5*k);o.hp=Math.round(24*k);}if(it.s==='f'){o.spd=Math.round(4*k);o.hp=Math.round(13*k);}return o;};
const statText=it=>Object.entries(ist(it)).map(([k,v])=>`${{atk:'Công',def:'Thủ',hp:'Máu',spd:'Tốc'}[k]} +${v}`).join(' · ');
const subLevelValue=sub=>{const A=AFF[sub.k];return A?A.v*(1+0.38*Math.max(0,(sub.lv||1)-1)):0;};
function ensureSubs(it){
  if(!Array.isArray(it.subs))it.subs=[];
  ensureGearSet(it);
  // Chuyển dữ liệu cũ, đồng thời lọc lại dòng phụ theo đúng loại ô trang bị.
  const pool=SUB_POOL[it.s]||SUB_POOL.f;
  if(it.a&&it.subs.length===0&&pool.includes(it.a))it.subs.push({k:it.a,lv:1});
  delete it.a;
  it.subs=it.subs.filter(sub=>sub&&pool.includes(sub.k)).slice(0,4);
  const target=Math.min(4,Math.max(0,Number(it.r)||0));
  while(it.subs.length<target){const available=pool.filter(k=>!it.subs.some(x=>x.k===k));if(!available.length)break;it.subs.push({k:available[rnd(available.length)],lv:1});}
  return it.subs;
}
const affText=it=>ensureSubs(it).map(sub=>{const A=AFF[sub.k],v=subLevelValue(sub);return `${A.t} ${A.p==='%'?`+${(v*100).toFixed(1)}%`:`+${v.toFixed(1)}${A.p}`} · Bậc ${sub.lv||1}`;}).join('  |  ');
const rollRarity=()=>{const x=Math.random();return x<0.48?0:x<0.77?1:x<0.92?2:x<0.985?3:4;};
let IID=1;
const P_=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e;};
const BTN=(l,f,dis)=>{const b=P_('button',l);b.onclick=f;b.disabled=!!dis;return b;};
let S=null,C=null,size=300,MUTE=false,AC=null,tx=0,ty=0,selH=0;
const SPR={},SPRU={};
const canvas=$('map'),ctx=canvas.getContext('2d');
const MA=document.createElement('canvas');MA.width=MA.height=COLS*T;
const rnd=n=>Math.floor(Math.random()*n);
const sleep=ms=>new Promise(r=>setTimeout(r,Math.max(0,Math.round(ms/(C?(globalThis.HHL9_SPEED||2):1)))));
const alive=u=>!!u&&(u.hero?u.cur>0:u.hp>0);
const lowest=()=>{const al=S.party.filter(x=>x&&x.cur>0);return al.length?al.reduce((a,b)=>a.cur/a.max<=b.cur/b.max?a:b):S.party[0];};
const result=()=>!C?null:!C.foes.some(alive)?'win':!S.party.some(alive)?'lose':null;
const initiativeSpeed=u=>Math.max(1,Math.round((Number(u.spd)||70)+(u.cult?.tempSpd||0)+(u.hero&&C?.teamBuff?.spd||0)+(u.hero?boonRank('swift')*4:0)));
function orderUnits(){return [...S.party,...C.foes].filter(alive).sort((a,b)=>initiativeSpeed(b)-initiativeSpeed(a)||(a.hero===b.hero?0:a.hero?-1:1));}
function advanceAction(unit,reason='Đạo thuật đẩy lượt'){
  if(!C||!unit||!alive(unit)||!C.q||C.qi===undefined)return;
  if(unit._advanceRound===C.round)return;
  const at=C.q.indexOf(unit);if(at>C.qi)C.q.splice(at,1);else if(unit===C.cur)return;
  C.q.splice(C.qi+1,0,unit);unit._advanceRound=C.round;
  banner('ĐẨY LƯỢT · '+unit.n);msg(`${reason}: ${unit.n} được kéo lên hành động kế tiếp!`);renderTurns();
}

function planIntents(){
  const diff=activeDifficulty();
  const targets=S.party.filter(alive);
  for(const f of C.foes.filter(alive)){
    const taunter=targets.find(h=>h.taunt>0);
    let type='strike';
    const woundedThreshold=diff.smartFocus?.88:.78;
    const wounded=C.foes.filter(x=>x!==f&&alive(x)&&x.hp<x.max*woundedThreshold);
    const shamanCadence=diff.id==='hell'?1:2;
    const guardianCadence=diff.id==='hell'?2:3;
    if(f.primed)type='aoe';
    else if(f.doctrine==='shaman'&&wounded.length&&C.round%shamanCadence===0)type='support';
    else if(f.doctrine==='guardian'&&C.round%guardianCadence===0)type='ward';
    else if(f.doctrine==='berserker'&&!f.raged&&f.hp<f.max*(diff.id==='hell'?.70:.52))type='enrage';
    else if(f.boss&&((C.round%2===0)||f.phase>=2&&diff.id==='hell'||f.phase>=3&&C.round%2===1))type='charge';
    else if(diff.id==='hell'&&f.elite&&C.round%3===0)type='charge';
    else if(targets.length>1&&(f.boss||Math.random()<(diff.id==='hell'?.42:diff.id==='hard'?.35:.28)))type='sweep';
    f.intent=type;
    const healer=targets.find(h=>h.r==='Y Tu');
    const weakest=targets.slice().sort((a,b)=>(a.cur/Math.max(1,a.max))-(b.cur/Math.max(1,b.max)))[0]||null;
    if(taunter)f.intentTarget=taunter;
    else if(f.doctrine==='assassin'&&healer)f.intentTarget=healer;
    else if(diff.smartFocus)f.intentTarget=(Math.random()<.72?(weakest||healer):targets[rnd(targets.length)])||null;
    else f.intentTarget=targets.length?targets[rnd(targets.length)]:null;
  }
}
function bossPhase(f){
  if(!f.boss)return;
  if(f.hp<=0)return;
  const pct=f.hp/Math.max(1,f.max);const next=pct<=.30?3:pct<=.65?2:1;
  if(next>(f.phase||1)){
    f.phase=next;f.primed=true;f.intent='charge';
    if(next===2){f.atk=Math.round(f.atk*1.12);f.def=Math.max(0,Math.round(f.def*.94));banner('BOSS · CHÂN HUYẾT THỨC TỈNH');msg(`${f.n} bước vào giai đoạn thứ hai, huyết khí tăng mạnh!`);}
    else{f.atk=Math.round(f.atk*1.16);f.spd+=8;banner('BOSS · BẢN MỆNH THẦN THÔNG');msg(`${f.n} giải phóng bản mệnh, tốc độ và công kích tăng vọt!`);}
    sfx('alert');
  }
}
function evadePose(card){
  const rig=figOf(card)||card;if(!rig)return;
  const r=rig.getBoundingClientRect(),src=rig.dataset.src||rig.querySelector('img')?.src;
  rig.animate([{transform:'translateX(0) rotate(0deg)'},{transform:'translateX(-18px) translateY(-9px) rotate(-5deg)',offset:.34},{transform:'translateX(8px) translateY(-3px) rotate(2deg)',offset:.66},{transform:'translateX(0) rotate(0deg)'}],{duration:540,easing:'cubic-bezier(.2,.8,.2,1)'}).finished.catch(()=>{});
  if(src){const d=document.createElement('img');d.src=src;d.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;pointer-events:none;opacity:.24;filter:brightness(1.8) saturate(.5);z-index:40`;document.body.appendChild(d);d.animate([{opacity:.28,transform:'translateX(0)'},{opacity:0,transform:'translateX(-22px)'}],{duration:390}).finished.then(()=>d.remove()).catch(()=>d.remove());}
}

const hsh=(x,y)=>Math.imul(x*73856093^y*19349663,2654435761)>>>0;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function msg(t){S.log=[t,...S.log].slice(0,12);}

function rollSubstats(count,s='w'){const pool=shuffle([...(SUB_POOL[s]||SUB_POOL.f)]);return pool.slice(0,Math.min(4,count)).map(k=>({k,lv:1}));}
function mkItem(r,s,setId){
  s=s||['w','a','f'][rnd(3)];r=Math.max(0,Math.min(4,r));
  const sid=GEAR_SETS[setId]?setId:GEAR_SET_IDS[rnd(GEAR_SET_IDS.length)];
  return{id:IID++,s,r,setId:sid,n:GEAR_SETS[sid].pieces[s],subs:rollSubstats(r,s)};
}
function addItem(it){
  if(S.inv.length>=80){msg('Túi đồ đầy (80/80), trang bị bị bỏ lại.');return;}
  ensureSubs(it);S.inv.push(it);
  msg(`Nhận được ${itName(it)} · ${GEAR_SETS[ensureGearSet(it)].name} · ${ensureSubs(it).length}/4 dòng phụ.`);
}
function gearSetCount(eq,id){return Object.values(eq||{}).filter(it=>it&&ensureGearSet(it)===id).length;}
function gearSetBonus(h,key,eq){
  eq=eq||h?.eq||{};let total=0;
  for(const id of GEAR_SET_IDS)if(gearSetCount(eq,id)>=2)total+=Number(GEAR_SETS[id].two[key]||0);
  return total;
}
function hasGearSet(h,id,pieces=3,eq){return !!h&&gearSetCount(eq||h.eq,id)>=pieces;}
function affv(h,key){let v=gearSetBonus(h,key);for(const it of Object.values(h.eq||{}))if(it)for(const sub of ensureSubs(it))if(sub.k===key)v+=subLevelValue(sub);return v;}
function recalc(h){
  const next=calcStats(h,h.eq),old=h.max;
  h.atk=next.atk;h.def=next.def;h.spd=next.spd;h.max=next.hp;
  if(old===undefined)h.cur=next.hp;
  else h.cur=h.cur>0?Math.max(1,Math.min(next.hp,h.cur+Math.max(0,next.hp-old))):0;
}
function equip(h,it){const old=h.eq[it.s];S.inv=S.inv.filter(x=>x!==it);if(old)S.inv.push(old);h.eq[it.s]=it;recalc(h);msg(`${h.n} mặc ${itName(it)}.`);}
function unequip(h,s){const it=h.eq[s];if(!it)return;h.eq[s]=null;S.inv.push(it);recalc(h);msg(`${h.n} tháo ${itName(it)}.`);}
function upgrade(it){
  if(it.r>=4){msg('Trang bị đã đạt phẩm chất Thần.');return;}
  const c=36*(it.r+1),m=2*(it.r+1);
  if(S.gold<c||S.mats<m){msg(`Cần ${c} linh thạch và ${m} vật liệu để nâng cấp.`);return;}
  S.gold-=c;S.mats-=m;
  const subs=ensureSubs(it);
  // Mỗi lần thăng phẩm: các dòng đã có tăng một bậc, rồi mở thêm một dòng mới.
  subs.forEach(sub=>sub.lv=Math.min(8,(sub.lv||1)+1));
  it.r++;
  if(subs.length<4){const pool=(SUB_POOL[it.s]||SUB_POOL.f).filter(k=>!subs.some(x=>x.k===k));if(pool.length)subs.push({k:pool[rnd(pool.length)],lv:1});}
  S.party.forEach(h=>recalc(h));
  msg(`Cường hóa thành ${itName(it)}: ${subs.length}/4 dòng phụ. Dòng cũ tăng bậc, mở thêm một dòng mới.`);
}
function addXp(x){
  for(const h of S.party){
    if(h.cur<=0)continue;
    h.xp+=x;
    while(h.lv<MAX_CULT&&h.xp>=need(h.lv)){
      const before=cultInfo(h.lv);h.xp-=need(h.lv);h.lv++;
      const after=cultInfo(h.lv);recalc(h);
      h.cur=Math.min(h.max,h.cur+Math.round(h.max*(after.tier>before.tier?0.32:0.16)));
      if(after.tier>before.tier){const step=CULT_MILESTONES[after.tier];const effect=step?(step.theme[h.r]||step.theme['Mặc định']):'Thăng hoa Lục Đạo';msg(`${h.n} đột phá ${after.realm}! Khai mở ${effect}. Chỉ số căn cơ tăng mạnh.`);banner(`${after.realm} · KHAI MỞ ĐẠO CƠ`);sfx('win');}
      else{msg(`${h.n} tăng tu vi: ${after.realm} ${after.phase} (${after.stage}/9).`);sfx('win');}
    }
    if(h.lv>=MAX_CULT)h.xp=0;
  }
}
const RUN_BOONS=[
 {id:'sword',n:'Kiếm Tâm Thông Minh',d:'Kiếm Tu gây thêm sát thương đơn mục tiêu; mỗi bậc tăng 8%.',max:3},
 {id:'flame',n:'Phần Thiên Đạo Chủng',d:'Pháp Tu tăng sát thương diện rộng 7% mỗi bậc.',max:3},
 {id:'body',n:'Bất Động Kim Cốt',d:'Toàn đội giảm 3% sát thương nhận vào; Thể Tu phản chấn mạnh hơn.',max:3},
 {id:'healer',n:'Thanh Liên Dược Tâm',d:'Lượng hồi phục tăng 7% và buff của Y Tu mạnh thêm 3% mỗi bậc.',max:3},
 {id:'dao',n:'Đạo Nguyên Cộng Minh',d:'Tích lũy Đạo Ý nhanh hơn 15% mỗi bậc.',max:3},
 {id:'swift',n:'Tật Phong Đạo Văn',d:'Tốc độ toàn đội tăng 4 điểm mỗi bậc.',max:3},
 {id:'combo',n:'Lục Đạo Đồng Quy',d:'Sát thương Hợp Kích tăng 12% mỗi bậc.',max:3},
 {id:'fortune',n:'Thiên Mệnh Tàng Bảo',d:'Linh thạch nhận được tăng 10% và tỷ lệ rơi trang bị tăng 3% mỗi bậc.',max:3}
];
function boonRank(id){const b=(S?.runBoons||[]).find(x=>x.id===id);return b?b.rank||1:0;}
function hasBoon(id){return boonRank(id)>0;}
function gainDao(amount,why=''){
  if(!C||C.inCombo||amount<=0)return;
  const mult=1+boonRank('dao')*.15;
  const before=C.dao||0;C.dao=Math.min(100,before+Math.max(1,Math.round(amount*mult)));
  if(before<100&&C.dao>=100){banner('ĐẠO Ý VIÊN MÃN · HỢP KÍCH SẴN SÀNG');msg('Đạo Ý đã đầy. Có thể thi triển Lục Đạo Hợp Kích!');sfx('win');}
}
function chooseRunBoon(reason='Cơ duyên'){
  const pool=shuffle(RUN_BOONS.filter(b=>boonRank(b.id)<b.max));
  const picks=pool.slice(0,3);if(!picks.length)return Promise.resolve();
  return new Promise(resolve=>{
    window.__hhlPendingBoon=resolve;
    const nodes=[P_('p',`${reason}: chọn một Đạo Ấn để định hình lối chơi của chuyến thám hiểm. Đạo Ấn có tối đa 3 bậc và tồn tại trong hành trình hiện tại.`,'sm')];
    picks.forEach(b=>{const rank=boonRank(b.id);nodes.push(P_('div',undefined,'boon-card'));const el=nodes[nodes.length-1];el.innerHTML=`<b>${b.n} · Bậc ${rank+1}/${b.max}</b><div class="sm">${b.d}</div>`;});
    const btns=picks.map(b=>({l:`${b.n} · ${boonRank(b.id)?'Nâng bậc':'Lĩnh ngộ'}`,f:()=>{
      const owned=(S.runBoons||[]).find(x=>x.id===b.id);if(owned)owned.rank=Math.min(b.max,(owned.rank||1)+1);else S.runBoons.push({id:b.id,rank:1});
      msg(`Đã lĩnh ngộ ${b.n} · Bậc ${boonRank(b.id)}.`);window.__hhlPendingBoon=null;closePanel();paint();resolve(b.id);
    }}));
    openPanel('ĐẠO ẤN CƠ DUYÊN · CHỌN MỘT',nodes,btns);
  });
}

function loot(fs){
  const sc=1+0.10*((S.week||1)-1)+0.012*(S.floor-1);
  for(const f of fs){
    if(f.rewarded)continue;f.rewarded=true;
    const targetSet=GEAR_SET_IDS[(Math.max(1,S.week||1)-1)%GEAR_SET_IDS.length];
    const g=Math.round((10+rnd(8))*sc*(1+boonRank('fortune')*.10)*(f.elite?1.45:1)*(C?.mod?.id==='bloodMoon'?1.18:1)*(activeDifficulty().goldMult||1));S.gold+=g;S.killCount=(S.killCount||0)+1;
    msg(`Hạ ${f.n}${f.elite?' · Yêu Tướng':''}: nhận ${g} linh thạch.`);gainDao(f.elite?12:7,'hạ địch');
    if(Math.random()<(f.elite?.68:.38)){S.mats++;msg(`${f.n} rơi 1 vật liệu.`);}
    const dropChance=f.boss?1:Math.min(.96,.62+.014*((S.week||1)-1)+boonRank('fortune')*.03+(f.elite?.22:0));
    let drops=0;
    if(f.boss)drops=2+(Math.random()<.55?1:0);
    else if(Math.random()<dropChance){
      drops=1;
      if(Math.random()<(f.elite?.72:.32))drops++;
      if(f.elite&&Math.random()<.24)drops++;
    }
    if(!drops&&(S.gearPity||0)>=2)drops=1;
    S.gearPity=drops?0:(S.gearPity||0)+1;
    for(let i=0;i<drops;i++){
      const rarity=Math.min(4,rollRarity()+(S.week>=5&&Math.random()<.18?1:0)+(f.boss&&i===0?1:0));
      addItem(mkItem(rarity,f.boss?['w','a','f'][i]:undefined,targetSet));
    }
    if(drops>1)msg(`${f.n} rơi cùng lúc ${drops} trang bị!`);
    if(f.elite&&!f.boss){S.mats+=2;msg('Yêu Tướng rơi thêm 2 vật liệu tinh luyện.');}
    if(f.boss){S.mats+=3;msg(`Thủ lĩnh ban thêm 3 vật liệu và ${drops} trang bị bảo đảm.`);}
  }
}
function makeHero(index,level=1){
  const h=HEROES[index];
  if(!h)return null;
  const p={...h,heroId:h.n,spr:'h'+index,lv:level,xp:0,en:0,hero:true,taunt:0,cult:{},eq:{w:null,a:null,f:null},base:{hp:h.hp,atk:h.atk,def:h.def,spd:h.spd}};
  recalc(p);return p;
}
let START_HERO_INDICES=[0];
const SAVE_KEY='hong-hoang-lo-v9-legacy-disabled';
const SETTINGS_KEY='hong-hoang-lo-v9-audio';
function newParty(){
  // Luật gốc: chỉ một nhân vật chính khởi hành. Đồng đội được thêm vào
  // S.party sau khi hoàn thành chuỗi kết giao trong cốt truyện.
  const chosen=Array.isArray(START_HERO_INDICES)&&START_HERO_INDICES.length
    ?START_HERO_INDICES[0]:0;
  return [makeHero(chosen)].filter(Boolean);
}

function genFloor(floor){
  const zone=zoneAt(floor),week=weekOf(floor),local=floorInWeek(floor),growth=weekGrowth(week);
  const g=Array.from({length:ROWS},()=>Array(COLS).fill(0)),rooms=[];
  for(let t=0;t<360&&rooms.length<11;t++){
    const w=5+rnd(7),h=4+rnd(6),x=1+rnd(COLS-w-2),y=1+rnd(ROWS-h-2);
    if(rooms.some(o=>!(x>o.x+o.w+1||o.x>x+w+1||y>o.y+o.h+1||o.y>y+h+1)))continue;
    rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)});
    for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)g[yy][xx]=1;
  }
  if(rooms.length<2){for(let y=3;y<ROWS-3;y++)for(let x=3;x<COLS-3;x++)g[y][x]=1;rooms.push({x:3,y:3,w:8,h:8,cx:7,cy:7},{x:30,y:30,w:8,h:8,cx:34,cy:34});}
  for(let i=1;i<rooms.length;i++){const a=rooms[i-1],b=rooms[i];let x=a.cx,y=a.cy;g[y][x]=1;while(x!==b.cx){x+=Math.sign(b.cx-x);g[y][x]=1;}while(y!==b.cy){y+=Math.sign(b.cy-y);g[y][x]=1;}}
  const first=rooms[0],last=rooms[rooms.length-1];
  const marks=Array.from({length:ROWS},()=>Array(COLS).fill(null)),mons=[],free=[];
  marks[last.y+1][last.x+1]='D';
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(g[y][x]&&!marks[y][x]&&!(x===last.cx&&y===last.cy)&&Math.abs(x-first.cx)+Math.abs(y-first.cy)>6)free.push([x,y]);
  shuffle(free);
  const put=(n,fn)=>{for(let i=0;i<n&&free.length;i++){const[x,y]=free.pop();fn(x,y);}};
  const localScale=1+0.10*(local-1);
  const enemies=zone.foes;
  const enemyCount=9+Math.min(10,local);
  put(enemyCount,(x,y)=>{
    const t=enemies[rnd(enemies.length)];
    mons.push({...t,hp:Math.round(t.hp*growth.hp*localScale*1.58),atk:Math.round(t.atk*growth.atk*localScale*1.38),def:Math.round(t.def*growth.def*1.32),spd:Math.round(t.spd+Math.max(0,week-1)*2.5+(local-1)*1.0),x,y,alert:false,boss:false});
  });
  const isRegionBoss=local===WEEK_FLOORS;
  let guard;
  if(isRegionBoss)guard={...zone.boss};
  else{
    const t=enemies[(floor-1)%enemies.length];
    guard={...t,n:['Thủ Lĩnh','Yêu Vương','Hộ Vực Thú','Cổ Thú'][((floor-1)%4)],hp:Math.round(t.hp*2.65+110),atk:Math.round(t.atk*1.38+8),def:t.def+8,boss:true};
  }
  const bossScale=localScale*(isRegionBoss?1.28:1.12);
  mons.push({...guard,hp:Math.round(guard.hp*growth.hp*bossScale*1.18),atk:Math.round(guard.atk*growth.atk*bossScale*1.10),def:Math.round(guard.def*growth.def*1.12),spd:Math.round(guard.spd+Math.max(0,week-1)*1.6+(local-1)*.55),x:last.cx,y:last.cy,alert:false,boss:true,regionBoss:isRegionBoss});
  for(const[k,n]of[['L',5+Math.min(4,week)],['M',3+Math.min(3,week)],['E',3],['C',3],['F',2],['S',1]])put(n,(x,y)=>{marks[y][x]=k;});
  return{g,marks,mons,p:{x:first.cx,y:first.cy},seen:Array.from({length:ROWS},()=>Array(COLS).fill(0))};
}
function bakeMap(){
  const m=MA.getContext('2d'),zone=zoneAt(S.floor),P=zone.pal,terrain=zone.terrain;
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    const X=x*T,Y=y*T,r=hsh(x,y);
    if(!S.g[y][x]){
      const wg=m.createRadialGradient(X+T*0.4,Y+T*0.35,2,X+T/2,Y+T/2,T*0.7);wg.addColorStop(0,P.w2);wg.addColorStop(1,P.w);
      m.fillStyle=wg;m.fillRect(X,Y,T,T);
      const bx=X+T/2+(r%5)-2,by=Y+T/2+((r>>>3)%5)-2;
      m.fillStyle='rgba(0,0,0,.4)';m.beginPath();m.arc(bx,by,T*0.42,0,7);m.fill();
      m.fillStyle=P.w2;m.beginPath();m.arc(bx,by,T*0.42,0,7);m.fill();
      m.fillStyle='rgba(255,255,255,.08)';m.beginPath();m.arc(bx-2,by-2,T*0.18,0,7);m.fill();
      if(r%13===0){m.fillStyle=P.f;m.globalAlpha=.24;m.beginPath();m.arc(X+T/2,Y+T/2,2,0,7);m.fill();m.globalAlpha=1;}
      continue;
    }
    const gg=m.createLinearGradient(X,Y,X,Y+T);gg.addColorStop(0,r%3?P.a:P.b);gg.addColorStop(1,P.d);
    m.fillStyle=gg;m.fillRect(X,Y,T,T);
    if(terrain==='forest'){
      m.strokeStyle='rgba(190,220,125,.20)';m.lineWidth=1;
      for(let i=0;i<4;i++){const gx=X+2+((r>>>(i*3))%20);m.beginPath();m.moveTo(gx,Y+T-2);m.quadraticCurveTo(gx+(i%2?2:-2),Y+T-5,gx+(i%2?3:-3),Y+T-7-((r>>>i)%4));m.stroke();}
      if(r%7===0){m.fillStyle=P.f;m.globalAlpha=.55;m.beginPath();m.arc(X+6+r%12,Y+6+((r>>>4)%10),1.7,0,7);m.fill();m.globalAlpha=1;}
    }else if(terrain==='ice'){
      m.strokeStyle='rgba(218,249,255,.35)';m.lineWidth=1;m.beginPath();m.moveTo(X+3,Y+5);m.lineTo(X+T*.45,Y+T*.42);m.lineTo(X+T*.35,Y+T-3);m.moveTo(X+T*.45,Y+T*.42);m.lineTo(X+T-3,Y+T*.2);m.stroke();
      if(r%5===0){m.fillStyle=P.f;m.globalAlpha=.48;m.beginPath();m.moveTo(X+T*.7,Y+2);m.lineTo(X+T*.82,Y+T*.25);m.lineTo(X+T*.65,Y+T*.18);m.closePath();m.fill();m.globalAlpha=1;}
    }else if(terrain==='lava'){
      m.strokeStyle='rgba(255,142,55,.48)';m.lineWidth=1.7;m.beginPath();m.moveTo(X+3,Y+4);m.lineTo(X+T*.3,Y+T*.32);m.lineTo(X+T*.18,Y+T*.62);m.lineTo(X+T*.7,Y+T-3);m.stroke();
      if(r%4===0){m.fillStyle=P.f;m.globalAlpha=.55;m.beginPath();m.arc(X+8+r%9,Y+7+((r>>>4)%9),2.1,0,7);m.fill();m.globalAlpha=1;}
    }else if(terrain==='ruins'){
      m.strokeStyle='rgba(230,211,168,.24)';m.lineWidth=1;m.strokeRect(X+3,Y+3,T-6,T-6);m.beginPath();m.moveTo(X+T*.5,Y+3);m.lineTo(X+T*.43,Y+T*.56);m.lineTo(X+T*.6,Y+T-3);m.stroke();
    }else if(terrain==='blood'){
      m.strokeStyle='rgba(223,85,113,.38)';m.lineWidth=1.6;m.beginPath();m.moveTo(X+2,Y+T*.2);m.bezierCurveTo(X+T*.4,Y+T*.1,X+T*.3,Y+T*.8,X+T-2,Y+T*.65);m.stroke();
      if(r%5===0){m.fillStyle=P.f;m.globalAlpha=.45;m.beginPath();m.arc(X+T*.7,Y+T*.3,2.2,0,7);m.fill();m.globalAlpha=1;}
    }else if(terrain==='storm'){
      m.strokeStyle='rgba(206,198,255,.35)';m.lineWidth=1.5;m.beginPath();m.moveTo(X+T*.58,Y+2);m.lineTo(X+T*.38,Y+T*.42);m.lineTo(X+T*.62,Y+T*.44);m.lineTo(X+T*.35,Y+T-2);m.stroke();
      if(r%6===0){m.strokeStyle=P.f;m.globalAlpha=.6;m.beginPath();m.arc(X+T*.5,Y+T*.5,5,0,Math.PI*1.5);m.stroke();m.globalAlpha=1;}
    }else{
      m.strokeStyle='rgba(217,184,255,.28)';m.lineWidth=1;m.beginPath();m.arc(X+T/2,Y+T/2,7+(r%4),r%3,Math.PI*1.6);m.stroke();m.fillStyle=P.f;m.globalAlpha=.25;m.fillRect(X+T*.45,Y+T*.45,3,3);m.globalAlpha=1;
    }
  }
}
function bakeMapOld(){
  const m=MA.getContext('2d'),P=PAL[S.floor%3];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    const X=x*T,Y=y*T,r=hsh(x,y);
    if(!S.g[y][x]){
      m.fillStyle=P.w;m.fillRect(X,Y,T,T);
      m.fillStyle=P.w2;m.beginPath();m.arc(X+T/2+(r%5)-2,Y+T/2+((r>>>3)%5)-2,T*0.45,0,7);m.fill();
      continue;
    }
    m.fillStyle=r%3?P.a:P.b;m.fillRect(X,Y,T,T);
    m.strokeStyle=P.d;m.lineWidth=1.3;m.beginPath();
    for(let i=0;i<3;i++){const gx=X+3+((r>>>(i*4))%18),gy=Y+T-3;m.moveTo(gx,gy);m.lineTo(gx+(i%2?2:-2),gy-4-((r>>>i)%3));}
    m.stroke();
    if(r%9===0){m.fillStyle=P.f;m.beginPath();m.arc(X+6+r%12,Y+6+((r>>>4)%10),1.6,0,7);m.fill();}
  }
}
function bfs(){
  const D=Array.from({length:ROWS},()=>Array(COLS).fill(-1)),q=[[S.p.x,S.p.y]];
  D[S.p.y][S.p.x]=0;
  for(let i=0;i<q.length;i++){
    const[x,y]=q[i];
    for(const[dx,dy]of DIRS){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&S.g[ny][nx]&&D[ny][nx]<0){D[ny][nx]=D[y][x]+1;q.push([nx,ny]);}}
  }
  return D;
}
function worldTick(){
  const D=bfs();
  for(const m of S.mons){
    if(m.boss)continue;
    const d=D[m.y][m.x];
    m.alert=d>0&&d<=6;
    const opts=DIRS.map(([dx,dy])=>[m.x+dx,m.y+dy]).filter(([x,y])=>x>=0&&y>=0&&x<COLS&&y<ROWS&&S.g[y][x]&&!S.mons.some(o=>o!==m&&o.x===x&&o.y===y));
    let pick=null;
    if(m.alert){const b=opts.filter(([x,y])=>D[y][x]>=0&&D[y][x]<d);if(b.length)pick=b[0];}
    else if(opts.length&&Math.random()<0.5)pick=opts[rnd(opts.length)];
    if(pick){m.x=pick[0];m.y=pick[1];}
    if(m.x===S.p.x&&m.y===S.p.y){startBattle(m);return;}
  }
}
function reveal(){for(let y=S.p.y-4;y<=S.p.y+4;y++)for(let x=S.p.x-4;x<=S.p.x+4;x++)if(x>=0&&y>=0&&x<COLS&&y<ROWS&&Math.hypot(x-S.p.x,y-S.p.y)<=4.2)S.seen[y][x]=1;}
function newGame(note){
  const chosenDiff=window.HHL_CONFIG?.getDifficulty?.(window.__hhlChosenDifficulty)?.id||'standard';
  S={floor:0,week:0,zone:'',difficulty:chosenDiff,gold:0,mats:0,inv:[],party:newParty(),reserve:[],recruited:{},log:[],killCount:0,gearPity:0,runBoons:[],boonDraftFloor:0,open:false,routeActive:false,routeChoosing:false,routeReturnToChoice:false,routeChoices:null};
  // Build cards for the currently recruited party before nextFloor() paints the first map.
  // The opening roster can contain only the selected protagonist.
  if(typeof rebuildPartyCards==='function')rebuildPartyCards();
  nextFloor();
  msg(note||'Bạn bước vào Thanh Khâu Cổ Lâm. Hãy tìm lối xoáy và tiến sâu vào Hồng Hoang.');
  paint();
}
function nextFloor(){
  const previousWeek=S.week||0;S.floor++;S.week=weekOf(S.floor);
  const zone=zoneAt(S.floor);S.zone=zone.name;
  Object.assign(S,genFloor(S.floor));bakeMap();reveal();VX=S.p.x;VY=S.p.y;
  if(S.week!==previousWeek){
    if(previousWeek>0){S.gold+=18+S.week*4;S.mats+=2;msg(`Bước sang Tuần ${S.week}: ${zone.name}. Linh mạch mới ban thưởng 2 vật liệu và ${18+S.week*4} linh thạch.`);}
    else msg(`Khu vực đầu tiên: ${zone.name}. ${zone.desc}`);
    banner(`TUẦN ${S.week} · ${zone.name}`);
  }else msg(`Tiến vào tầng ${S.floor} của ${zone.name}.`);
  paint();
  if(S.routeActive)setTimeout(()=>{if(S&&!C&&!S.open)openRouteChoice();},120);
}

window.__hhlReconcileUI=function(){
  if(!S)return;
  const panelHidden=!$('panel')||$('panel').hidden;
  const noTalk=!document.getElementById('hhl-talk-overlay');
  const noCodex=!document.getElementById('hhl-codex-modal');
  const noLib=!document.querySelector('#v9-library[open]');
  if(panelHidden&&noTalk&&noCodex&&noLib){
    if(S.open)S.open=false;
    if(!C&&S.routeActive){S.routeActive=false;S.routeChoosing=false;S.routeReturnToChoice=false;}
    if(!C&&S.v9?.pending&&S.v9.pending.type!=='v12-ending'){S.v9.pending=null;}
  }
};
function move(dx,dy){
  window.__hhlReconcileUI();
  if(!S||C||S.open||S.routeActive)return;
  const nx=S.p.x+dx,ny=S.p.y+dy;
  if(nx<0||ny<0||nx>=COLS||ny>=ROWS||!S.g[ny][nx])return;
  S.p.x=nx;S.p.y=ny;reveal();sfx('step');
  const foe=S.mons.find(m=>m.x===nx&&m.y===ny);
  if(foe){startBattle(foe);return;}
  const k=S.marks[ny][nx];
  if(k==='D'){
    if(S.mons.some(o=>o.boss)){msg('Phong ấn chặn lối xuống. Phải hạ thủ lĩnh tầng này trước.');paint();return;}
    msg(`Bạn bước qua lối 🌀, tiến sâu hơn vào bí cảnh.`);sfx('stairs');nextFloor();return;
  }
  if(k)tile(k,nx,ny);
  if(!S.open&&!C)worldTick();
  paint();
}
function tile(k,x,y){
  const clear=()=>{S.marks[y][x]=null;};
  if(k==='L'){clear();const g=Math.round(8+rnd(8)+S.floor*2);S.gold+=g;msg(`Nhặt được ${g} linh thạch.`);sfx('heal');}
  else if(k==='M'){clear();S.mats++;msg('Đào được 1 vật liệu.');sfx('heal');}
  else if(k==='C'){clear();msg('Mở một rương gỗ cũ...');addItem(mkItem(rollRarity()));sfx('win');}
  else if(k==='F'){clear();S.party.forEach(h=>{if(h.cur>0)h.cur=Math.min(h.max,h.cur+Math.round(h.max*0.3));});msg('Lửa trại ấm áp, cả đội hồi 30% máu.');sfx('heal');}
  else if(k==='E'){clear();openAnomaly(false);}
  else if(k==='S')openShop();
}

function openPanel(title,nodes,btns){
  S.open=true;$('panel').classList.remove('route-panel');syncBattleBag();$('ptitle').textContent=title;
  $('pbody').replaceChildren(...nodes);
  $('pbtns').replaceChildren(...btns.map(b=>BTN(b.l,b.f,b.d)));
  $('panel').hidden=false;syncBattleBag();
}
function closePanel(){
  if(!S)return;
  if(typeof window.__hhlPendingBoon==='function'){const r=window.__hhlPendingBoon;window.__hhlPendingBoon=null;r(null);}
  if(S.routeChoosing){S.open=false;$('panel').hidden=true;setTimeout(()=>{if(S&&S.routeChoosing)renderRouteChoice();},80);return;}
  if(S.routeReturnToChoice){finishRouteRoom();return;}
  S.open=false;$('panel').hidden=true;paint();syncBattleBag();
}
function openRoguePuzzle(fromRoute=false){
   const pool=Array.isArray(V9Core?.puzzles)?V9Core.puzzles:[];
   if(!S||!pool.length){openEvent(EV[rnd(EV.length)],fromRoute);return;}
   const q=pool[rnd(pool.length)];
   if(fromRoute)S.routeReturnToChoice=true;
   const buttons=q[1].map((answer,i)=>({l:answer,f:()=>{
     if(!S)return;
     const solved=i===q[2];
     if(solved){
       S.gold+=35;S.mats+=2;v9Ach('puzzle');
       msg('Giải đúng Mê Trận Ký Tự: nhận 35 linh thạch và 2 vật liệu. '+q[3]);
     }else{
       S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.max(1,Math.round(h.cur*.82)));
       msg('Mê trận phản chấn: mỗi đồng đội còn sống mất 18% sinh lực hiện tại. Phản chấn không hạ gục tu sĩ.');
     }
     try{if(S.v9&&V9Core.record)V9Core.record(S.v9,solved?'Giải đúng Mê Trận Ký Tự. '+q[3]:'Mê Trận Ký Tự phản chấn.');}catch(e){}
     if(fromRoute)finishRouteRoom();else{closePanel();paint();}
     v9SaveHub();
   }}));
   buttons.push({l:'Bỏ qua mê trận',f:()=>{if(fromRoute)finishRouteRoom();else closePanel();}});
   openPanel('MÊ TRẬN KÝ TỰ',[
     P_('p',q[0]),
     P_('p','Chọn một đáp án. Đúng: +35 linh thạch và +2 vật liệu. Sai: cả đội còn sống mất 18% sinh lực hiện tại (không thể tụt dưới 1). Bạn có thể bỏ qua.','sm')
   ],buttons);
 }
 function openAnomaly(fromRoute=false){
   if(V9Core?.puzzles?.length&&Math.random()<.16){
     msg('Dị tượng hé lộ một Mê Trận Ký Tự.');
     openRoguePuzzle(fromRoute);
   }else openEvent(EV[rnd(EV.length)],fromRoute);
 }
 function openEvent(ev,fromRoute=false){
  const note=P_('p','','sm');
  if(fromRoute)S.routeReturnToChoice=true;
  openPanel(ev.t,[P_('p',ev.d),note],ev.o.map(o=>({l:o.l,f:()=>{if(S.gold<o.c){note.textContent='Không đủ linh thạch để chọn lựa này.';return;}S.gold-=o.c;msg(o.f());if(fromRoute)finishRouteRoom();else closePanel();}})));
}
function openShop(fromRoute=false){
  const note=P_('p','','sm');
  if(fromRoute)S.routeReturnToChoice=true;
  const deal=(c,fn)=>()=>{if(S.gold<c){note.textContent='Không đủ linh thạch.';return;}S.gold-=c;fn();note.textContent=`Đã mua xong. Còn ${S.gold} linh thạch.`;paint();};
  const supplyBtn={l:'Đan Hồi Nguyên (+1 đan dự trữ · 30 linh thạch)',f:deal(30,()=>{if(typeof v11State==='function'){const v=v11State();v.supplies.heal=Math.min(9,(v.supplies.heal||0)+1);}msg('Mua 1 Đan Hồi Nguyên (dùng trong Túi đồ).');})};
  openPanel('Tiệm 🏮',[P_('p','Tiệm nhỏ ven đường của thương tu bí cảnh, bán linh dược, đan dược dự trữ, vật liệu và trang bị.'),note],[
    {l:'Linh dược: hồi 35% máu cả đội (40 linh thạch)',f:deal(40,()=>{S.party.forEach(h=>{if(h.cur>0)h.cur=Math.min(h.max,h.cur+Math.round(h.max*0.35));});msg('Cả đội uống linh dược.');})},
    {l:'2 vật liệu (20 linh thạch)',f:deal(20,()=>{S.mats+=2;msg('Mua 2 vật liệu.');})},
    {l:'Trang bị ngẫu nhiên (45 linh thạch)',f:deal(45,()=>addItem(mkItem(rollRarity())))},
    supplyBtn,
    {l:'Rời đi',f:()=>fromRoute?finishRouteRoom():closePanel()}
  ]);
}
function openRosterMenu(){
  if(!S||C){msg('Chỉ có thể đổi đội hình khi không trong giao chiến.');return;}
  const nodes=[P_('p','Đội hình luôn gồm 4 tu sĩ. Chọn một nhân vật dự bị để thay thế một thành viên đang ra trận; trang bị và tu vi của người được đưa ra dự bị vẫn được giữ nguyên.','sm')];
  const active=P_('section',undefined,'item');active.innerHTML='<b>ĐỘI HÌNH ĐANG SỬ DỤNG</b>';
  S.party.forEach((h,i)=>{const b=BTN(`${i+1}. ${h.n} · ${h.r} · ${cultShort(h)}`,()=>openCharacterDetails(h));b.style.width='100%';b.style.margin='3px 0';active.appendChild(b);});nodes.push(active);
  const reserves=P_('section',undefined,'item');reserves.innerHTML='<b>NHÂN VẬT DỰ BỊ</b>';
  if(!(S.reserve||[]).length)reserves.appendChild(P_('p','Chưa có nhân vật dự bị. Hàn Phong có thể được chiêu mộ tại Tiệm Linh Bảo.','sm'));
  else S.reserve.forEach((h,i)=>{const b=BTN(`${h.n} · ${h.r} · ${cultShort(h)} · Chọn để thay thế`,()=>openSwapSlot(i));b.style.width='100%';b.style.margin='3px 0';reserves.appendChild(b);});
  nodes.push(reserves);
  openPanel('QUẢN LÝ ĐỘI HÌNH',nodes,[{l:'Đóng',f:closePanel}]);
}
function openSwapSlot(reserveIndex){
  const h=S?.reserve?.[reserveIndex];if(!h)return;
  const nodes=[P_('p',`Chọn nhân vật hiện tại để nhường vị trí cho ${h.n}. Nhân vật bị thay sẽ chuyển xuống đội dự bị, không bị mất.`,'sm')];
  const btns=S.party.map((a,i)=>({l:`Vị trí ${i+1}: ${a.n} · ${a.r} · ${cultShort(a)}`,f:()=>{
    const old=S.party[i];S.party[i]=h;S.reserve[reserveIndex]=old;
    recalc(S.party[i]);recalc(S.reserve[reserveIndex]);
    if(typeof rebuildPartyCards==='function')rebuildPartyCards();
    msg(`${h.n} gia nhập đội hình ở vị trí ${i+1}; ${old.n} chuyển xuống dự bị.`);
    paint();openRosterMenu();
  }}));
  btns.push({l:'Quay lại',f:openRosterMenu});
  openPanel('CHỌN VỊ TRÍ THAY THẾ',nodes,btns);
}

function routeMarkNode(k,x,y){
  const info={
    E:{kind:'event',icon:'✧',title:'Dị tượng cơ duyên',desc:'Một dị tượng cổ xưa đang chờ người hữu duyên. Có thể nhận phúc, cũng có thể phải trả giá.',tag:'SỰ KIỆN'},
    S:{kind:'shop',icon:'🏮',title:'Tiệm Linh Bảo',desc:'Một thương tu dựng quầy trong bí cảnh, bán linh dược, vật liệu và trang bị.',tag:'CỬA HÀNG'},
    C:{kind:'chest',icon:'🎁',title:'Bảo khố cổ',desc:'Một chiếc rương phong ấn, bên trong có thể chứa pháp bảo hoặc linh vật.',tag:'KHO BÁU'},
    L:{kind:'vein',icon:'✦',title:'Mạch Linh Thạch',desc:'Một mạch linh thạch lộ thiên. Thu lấy linh thạch để chuẩn bị cho hành trình.',tag:'TÀI NGUYÊN'},
    M:{kind:'ore',icon:'⛏',title:'Khoáng mạch',desc:'Khoáng thạch linh tính nằm sâu trong vách đá, có thể dùng để luyện khí.',tag:'VẬT LIỆU'},
    F:{kind:'rest',icon:'☯',title:'Linh Tuyền Tĩnh Dưỡng',desc:'Một linh tuyền yên tĩnh giúp cả đội điều tức và hồi phục.',tag:'NGHỈ DƯỠNG'}
  };
  return {...info[k],type:'mark',mark:k,x,y};
}
function routeAvailableMarks(){
  const out=[];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    const k=S.marks[y][x];if(k&&k!=='D'&&'ESCLMF'.includes(k))out.push(routeMarkNode(k,x,y));
  }
  // Show rooms nearest to the current chamber first, so every choice feels like a nearby branch.
  return out.sort((a,b)=>{
    const da=Math.abs(a.x-S.p.x)+Math.abs(a.y-S.p.y),db=Math.abs(b.x-S.p.x)+Math.abs(b.y-S.p.y);
    return da-db;
  });
}
function buildRouteChoices(){
  const choices=[];
  const boss=S.mons.find(m=>m.boss);
  if(boss){
    const normals=S.mons.filter(m=>!m.boss);
    const target=normals.length?normals[rnd(normals.length)]:boss;
    choices.push({type:'battle',target,x:target.x,y:target.y,icon:target.boss?'☠':'⚔',title:target.boss?target.n:'Phòng Trấn Yêu',desc:target.boss?'Thủ lĩnh đang trấn giữ lối đi. Hạ gục nó để mở đường sang tầng kế tiếp.':`Phát hiện ${normals.length} yêu thú còn lại. Chọn lối này để dịch chuyển thẳng vào giao chiến.`,tag:target.boss?'THỦ LĨNH / BOSS':'CHIẾN ĐẤU'});
  }else{
    let door=null;for(let y=0;y<ROWS&&!door;y++)for(let x=0;x<COLS;x++)if(S.marks[y][x]==='D'){door={x,y};break;}
    choices.push({type:'next',x:door?.x??S.p.x,y:door?.y??S.p.y,icon:'🌀',title:'Cổng Bí Cảnh',desc:'Boss tầng này đã bị đánh bại. Dịch chuyển thẳng sang tầng tiếp theo và mở ra bốn lối đi mới.',tag:'TIẾN TẦNG'});
  }
  const available=shuffle(routeAvailableMarks());
  const picked=[];const usedKinds=new Set();
  // Prefer four distinct room types across successive choices, while allowing duplicates only when a floor is nearly empty.
  for(const n of available){if(!usedKinds.has(n.kind)){picked.push(n);usedKinds.add(n.kind);}if(picked.length===3)break;}
  if(picked.length<3){for(const n of available){if(picked.length===3)break;if(!picked.some(p=>p.x===n.x&&p.y===n.y))picked.push(n);}}
  for(const n of picked)choices.push(n);
  // Safety fallback: the generated dungeon always has resource rooms, but keep four exits even on a depleted floor.
  while(choices.length<4){
    choices.push({type:'empty',icon:'▫️',title:'Hành Lang Vắng Lặng',desc:'Căn phòng này đã bị thăm dò. Không còn vật phẩm hay cơ duyên, hãy chọn một lối khác.',tag:'PHÒNG TRỐNG'});
  }
  return choices.slice(0,4);
}
function renderRouteChoice(){
  if(!S||!S.routeChoosing)return;
  const choices=S.routeChoices||[];
  const body=P_('div','','route-body');
  body.appendChild(P_('div','Sau chiến thắng, chọn trực tiếp một trong bốn phòng bên dưới để dịch chuyển. Không cần tự di chuyển trên bản đồ.','route-intro'));
  body.appendChild(P_('div','Bốn lựa chọn nằm cùng một khu vực phía dưới. Chạm vào thẻ phòng để đi đến đó.','route-hint'));
  // Keep the party dossier accessible while the route-choice modal is open.
  const roster=P_('section',undefined,'route-roster');
  roster.appendChild(P_('b','HỒ SƠ ĐỘI HÌNH · CHẠM ĐỂ XEM CHI TIẾT','route-roster-title'));
  const rosterGrid=P_('div',undefined,'route-roster-grid');
  S.party.forEach((h,i)=>{
    const b=BTN('',()=>openCharacterDetails(h));
    b.className='route-hero';
    const realm=cultLabel(h);
    b.innerHTML=`<img src="${SPRU[h.spr]}" alt=""><span><b>${h.n}</b><small>${h.r}</small><small class="route-hero-realm">${realm}</small></span><span class="route-hero-arrow">›</span>`;
    b.setAttribute('aria-label',`Xem chi tiết ${h.n}, ${h.r}, ${realm}`);
    rosterGrid.appendChild(b);
  });
  roster.appendChild(rosterGrid);
  body.appendChild(roster);
  const grid=P_('div');grid.className='route-grid';
  for(const [i,n] of choices.entries()){
    const d=P_('button');d.type='button';d.className='route-card';
    d.setAttribute('aria-label',`${i+1}. ${n.title}. ${n.desc}`);
    d.innerHTML=`<div class="ri">${n.icon}</div><b>${i+1}. ${n.title}</b><div class="rd">${n.desc}</div><div class="rt">${n.tag} · CHẠM ĐỂ DỊCH CHUYỂN</div>`;
    d.addEventListener('click',()=>executeRouteChoice(i));
    grid.appendChild(d);
  }
  body.appendChild(grid);
  openPanel('CHỌN MỘT TRONG BỐN PHÒNG',[body],[]);
  $('panel').classList.add('route-panel');
}
function openRouteChoice(){
  if(!S||C||S.open)return;
  S.routeActive=true;S.routeChoosing=true;S.routeReturnToChoice=false;
  S.routeChoices=buildRouteChoices();
  renderRouteChoice();
}
function finishRouteRoom(){
  if(!S)return;
  S.routeReturnToChoice=false;S.routeChoosing=false;S.routeChoices=null;
  S.open=false;$('panel').hidden=true;paint();
  setTimeout(()=>{if(S&&S.routeActive&&!C&&!S.open)openRouteChoice();},180);
}
function teleportToRoute(n){
  if(n.x!==undefined&&n.y!==undefined){S.p.x=n.x;S.p.y=n.y;reveal();VX=S.p.x;VY=S.p.y;}
}
function executeRouteChoice(index){
  if(!S||!S.routeChoosing)return;
  const n=S.routeChoices?.[index];if(!n)return;
  S.routeChoosing=false;S.routeChoices=null;S.open=false;$('panel').hidden=true;
  teleportToRoute(n);sfx('stairs');paint();
  if(n.type==='battle'){
    msg(`Dịch chuyển đến ${n.title}.`);startBattle(n.target);return;
  }
  if(n.type==='next'){
    msg('Bạn bước qua Cổng Bí Cảnh, tiến thẳng sang tầng tiếp theo.');nextFloor();return;
  }
  if(n.type==='empty'){
    msg('Căn phòng đã bị thăm dò từ trước, không còn gì đáng chú ý.');finishRouteRoom();return;
  }
  if(n.type==='mark'){
    if(n.mark==='E'){
      S.marks[n.y][n.x]=null;msg('Dịch chuyển vào một dị tượng bí cảnh.');openAnomaly(true);paint();return;
    }
    if(n.mark==='S'){
      S.marks[n.y][n.x]=null;msg('Dịch chuyển đến Tiệm Linh Bảo.');openShop(true);paint();return;
    }
    tile(n.mark,n.x,n.y);paint();finishRouteRoom();return;
  }
}

function openCultivation(){
  if(typeof window.__hhlReconcileUI==='function')window.__hhlReconcileUI();
  if(!S||C)return;
  if(S.open&&(S.v9?.pending||document.getElementById('hhl-talk-overlay')))return;
  const growth=weekGrowth(S.week||1);
  const nodes=[P_('p','TIỂU CẢNH GIỚI: mỗi ba tầng hoàn thành Sơ kỳ, Trung kỳ, Hậu kỳ; mốc 3/6/9 tăng thêm Công, Thủ, Máu và Tốc độ căn cơ. ĐẠI CẢNH GIỚI: sáu cảnh giới đầu lần lượt khai mở sáu cơ chế chiến đấu riêng cho từng Đạo nghiệp. Từ Hợp Thể trở đi, sáu cơ chế tiếp tục được thăng hoa.','sm')];
  const milestones=CULT_MILESTONES;
  S.party.forEach(h=>{
    const info=cultInfo(h.lv),core=growthStats(h.base,h.lv),next=growthStats(h.base,Math.min(MAX_CULT,h.lv+1));
    const pct=h.lv>=MAX_CULT?100:Math.min(100,h.xp/need(h.lv)*100);
    const card=P_('section',undefined,'cult-char-card');
    const stageBonus=info.stage%3===0?'Vừa hoàn thành một tiểu cảnh giới – căn cơ đã nhận thêm chỉ số.':`Còn ${3-(info.stage%3)} tầng để hoàn thành tiểu cảnh giới tiếp theo.`;
    card.innerHTML=`<div class="cult-char-head"><div><b>${h.n}</b><div class="sm">${h.r} · ${h.path}</div><div class="cult-realm">${info.label}</div></div><div class="cult-core"><b>Căn cơ</b><br>Công ${core.atk} · Thủ ${core.def}<br>Máu ${core.hp} · Tốc ${core.spd}</div></div><div class="sm">${info.mini} · ${stageBonus}</div><div class="bar xp cult-xp"><i style="display:block;height:100%;width:${pct}%;background:linear-gradient(90deg,#2b5f9c,#7fc2ff);border-radius:5px"></i></div><div class="sm">Linh thức ${h.xp}/${need(h.lv)} · Bước kế tiếp: +${next.atk-core.atk} Công · +${next.def-core.def} Thủ · +${next.hp-core.hp} Máu · +${next.spd-core.spd} Tốc</div>`;
    const list=P_('div',undefined,'cult-milestones');
    milestones.forEach((m,i)=>{
      const unlocked=info.tier>=i;
      const desc=m.roles[h.r]||m.roles['Mặc định'];
      const box=P_('div',undefined,'cult-milestone'+(unlocked?' unlocked':''));
      box.innerHTML=`<div class="cult-ms-top"><b>${i+1}. ${m.realm} · ${m.name}</b><span class="cult-ms-state">${unlocked?'ĐÃ KHAI NGỘ':'CHƯA ĐỘT PHÁ'}</span></div><div class="sm"><b>${m.theme[h.r]||m.theme['Mặc định']}</b></div><div class="sm">${desc}</div>`;
      list.appendChild(box);
    });
    const asc=Math.max(0,info.tier-5);
    const after=P_('div',undefined,'cult-ascend');
    after.innerHTML=`<b>Thăng hoa đạo cơ</b><div class="sm">${info.tier>=6?`Đã bước vào ${info.realm}. Sáu cơ chế được cường hóa thêm ${asc} bậc thăng hoa; mỗi đại cảnh giới về sau tiếp tục tăng hiệu lực.`:'Mở từ Hợp Thể. Các đại cảnh giới sau Đăng Thiên không tạo thêm cơ chế thứ bảy, mà tăng sức mạnh và độ tinh luyện của sáu cơ chế cốt lõi.'}</div>`;
    card.append(list,after);nodes.push(card);
  });
  nodes.push(P_('p',`Độ khó hiện tại · Tuần ${S.week}: HP quái ×${growth.hp.toFixed(2)} · Công ×${growth.atk.toFixed(2)} · Thủ ×${growth.def.toFixed(2)}. Tu vi là nền tảng dài hạn để đối đầu với các đàn yêu thú ngày càng mạnh.`,'sm'));
  openPanel('LỤC ĐẠO TU VI · CĂN CƠ & CƠ CHẾ',nodes,[{l:'Đóng',f:closePanel}]);
}

function syncBattleBag(){
  const b=$('battlebag');if(!b)return;
  const pending=!!(C&&!C.over&&C.cur&&(typeof C.res==='function'||typeof C.tres==='function'));
  b.disabled=!pending||!!S?.open;
  b.title=pending?'Mở túi đồ · Trận chiến tạm dừng, không tiêu hao lượt':'Chỉ mở túi đồ trong lượt chọn hành động của tu sĩ';
}
function bag(){
  if(typeof window.__hhlReconcileUI==='function')window.__hhlReconcileUI();
  if(!S)return;
  if(C&&!(C.cur&&(typeof C.res==='function'||typeof C.tres==='function')))return;
  if(S.open&&(C||S.v9?.pending||document.getElementById('hhl-talk-overlay')))return;
  invPanel();
}
const PREF={'Hàn Phong':['atk','atkPct','crit','critDmg','lifesteal','spd'],'Tạ Vân Chi':['spd','spdPct','energy','hpPct','defPct'],'Liễu Nguyệt':['spd','spdPct','energy','hp','hpPct'],'Thạch Cương':['def','defPct','hp','hpPct','guard','thorns'],'Diệm Linh':['atk','atkPct','crit','critDmg','energy','spdPct']};
const TAG={atk:'Công',def:'Thủ',hp:'Máu',spd:'Tốc độ',atkPct:'Công %',defPct:'Thủ %',hpPct:'Máu %',spdPct:'Tốc %',crit:'Chí mạng',critDmg:'Sát thương chí mạng',lifesteal:'Hút máu',energy:'Năng lượng',guard:'Giảm đòn',thorns:'Phản đòn',atkFlat:'Công căn bản',defFlat:'Thủ căn bản',hpFlat:'Máu căn bản',spdFlat:'Tốc độ căn bản'};
const AFD={atkPct:'tăng công theo phần trăm chỉ số hiện tại.',defPct:'tăng phòng ngự theo phần trăm chỉ số hiện tại.',hpPct:'tăng sinh lực tối đa theo phần trăm.',spdPct:'tăng tốc độ hành động theo phần trăm.',lifesteal:'hồi lại một phần sát thương đã gây ra.',crit:'tăng cơ hội đánh chí mạng.',critDmg:'tăng lượng sát thương của đòn chí mạng.',thorns:'phản lại một phần sát thương khi bị đánh.',energy:'hồi thêm năng lượng mỗi lượt.',guard:'giảm sát thương nhận vào.',atkFlat:'cộng trực tiếp Công căn bản.',defFlat:'cộng trực tiếp Phòng ngự căn bản.',hpFlat:'cộng trực tiếp Sinh lực tối đa.',spdFlat:'cộng trực tiếp Tốc độ.'};
let filt='all',selI=null,mergeMainId=null,mergeSubId=null;
const ICN={};
const tagsOf=it=>[...Object.keys(ist(it)),...ensureSubs(it).map(x=>x.k)];
const fitOf=(h,it)=>{const t=tagsOf(it);return(PREF[h.n]||[]).filter(k=>t.includes(k));};
function calcStats(h,eq){
  const core=growthStats(h.base,h.lv);let{atk,def,spd,hp}=core;
  const pct={atkPct:0,defPct:0,hpPct:0,spdPct:0};
  const flat={atkFlat:0,defFlat:0,hpFlat:0,spdFlat:0};
  for(const it of Object.values(eq||{}))if(it){
    const m=ist(it);atk+=m.atk||0;def+=m.def||0;spd+=m.spd||0;hp+=m.hp||0;
    for(const sub of ensureSubs(it)){const v=subLevelValue(sub);if(sub.k in pct)pct[sub.k]+=v;else if(sub.k in flat)flat[sub.k]+=v;}
  }
  for(const id of GEAR_SET_IDS)if(gearSetCount(eq,id)>=2){
    for(const [key,v] of Object.entries(GEAR_SETS[id].two)){if(key in pct)pct[key]+=v;else if(key in flat)flat[key]+=v;}
  }
  atk=Math.round((atk+flat.atkFlat)*(1+pct.atkPct));
  def=Math.round((def+flat.defFlat)*(1+pct.defPct));
  hp=Math.round((hp+flat.hpFlat)*(1+pct.hpPct));
  spd=Math.round((spd+flat.spdFlat)*(1+pct.spdPct));
  return{atk,def,spd,hp};
}
function gearSetSummary(h,eq=h.eq){
  const host=P_('div',undefined,'gear-set-list');
  const owned=GEAR_SET_IDS.map(id=>({id,count:gearSetCount(eq,id)})).filter(x=>x.count>0);
  if(!owned.length){host.appendChild(P_('p','Chưa có mảnh bộ nào được trang bị. Ghép đủ 2 món để mở thuộc tính bộ, đủ 3 món để mở cơ chế riêng.','sm'));return host;}
  owned.forEach(({id,count})=>{
    const set=GEAR_SETS[id],active=count>=2,complete=count>=3;
    const card=P_('section',undefined,'gear-set-card'+(active?' active':''));
    card.innerHTML=`<div class="gear-set-head"><b>${set.name} · ${count}/3</b><span class="gear-set-state">${complete?'BỘ 3 KÍCH HOẠT':active?'BỘ 2 KÍCH HOẠT':'ĐANG THU THẬP'}</span></div><div class="sm">Bộ 2: ${set.twoText}</div><div class="sm">Bộ 3: ${set.threeText}</div>`;
    host.appendChild(card);
  });
  return host;
}
function gearSetDetail(it,h){
  const id=ensureGearSet(it),set=GEAR_SETS[id],proposed={...h.eq,[it.s]:it},count=gearSetCount(proposed,id);
  const card=P_('section',undefined,'gear-set-card'+(count>=2?' active':''));
  card.innerHTML=`<div class="gear-set-head"><b>✦ ${set.name}</b><span class="gear-set-state">${count}/3 món · ${set.owner}</span></div><div class="sm">Bộ 2 · ${count>=2?'ĐÃ KÍCH HOẠT':'CHƯA KÍCH HOẠT'}: ${set.twoText}</div><div class="sm">Bộ 3 · ${count>=3?'ĐÃ KÍCH HOẠT':'CẦN ĐỦ 3 MÓN'}: ${set.threeText}</div>`;
  return card;
}
function gearSetCodexPanel(h){
  const nodes=[P_('p',`Thư viện có 8 bộ. Quái trong cùng một tuần ưu tiên rơi bộ tương ứng với tuần đó; thủ lĩnh bảo đảm ít nhất hai ô khác nhau.`,'sm')];
  GEAR_SET_IDS.forEach(id=>{
    const set=GEAR_SETS[id],equipped=gearSetCount(h.eq,id),bagCount=S.inv.filter(it=>ensureGearSet(it)===id).length;
    const card=P_('section',undefined,'gear-set-card'+(equipped>=2?' active':''));
    card.innerHTML=`<div class="gear-set-head"><b>${set.name}</b><span class="gear-set-state">${equipped}/3 ĐANG MẶC</span></div><div class="sm">Dành riêng theo chủ đề: ${set.owner} · Trong túi: ${bagCount} món</div><div class="sm">Bộ 2: ${set.twoText}</div><div class="sm">Bộ 3: ${set.threeText}</div>`;
    nodes.push(card);
  });
  openPanel('THƯ VIỆN 8 BỘ TRANG BỊ',nodes,[{l:'Quay lại túi đồ',f:invPanel}]);
}
function equipTo(h,it){const own=S.party.find(x=>Object.values(x.eq).includes(it));if(own){own.eq[it.s]=null;recalc(own);}else S.inv=S.inv.filter(x=>x!==it);const old=h.eq[it.s];if(old)S.inv.push(old);h.eq[it.s]=it;recalc(h);msg(`${h.n} mặc ${itName(it)}.`);}
function itemIcon(it){
  const key=it.s+it.r+ensureSubs(it).map(x=>x.k+x.lv).join('_')+it.n;
  if(ICN[key])return ICN[key];
  const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d');g.scale(2.4,2.4);
  const bg=g.createRadialGradient(20,16,2,20,20,19);bg.addColorStop(0,'#4d3c28');bg.addColorStop(1,'#140e09');
  g.fillStyle=bg;g.beginPath();g.arc(20,20,18,0,7);g.fill();
  g.strokeStyle=RAR[it.r].c;g.lineWidth=2;g.beginPath();g.arc(20,20,17,0,7);g.stroke();
  const i=BASE[it.s].indexOf(it.n),m=RAR[it.r].c;
  if(it.s==='w'){
    if(i===2){sLine(g,[20,35,20,9],'#7a5230',2.4);sDot(g,20,8,4,m);sDot(g,20,8,1.6,'#fff6d0');}
    else if(i===3){g.strokeStyle='#8a6a40';g.lineWidth=2.4;g.beginPath();g.arc(16,20,13,-1.2,1.2);g.stroke();sLine(g,[16+Math.cos(-1.2)*13,20+Math.sin(-1.2)*13,16+Math.cos(1.2)*13,20+Math.sin(1.2)*13],'#e8e0cc',0.8);}
    else if(i===1){g.strokeStyle='#d8dee4';g.lineWidth=4;g.beginPath();g.moveTo(10,30);g.quadraticCurveTo(18,8,32,9);g.stroke();sLine(g,[10,30,8,34],'#3a2418',3);}
    else{sPoly(g,[11,31,28,8,30,10,13,33],'#d8dee4',1.1);sPoly(g,[10,30,15,28,14,33,9,34],'#8a6a2c',1);}
  }else if(it.s==='a'){
    if(i===1){sPoly(g,[11,13,20,9,29,13,27,33,13,33],'#7d6b52');sLine(g,[14,20,26,20],'#4a3e2e',1.2);sLine(g,[14,26,26,26],'#4a3e2e',1.2);}
    else if(i===0){sPoly(g,[13,10,27,10,31,34,9,34],'#2f6b5e');sPoly(g,[16,10,24,10,21,20],'#e8e0cc');sLine(g,[10,30,30,30],'#c9a45c',1.6);}
    else{sPoly(g,[12,10,28,10,27,34,13,34],'#dfe9ef');sLine(g,[12,22,28,22],'#4a86c5',2);}
  }else{
    if(i===0){sLine(g,[14,8,20,14],'#c9a45c',1);sEll(g,20,24,8,10,'#5fb88a');sDot(g,20,22,2.4,'#b8f0d0');}
    else if(i===1){sPoly(g,[12,22,28,22,31,31,9,31],'#c9a45c');sDot(g,20,33,2,'#8a6a2c');sLine(g,[20,12,20,22],'#8a6a2c',1.4);}
    else{sPoly(g,[13,8,27,8,27,33,13,33],'#f1e6c8');sDot(g,20,22,3.5,'#c94a2c');sLine(g,[16,14,24,14],'#2a1a10',1);}
  }
  if(ensureSubs(it).length)sDot(g,30,10,2.6,m);
  ICN[key]=cv.toDataURL();return ICN[key];
}
function mergeEquipment(){
  const main=S.inv.find(x=>x.id===mergeMainId),sub=S.inv.find(x=>x.id===mergeSubId);
  if(!main||!sub){msg('Hãy chọn đủ món chủ và món phụ.');return;}
  if(main===sub){msg('Món chủ và món phụ phải là hai trang bị khác nhau.');return;}
  if(main.s!==sub.s||main.r!==sub.r){msg('Hai món phải cùng loại và cùng phẩm chất mới có thể hợp luyện.');return;}
  if(main.r>=4){msg('Trang bị đã đạt phẩm chất Thần, không thể hợp luyện thêm.');return;}
  const cost=24*(main.r+1),mat=1+main.r;
  if(S.gold<cost||S.mats<mat){msg(`Hợp luyện cần ${cost} linh thạch và ${mat} vật liệu.`);return;}
  S.gold-=cost;S.mats-=mat;
  const before=RAR[main.r].n;ensureSubs(main);ensureSubs(sub);
  // Món chủ là nguồn dữ liệu duy nhất: giữ nguyên toàn bộ dòng phụ và bậc của chúng.
  // Phẩm chất mới mở thêm số dòng phụ tương ứng, không sao chép chỉ số từ món phụ.
  main.r++;
  const target=Math.min(4,main.r); // Phàm 0 dòng; Linh 1; Huyền 2; Bảo 3; Thần 4
  while(main.subs.length<target){const pool=(SUB_POOL[main.s]||SUB_POOL.f).filter(k=>!main.subs.some(x=>x.k===k));if(!pool.length)break;main.subs.push({k:pool[rnd(pool.length)],lv:1});}
  S.inv=S.inv.filter(x=>x!==sub);
  S.party.forEach(h=>recalc(h));
  mergeMainId=null;mergeSubId=null;selI=main;
  msg(`Hợp luyện thành công: ${before} → ${RAR[main.r].n}. Món chủ giữ nguyên ${main.subs.length} dòng phụ; món phụ đã tiêu hao.`);
  sfx('win');invPanel();
}
function characterCritStatsMarkup(h){
  // Công thức gốc: chí mạng lấy từ dòng phụ trang bị; sát thương chí mạng cơ bản là 150%.
  var chance=Math.max(0,affv(h,"crit")),damage=1.5+affv(h,"critDmg"),note="";
  if(h&&h.n==="Hàn Phong"){
    var info=cultInfo(h.lv),state=initCult(h);
    if(state.swordAwakened){
      var stacks=Math.max(0,state.swordStacks||0),highTier=info.tier>=4;
      chance+=(highTier?0.25:0.15)*stacks;
      var overflow=highTier?Math.max(0,chance*100-100):0;
      damage+=(highTier?0.70:0.50)*stacks;
      if(highTier)damage+=overflow*0.05;
      if(overflow>0)note='<small class="cult-crit-note">Phần tỷ lệ vượt 100% được chuyển thành sát thương chí mạng.</small>';
    }
  }
  return '<div class="cult-crit-grid"><div class="cult-crit-stat"><span>TỶ LỆ CHÍ MẠNG</span><b>'+ (chance*100).toFixed(1)+'%</b></div><div class="cult-crit-stat"><span>SÁT THƯƠNG CHÍ MẠNG</span><b>'+ (damage*100).toFixed(0)+'%</b></div></div>'+note;
}
function openCharacterDetails(h){
  const info=cultInfo(h.lv),nodes=[];
  nodes.push(P_('p',`${h.n} · ${h.r} · ${h.path||'Đạo nghiệp chưa định'}`,'sm'));
  const stat=calcStats(h,h.eq);
  const statCard=P_('div',undefined,'cult-char-card');statCard.innerHTML=`<b>${info.label}</b><br>Công ${stat.atk} · Thủ ${stat.def} · Máu ${h.cur}/${stat.hp} · Tốc ${stat.spd}<br>Linh thức ${h.xp}/${need(h.lv)} · ${info.phase}`+characterCritStatsMarkup(h);nodes.push(statCard);
  nodes.push(P_('p',`Sở trường: ${h.r==='Kiếm Tu'?'tập trung mục tiêu, tích Kiếm Ý và tự động khai kiếm trận.':h.r==='Pháp Tu'?'dùng kỹ năng nguyên tố đánh toàn bộ địch, tích Pháp Ấn và kích nổ chuỗi diện rộng.':h.r==='Thể Tu'?'tích Khí Huyết, đỡ đòn, phản chấn và phá chiêu.':h.r==='Trận Tu'?'buff toàn đội, tăng sát thương và tốc độ, tích Trận Văn để tạo đợt cộng hưởng; tuyệt kỹ cho phép chọn đồng đội nhận lượt.':'chọn đồng đội hồi phục, đẩy lượt và duy trì Phúc Ấn toàn đội.'}`,'sm'));
  const live=P_('section',undefined,'cult-milestone unlocked');
  const cs=initCult(h);
  const liveText=h.r==='Kiếm Tu'?`Kiếm Ý hiện tại: ${cs.swordStacks||0} tầng · ${cs.swordAwakened?'ĐANG THỨC TỈNH':'ĐANG TỤ Ý'}. Mỗi lần gây sát thương tích tầng; chí mạng nối thêm đòn, và khi đủ ba tầng sẽ rút kiếm thức tỉnh. Từ Nguyên Anh không còn giới hạn số tầng.`:
    h.r==='Pháp Tu'?`Pháp Ấn cao nhất: ${Math.max(0,...(C?.foes||[]).map(f=>f.fireMark||0))}/3. Kỹ năng Hỏa Vân Bát Hoang đánh toàn bộ địch và tích ấn; tuyệt kỹ kích nổ toàn bộ ấn còn lại.`:
    h.r==='Thể Tu'?`Khí Huyết: ${cs.bloodStacks||0}/6 · Nhịp tích Linh Thuẫn: ${(cs.hitsTaken||0)%3}/3 · Linh Thuẫn: ${Math.round(cs.shield||0)}. Đỡ đúng đòn tụ lực để phản chấn.`:
    h.r==='Trận Tu'?`Trận Văn: ${cs.formationMarks||0}/3. Dùng Cửu Cung Trận để buff toàn đội; đủ 3 tầng kích hoạt Trận Văn Cộng Minh (đòn phụ toàn sân). Tuyệt kỹ cho chọn một đồng đội để đẩy lượt.`:
    `Thanh Tâm Chú: khi dùng kỹ năng hồi máu đơn mục tiêu, chạm vào đồng đội muốn ưu tiên; người đó được đẩy 100% lên lượt kế tiếp. ${C?.teamBuff?`Phúc Ấn còn ${C.teamBuff.turns} lượt.`:'Chưa có Phúc Ấn đang hoạt động.'}`;
  live.innerHTML=`<div class="cult-ms-top"><b>◎ TRẠNG THÁI CƠ CHẾ ĐANG VẬN HÀNH</b><span class="cult-ms-state">${info.tier>=0?'THEO DÕI':'CHƯA MỞ'}</span></div><div class="sm">${liveText}</div>`;
  nodes.push(live);
  nodes.push(P_('p','Sáu cơ chế phụ dưới đây là các mốc có điều kiện kích hoạt thật trong chiến đấu; chúng được mở lần lượt theo đại cảnh giới, không phải sáu dòng chỉ số cộng thụ động.','sm'));
  CULT_MILESTONES.forEach((m,i)=>{
    const unlocked=info.tier>=i,desc=m.roles[h.r]||m.roles['Mặc định'];
    const card=P_('section',undefined,'cult-milestone'+(unlocked?' unlocked':''));
    card.innerHTML=`<div class="cult-ms-top"><b>${i+1}. ${m.realm} · ${m.theme[h.r]||m.theme['Mặc định']}</b><span class="cult-ms-state">${unlocked?'ĐÃ KHAI NGỘ':'CHƯA MỞ'}</span></div><div class="sm">${desc}</div>`;
    nodes.push(card);
  });
  nodes.push(P_('p',`Cơ chế đang vận hành: ${CULT_MILESTONES.slice(0,info.tier+1).map(m=>m.theme[h.r]||m.theme['Mặc định']).join(' · ')||'Chưa khai mở đại cảnh giới đầu tiên.'}`,'sm'));
  const kit=ROLE_KITS[h.r];
  if(kit){const main=P_('section',undefined,'cult-milestone unlocked');main.innerHTML=`<div class="cult-ms-top"><b>✦ CƠ CHẾ CHÍNH · ${kit.main}</b><span class="cult-ms-state">TRỤC SỨC MẠNH</span></div><div class="sm">${kit.core}</div>`;nodes.push(main);
    kit.subs.forEach((sub,i)=>{const unlocked=info.tier>=Math.min(5,i);const card=P_('section',undefined,'cult-milestone'+(unlocked?' unlocked':''));card.innerHTML=`<div class="cult-ms-top"><b>${i+1}. ${sub[0]}</b><span class="cult-ms-state">${unlocked?'ĐÃ KHAI MỞ':'CẦN '+CULT_MILESTONES[i].realm}</span></div><div class="sm">${sub[1]}</div>`;nodes.push(card);});}
  openPanel(`ĐẠO NGHIỆP · ${h.n}`,nodes,[{l:'Đóng',f:closePanel}]);
}
function invPanel(){
  const h=S.party[selH],cur=calcStats(h,h.eq),nodes=[];
  const tabs=P_('div','','htabs');
  S.party.forEach((x,i)=>{const b=BTN('',()=>{selH=i;selI=null;invPanel();});b.className='htab'+(i===selH?' sel':'');b.innerHTML=`<img src="${SPRU[x.spr]}" alt=""><span>${x.n}<small>${x.r} · ${cultShort(x)}</small></span>`;tabs.appendChild(b);});
  nodes.push(tabs,BTN(`📜 Xem chi tiết ${h.n} · ${cultShort(h)}`,()=>openCharacterDetails(h)),P_('p',`Tu vi ${cultLabel(h)} · Máu ${h.cur}/${cur.hp} · Công ${cur.atk} · Thủ ${cur.def} · Tốc ${cur.spd} · Tiến độ ${h.xp}/${need(h.lv)} linh thức`,'sm'));
  const slots=P_('div','','slots');
  for(const s of['w','a','f']){
    const it=h.eq[s],sl=P_('div','','slot'+(it&&it===selI?' on':''));
    sl.appendChild(P_('small',SLOT[s]));
    if(it){const im=new Image();im.src=itemIcon(it);const nm=P_('b',itName(it));nm.style.color=RAR[it.r].c;sl.append(im,nm);sl.onclick=()=>{selI=it;invPanel();};}
    else sl.appendChild(P_('span','Trống','sm'));
    slots.appendChild(sl);
  }
  nodes.push(slots,gearSetSummary(h));
  // V26.1: Đạo Tàng được quản lý trực tiếp trong Túi Đồ; tra cứu sâu mở tại Tàng Kinh Các.
  const daoTangSection = window.HHL_DAOTANG_UI?.renderInventorySection?.(h);
  if(daoTangSection)nodes.push(daoTangSection);
  const fb=P_('div','','fbar');
  for(const[k,l]of[['all','Tất cả'],['fit','Hợp '+h.n],['w','Vũ khí'],['a','Áo'],['f','Phụ kiện']]){const b=BTN(l,()=>{filt=k;invPanel();});if(filt===k)b.className='sel';fb.appendChild(b);}
  const list=S.inv.filter(it=>filt==='all'||(filt==='fit'?fitOf(h,it).length>0:it.s===filt)).sort((a,b)=>(fitOf(h,b).length-fitOf(h,a).length)||(b.r-a.r));
  const grid=P_('div','','igrid');
  if(!list.length)grid.appendChild(P_('p','Không có trang bị theo bộ lọc này.','sm'));
  for(const it of list){
    const t=P_('div','','itile'+(it===selI?' on':'')),im=new Image(),nm=P_('b',itName(it)),f=fitOf(h,it).length;
    im.src=itemIcon(it);nm.style.color=RAR[it.r].c;
    t.append(im,nm,P_('small',`${SLOT[it.s]} · ${GEAR_SETS[ensureGearSet(it)].name} · ${f?'Hợp '+h.n:'Không hợp'}`));
    t.onclick=()=>{selI=it;invPanel();};grid.appendChild(t);
  }
  nodes.push(P_('h3',`Túi đồ (${S.inv.length}/80)`),fb,grid);
  const tools=P_('div','','btns');
  tools.appendChild(BTN('📚 Thư viện 8 bộ trang bị',()=>gearSetCodexPanel(h)));
  tools.appendChild(BTN('⚒ Hợp luyện trang bị',()=>{mergeMainId=null;mergeSubId=null;mergePanel();}));
  nodes.push(tools);
  if(C)nodes.unshift(P_('p','Trận chiến tạm dừng trong lúc xem túi đồ. Bạn có thể dùng vật phẩm hỗ trợ. Mỗi lần sử dụng tiêu tốn lượt hiện tại.','sm'));
  const det=P_('div','','idet'),it=selI;
  if(!it)det.appendChild(P_('p','Chọn một trang bị để xem nó hợp với ai, tăng chỉ số bao nhiêu và có thể nâng cấp thế nào.','sm'));
  else{
    const own=S.party.find(x=>Object.values(x.eq).includes(it)),im=new Image(),nm=P_('h3',itName(it));
    im.src=itemIcon(it);im.className='bigicon';nm.style.color=RAR[it.r].c;
    det.append(im,nm,P_('p',`${SLOT[it.s]} · Phẩm ${RAR[it.r].n} · 2 dòng chính · ${ensureSubs(it).length}/4 dòng phụ${own?' · đang mặc trên '+own.n:''}`,'sm'),P_('p',statText(it),'sm'),gearSetDetail(it,h));
    if(ensureSubs(it).length){det.appendChild(P_('p',`DÒNG PHỤ (${ensureSubs(it).length}/4)`,'sm'));ensureSubs(it).forEach(sub=>det.appendChild(P_('p',`${affText({r:it.r,subs:[sub]})} · ${AFD[sub.k]||''}`,'sm')));}
    const m=fitOf(h,it);
    det.appendChild(P_('p',m.length?`Hợp với ${h.n} vì có: ${m.map(k=>TAG[k]).join(', ')}.`:`${h.n} không ưu tiên các chỉ số này, nhưng vẫn cộng sức mạnh.`,'sm'));
    const best=S.party.filter(x=>fitOf(x,it).length).sort((a,b)=>fitOf(b,it).length-fitOf(a,it).length).map(x=>x.n);
    det.appendChild(P_('p',best.length?`Nên dùng cho: ${best.join(', ')}.`:'Chưa hợp với ai trong đội.','sm'));
    const after=calcStats(h,{...h.eq,[it.s]:it}),keys={atk:'Công',def:'Thủ',spd:'Tốc',hp:'Máu'};
    const diff=Object.keys(keys).filter(k=>after[k]!==cur[k]).map(k=>`${keys[k]} ${cur[k]} → ${after[k]} (${after[k]>cur[k]?'+':''}${after[k]-cur[k]})`);
    det.appendChild(P_('p',diff.length?`Nếu mặc cho ${h.n}: ${diff.join(' · ')}`:`Mặc cho ${h.n} không đổi chỉ số.`,'sm'));
    const bt=P_('div','','btns');
    if(own===h)bt.appendChild(BTN('Tháo',()=>{unequip(h,it.s);invPanel();}));
    else bt.appendChild(BTN(own?`Chuyển sang ${h.n}`:`Mặc cho ${h.n}`,()=>{equipTo(h,it);invPanel();}));
    const c=36*(it.r+1),mm=2*(it.r+1);
    bt.appendChild(BTN(it.r>=4?'Đã đạt cấp Thần':`Nâng cấp: ${c} linh thạch + ${mm} vật liệu`,()=>{upgrade(it);invPanel();},it.r>=4));
    det.appendChild(bt);
  }
  const body=P_('div','','inv'),L=P_('div','','inv-l'),R=P_('div','','inv-r');
  L.append(...nodes);R.appendChild(det);body.append(L,R);
  openPanel('Túi đồ',[P_('p',S.log[0]||'','sm'),body],[{l:C?'Đóng · Tiếp tục lượt':'Đóng',f:closePanel}]);
}
function mergePanel(){
  const main=S.inv.find(x=>x.id===mergeMainId),sub=S.inv.find(x=>x.id===mergeSubId),nodes=[];
  nodes.push(P_('p','Chọn hai món cùng loại và cùng phẩm chất. Món chủ được giữ lại toàn bộ dòng phụ; món phụ bị tiêu hao. Hợp luyện tăng món chủ lên một bậc phẩm chất và chỉ bổ sung dòng phụ còn thiếu theo bậc mới.','sm'));
  nodes.push(P_('p',`Món chủ: ${main?itName(main)+' · '+ensureSubs(main).length+'/4 dòng phụ':'Chưa chọn'} | Món phụ: ${sub?itName(sub):'Chưa chọn'}`,'sm'));
  const grid=P_('div','','igrid');
  S.inv.filter(x=>x.r<4).forEach(it=>{
    const tile=P_('button',undefined,'itile');tile.type='button';
    tile.style.borderColor=it.id===mergeMainId?'#d6ad55':it.id===mergeSubId?'#7ab5d8':'';
    const im=new Image();im.src=itemIcon(it);const label=P_('b',itName(it));label.style.color=RAR[it.r].c;
    tile.append(im,label,P_('small',`${SLOT[it.s]} · ${RAR[it.r].n} · ${ensureSubs(it).length} dòng phụ`));
    tile.onclick=()=>{if(mergeMainId===null||mergeMainId===it.id){mergeMainId=it.id;if(mergeSubId===it.id)mergeSubId=null;}else if(mergeSubId===null||mergeSubId===it.id){mergeSubId=it.id;}else{mergeMainId=it.id;mergeSubId=null;}mergePanel();};
    grid.appendChild(tile);
  });
  nodes.push(grid);
  if(main&&sub){const valid=main!==sub&&main.s===sub.s&&main.r===sub.r&&main.r<4;nodes.push(P_('p',valid?`Hợp luyện: ${RAR[main.r].n} → ${RAR[main.r+1].n}. Chi phí ${24*(main.r+1)} linh thạch + ${1+main.r} vật liệu.`:'Không hợp lệ: cần hai món khác nhau, cùng loại và cùng phẩm chất.','sm'));}
  openPanel('HỢP LUYỆN · CHỌN CHỦ & PHỤ',nodes,[{l:'Đổi lựa chọn',f:()=>{mergeMainId=null;mergeSubId=null;mergePanel();}},{l:'Hợp luyện',f:mergeEquipment},{l:'Quay lại túi đồ',f:invPanel}]);
}
function invPanelOld(){
  const h=S.party[selH],nodes=[],row=P_('div','','hrow');
  S.party.forEach((x,i)=>{const b=BTN(x.n,()=>{selH=i;invPanel();});if(i===selH)b.className='sel';row.appendChild(b);});
  nodes.push(row,P_('p',`Linh thạch ${S.gold} · Vật liệu ${S.mats}`,'sm'),P_('p',`${h.n} · ${cultLabel(h)} · HP ${h.max} · ATK ${h.atk} · DEF ${h.def} · SPD ${h.spd}`,'sm'),P_('p',S.log[0]||'','sm'),P_('h3','Đang mặc'));
  for(const s of['w','a','f']){const it=h.eq[s];nodes.push(it?itemRow(it,h,true):P_('p',`${SLOT[s]}: trống`,'sm'));}
  nodes.push(P_('h3',`Túi đồ (${S.inv.length}/80)`));
  if(!S.inv.length)nodes.push(P_('p','Túi đồ trống.','sm'));
  S.inv.forEach(it=>nodes.push(itemRow(it,h,false)));
  openPanel('Túi đồ',nodes,[{l:'Đóng',f:closePanel}]);
}
function itemRow(it,h,eqd){
  const d=P_('div','','item'),t=P_('div',`${SLOT[it.s]}: ${itName(it)}`);
  t.style.color=RAR[it.r].c;t.style.fontWeight='600';
  const c=36*(it.r+1),m=2*(it.r+1),bar=P_('div','','btns');
  bar.append(BTN(eqd?'Tháo':`Mặc cho ${h.n}`,()=>{if(eqd)unequip(h,it.s);else equip(h,it);invPanel();}),
    BTN(it.r>=4?'Đã đạt cấp Thần':`Nâng cấp: ${c} linh thạch + ${m} vật liệu`,()=>{upgrade(it);invPanel();},it.r>=4));
  d.append(t,P_('div',`${GEAR_SETS[ensureGearSet(it)].name} · ${statText(it)}${ensureSubs(it).length?' · '+affText(it):''}`,'sm'),bar);
  return d;
}
function openMap(){
  if(!S||C||S.open)return;
  const cv=P_('canvas');cv.className='mf';cv.width=cv.height=Math.max(200,Math.min(innerWidth-60,460));
  openPanel(`Bản đồ · ${zoneAt(S.floor).name} · Tầng ${S.floor}`,[cv,P_('p','Vùng sáng là nơi bạn đã đi qua. Ô vàng là bạn, chấm đỏ là thủ lĩnh. Lối xoáy dẫn sang tầng tiếp theo; mỗi 7 tầng sẽ mở ra một khu vực mới.','sm')],[{l:'Đóng',f:closePanel}]);
  drawFull(cv);
}
function drawFull(cv){
  const g=cv.getContext('2d'),W=cv.width,cs=W/COLS,P=zoneAt(S.floor).pal;
  g.fillStyle='#050403';g.fillRect(0,0,W,W);
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
    if(!S.seen[y][x])continue;
    g.fillStyle=S.g[y][x]?P.a:P.w;g.fillRect(x*cs,y*cs,cs+0.5,cs+0.5);
    const k=S.marks[y][x];
    if(k){g.fillStyle=MC[k];g.fillRect(x*cs+cs*0.25,y*cs+cs*0.25,cs*0.5,cs*0.5);}
  }
  for(const m of S.mons)if(m.boss&&S.seen[m.y][m.x]){g.fillStyle='#ff4a3d';g.beginPath();g.arc((m.x+0.5)*cs,(m.y+0.5)*cs,cs*0.4,0,7);g.fill();}
  g.fillStyle='#ffe38a';g.beginPath();g.arc((S.p.x+0.5)*cs,(S.p.y+0.5)*cs,cs*0.45,0,7);g.fill();
}

function restorePartyLane(){
  const wrap=$('battle').parentElement;
  if($('party').parentElement!==wrap)wrap.insertBefore($('party'),$('map-area'));
}
function spawnPackFoe(template){
  const growth=weekGrowth(S.week||1),local=floorInWeek(S.floor),localScale=1+0.07*(local-1);
  return {...template,hp:Math.round(template.hp*growth.hp*localScale*1.58),atk:Math.round(template.atk*growth.atk*localScale*1.30),def:Math.round(template.def*growth.def*1.42),spd:Math.round(template.spd+Math.max(0,(S.week||1)-1)*3.4+(local-1)*1.6),boss:false,regionBoss:false,packSpawn:true};
}
function startBattle(m){
  const desired=v11PackSize(m); // V6.1: mỗi giao chiến có 4–5 đối thủ; Boss cũng có hộ vệ.
  const candidates=S.mons.filter(o=>o!==m&&!o.boss).sort((a,b)=>(Math.abs(a.x-m.x)+Math.abs(a.y-m.y))-(Math.abs(b.x-m.x)+Math.abs(b.y-m.y)));
  const grp=[m,...candidates.slice(0,desired-1)];
  const zone=zoneAt(S.floor);
  while(grp.length<desired){const t=zone.foes[rnd(zone.foes.length)];grp.push(spawnPackFoe(t));}
  S.mons=S.mons.filter(o=>!grp.includes(o));
  const battleMods=[
    {id:'bloodMoon',n:'Huyết Nguyệt',d:'Yêu thú hút lại một phần sinh lực khi tấn công; phần thưởng linh thạch tăng.'},
    {id:'spiritTide',n:'Linh Triều Dâng',d:'Mỗi vòng, đội hình nhận thêm Linh lực; cứ hai vòng hồi thêm Điểm Đạo Thuật.'},
    {id:'ancientArray',n:'Cổ Trận Hộ Vực',d:'Mỗi ba vòng, yêu thú còn sống được Cổ Trận cấp một lớp linh thuẫn.'}
  ];
  const mod=Math.random()<.44?battleMods[rnd(battleMods.length)]:null;
  const diff=activeDifficulty();
  const foeStates=grp.map(o=>{
    const baseTough=(o.boss?4:3)+(diff.toughBonus||0);
    const f={...o,hero:false,max:o.hp,tough:baseTough,maxT:baseTough,stun:false,aura:null,burn:0,vuln:0,weak:0,phase:1,primed:false,intent:null,intentTarget:null,rewarded:false,ward:0,doctrine:'',raged:false};
    if(!f.boss){const roll=Math.random();f.doctrine=roll<.22?'shaman':roll<.42?'guardian':roll<.60?'assassin':roll<.78?'berserker':'';}
    return f;
  });
  const nonBoss=foeStates.filter(f=>!f.boss);
  if(nonBoss.length>=3&&!nonBoss.some(f=>f.doctrine==='shaman'))nonBoss[rnd(nonBoss.length)].doctrine='shaman';
  const forceElite=nonBoss.length>0&&(S.floor||1)>=(diff.minEliteFloor||99);
  if(nonBoss.length&&(forceElite||Math.random()<v11EliteChance())){
    const elite=nonBoss[rnd(nonBoss.length)];elite.elite=true;elite.hp=Math.round(elite.hp*1.72);elite.max=elite.hp;elite.atk=Math.round(elite.atk*1.42);elite.def=Math.round(elite.def*1.28);elite.spd+=12;
    elite.trait=['blood','swift','ward','hardened'][rnd(4)];
    if(elite.trait==='swift')elite.spd+=12;
    if(elite.trait==='ward')elite.ward=Math.round(elite.max*.18);
  }
  C={foes:foeStates,sp:diff.startSp!=null?diff.startSp:5,tac:diff.startTac!=null?diff.startTac:2,dao:0,tacticUsed:false,mod,round:0,q:[],qi:0,cur:null,res:null,tres:null,tmode:false,over:false,inCombo:false,xp:Math.round(grp.reduce((sum,o)=>sum+(o.boss?(o.regionBoss?190:125):27),0)*(1+0.10*((S.week||1)-1)))};
  resetCultivationBattle();
  const battleZone=zoneAt(S.floor);$('battle').style.setProperty('--battle-sky',battleZone.battle[0]);$('battle').style.setProperty('--battle-mid',battleZone.battle[1]);$('battle').style.setProperty('--battle-ground',battleZone.battle[2]);$('battlefield').dataset.biome=battleZone.terrain;
  $('battle-zone').textContent=battleZone.name.toUpperCase();$('battle-round-label').textContent=`${diff.badge} · ${grp.length} ĐỐI THỦ · TUẦN ${S.week||1}`;$('battle-mod').hidden=!mod;$('battle-mod').textContent=mod?`DỊ BIẾN · ${mod.n}: ${mod.d}`:'';
  $('arena-allies').appendChild($('party'));
  $('foes').classList.toggle('pack',grp.length>=4);
  $('foes').replaceChildren(...C.foes.map(f=>{const d=card(f,false);if(f.boss)d.classList.add('boss');d.onclick=()=>doTgt(f);return d;}));
  $('map-area').hidden=true;$('battle').hidden=false;$('tbar').hidden=false;
  sfx('alert');flash();banner(m.regionBoss?'TRÙM KHU VỰC!':m.boss?'THỦ LĨNH CANH TẦNG!':`ĐÀN YÊU THÚ · ${grp.length} ĐỐI THỦ`);
  msg(m.regionBoss?`${m.n} cùng ${grp.length-1} yêu thú hộ vệ xuất hiện!`:m.boss?`${m.n} triệu tập ${grp.length-1} yêu thú hộ vệ!`:`${grp.map(f=>f.n).join(', ')} vây công!`);
  if(diff.id==='hell')msg('💀 Vô Gian Luyện Ngục: đầu trận chỉ có 3 SP / 1 Đạo Lệnh, Tự đánh bị khóa. Hãy đọc ý định địch & Hộ Thể/Phá Thế thật chuẩn!');
  if(mod)msg(`Dị biến bí cảnh: ${mod.n}. ${mod.d}`);
  const elite=foeStates.find(f=>f.elite);if(elite)msg(`${elite.n} hóa thành Yêu Tướng · ${({blood:'Huyết Nộ: hút sinh lực',swift:'Ảnh Bộ: tốc độ cực cao',ward:'Linh Thuẫn: có khiên mở màn',hardened:'Cổ Giáp: giảm sát thương khi máu cao'})[elite.trait]}.`);
  paint();run();
}
async function run(){
  await sleep(650);
  while(C&&!C.over){
    C.round++;C.tacticUsed=false;
    onCultRoundStart();
    const diff=activeDifficulty();
    const hasBoss=C.foes.some(f=>f.boss&&alive(f));
    const enrageAt=hasBoss?(diff.bossEnrageRound||0):(diff.enrageRound||0);
    if(enrageAt>0&&C.round>=enrageAt){
      C.foes.filter(alive).forEach(f=>{f.atk=Math.round(f.atk*1.12);f.spd=(f.spd||0)+5;});
      banner('💀 SÁT KHÍ LUYỆN NGỤC · YÊU THÚ CUỒNG NỘ');
      msg(`💀 Vòng ${C.round}: Sát Khí Luyện Ngục dâng trào — toàn bộ yêu thú tăng +12% Công & +5 Tốc! Hãy kết liễu nhanh!`);
      sfx('alert');
    }
    if(C.mod?.id==='ancientArray'&&C.round>1&&C.round%3===0){C.foes.filter(alive).forEach(f=>{const w=Math.round(f.max*.045);f.ward=(f.ward||0)+w;});msg('Cổ Trận Hộ Vực vận chuyển, yêu thú còn sống nhận linh thuẫn.');banner('CỔ TRẬN · LINH THUẪN');}
    planIntents();
    C.q=orderUnits();C.qi=0;C.q.forEach(u=>u._advanceRound=-1);
    renderTurns();paint();
    for(let i=0;i<C.q.length;i++){
      if(!C||C.over)return;
      C.qi=i;const u=C.q[i];
      if(!alive(u))continue;
      try{
        if(u.hero)await heroTurn(u);else await foeTurn(u);
      }catch(err){
        console.error('Lỗi trong lượt chiến đấu, tự động khôi phục:',err);
        if(C){C.cur=null;C.res=null;C.tres=null;C.tmode=false;C.hres=null;C.htmode=false;C.pendingActName=null;}
      }
      if(!C||C.over)return;
      const r=result();
      if(r){await end(r);return;}
      C.qi=i+1;renderTurns();
    }
    if(!C||C.over)return;
    const endRoundRes=result();
    if(endRoundRes){await end(endRoundRes);return;}
    S.party.forEach(h=>{if(h.taunt)h.taunt--;});
    if(C.teamBuff){C.teamBuff.turns--;if(C.teamBuff.turns<=0)C.teamBuff=null;}
    S.party.forEach(h=>{if(h.cult&&h.cult.tempSpdTurns>0){h.cult.tempSpdTurns--;if(h.cult.tempSpdTurns<=0)h.cult.tempSpd=0;}});
    C.tac=Math.min(3,(C.tac||0)+1);
    if(C.mod?.id==='spiritTide'){S.party.filter(h=>h.cur>0).forEach(h=>h.en=Math.min(100,h.en+12));if(C.round%2===0)C.sp=Math.min(5,C.sp+1);msg('Linh Triều dâng: toàn đội nhận thêm 12 Linh lực.');}
    C.foes.forEach(f=>{if(f.vuln>0&&f.hp>0)f.vuln--;});
    S.party.forEach(h=>{if(h.guardTurns>0)h.guardTurns=0;});
  }
}
function openTacticalMenu(){
  if(!C||!C.res||C.over||S.open||C.tacticUsed||C.tac<1)return;
  const nodes=[P_('p',`Điểm Chiến Thuật: ${C.tac}/3 · Mỗi vòng chỉ dùng một Đạo Lệnh. Đạo Lệnh không tiêu hao lượt của nhân vật.`,'sm')];
  const options=[
    {id:'focus',n:'Dồn Hỏa Lực',cost:1,d:'Chọn một yêu thú. Mục tiêu lộ sơ hở, nhận thêm 25% sát thương trong 2 lượt.'},
    {id:'guard',n:'Hộ Tâm Trận',cost:1,d:'Toàn đội nhận khiên bằng 7% Máu tối đa và giảm 18% sát thương trong 2 lượt.'},
    {id:'break',n:'Phá Trận Đoạt Thế',cost:2,d:'Chọn một địch. Phá tụ lực nếu đang vận chiêu; nếu không, giảm 2 điểm phá thế và làm suy yếu.'}
  ];
  options.forEach(o=>{const el=P_('div',undefined,'tactic-item');el.innerHTML=`<b>${o.n} · ${o.cost} Điểm Lệnh</b><div class="sm">${o.d}</div>`;nodes.push(el);});
  const btns=[
    {l:'Dồn Hỏa Lực · 1',f:()=>openTacticTargets('focus'),d:C.tac<1},
    {l:'Hộ Tâm Trận · 1',f:()=>useTactic('guard'),d:C.tac<1},
    {l:'Phá Trận Đoạt Thế · 2',f:()=>openTacticTargets('break'),d:C.tac<2},
    {l:'Quay lại lượt chiến đấu',f:closePanel}
  ];
  openPanel('ĐẠO LỆNH · CHIẾN THUẬT',[...nodes],btns);
}
function openTacticTargets(kind){
  if(!C||!S)return;
  const nodes=[P_('p',kind==='focus'?'Chọn mục tiêu cần cả đội tập trung hỏa lực.':'Chọn yêu thú cần phá thế và làm suy yếu.','sm')];
  const targets=C.foes.filter(alive);
  const btns=targets.map(f=>({l:`${f.elite?'✦ ':''}${f.n} · ${Math.round(f.hp/f.max*100)}% HP${f.primed?' · ĐANG TỤ LỰC':''}`,f:()=>useTactic(kind,f)}));
  btns.push({l:'Quay lại',f:openTacticalMenu});
  openPanel(kind==='focus'?'DỒN HỎA LỰC · CHỌN MỤC TIÊU':'PHÁ TRẬN · CHỌN MỤC TIÊU',nodes,btns);
}
function useTactic(kind,target=null){
  if(!C||!C.res||C.tacticUsed)return;
  const cost=kind==='break'?2:1;if(C.tac<cost)return;
  C.tac-=cost;C.tacticUsed=true;
  if(kind==='guard'){
    S.party.filter(h=>h.cur>0).forEach(h=>{const sh=Math.round(h.max*.07);initCult(h).shield+=sh;});
    if(!C.teamBuff)C.teamBuff={turns:2,damage:0,guard:.18,spd:0};else{C.teamBuff.turns=Math.max(C.teamBuff.turns,2);C.teamBuff.guard=Math.max(C.teamBuff.guard||0,.18);}
    banner('HỘ TÂM TRẬN · TOÀN ĐỘI KẾT GIỚI');msg('Đạo Lệnh Hộ Tâm Trận: toàn đội nhận Linh Thuẫn và giảm 18% sát thương trong 2 lượt.');gainDao(5,'kết giới');
  }else if(target&&alive(target)&&kind==='focus'){
    target.vuln=Math.max(target.vuln||0,2);banner('DỒN HỎA LỰC · KHAI KHUYẾT');msg(`${target.n} bị đánh dấu sơ hở: toàn đội gây thêm sát thương trong 2 lượt.`);gainDao(4,'đánh dấu');
  }else if(target&&alive(target)&&kind==='break'){
    if(target.primed||target.intent==='charge'){target.primed=false;target.intent='staggered';target.stun=true;msg(`Phá Trận Đoạt Thế cắt đứt thần thông của ${target.n}!`);}
    else{target.tough=Math.max(0,target.tough-2);if(target.tough===0){target.stun=true;target.tough=target.maxT;}msg(`Phá Trận Đoạt Thế đánh vỡ ${Math.min(2,target.maxT)} tầng thế của ${target.n}.`);}
    target.weak=Math.max(target.weak||0,2);gainDao(8,'phá trận');banner('PHÁ TRẬN ĐOẠT THẾ');
  }
  closePanel();paint();
}
async function resolveCombo(caster){
  if(!C||C.dao<100)return;
  C.dao=0;C.inCombo=true;banner('LỤC ĐẠO HỢP KÍCH');flash();shake();sfx('ult');
  msg(`${caster.n} dẫn động Đạo Ý, các đồng đội hợp lực xuất chiêu!`);
  const team=S.party.filter(h=>h.cur>0),targets=C.foes.filter(alive);
  await cutIn(SPRU[caster.spr],caster.n,'LỤC ĐẠO HỢP KÍCH',EL[caster.el]||'#d8b35a',950,targets[0]||null,'ult');
  for(const ally of team){
    const aliveTargets=C.foes.filter(alive);if(!aliveTargets.length)break;
    ally._cultAction='aoe';ally._cultSkill='combo';ally._cultEnemyCount=aliveTargets.length;
    await strikeAll('h',S.party.indexOf(ally),'f',aliveTargets.map(f=>C.foes.indexOf(f)),EL[ally.el]||'#e0b35a','Hợp Kích');
    for(const f of aliveTargets){if(!alive(f))continue;hitFoe(f,ally,.24);}
    if(ally.r==='Pháp Tu')afterCultArea(ally,aliveTargets);
    ally._cultAction=null;ally._cultSkill=null;await sleep(110);
  }
  C.inCombo=false;S.party.filter(h=>h.cur>0).forEach(h=>h.en=Math.min(100,h.en+8));
  msg('Lục Đạo Hợp Kích hoàn tất. Toàn đội nhận thêm 8 Linh lực.');paint();
}

function setTeamFormationBuff({turns=2,damage=.16,guard=.08,spd=10}={}){
  if(!C)return;
  if(!C.teamBuff)C.teamBuff={turns,damage,guard,spd};
  else{
    C.teamBuff.turns=Math.max(C.teamBuff.turns||0,turns);
    C.teamBuff.damage=Math.min(.42,Math.max(C.teamBuff.damage||0,damage));
    C.teamBuff.guard=Math.min(.30,Math.max(C.teamBuff.guard||0,guard));
    C.teamBuff.spd=Math.max(C.teamBuff.spd||0,spd);
  }
}
async function formationResonance(caster,asc=0){
  if(!C)return;
  const targets=C.foes.filter(alive);if(!targets.length)return;
  C.inCombo=true;banner('TRẬN VĂN CỘNG MINH · CỬU CUNG HỢP KÍCH');flash();
  const allies=S.party.filter(h=>h.cur>0);
  for(const ally of allies){
    const live=C.foes.filter(alive);if(!live.length)break;
    const power=Math.round(ally.atk*(.16+.025*asc));
    for(const f of live){dmgFoe(f,power,'');}
    msg(`${ally.n} cộng hưởng Trận Văn, đánh phụ ${power} sát thương lên ${live.length} mục tiêu.`);
    await sleep(75);
  }
  C.inCombo=false;
  const tier=cultTier(caster);
  if(tier>=3){C.sp=Math.min(5,C.sp+1);msg('Thiên Cơ Điều Động hồi 1 Điểm Đạo Thuật.');}
  if(tier>=4){C.foes.filter(alive).forEach(f=>{f.weak=Math.max(f.weak||0,1);f.tough=Math.max(0,(f.tough||0)-1);if(f.tough===0){f.stun=true;f.tough=f.maxT;}});msg('Địa Võng Khóa Địch làm suy yếu và phá thế đàn yêu thú.');}
  gainDao(12,'Trận Văn Cộng Minh');
}
async function castFormationSkill(h,ultimate,advanceTarget=null){
  const tier=cultTier(h),asc=cultAsc(h);
  if(ultimate){
    setTeamFormationBuff({turns:3,damage:.27+.015*asc,guard:.13,spd:16+asc*2});
    if(hasGearSet(h,'formation')&&C.teamBuff){C.teamBuff.turns++;C.teamBuff.spd+=8;msg('Cửu Cung Thiên La kéo dài trận buff thêm 1 lượt và tăng thêm 8 Tốc.');}
    S.party.filter(x=>x.cur>0).forEach(x=>{const shield=Math.round(x.max*(.07+.01*asc));initCult(x).shield+=shield;pop('h',S.party.indexOf(x),'+'+shield,'heal');});
    const targets=C.foes.filter(alive),burst=Math.round(h.atk*(.55+.08*asc));
    for(const f of targets)dmgFoe(f,burst,'crit');
    if(tier>=2&&C.teamBuff)C.teamBuff.turns=Math.max(C.teamBuff.turns,4);
    if(tier>=3)C.sp=Math.min(5,C.sp+1);
    if(advanceTarget&&advanceTarget!==h&&alive(advanceTarget))advanceAction(advanceTarget,'Thiên La Đại Trận · người chơi chỉ định');
    C.formationMarks=0;
    msg('Thiên La Đại Trận: tăng sát thương, phòng ngự, tốc độ và cấp khiên cho toàn đội.');
    banner('THIÊN LA ĐẠI TRẬN · TRẬN ĐỒ GIÁNG LÂM');
  }else{
    setTeamFormationBuff({turns:tier>=2?3:2,damage:.16+.025*asc,guard:.08,spd:10+asc});
    if(hasGearSet(h,'formation')&&C.teamBuff){C.teamBuff.turns++;C.teamBuff.spd+=8;msg('Cửu Cung Thiên La kéo dài trận buff thêm 1 lượt và tăng thêm 8 Tốc.');}
    if(tier>=1){S.party.filter(x=>x.cur>0).forEach(x=>{initCult(x).shield+=Math.round(x.max*(.04+.005*asc));});}
    const st=initCult(h);st.formationMarks=(st.formationMarks||0)+1;
    msg(`Cửu Cung Trận bao phủ toàn đội: tăng 16% sát thương, 8% giảm sát thương và 10 Tốc. Trận Văn ${st.formationMarks}/3.`);
    if(st.formationMarks>=3){st.formationMarks=0;await formationResonance(h,asc);}
    else banner('CỬU CUNG TRẬN · LINH MẠCH TƯƠNG LIÊN');
  }
}

async function heroTurn(h){
  C.cur=h;
  const en=affv(h,'energy');if(en)h.en=Math.min(100,h.en+Math.round(en));
  banner(`Lượt của ${h.n} · ${h.r}`);
  let k,act,tf=null,healTarget=null,formationTarget=null;
  while(true){
    if(!C||C.over||result())return;
    k=await new Promise(r=>{C.res=r;paint();});
    if(!C||C.over||result())return;
    if(k&&typeof k==='object'&&k.item){await v11UseItem(h,k);paint();return;}
    if(k==='basic')act={k:'single',m:1,n:'Tấn công',gain:20};
    else if(k==='skill')act={...h.sk,gain:10};
    else if(k==='guard')act={k:'guard',n:'Hộ Thể · Phản Kích',gain:15};
    else if(k==='combo')act={k:'combo',n:'Lục Đạo Hợp Kích',gain:0};
    else act={...h.ul,gain:0};
    C.pendingActName=act.n;
    tf=act.k==='single'||act.k==='multi'?await tgt():null;
    if(!C||C.over||result())return;
    if((act.k==='single'||act.k==='multi')&&!tf){C.pendingActName=null;banner(`Lượt của ${h.n} · ${h.r}`);continue;}
    healTarget=act.k==='heal'?await allyTgt(h):null;
    if(!C||C.over||result())return;
    if(act.k==='heal'&&!healTarget){C.pendingActName=null;banner(`Lượt của ${h.n} · ${h.r}`);continue;}
    formationTarget=act.k==='teamUlt'?await allyTgt(h,'THIÊN LA ĐẠI TRẬN · CHỌN ĐỒNG ĐỘI NHẬN LƯỢT'):null;
    if(!C||C.over||result())return;
    if(act.k==='teamUlt'&&!formationTarget){C.pendingActName=null;banner(`Lượt của ${h.n} · ${h.r}`);continue;}
    C.pendingActName=null;
    break;
  }
  if(k==='skill')C.sp=Math.max(0,(C.sp||0)-1);
  else if(k==='ult')h.en=0;
  h._cultAction=act.k;h._cultSkill=k;
  C.cur=null;
  banner(act.n);
  const hi=S.party.indexOf(h),col=EL[h.el],a=cardEl('h',hi);C.sk=act.n;C.hit=-1;
  sfx(k==='ult'||k==='combo'?'ult':k==='skill'?'skill':k==='guard'?'skill':'swing');
  if(k==='guard'){
    h.guardTurns=1;evadePose(a);if(a)a.classList.add('guard-ready');
    const p=ctrOf(a);fxRing(p,'#83d6df',92);fxRing(p,'#e5ca82',58);
    msg(`${h.n} thi triển Hộ Thể: giảm mạnh đòn kế tiếp và phản kích kẻ tấn công.`);await sleep(360);
  }else if(k==='basic'){
    // Basic attacks also receive a short, readable character-action cut-in.
    if(a){a.classList.add('charge');heroSkillPose(a,act.n,0,LOW_POWER_VISUAL?430:560);}
    await cutIn(SPRU[h.spr],h.n,act.n,col,LOW_POWER_VISUAL?430:560,act.k==='heal'?healTarget:(['healall','teamBuff','teamUlt','taunt'].includes(act.k)?null:(tf&&typeof tf==='object'?tf:(Number.isInteger(tf)?C.foes[tf]:(C.foes.find(alive)||null)))),'basic');
    if(a)a.classList.remove('charge');
    castPose(a);
  }else if(k==='skill'||k==='ult'){
    if(a){a.classList.add('charge');heroSkillPose(a,act.n,0,k==='ult'?1100:800);}
    await cutIn(SPRU[h.spr],h.n,act.n,col,k==='ult'?1100:800,act.k==='heal'?healTarget:(['healall','teamBuff','teamUlt','taunt'].includes(act.k)?null:(tf&&typeof tf==='object'?tf:(Number.isInteger(tf)?C.foes[tf]:(C.foes.find(alive)||null)))),k==='ult'?'ult':'skill');
    if(a)a.classList.remove('charge');castPose(a);
  }
  if(k==='ult')flash();
  if(act.k==='guard'){gainDao(5,'hộ thể');/* defensive stance resolves before the next enemy strike */}
  else if(act.k==='combo'){await resolveCombo(h);}
  else if(act.k==='teamBuff'||act.k==='teamUlt'){
    await castFormationSkill(h,act.k==='teamUlt',formationTarget);
    if(S.party.length===1){
      if(act.k==='teamUlt'){
        const list=C.foes.filter(alive);
        if(list.length){
          await strikeAll('h',hi,'f',list.map(f=>C.foes.indexOf(f)),col,act.n);
          for(const f of list)hitFoe(f,h,1.25);
          msg('Độc Hành Hộ Đạo: Thiên La Đại Trận phóng vạn đạo trận quang công kích toàn địch!');
        }
      }else{
        const soloFoe=C.foes.filter(alive).sort((a,b)=>a.hp-b.hp)[0];
        if(soloFoe){
          await strike('h',hi,'f',C.foes.indexOf(soloFoe),col,'magic');
          hitFoe(soloFoe,h,1.05);
          msg('Độc Hành Hộ Đạo: Cửu Cung Trận phóng trận quang công kích!');
        }
      }
    }
    await sleep(240);
  }
  else if(act.k==='heal'){
    const t=healTarget||lowest(),p=ctrOf(cardEl('h',S.party.indexOf(t)));
    fxRing(p,'#7fd39a',84);fxHeal(p);heal(t,act.m,h);applyGearHealEffects(h,[t]);
    if(h.r==='Y Tu'&&cultTier(h)>=0&&t!==h)advanceAction(t,'Thanh Tâm Dẫn Lượt · người chơi chỉ định');
    if(S.party.length===1){
      const soloFoe=C.foes.filter(alive).sort((a,b)=>a.hp-b.hp)[0];
      if(soloFoe){
        await strike('h',hi,'f',C.foes.indexOf(soloFoe),col,'magic');
        hitFoe(soloFoe,h,1.05);
        msg('Độc Hành Hộ Đạo: Thanh Tâm Chú hóa thủy tiễn phản công!');
      }
    }
    await sleep(200);
  }
  else if(act.k==='healall'){
    S.party.forEach((x,i)=>{if(x.cur>0){const p=ctrOf(cardEl('h',i));fxRing(p,'#7fd39a',90);fxHeal(p);}});
    const healed=S.party.filter(x=>x.cur>0);healed.forEach(x=>heal(x,act.m,h));applyGearHealEffects(h,healed);
    if(S.party.length===1){
      const list=C.foes.filter(alive);
      if(list.length){
        await strikeAll('h',hi,'f',list.map(f=>C.foes.indexOf(f)),col,act.n);
        for(const f of list)hitFoe(f,h,1.25);
        msg('Độc Hành Hộ Đạo: Bạch Liên Tịnh Thế hóa hàn thủy càn quét yêu tà!');
      }
    }
    await sleep(200);
  }
  else if(act.k==='taunt'){
    h.taunt=cultTier(h)>=4?3:2;const p=ctrOf(a);[70,110,150].forEach((s,i)=>setTimeout(()=>fxRing(p,'#d8ae55',s),i*120));
    msg(`${h.n} khiêu khích, kẻ địch sẽ nhắm vào mình trong ${h.taunt} lượt.`);
    if(S.party.length===1){
      const st=initCult(h),sh=Math.round(h.max*.12);
      st.shield=(st.shield||0)+sh;pop('h',hi,'+'+sh,'heal');
      const soloFoe=C.foes.filter(alive).sort((a,b)=>a.hp-b.hp)[0];
      if(soloFoe){
        await strike('h',hi,'f',C.foes.indexOf(soloFoe),col,'heavy');
        hitFoe(soloFoe,h,1.1);
        msg('Độc Hành Hộ Đạo: Minh Vương chấn khí hộ thân (+'+sh+' khiên) và phản kích!');
      }
    }
    await sleep(300);
  }
  else if(act.k==='aoe'){
    const list=C.foes.filter(alive);h._cultEnemyCount=list.length;
    await strikeAll('h',hi,'f',list.map(f=>C.foes.indexOf(f)),col,act.n);
    for(const f of list)hitFoe(f,h,act.m);
    afterCultArea(h,list);
    if(h.r==='Pháp Tu'&&k==='ult'&&cultTier(h)>=5){
      const marked=C.foes.filter(f=>alive(f)&&(f.fireMark||0)>0);
      if(marked.length){
        banner('THIÊN HỎA LIÊN HOÀN · VẠN ẤN TẬN DIỆT');
        for(const f of marked){
          const marks=f.fireMark||0;f.fireMark=0;
          const burst=Math.round(h.atk*(.18+.16*marks));
          dmgFoe(f,burst,'crit');
          msg(`Pháp Ấn trên ${f.n} bị kích nổ (${marks} tầng), gây ${burst} sát thương.`);
        }
        const after=C.foes.filter(alive);
        for(const f of after){const ash=Math.round(h.atk*.16);dmgFoe(f,ash);if(ash)msg(`Dư Hỏa lan sang ${f.n}, gây ${ash} sát thương.`);}
      }
    }
    h._cultEnemyCount=0;
    await sleep(120);
  }else{
    const hits=act.k==='multi'?3:1,kind=SKK[act.n]||kindH(h);
    let currentTarget=tf;
    for(let i=0;i<hits;i++){
      if(!C||C.over)break;
      // Kiếm Khí Tam Trảm không mất nhát chỉ vì mục tiêu trước đó đã bị hạ.
      if((!currentTarget||!alive(currentTarget))&&h.n==='Hàn Phong')currentTarget=C.foes.find(alive)||null;
      if(!currentTarget||!alive(currentTarget))break;
      const fi=C.foes.indexOf(currentTarget);
      if(fi<0)break;
      await strike('h',hi,'f',fi,col,kind);
      if(!C||C.over||!alive(currentTarget))break;
      hitFoe(currentTarget,h,act.m);
      await sleep(140);
      if(!C||C.over||result())break;
    }
  }
  h._cultAction=null;h._cultSkill=null;
  h.en=Math.min(100,h.en+(act.gain||0));
  if(k==='basic'){
    const before=C.sp;
    C.sp=Math.min(5,(C.sp||0)+1);
    const gained=C.sp-before;
    if(gained>0)msg(`⚡ Đánh thường: +${gained} Điểm Đạo Thuật · ${C.sp}/5. Có thể dùng để thi triển kỹ năng chiến đấu.`);
    else msg('Điểm Đạo Thuật đã đầy (5/5), đánh thường không thể tích thêm.');
  }
  paint();await sleep(300);
}
async function heroTurnV7(h){
  C.cur=h;
  const en=affv(h,'energy');if(en)h.en=Math.min(100,h.en+Math.round(en));
  banner(`Lượt của ${h.n} · ${h.r}`);
  const k=await new Promise(r=>{C.res=r;paint();});
  if(k&&typeof k==='object'&&k.item){await v11UseItem(h,k);paint();return;}
  let act;
  if(k==='basic')act={k:'single',m:1,n:'Tấn công',gain:20};
  else if(k==='skill'){C.sp--;act={...h.sk,gain:10};}
  else{h.en=0;act={...h.ul,gain:0};}
  const tf=act.k==='single'||act.k==='multi'?await tgt():null;
  C.cur=null;
  banner(act.n);
  const hi=S.party.indexOf(h),col=EL[h.el],kind=kindH(h);
  sfx(k==='ult'?'ult':k==='skill'?'skill':'swing');
  if(k==='ult')flash();
  if(act.k==='heal'){const t=lowest();fxHeal(ctrOf(cardEl('h',S.party.indexOf(t))));heal(t,act.m);}
  else if(act.k==='healall'){S.party.forEach((x,i)=>{if(x.cur>0)fxHeal(ctrOf(cardEl('h',i)));});S.party.filter(x=>x.cur>0).forEach(x=>heal(x,act.m));}
  else if(act.k==='taunt'){fx('h',hi,'lunge');h.taunt=2;msg(`${h.n} khiêu khích, kẻ địch sẽ nhắm vào mình trong 2 lượt.`);}
  else if(act.k==='aoe'){
    const list=C.foes.filter(alive);
    await strikeAll('h',hi,'f',list.map(f=>C.foes.indexOf(f)),col);
    for(const f of list)hitFoe(f,h,act.m);
    await sleep(120);
  }else{
    const hits=act.k==='multi'?3:1;
    for(let i=0;i<hits&&alive(tf);i++){await strike('h',hi,'f',C.foes.indexOf(tf),col,kind);hitFoe(tf,h,act.m);await sleep(140);}
  }
  h.en=Math.min(100,h.en+(act.gain||0));
  paint();await sleep(300);
}
async function heroTurnOld(h){
  C.cur=h;
  const en=affv(h,'energy');if(en)h.en=Math.min(100,h.en+Math.round(en));
  banner(`Lượt của ${h.n} · ${h.r}`);
  const k=await new Promise(r=>{C.res=r;paint();});
  if(k&&typeof k==='object'&&k.item){await v11UseItem(h,k);paint();return;}
  let act;
  if(k==='basic')act={k:'single',m:1,n:'Tấn công',gain:20};
  else if(k==='skill'){C.sp--;act={...h.sk,gain:10};}
  else{h.en=0;act={...h.ul,gain:0};}
  const tf=act.k==='single'||act.k==='multi'?await tgt():null;
  C.cur=null;
  banner(act.n);
  fx('h',S.party.indexOf(h),'lunge');
  sfx(k==='ult'?'ult':k==='skill'?'skill':'swing');
  if(k==='ult')flash();
  if(act.k==='heal')heal(lowest(),act.m);
  else if(act.k==='healall')S.party.filter(x=>x.cur>0).forEach(x=>heal(x,act.m));
  else if(act.k==='taunt'){h.taunt=2;msg(`${h.n} khiêu khích, kẻ địch sẽ nhắm vào mình trong 2 lượt.`);}
  else{
    const list=act.k==='aoe'?C.foes.filter(alive):[tf];
    const hits=act.k==='multi'?3:1;
    for(const f of list)for(let i=0;i<hits&&alive(f);i++){hitFoe(f,h,act.m);await sleep(170);}
  }
  h.en=Math.min(100,h.en+(act.gain||0));
  paint();await sleep(300);
}
async function foeTurn(f){
  const fi=C.foes.indexOf(f),col=EL[f.e],fe=cardEl('f',fi);
  if(f.burn){const b=Math.round(f.max*0.055);f.burn--;dmgFoe(f,b);msg(`${f.n} chịu ${b} sát thương do Thiêu Đốt.`);paint();await sleep(260);if(!alive(f))return;}
  if(f.stun){f.stun=false;if(f.primed){f.primed=false;msg(`${f.n} bị phá thế tụ lực, thần thông bị gián đoạn!`);}else msg(`${f.n} bị khống chế, mất lượt.`);paint();await sleep(380);return;}
  const al=S.party.filter(h=>h.cur>0);if(!al.length)return;
  const intent=f.intent||'strike';
  if(intent==='charge'){
    f.primed=true;banner(`${f.n} ĐANG TỤ LỰC!`);msg(`${f.n} vận chuyển sát khí, lượt kế tiếp sẽ tung công kích diện rộng. Hãy phá thế hoặc chuẩn bị Hộ Thể!`);
    if(fe){fe.classList.add('charge');fxRing(ctrOf(fe),'#ff7557',150);setTimeout(()=>fe.classList.remove('charge'),750);}
    sfx('alert');paint();await sleep(520);return;
  }
  const diff=activeDifficulty();
  if(intent==='support'){
    const ally=C.foes.filter(x=>x!==f&&alive(x)).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
    if(ally){
      const amount=Math.round(ally.max*(diff.shamanHealPct||.16));
      ally.hp=Math.min(ally.max,ally.hp+amount);
      if(diff.shamanCleanse){ally.weak=0;ally.vuln=0;}
      banner('YÊU TẾ · HỒI NGUYÊN');
      msg(`${f.n} thi triển yêu thuật, chữa ${amount} Sinh lực${diff.shamanCleanse?' và giải toàn bộ suy yếu/sơ hở':''} cho ${ally.n}. Hãy ưu tiên tiêu diệt Tế Sư!`);
      pop('f',C.foes.indexOf(ally),`+${amount}`,'heal');
    }
    f.intent=null;paint();await sleep(420);return;
  }
  if(intent==='ward'){
    const ally=C.foes.filter(x=>x!==f&&alive(x)).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]||f;
    const amount=Math.round(ally.max*(diff.guardianWardPct||.16));
    ally.ward=(ally.ward||0)+amount;
    if(diff.guardianAtkBuff>0){ally.atk=Math.round(ally.atk*(1+diff.guardianAtkBuff));}
    banner('HỘ VỆ · LINH THUẪN');
    msg(`${f.n} dựng Linh Thuẫn ${amount}${diff.guardianAtkBuff>0?` & tăng +${Math.round(diff.guardianAtkBuff*100)}% Công`:''} cho ${ally.n}.`);
    f.intent=null;paint();await sleep(420);return;
  }
  if(intent==='enrage'){
    f.raged=true;f.atk=Math.round(f.atk*(diff.id==='hell'?1.30:1.22));f.spd+=(diff.id==='hell'?9:5);banner('CUỒNG THÚ · HUYẾT NỘ');msg(`${f.n} bước vào trạng thái Cuồng Nộ: Công và Tốc độ tăng mạnh!`);f.intent=null;paint();await sleep(420);return;
  }
  const big=intent==='aoe'||intent==='sweep';
  const isChargedBurst=intent==='aoe'||!!f.primed;
  const preferred=f.intentTarget&&f.intentTarget.cur>0?f.intentTarget:null;
  const taunter=al.find(h=>h.taunt>0);
  const target=taunter||preferred||al.reduce((a,b)=>a.cur/a.max<b.cur/b.max?a:b);
  const list=big?al:[target];
  const phaseAmp=f.boss?(f.phase===3?1.22:f.phase===2?1.08:1):1;
  const m=(big?(f.boss?.64:.52):1.02)*(f.weak?.72:1)*phaseAmp*(f.doctrine==='assassin'&&target.r==='Y Tu'?1.24:1);
  sfx(big?'ult':'swing');
  if(big){banner(`${f.n} · ${f.phase>=3?'BẢN MỆNH THẦN THÔNG':'YÊU PHÁP DIỆN RỘNG'}`);flash();shake();msg(`${f.n} thi triển ${f.intent==='aoe'?'thần thông đã tụ lực':'công kích diện rộng'}!`);await cutIn(SPRU[f.spr],f.n,'Yêu pháp · diện rộng',col,f.boss?820:620,list[0]||null,f.boss?'ult':'skill');if(fe)castPose(fe);await strikeAll('f',fi,'h',list.map(h=>S.party.indexOf(h)),col,'Yêu pháp');}
  else{msg(`${f.n} nhắm vào ${target.n} · Tốc độ ${initiativeSpeed(f)}.`);await strike('f',fi,'h',S.party.indexOf(target),col,kindF(f));}
  for(const h of list){
    if(h.cur<=0)continue;
    const eff=BEATS[f.e]===h.el?1.5:BEATS[h.el]===f.e?.78:1;
    const guarded=(h.guardTurns||0)>0;
    const punishCharge=isChargedBurst&&!guarded&&(diff.unguardedChargeBonus>0||diff.chargeDefPen>0);
    const effectiveDef=Math.max(0,h.def)*(punishCharge?(1-(diff.chargeDefPen||0)):1);
    const defense=effectiveDef/(effectiveDef+165);
    const setGuard=(hasGearSet(h,'mountain')?.12:0)+(hasGearSet(h,'immortal')?.06:0);
    const passiveGuard=Math.min(.52,Math.max(0,affv(h,'guard'))+setGuard);
    const opening=C.round===1?(diff.round1Mercy||.84):1;
    const guardMult=guarded?(diff.perfectGuardMult||.42):1;
    const chargeMult=punishCharge?(1+(diff.unguardedChargeBonus||0)):1;
    let d=Math.max(1,Math.round(f.atk*m*chargeMult*(.9+Math.random()*.2)*eff*(1-defense)*(1-passiveGuard)*guardMult*opening));
    const hitCap=Math.max(1,Math.round(h.max*(big?(f.boss?(diff.hitCapAoe||.76):(diff.hitCapAoe||.68)):(diff.hitCapSingle||.84))));
    d=Math.min(d,hitCap);
    const rawDamage=d;
    if(punishCharge&&diff.chargeShieldPen>0&&h.cult&&h.cult.shield>0){
      const pierce=Math.round(d*diff.chargeShieldPen);
      const normalPart=Math.max(0,d-pierce);
      d=pierce+cultIncomingDamage(h,f,normalPart,guarded,big);
    }else{
      d=cultIncomingDamage(h,f,d,guarded,big);
    }
    h.cur=Math.max(0,h.cur-d);
    if(punishCharge&&diff.chargeDrainEn>0&&h.cur>0){
      h.en=Math.max(0,(h.en||0)-diff.chargeDrainEn);
      msg(`⚠️ ${h.n} không Hộ Thể trước đòn tụ lực! Bị xuyên ${Math.round((diff.chargeDefPen||0)*100)}% Thủ & mất ${diff.chargeDrainEn} Linh lực!`);
    }
    afterCultIncoming(h,f,d,guarded,rawDamage);
    const gearState=initCult(h);
    if(hasGearSet(h,'mountain')&&gearState.gearMountainRound!==C.round&&alive(f)){
      gearState.gearMountainRound=C.round;
      const riposte=Math.max(1,Math.round(h.def*.35+d*.20));dmgFoe(f,riposte,'crit');
      msg('Trấn Nhạc Kim Thân phản kích '+riposte+' sát thương.');
    }
    if(hasGearSet(h,'immortal')&&gearState.gearImmortalRound!==C.round&&h.cur>0){
      gearState.gearImmortalRound=C.round;
      const recovery=Math.max(1,Math.round(h.max*.045));h.cur=Math.min(h.max,h.cur+recovery);
      pop('h',S.party.indexOf(h),'+'+recovery,'heal');msg('Trường Sinh Bất Diệt hồi '+recovery+' Sinh lực.');
    }
    if((C.mod?.id==='bloodMoon'||(f.elite&&f.trait==='blood'))&&alive(f)&&d>0){const leech=Math.round(d*(C.mod?.id==='bloodMoon'?.055:.04));f.hp=Math.min(f.max,f.hp+leech);if(leech){pop('f',fi,`+${leech}`,'heal');msg(`${f.n} hút lại ${leech} Sinh lực${C.mod?.id==='bloodMoon'?' nhờ Huyết Nguyệt':' nhờ Huyết Nộ'}.`);}}
    const i=S.party.indexOf(h);sfx(eff>1?'crit':'hit');fx('h',i,'hit');pop('h',i,'-'+d,eff>1||punishCharge?'crit':'');
    if(guarded){
      h.guardTurns=0;const card=cardEl('h',i);if(card)card.classList.remove('guard-ready');
      const baseRiposte=h.def*.85+h.atk*(h.r==='Thể Tu'&&cultTier(h)>=3?.34:.18);
      const riposte=Math.max(1,Math.round(baseRiposte*(1+(diff.perfectGuardRiposteBonus||0))));
      if(diff.perfectGuardEnergy>0&&h.cur>0)h.en=Math.min(100,(h.en||0)+diff.perfectGuardEnergy);
      if(alive(f)){
        dmgFoe(f,riposte,'crit');
        if(diff.perfectGuardRiposteBonus>0&&f.tough>0){f.tough=Math.max(0,f.tough-1);if(f.tough===0){f.stun=true;f.tough=f.maxT;msg(`✦ Phản Kích Hoàn Mỹ phá thế khiến ${f.n} choáng!`);}}
        msg(`${h.n} ${diff.perfectGuardRiposteBonus>0?'Hộ Thể Hoàn Mỹ':'đỡ đòn thành công'} phản kích ${riposte} sát thương${diff.perfectGuardEnergy>0?` (+${diff.perfectGuardEnergy} Linh lực)`:''}!`);
        sfx('brk');gainDao(diff.perfectGuardRiposteBonus>0?8:5,'phản kích');
      }
    }
    const th=Math.round(d*affv(h,'thorns'));if(th>0&&alive(f)){dmgFoe(f,th);msg(`${h.n} phản lại ${th} sát thương.`);}
    msg(`${h.n} nhận ${d} sát thương${guarded?' (Hộ Thể giảm đòn)':''}.`);
    if(h.cur<=0){sfx('death');msg(`${h.n} đã gục ngã.`);}
    paint();await sleep(big?155:230);
  }
  if(f.weak)f.weak--;f.primed=false;f.intent=null;
  await sleep(220);
}
async function foeTurnV7(f){
  const fi=C.foes.indexOf(f),col=EL[f.e];
  if(f.burn){const b=Math.round(f.max*0.1);f.burn--;dmgFoe(f,b);msg(`${f.n} chịu ${b} sát thương do Thiêu Đốt.`);paint();await sleep(300);if(!alive(f))return;}
  if(f.stun){f.stun=false;msg(`${f.n} bị đông cứng, mất lượt.`);paint();await sleep(400);return;}
  const al=S.party.filter(h=>h.cur>0);
  if(!al.length)return;
  const big=f.boss&&Math.random()<0.4;
  const taunter=al.find(h=>h.taunt>0);
  const list=big?al:[taunter||(Math.random()<0.5?al.reduce((a,b)=>a.cur<b.cur?a:b):al[rnd(al.length)])];
  const m=(big?0.8:1.1)*(f.weak?0.7:1);
  sfx(big?'ult':'swing');
  if(big){banner(`${f.n} phun lửa!`);flash();shake();msg(`${f.n} phun lửa thiêu cả đội!`);await strikeAll('f',fi,'h',list.map(h=>S.party.indexOf(h)),col);}
  else msg(`${f.n} tấn công ${list[0].n}.`);
  paint();
  for(const h of list){
    if(h.cur<=0)continue;
    if(!big)await strike('f',fi,'h',S.party.indexOf(h),col,kindF(f));
    const eff=BEATS[f.e]===h.el?1.5:BEATS[h.el]===f.e?0.75:1;
    const d=Math.max(1,Math.round((f.atk*m*(0.9+Math.random()*0.2)-h.def*0.5)*eff*(1-affv(h,'guard'))));
    h.cur=Math.max(0,h.cur-d);
    const i=S.party.indexOf(h);
    sfx(eff>1?'crit':'hit');fx('h',i,'hit');pop('h',i,'-'+d,eff>1?'crit':'');
    const th=Math.round(d*affv(h,'thorns'));
    if(th>0&&alive(f)){dmgFoe(f,th);msg(`${h.n} phản lại ${th} sát thương.`);}
    msg(`${h.n} nhận ${d} sát thương.`);
    if(h.cur<=0){sfx('death');msg(`${h.n} đã gục ngã.`);}
    paint();await sleep(big?120:200);
  }
  if(f.weak)f.weak--;if(f.vuln)f.vuln--;
  await sleep(250);
}
async function foeTurnOld(f){
  const fi=C.foes.indexOf(f);
  if(f.burn){const b=Math.round(f.max*0.1);f.burn--;dmgFoe(f,b);msg(`${f.n} chịu ${b} sát thương do Thiêu Đốt.`);paint();await sleep(300);if(!alive(f))return;}
  if(f.stun){f.stun=false;msg(`${f.n} bị đông cứng, mất lượt.`);paint();await sleep(400);return;}
  const al=S.party.filter(h=>h.cur>0);
  if(!al.length)return;
  const big=f.boss&&Math.random()<0.4;
  const taunter=al.find(h=>h.taunt>0);
  const list=big?al:[taunter||(Math.random()<0.5?al.reduce((a,b)=>a.cur<b.cur?a:b):al[rnd(al.length)])];
  const m=(big?0.8:1.1)*(f.weak?0.7:1);
  fx('f',fi,'lunge');
  if(big){banner(`${f.n} phun lửa!`);flash();shake();msg(`${f.n} phun lửa thiêu cả đội!`);}
  else msg(`${f.n} tấn công ${list[0].n}.`);
  sfx('swing');paint();await sleep(300);
  for(const h of list){
    if(h.cur<=0)continue;
    const eff=BEATS[f.e]===h.el?1.5:BEATS[h.el]===f.e?0.75:1;
    const d=Math.max(1,Math.round((f.atk*m*(0.9+Math.random()*0.2)-h.def*0.5)*eff*(1-affv(h,'guard'))));
    h.cur=Math.max(0,h.cur-d);
    const i=S.party.indexOf(h);
    sfx(eff>1?'crit':'hit');fx('h',i,'hit');pop('h',i,'-'+d,eff>1?'crit':'');
    const th=Math.round(d*affv(h,'thorns'));
    if(th>0&&alive(f)){dmgFoe(f,th);msg(`${h.n} phản lại ${th} sát thương.`);}
    msg(`${h.n} nhận ${d} sát thương.`);
    if(h.cur<=0){sfx('death');msg(`${h.n} đã gục ngã.`);}
    paint();await sleep(230);
  }
  if(f.weak)f.weak--;if(f.vuln)f.vuln--;
  await sleep(250);
}
function tgt(){
  if(!C||!C.foes)return Promise.resolve(null);
  const al=C.foes.filter(f=>f.hp>0);
  if(!al.length)return Promise.resolve(null);
  if(al.length===1)return Promise.resolve(al[0]);
  return new Promise(r=>{C.tres=r;C.tmode=true;paint();});
}
function doTgt(f){if(C&&C.tres&&f.hp>0){const r=C.tres;C.tres=null;C.tmode=false;C.pendingActName=null;r(f);paint();syncBattleBag();}}
function allyTgt(caster,reason='THANH TÂM DẪN LƯỢT · CHỌN ĐỒNG ĐỘI'){
  const al=S.party.filter(h=>h.cur>0&&h!==caster);
  if(!al.length)return Promise.resolve(caster);
  return new Promise(r=>{
    C.hres=r;C.htmode=true;C.htcaster=caster;
    banner(reason);
    msg(reason.includes('THIÊN LA')?'Chọn một đồng đội còn sống để Thiên La Đại Trận đẩy lên hành động kế tiếp.':'Chọn một đồng đội còn sống. Thanh Tâm Chú sẽ hồi máu và đẩy người được chọn lên hành động kế tiếp.');
    paint();
  });
}
function doHeroTgt(h){
  if(C&&C.hres&&h&&h.cur>0&&h!==C.htcaster){
    const r=C.hres;C.hres=null;C.htmode=false;C.htcaster=null;C.pendingActName=null;
    r(h);paint();syncBattleBag();
  }
}
function cancelTarget(){
  if(!C)return;
  if(C.tres){
    const r=C.tres;C.tres=null;C.tmode=false;C.pendingActName=null;
    r(null);paint();syncBattleBag();return;
  }
  if(C.hres){
    const r=C.hres;C.hres=null;C.htmode=false;C.htcaster=null;C.pendingActName=null;
    r(null);paint();syncBattleBag();
  }
}
function doAct(k){if(C&&C.res){const r=C.res;C.res=null;r(k);paint();syncBattleBag();}}
function dmgFoe(f,d,cls=''){
  const wasAlive=f.hp>0;let hit=Math.max(0,d);
  const ward=Math.min(f.ward||0,hit);if(ward){f.ward-=ward;hit-=ward;const wi=C.foes.indexOf(f);pop('f',wi,`-${ward} khiên`,'');}
  f.hp=Math.max(0,f.hp-hit);
  const i=C.foes.indexOf(f);
  fx('f',i,'hit');if(hit>0)pop('f',i,'-'+hit,cls);
  if(wasAlive&&f.hp<=0){
    sfx('death');msg(`${f.n} gục ngã.`);
    loot([f]);
    // Grant Dao Tang EXP on this exact kill; battle-end code is only a fallback.
    try{
      window.HHL_DAOTANG?.awardCombatExpForFoeKill?.(f,S,C);
    }catch(err){console.warn('[HHL DaoTang] per-kill EXP award failed:',err);}
  }
}
function applyGearHitEffects(h,f,d,cr){
  if(!C||!h||!f)return;
  const st=initCult(h);
  if(hasGearSet(h,'lotus')&&cr>1&&st.gearLotusRound!==C.round){
    st.gearLotusRound=C.round;
    const target=alive(f)?f:C.foes.find(alive);
    if(target){const echo=Math.round(h.atk*.35);dmgFoe(target,echo,'crit');msg('Thanh Liên Kiếm Tông: Kiếm Ảnh đánh bồi '+echo+' sát thương!');}
  }
  if(hasGearSet(h,'flame')&&h._cultAction==='aoe'&&alive(f)&&f.gearFlameRound!==C.round){
    f.gearFlameRound=C.round;f.burn=Math.max(f.burn||0,2);
    const burst=Math.round(h.atk*.22);if(burst>0){dmgFoe(f,burst,'crit');msg('Xích Viêm Phần Thiên: Hỏa Bạo gây thêm '+burst+' sát thương và thiêu đốt mục tiêu.');}
  }
  if(hasGearSet(h,'thunder')){
    st.gearThunderHits=(st.gearThunderHits||0)+1;
    if(st.gearThunderHits%3===0){
      const targets=C.foes.filter(x=>alive(x)&&x!==f),echo=Math.round(h.atk*.32);
      targets.forEach(target=>dmgFoe(target,echo,'crit'));
      if(targets.length)msg('Tử Điện Lôi Tôn: Lôi Kích lan sang '+targets.length+' mục tiêu, gây '+echo+' sát thương mỗi mục tiêu.');
    }
  }
  if(hasGearSet(h,'void')){
    st.gearVoidHits=(st.gearVoidHits||0)+1;
    if(st.gearVoidHits%3===0){
      const target=C.foes.filter(alive).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],echo=Math.round(h.atk*.42);
      if(target){dmgFoe(target,echo,'crit');msg('Hư Không Vô Tướng: Hư Ảnh truy kích '+target.n+', gây '+echo+' sát thương.');}
    }
  }
}
function applyGearHealEffects(h,targets){
  if(!hasGearSet(h,'moon')||!Array.isArray(targets))return;
  const living=targets.filter(x=>x&&x.cur>0);
  if(!living.length)return;
  living.forEach(ally=>{
    const st=initCult(ally),shield=Math.round(ally.max*.08);
    st.shield=(st.shield||0)+shield;
    pop('h',S.party.indexOf(ally),'+'+shield,'heal');
  });
  msg('Thủy Nguyệt Linh Y: người được chữa trị nhận Linh Thuẫn bằng 8% Sinh lực tối đa.');
}
function hitFoe(f,h,m){
  if(!alive(f))return;
  const diff=activeDifficulty();
  const wasAlive=f.hp>0,role=h.r,tier=cultTier(h),asc=cultAsc(h);
  const state=initCult(h);
  const resisted=BEATS[f.e]===h.el;
  const eff=BEATS[h.el]===f.e?1.5:resisted?(diff.resistDmgMult||0.75):1;
  const cr=Math.random()<affv(h,'crit')?1.5+affv(h,'critDmg'):1;
  let mult=1;
  if(role==='Kiếm Tu'&&h._cultAction!=='aoe'){
    mult*=1.08+Math.min(.15,(state.swordStacks||0)*.05)+boonRank('sword')*.08;
    if(tier>=5)mult*=1.22+asc*.015;
  }
  if(role==='Pháp Tu'&&h._cultAction==='aoe'){
    const count=h._cultEnemyCount||C.foes.filter(alive).length;
    mult*=1+boonRank('flame')*.07;
    mult*=1+Math.min(.24,Math.max(0,count-1)*.06);
    if(tier>=5)mult*=1+Math.min(.24,Math.max(0,count-1)*(.04+asc*.003));
  }
  if(S&&S.party&&S.party.length===1){
    if(role==='Y Tu'||role==='Trận Tu')mult*=1.35;
    else if(role==='Thể Tu')mult*=1.20;
  }
  if(C.teamBuff)mult*=1+(C.teamBuff.damage||0);
  const pen=role==='Kiếm Tu'&&tier>=5?Math.min(.38,.18+asc*.025):role==='Pháp Tu'&&tier>=4&&h._cultAction==='aoe'?.22:0;
  if(f.elite&&f.trait==='hardened'&&f.hp>f.max*.5)mult*=.90;
  if(C.mod?.id==='bloodMoon')mult*=1.03;
  const d=Math.max(1,Math.round((h.atk*m*mult*(.9+Math.random()*.2)-f.def*.5*(1-pen))*eff*(f.vuln?1.25:1)*cr));
  dmgFoe(f,d,eff>1||cr>1?'crit':'');gainDao(Math.max(2,Math.min(8,Math.round(d/95))),'gây sát thương');
  if(resisted&&diff.resistWardPct>0&&alive(f)){
    const bw=Math.max(1,Math.round(f.max*diff.resistWardPct));
    f.ward=(f.ward||0)+bw;
    msg(`⚠️ Phản Phệ Ngũ Hành: đánh ngược hệ khiến ${f.n} kết tụ +${bw} Linh Thuẫn!`);
  }
  bossPhase(f);
  const ls=Math.round(d*affv(h,'lifesteal'));
  if(ls>0){h.cur=Math.min(h.max,h.cur+ls);pop('h',S.party.indexOf(h),'+'+ls,'heal');}
  if(eff>1&&--f.tough<=0){f.stun=true;f.tough=f.maxT;sfx('brk');msg(`${f.n} bị phá thế, mất lượt tiếp theo!`);}
  sfx(eff>1?'crit':'hit');
  msg(`${h.n} gây ${d} sát thương lên ${f.n}${eff>1?' (khắc chế)':resisted?' (bị khắc)':''}${cr>1?' (chí mạng)':''}.`);
  if(alive(f))applyEl(f,h.el);
  afterCultHit(h,f,wasAlive,d,eff,cr);
  applyGearHitEffects(h,f,d,cr);
  paint();
}

function applyEl(f,el){
  if(f.aura&&f.aura!==el){const R=REACT[f.aura+'|'+el]||REACT[el+'|'+f.aura];f.aura=null;if(R)react(f,R);}
  else f.aura=el;
}
function react(f,R){
  banner(R.n+'!');sfx('alert');msg(`Phản ứng ${R.n} lên ${f.n}!`);gainDao(12,'phản ứng Ngũ Hành');
  if(R.k==='burn')f.burn=3;
  else if(R.k==='steam')C.foes.filter(alive).forEach(g=>dmgFoe(g,Math.round(g.max*0.10)));
  else if(R.k==='vuln')f.vuln=3;
  else if(R.k==='heal')S.party.forEach(h=>{if(h.cur>0){const v=Math.round(h.max*0.10*(activeDifficulty().healMult||1));h.cur=Math.min(h.max,h.cur+v);pop('h',S.party.indexOf(h),'+'+v,'heal');}});
  else if(R.k==='weak')f.weak=3;
  else if(R.k==='stun'){f.stun=true;if(f.primed){f.primed=false;f.intent='staggered';msg('Phản ứng nguyên tố phá tan thế tụ lực của địch!');}}
  paint();
}
function heal(t,m,source){
  const diff=activeDifficulty();
  const healer=source||S.party.find(x=>x.r==='Y Tu');
  const tier=healer?cultTier(healer):-1,asc=healer?cultAsc(healer):0;
  const scale=healer&&tier>=1?1+Math.min(.24,.05*tier+.015*asc):1;
  const wanted=Math.max(0,Math.round(t.max*m*scale*(1+boonRank('healer')*.07)*(diff.healMult||1))),before=t.cur;
  t.cur=Math.min(t.max,t.cur+wanted);
  const actual=t.cur-before,over=Math.max(0,wanted-actual);
  pop('h',S.party.indexOf(t),`+${actual}`,'heal');sfx('heal');msg(`${t.n} hồi ${actual} Sinh lực.`);
  if(healer){
    initCult(healer);
    applyHealerBless(healer,healer._cultAction==='healall');
    if(tier>=1&&over>0){const shield=Math.round(over*(.35+.04*asc));t.cult.shield=(t.cult.shield||0)+shield;msg(`${t.n} chuyển ${shield} Sinh lực dư thành Hộ Mạch Linh Thuẫn.`);}
    if(tier>=3)C.foes.filter(alive).forEach(f=>f.weak=Math.max(f.weak||0,1));
    if(tier>=5&&healer._cultAction==='healall'&&initCult(healer).groupShieldRound!==C.round){initCult(healer).groupShieldRound=C.round;S.party.filter(x=>x.cur>0).forEach(x=>{x.cult.shield=(x.cult.shield||0)+Math.round(x.max*(.10+.015*asc));});}
    if(tier>=4)S.party.filter(x=>x.cur>0).forEach(x=>{x.cult.tempSpd= Math.max(x.cult.tempSpd||0,6+asc);x.cult.tempSpdTurns=Math.max(x.cult.tempSpdTurns||0,2);});
    // Đẩy lượt được quyết định tường minh trong lượt Thanh Tâm Chú; hồi máu tự động không tự chọn mục tiêu thay người chơi.
    const hs=initCult(healer);hs.healChains=(hs.healChains||0)+1;
    if(healer._cultAction==='healall'&&cultTier(healer)>=5){
      S.party.filter(x=>x.cur>0&&x!==healer).forEach(x=>advanceAction(x,'Vạn Linh Đồng Tâm'));
      const weakest=C.foes.filter(alive).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
      if(weakest){const burst=Math.round(healer.atk*.75);dmgFoe(weakest,burst,'crit');msg(`Vạn Linh Đồng Tâm gọi linh quang hợp kích, gây ${burst} sát thương phụ!`);}
    }
  }
}
function chooseFortune(){
  const all=[
    {n:'Kiếm Ý Sơ Khai',d:'Toàn đội tăng 8 Công căn cơ.',f:()=>S.party.forEach(h=>{h.base.atk+=8;recalc(h);})},
    {n:'Hộ Mạch Linh Văn',d:'Toàn đội tăng 35 Sinh lực tối đa.',f:()=>S.party.forEach(h=>{h.base.hp+=35;recalc(h);})},
    {n:'Tật Phong Bộ',d:'Toàn đội tăng 8 Tốc độ hành động.',f:()=>S.party.forEach(h=>{h.base.spd+=8;recalc(h);})},
    {n:'Kim Thân Phù',d:'Toàn đội tăng 6 Phòng ngự căn cơ.',f:()=>S.party.forEach(h=>{h.base.def+=6;recalc(h);})},
    {n:'Ngũ Hành Tâm Pháp',d:'Toàn đội nhận thêm 20 Linh lực ngay lập tức.',f:()=>S.party.forEach(h=>h.en=Math.min(100,h.en+20))},
    {n:'Thanh Tâm Đạo Ấn',d:'Toàn đội hồi phục 18% Sinh lực tối đa.',f:()=>S.party.forEach(h=>{if(h.cur>0)h.cur=Math.min(h.max,h.cur+Math.round(h.max*.18));})}
  ];
  const picks=shuffle([...all]).slice(0,3);
  return new Promise(resolve=>{
    const nodes=picks.map(o=>{const d=P_('div');d.className='item fortune-item';d.innerHTML=`<b>${o.n}</b><div class="sm">${o.d}</div>`;return d;});
    const btns=picks.map(o=>({l:o.n,f:()=>{o.f();closePanel();msg(`Đã lĩnh ngộ cơ duyên: ${o.n}.`);paint();resolve(o.n);}}));
    openPanel('CƠ DUYÊN BÍ CẢNH · CHỌN MỘT',nodes,btns);
  });
}
// Battle rewards are applied directly before notifying optional observers.
// The Dao Tang award function is idempotent per combat object, so legacy end hooks
// cannot double-grant EXP or scroll drops.
function emitBattleEnd(won, combatSnapshot){
  const stateSnapshot=S;
  const payload={won:!!won,state:stateSnapshot,combat:combatSnapshot||null};
  const daoTang=window.HHL_DAOTANG;
  if(daoTang&&typeof daoTang.awardPostBattleDiscovery==='function'){
    try{
      payload.daoTangRewardResult=daoTang.awardPostBattleDiscovery(!!won,stateSnapshot,combatSnapshot||null);
      payload.daoTangRewardHandled=true;
    }catch(err){
      console.error('[HHL] Dao Tang post-battle reward failed:',err);
    }
  }
  const hooks=window.HHL_HOOKS;
  if(hooks&&typeof hooks.run==='function')hooks.run('onBattleEnd',payload);
}
async function end(r){
  C.over=true;
  emitBattleEnd(r==='win',C);
  if(r==='win'){
    sfx('win');banner('Chiến thắng!');msg(`Thắng trận, cả đội nhận ${C.xp} linh thức tu vi.`);
    const bossWon=C.foes.some(f=>f.boss);
    const eliteWon=C.foes.some(f=>f.elite);
    if(bossWon)S.mons=S.mons.filter(m=>!m.boss);
    addXp(C.xp);

    // Đóng giao diện giao chiến trước khi mở hộp chọn Đạo Ấn.
    // Tránh để lớp phủ của hộp chọn làm tối sân đấu và khiến màn hình trông như bị kẹt.
    C=null;restorePartyLane();$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
    paint();

    if((bossWon||eliteWon||S.floor%3===0)&&S.boonDraftFloor!==S.floor){
      S.boonDraftFloor=S.floor;
      await chooseRunBoon(bossWon?'Chiến thắng thủ lĩnh':eliteWon?'Hạ gục Yêu Tướng':'Vượt qua ba tầng bí cảnh');
    }
    S.routeActive=true;paint();openRouteChoice();
  }else{
    sfx('lose');banner('Đạo tiêu...');msg('Cả đội đã gục ngã.');paint();
    await sleep(2200);
    C=null;restorePartyLane();$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
    S=null;newGame('Hành trình trước đã kết thúc. Một hành trình mới bắt đầu.');
  }
}

function card(u,hero){
  const d=document.createElement('div');d.className='card';
  d.style.setProperty('--glow',EL[u.el||u.e]||'#4a3a26');
  // Close the img tag's alt attribute before adding the rest of the card markup.
  // The previous unterminated quote swallowed every status/name element in the browser parser.
  d.innerHTML=`<img src="${SPRU[u.spr]}" alt="">`+`<div class="nm">${u.n}</div>`+(hero?`<div class="rl">${u.r}</div>`:'')+`<div class="speed">TỐC ${Math.round(u.spd||0)}</div>`+'<div class="bar hp"><i></i></div>'+(hero?'<div class="bar en"><i></i></div><div class="bar xp"><i></i></div>':'<div class="intent"></div><div class="pips"></div>')+'<div class="st"></div>'+(hero?'':'<div class="au"></div>');
  return d;
}
function cardV7(u,hero){
  const d=document.createElement('div');d.className='card';
  d.innerHTML=`<img src="${SPRU[u.spr]}" alt="">`+`<div class="nm">${u.n}</div>`+(hero?`<div class="rl">${u.r}</div>`:'')+'<div class="bar hp"><i></i></div>'+(hero?'<div class="bar en"><i></i></div><div class="bar xp"><i></i></div>':'<div class="pips"></div>')+'<div class="st"></div>'+(hero?'':'<div class="au"></div>');
  return d;
}
function renderTurns(){
  if(!C)return;
  const current=C.q.slice(C.qi).filter(alive);
  const used=new Set(current);
  const next=orderUnits().filter(u=>!used.has(u));
  const line=[...current,...next].slice(0,10);
  $('tb').replaceChildren(...line.map((u,i)=>{const wrap=P_('span',undefined,'turn-entry');const im=new Image();im.src=SPRU[u.spr];im.title=`${u.n} · Tốc độ ${initiativeSpeed(u)}`;im.className='tt'+(u.hero?' h':'')+(i===0?' cur':'');const no=P_('span',String(i+1),'turn-no');wrap.append(im,no);return wrap;}));
  $('rnd').textContent=`VÒNG ${C.round} · THỨ TỰ THEO TỐC ĐỘ`;
}
function pop(side,i,text,cls=''){
  const box=$(side==='h'?'party':'foes').children[i];
  if(!box)return;
  const s=document.createElement('span');
  s.className='pop '+cls;s.textContent=text;box.appendChild(s);
  setTimeout(()=>s.remove(),800);
}
function fx(side,i,cls){
  const box=$(side==='h'?'party':'foes').children[i];
  if(!box)return;
  box.classList.remove(cls);void box.offsetWidth;box.classList.add(cls);
  setTimeout(()=>box.classList.remove(cls),380);
}
function banner(t){const b=$('banner');b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');}
function flash(){const f=$('fx');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');}
function shake(){const b=$('battle');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);}
function renderLog(){
  for(const id of['log','blog'])$(id).replaceChildren(...S.log.slice(0,5).map(t=>{const d=document.createElement('div');d.textContent=t;return d;}));
}
function paint(){
  if(!S)return;
  $('floor').textContent=S.floor;$('week').textContent=S.week||1;$('gold').textContent=S.gold;$('mats').textContent=S.mats;
  const diff=activeDifficulty();
  const zone=zoneAt(S.floor),wf=floorInWeek(S.floor),wg=weekGrowth(S.week||1);
  $('zone-name').textContent=zone.name;$('zone-desc').textContent=zone.desc;$('zone-progress').textContent=`Tuần ${S.week} · Bí cảnh ${wf}/${WEEK_FLOORS}`;
  $('week-power').textContent=`${diff.badge} · Yêu thú: HP ×${(wg.hp*diff.enemyHp).toFixed(2)} · Công ×${(wg.atk*diff.enemyAtk).toFixed(2)} · Thủ ×${(wg.def*diff.enemyDef).toFixed(2)} · Tốc ${diff.enemySpdBonus>=0?'+':''}${Math.round(Math.max(0,(S.week||1)-1)*1.2+(diff.enemySpdBonus||0))}`;
  $('week-power').style.color=diff.color||'';
  $('worldline').style.setProperty('--zone-color',zone.pal.f||zone.pal.b);
  S.party.forEach((h,i)=>{
    const c=$('party').children[i];
    if(!c)return;
    c.classList.toggle('dead',h.cur<=0);
    c.classList.toggle('act',!!C&&C.cur===h);
    c.querySelector('.nm').textContent=h.n;
    const role=c.querySelector('.rl');if(role)role.textContent=`${h.r} · ${cultShort(h)}`;
    c.querySelector('.hp i').style.width=Math.max(0,h.cur/h.max*100)+'%';
    c.querySelector('.en i').style.width=h.en+'%';
    c.querySelector('.xp i').style.width=Math.min(100,h.xp/need(h.lv)*100)+'%';
    c.querySelector('.st').textContent=[h.taunt&&'Khiêu Khích',h.guardTurns&&'Hộ Thể',cultStatusLabel(h)].filter(Boolean).join(' · ');
    const sp=c.querySelector('.speed');if(sp)sp.textContent=`TỐC ${initiativeSpeed(h)}`;
    c.classList.toggle('guard-ready',!!h.guardTurns);
    c.classList.toggle('heal-target',!!C?.htmode&&h.cur>0&&h!==C.htcaster);
  });
  if(C){
    renderTurns();
    const bossHud=$('boss-hud');
    const hudBoss=C.foes.find(f=>f.boss&&f.hp>0);
    if(bossHud){
      bossHud.hidden=!hudBoss;
      if(hudBoss){
        const hpMax=Math.max(1,Number(hudBoss.max)||1);
        const hpNow=Math.max(0,Math.min(hpMax,Number(hudBoss.hp)||0));
        const pct=Math.max(0,Math.min(100,hpNow/hpMax*100));
        $('boss-hud-name').textContent=hudBoss.n||'THỦ LĨNH';
        $('boss-hud-value').textContent=Math.round(hpNow).toLocaleString('vi-VN')+' / '+Math.round(hpMax).toLocaleString('vi-VN');
        $('boss-hud-fill').style.width=pct+'%';
        const track=bossHud.querySelector('.boss-hud-track');
        track.setAttribute('aria-valuenow',String(Math.round(pct)));
        track.setAttribute('aria-valuetext',Math.round(hpNow)+' / '+Math.round(hpMax));
      }
    }
    C.foes.forEach((f,i)=>{
      const c=$('foes').children[i];
      c.classList.toggle('dead',f.hp<=0);
      c.classList.toggle('elite',!!f.elite);
      c.classList.toggle('tgt',C.tmode&&f.hp>0);
      const hpBar=c.querySelector('.bar.hp'),hpFill=hpBar?.querySelector('i');
      if(hpFill){
        const hpNow=Number(f.hp),hpMax=Number(f.max);
        const hpRatio=Number.isFinite(hpNow)?(Number.isFinite(hpMax)&&hpMax>0?hpNow/hpMax:(hpNow>0?1:0)):0;
        hpFill.style.width=Math.max(0,Math.min(100,hpRatio*100))+'%';
        hpBar.setAttribute('role','progressbar');
        hpBar.setAttribute('aria-label','Sinh lực '+f.n);
        hpBar.setAttribute('aria-valuemin','0');
        hpBar.setAttribute('aria-valuemax','100');
        hpBar.setAttribute('aria-valuenow',String(Math.round(Math.max(0,Math.min(100,hpRatio*100)))));
      }
      c.querySelector('.pips').innerHTML=Array.from({length:f.maxT},(_,k)=>`<i${k<f.tough?'':' class="off"'}></i>`).join('');
      c.querySelector('.st').textContent=[f.stun&&'Choáng',f.burn&&'Thiêu đốt',f.vuln&&'Lộ sơ hở',f.weak&&'Suy yếu',(f.ward>0)&&`Khiên ${Math.round(f.ward)}`,f.phase>1&&`Pha ${f.phase}`].filter(Boolean).join(' · ');
      const au=c.querySelector('.au');au.textContent=[f.doctrine==='shaman'?'TẾ SƯ':f.doctrine==='guardian'?'HỘ VỆ':f.doctrine==='assassin'?'SÁT THỦ':f.doctrine==='berserker'?'CUỒNG THÚ':'',f.aura||''].filter(Boolean).join(' · ');au.style.color=f.elite?'#ffe08a':(EL[f.aura]||'');
      const intent=c.querySelector('.intent');if(intent)intent.textContent=f.intent==='charge'?'⚠ ĐANG TỤ LỰC':f.intent==='aoe'?'✦ SẮP ĐÁNH TOÀN ĐỘI':f.intent==='sweep'?'✧ ĐÒN QUÉT':f.intent==='support'?'✚ SẮP HỒI MÁU':f.intent==='ward'?'◈ SẮP DỰNG KHIÊN':f.intent==='enrage'?'☠ SẮP CUỒNG NỘ':f.intent==='staggered'?'✧ ĐÃ BỊ PHÁ THẾ':'⚔ Nhắm '+(f.intentTarget?.n||'tu sĩ');
      c.classList.toggle('tgt',C.tmode&&f.hp>0);
    });
    const h=C.cur||S.party[0],on=!!C.res,picking=!!(C.tmode||C.htmode),b=[$('a0'),$('a1'),$('a2'),$('a3'),$('a4'),$('a5')];
    b[0].disabled=!on||picking;b[1].disabled=!on||picking||C.sp<1;b[2].disabled=!on||picking||h.en<100;b[3].disabled=!on||picking;b[4].disabled=!on||picking||(C.dao||0)<100;b[5].disabled=!on||picking||C.tac<1||C.tacticUsed;
    b[0].innerHTML='<b>⚔ Tấn Công</b><small>+20 Linh lực · +1 Điểm Đạo Thuật (tối đa 5)</small>';
    b[1].innerHTML=`<b>✧ ${h.sk.n}</b><small>${h.sk.d} · ${C.sp}/5 Điểm Đạo Thuật (dùng 1)</small>`;
    b[2].innerHTML=`<b>✦ ${h.ul.n}</b><small>${h.ul.d} · ${h.en}/100 Linh lực</small>`;
    b[3].innerHTML='<b>◈ Hộ Thể</b><small>Giảm mạnh đòn kế tiếp · phản kích</small>';
    b[4].innerHTML=`<b>✦ Lục Đạo Hợp Kích</b><small>${Math.round(C.dao||0)}/100 Đạo Ý · ${C.dao>=100?'Sẵn sàng':'Tích từ công kích/phản ứng'}</small>`;
    b[5].innerHTML=`<b>◈ Chiến Thuật</b><small>${C.tac}/3 Điểm Lệnh · ${C.tacticUsed?'Đã dùng vòng này':'Dồn sát thương / Hộ Tâm / Phá Trận'}</small>`;
    $('dao-value').textContent=`${Math.round(C.dao||0)}/100`;$('dao-fill').style.width=`${Math.min(100,C.dao||0)}%`;
    $('tac-value').textContent=`${C.tac}/3`;$('tac-fill').style.width=`${Math.min(100,C.tac/3*100)}%`;
    const boonStrip=$('battle-boons');const activeBoons=(S.runBoons||[]).map(x=>{const b=RUN_BOONS.find(z=>z.id===x.id);return b?`${b.n} Bậc ${x.rank}`:''}).filter(Boolean);boonStrip.hidden=!activeBoons.length;boonStrip.textContent=activeBoons.length?`ĐẠO ẤN ĐANG MANG: ${activeBoons.join(' · ')}`:'';
    if($('cancel-target'))$('cancel-target').hidden=!picking;
    $('command-name').textContent=C.tmode?`CHỌN MỤC TIÊU · ${C.pendingActName||'Tấn công'}`:C.htmode?`CHỌN ĐỒNG ĐỘI · ${C.pendingActName||'Hỗ trợ'}`:on?`Đến lượt ${h.n} · ${h.r}`:'Đang giải quyết hành động';
    $('command-hint').textContent=C.tmode?'Chạm vào thẻ yêu thú phát sáng để tấn công (nhấn Esc hoặc ✕ Hủy chọn để đổi hành động).':C.htmode?'Chạm vào thẻ đồng đội để hồi máu / đẩy lượt (nhấn Esc hoặc ✕ Hủy chọn để đổi hành động).':on?`Tốc độ ${initiativeSpeed(h)} · ${C.sp}/5 Điểm Đạo Thuật · Đánh thường hồi 1 điểm · Chọn hành động`:'Thứ tự lượt căn cứ tốc độ thực tế';
    $('boss-phase').textContent=C.foes.some(f=>f.boss&&f.hp>0)?C.foes.filter(f=>f.boss&&f.hp>0).map(f=>`GIAI ĐOẠN ${['','I','II','III'][f.phase||1]}`).join(' · '):'';
  }
  syncBattleBag();
  renderLog();
  wakeMapLoop();
  saveRunCheckpoint();
}
function glyph(k,x,y,s){
  ctx.textAlign='center';ctx.textBaseline='middle';
  if(k==='L'){ctx.fillStyle='#e8b84a';ctx.beginPath();ctx.arc(x,y,s*0.32,0,7);ctx.fill();ctx.strokeStyle='#8a6a2c';ctx.lineWidth=1.5;ctx.stroke();}
  else if(k==='M'){ctx.fillStyle='#8f9aa3';ctx.beginPath();ctx.moveTo(x-s*0.3,y+s*0.2);ctx.lineTo(x-s*0.1,y-s*0.3);ctx.lineTo(x+s*0.3,y-s*0.1);ctx.lineTo(x+s*0.25,y+s*0.25);ctx.closePath();ctx.fill();}
  else if(k==='E'){ctx.fillStyle='#5a3f8a';ctx.beginPath();ctx.arc(x,y,s*0.34,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font=`bold ${s*0.5}px serif`;ctx.fillText('?',x,y+1);}
  else if(k==='C'){ctx.fillStyle='#7a5230';ctx.fillRect(x-s*0.3,y-s*0.12,s*0.6,s*0.36);ctx.fillStyle='#e0b85a';ctx.fillRect(x-s*0.3,y-s*0.02,s*0.6,s*0.07);}
  else if(k==='S'){ctx.fillStyle='#7a3a2a';ctx.fillRect(x-s*0.3,y-s*0.02,s*0.6,s*0.32);ctx.fillStyle='#c4452f';ctx.beginPath();ctx.moveTo(x-s*0.38,y-s*0.02);ctx.lineTo(x,y-s*0.4);ctx.lineTo(x+s*0.38,y-s*0.02);ctx.fill();ctx.fillStyle='#ffd37a';ctx.fillRect(x-s*0.06,y+s*0.08,s*0.12,s*0.16);}
  else if(k==='F'){const g=ctx.createRadialGradient(x,y,1,x,y,s/2);g.addColorStop(0,'#ffd37a');g.addColorStop(1,'rgba(224,98,47,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s/2,0,7);ctx.fill();ctx.fillStyle='#e0622f';ctx.beginPath();ctx.moveTo(x-s*0.22,y+s*0.2);ctx.quadraticCurveTo(x,y-s*0.5,x+s*0.22,y+s*0.2);ctx.fill();}
  else{const g=ctx.createRadialGradient(x,y,2,x,y,s/2);g.addColorStop(0,'#e8f7ff');g.addColorStop(0.55,'#6fb6ff');g.addColorStop(1,'rgba(40,80,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s/2,0,7);ctx.fill();ctx.strokeStyle='#bfe3ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,s*0.3,s*0.17,0,0,7);ctx.stroke();}
}
function drawMap(now){
  const t=now||performance.now();
  const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();
  const ts=size/VIEW,h=VIEW>>1,cen=size/2;
  const mv=Math.abs(VX-S.p.x)+Math.abs(VY-S.p.y)>0.04;
  const bob=mv?Math.abs(Math.sin(t*0.02))*ts*0.09:0;
  ctx.fillStyle='#070605';ctx.fillRect(0,0,size,size);
  ctx.textAlign='center';ctx.textBaseline='middle';
  const x0=Math.floor(VX)-h-1,y0=Math.floor(VY)-h-1;
  for(let y=y0;y<y0+VIEW+3;y++)for(let x=x0;x<x0+VIEW+3;x++){
    const X=(x-VX+h)*ts,Y=(y-VY+h)*ts,W=ts+1;
    if(X>=size||Y>=size||X+ts<=0||Y+ts<=0)continue;
    if(x<0||y<0||x>=COLS||y>=ROWS){ctx.fillStyle='#070605';ctx.fillRect(X,Y,W,W);continue;}
    ctx.drawImage(MA,x*T,y*T,T,T,X,Y,W,W);
    if(S.marks[y][x]&&S.seen[y][x])glyph(S.marks[y][x],X+ts/2,Y+ts/2,ts*0.72);
    if(!S.seen[y][x]){ctx.fillStyle='#050403';ctx.fillRect(X,Y,W,W);}
  }
  const lt=ctx.createRadialGradient(cen,cen,ts*0.8,cen,cen,ts*4.6);
  lt.addColorStop(0,'rgba(0,0,0,0)');lt.addColorStop(0.65,matchMedia('(max-width: 760px)').matches?'rgba(0,0,0,.12)':'rgba(0,0,0,.4)');lt.addColorStop(1,matchMedia('(max-width: 760px)').matches?'rgba(0,0,0,.48)':'rgba(0,0,0,.94)');
  ctx.fillStyle=lt;ctx.fillRect(0,0,size,size);
  const wg=ctx.createRadialGradient(cen,cen,2,cen,cen,ts*1.5);
  wg.addColorStop(0,'rgba(255,200,120,.28)');wg.addColorStop(1,'rgba(255,200,120,0)');
  ctx.fillStyle=wg;ctx.beginPath();ctx.arc(cen,cen,ts*1.5,0,7);ctx.fill();
  for(const m of S.mons){
    if(!S.seen[m.y][m.x]||Math.hypot(m.x-S.p.x,m.y-S.p.y)>3.2)continue;
    const mx=m.vx??m.x,my=m.vy??m.y,cx=(mx-VX+h+0.5)*ts,cy=(my-VY+h+0.5)*ts,z=ts*(m.boss?1.8:1.15);
    const moving=Math.abs(mx-m.x)+Math.abs(my-m.y)>0.04;
    if(mx>m.x+0.04)m.f=-1;else if(mx<m.x-0.04)m.f=1;
    const mb=moving?Math.abs(Math.sin(t*0.018+m.x))*ts*0.1:0;
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(cx,cy+z*0.36,z*0.3,z*0.08,0,0,7);ctx.fill();
    ctx.save();ctx.translate(cx,cy-mb);ctx.scale(m.f||1,1);ctx.drawImage(SPR[m.spr],-z/2,-z/2,z,z);ctx.restore();
    if(m.alert){ctx.fillStyle=v('--acc');ctx.font=`bold ${ts*0.45}px serif`;ctx.fillText('!',cx+z*0.36,cy-mb-z*0.3);}
  }
  v10DrawParty(t,ts,cen);
}
function drawMapV6(){
  const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();
  const ts=size/VIEW,h=VIEW>>1,sx=S.p.x-h,sy=S.p.y-h,cen=size/2;
  ctx.fillStyle='#070605';ctx.fillRect(0,0,size,size);
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(let vy=0;vy<VIEW;vy++)for(let vx=0;vx<VIEW;vx++){
    const x=sx+vx,y=sy+vy;
    if(x<0||y<0||x>=COLS||y>=ROWS)continue;
    const X=vx*ts,Y=vy*ts,W=ts+1;
    ctx.drawImage(MA,x*T,y*T,T,T,X,Y,W,W);
    if(S.marks[y][x]&&S.seen[y][x])glyph(S.marks[y][x],X+ts/2,Y+ts/2,ts*0.72);
    if(!S.seen[y][x]){ctx.fillStyle='#050403';ctx.fillRect(X,Y,W,W);}
  }
  const lt=ctx.createRadialGradient(cen,cen,ts*0.8,cen,cen,ts*4.6);
  lt.addColorStop(0,'rgba(0,0,0,0)');lt.addColorStop(0.65,matchMedia('(max-width: 760px)').matches?'rgba(0,0,0,.12)':'rgba(0,0,0,.4)');lt.addColorStop(1,matchMedia('(max-width: 760px)').matches?'rgba(0,0,0,.48)':'rgba(0,0,0,.94)');
  ctx.fillStyle=lt;ctx.fillRect(0,0,size,size);
  for(const m of S.mons){
    if(!S.seen[m.y][m.x]||Math.hypot(m.x-S.p.x,m.y-S.p.y)>3.2)continue;
    const cx=(m.x-sx+0.5)*ts,cy=(m.y-sy+0.5)*ts,z=ts*(m.boss?1.8:1.15);
    ctx.drawImage(SPR[m.spr],cx-z/2,cy-z/2,z,z);
    if(m.alert){ctx.fillStyle=v('--acc');ctx.font=`bold ${ts*0.45}px serif`;ctx.fillText('!',cx+z*0.36,cy-z*0.3);}
  }
  const wg=ctx.createRadialGradient(cen,cen,2,cen,cen,ts*1.5);
  wg.addColorStop(0,'rgba(255,200,120,.28)');wg.addColorStop(1,'rgba(255,200,120,0)');
  ctx.fillStyle=wg;ctx.beginPath();ctx.arc(cen,cen,ts*1.5,0,7);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(cen,cen+ts*0.38,ts*0.36,ts*0.12,0,0,7);ctx.fill();
  ctx.drawImage(SPR.h0,cen-ts*0.6,cen-ts*0.85,ts*1.2,ts*1.2);
}
function drawMapOld(){
  const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();
  const ts=size/VIEW,h=VIEW>>1,sx=S.p.x-h,sy=S.p.y-h;
  ctx.fillStyle='#070605';ctx.fillRect(0,0,size,size);
  for(let vy=0;vy<VIEW;vy++)for(let vx=0;vx<VIEW;vx++){
    const x=sx+vx,y=sy+vy;
    if(x<0||y<0||x>=COLS||y>=ROWS)continue;
    const X=vx*ts,Y=vy*ts,W=ts+1;
    ctx.drawImage(MA,x*T,y*T,T,T,X,Y,W,W);
    if(S.marks[y][x]&&S.seen[y][x])glyph(S.marks[y][x],X+ts/2,Y+ts/2,ts*0.72);
    const d=Math.hypot(x-S.p.x,y-S.p.y);
    if(!S.seen[y][x]){ctx.fillStyle='rgba(6,5,4,.95)';ctx.fillRect(X,Y,W,W);}
    else if(d>3.2){ctx.fillStyle='rgba(6,5,4,.5)';ctx.fillRect(X,Y,W,W);}
  }
  for(const m of S.mons){
    if(!S.seen[m.y][m.x]||Math.hypot(m.x-S.p.x,m.y-S.p.y)>3.2)continue;
    const cx=(m.x-sx+0.5)*ts,cy=(m.y-sy+0.5)*ts,z=ts*(m.boss?1.8:1.15);
    ctx.drawImage(SPR[m.spr],cx-z/2,cy-z/2,z,z);
    if(m.alert){ctx.fillStyle=v('--acc');ctx.font=`bold ${ts*0.45}px serif`;ctx.textAlign='center';ctx.fillText('!',cx+z*0.36,cy-z*0.3);}
  }
  const c=size/2;
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(c,c+ts*0.38,ts*0.36,ts*0.12,0,0,7);ctx.fill();
  ctx.drawImage(SPR.h0,c-ts*0.6,c-ts*0.85,ts*1.2,ts*1.2);
}

const OUT='#150d08';
const SKIN={sword:'#f1cfa6',fan:'#f7e3cc',shield:'#e6c39c',staff:'#f2cfae',formation:'#f2e0c8'};
function sPoly(c,p,f,lw){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=OUT;c.lineWidth=lw||1.4;c.stroke();}
function sEll(c,x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=f;c.fill();c.strokeStyle=OUT;c.lineWidth=1.4;c.stroke();}
function sDot(c,x,y,r,f){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();}
function sLine(c,p,col,w){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke();}
function sShade(c,p){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();const g=c.createLinearGradient(p[0],p[1],p[0]+12,p[1]+36);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=g;c.fill();}
function sFace(c,x,y,brow,eye){
  sEll(c,x-3.5,y+1,2.1,1.7,'#fbfaf4');sEll(c,x+3.5,y+1,2.1,1.7,'#fbfaf4');
  sDot(c,x-3.5,y+1.2,1.15,eye);sDot(c,x+3.5,y+1.2,1.15,eye);
  sDot(c,x-3.9,y+0.6,0.38,'#fff');sDot(c,x+3.1,y+0.6,0.38,'#fff');
  sLine(c,[x-6.2,y-2.4,x-2,y-3.3],brow,1.3);sLine(c,[x+2,y-3.3,x+6.2,y-2.4],brow,1.3);
  sLine(c,[x-1.6,y+4.8,x,y+5.6,x+1.6,y+4.8],'#8a4a3a',0.9);
}
function artSword(c,h,s){
  sLine(c,[40,36,58,6],'#c9d3dc',3);sLine(c,[40,36,58,6],'#f2f6fa',1);
  sPoly(c,[53,11,57,6,60,9,56,13],'#c9a45c',1.1);
  sLine(c,[56,13,62,7],'#2a1a10',3.2);
  sPoly(c,[18,30,46,30,52,62,12,62],'#1d4a40');
  sPoly(c,[23,29,41,29,46,60,18,60],h.robe);sShade(c,[23,29,41,29,46,60,18,60]);
  sPoly(c,[17,57,47,57,48,62,16,62],h.trim);
  sPoly(c,[27,29,37,29,32,38],'#e8e0cc',1);
  sPoly(c,[23,27,41,27,42,33,36,36,22,33],'#8a2e1f');
  sPoly(c,[36,34,42,34,44,46,39,44],'#8a2e1f');
  c.fillStyle=h.sash;c.fillRect(20,42,24,4);c.strokeStyle=OUT;c.lineWidth=1;c.strokeRect(20,42,24,4);
  sDot(c,32,44,1.8,'#f0d890');
  sEll(c,19,46,3.6,5.5,h.robe);sEll(c,45,46,3.6,5.5,h.robe);
  sDot(c,19,51,2.3,s);sDot(c,45,51,2.3,s);
  c.fillStyle=s;c.fillRect(29,24,6,6);
  sEll(c,32,20,8.5,9,s);
  sPoly(c,[23.5,20,25,11,32,7.5,39,11,40.5,20,38,14,33,12,26,14],'#1a1510',1.2);
  sEll(c,32,7,3.2,2.6,'#1a1510');sDot(c,32,5.6,1.1,'#c94a2c');
  sFace(c,32,20,'#1a1510','#1b1208');
  sEll(c,27,61,4.2,2.4,'#2a1a10');sEll(c,37,61,4.2,2.4,'#2a1a10');
}
function artFan(c,h,s){
  sPoly(c,[20,22,22,60,42,60,44,22,32,12],'#2a2420');
  sPoly(c,[24,34,11,46,13,58,24,54],h.robe);
  sPoly(c,[40,34,53,46,51,58,40,54],h.robe);
  sPoly(c,[24,29,40,29,45,61,19,61],h.robe);sShade(c,[24,29,40,29,45,61,19,61]);
  sPoly(c,[19,57,45,57,46,62,18,62],h.trim);
  for(const[x,y]of[[26,40],[38,40],[30,49],[22,52],[42,52],[32,58]])sDot(c,x,y,1.2,h.trim);
  sPoly(c,[24,39,40,39,40,43,24,43],h.sash);
  sPoly(c,[35,41,42,45,38,58,33,53],h.sash);
  for(let i=0;i<7;i++)sDot(c,27.5+i*1.6,32+Math.sin(i/6*Math.PI)*2.2,1.15,'#7fd3a0');
  c.fillStyle=s;c.fillRect(29,24,6,6);
  sEll(c,32,20,8,8.6,s);
  sPoly(c,[24,20,25,12,32,9,39,12,40,20,36,14,28,14],'#2a2420');
  sPoly(c,[24,20,22,27,26,30,25,20],'#2a2420');
  sPoly(c,[40,20,42,27,38,30,39,20],'#2a2420');
  for(let i=0;i<5;i++){const a=i*1.257;sDot(c,40+Math.cos(a)*2,12+Math.sin(a)*2,1.3,'#f4a6c0');}
  sDot(c,40,12,0.9,'#ffd166');
  sFace(c,32,20,'#2a2420','#1b1208');
  sDot(c,28,24,1.5,'rgba(230,110,130,.45)');sDot(c,36,24,1.5,'rgba(230,110,130,.45)');
  c.beginPath();c.moveTo(50,44);c.arc(50,44,13,-2.2,-0.9);c.closePath();c.fillStyle='#f4efe2';c.fill();c.strokeStyle=OUT;c.lineWidth=1.2;c.stroke();
  for(let i=1;i<4;i++){const a=-2.2+i*0.33;sLine(c,[50,44,50+Math.cos(a)*12.5,44+Math.sin(a)*12.5],h.trim,0.9);}
  sDot(c,50,44,1.6,'#8a6a2c');
  sDot(c,46,48,2.3,s);
}
function artShield(c,h,s){
  sPoly(c,[16,28,48,28,54,62,10,62],'#5a2a20');
  sPoly(c,[13,30,51,30,52,58,12,58],h.robe);sShade(c,[13,30,51,30,52,58,12,58]);
  sPoly(c,[22,32,42,32,40,48,24,48],'#8a7f6e');
  sLine(c,[32,33,32,47],'#5a5044',1.2);
  sDot(c,32,40,3,'#d8ae55');sDot(c,32,40,1.4,'#8a6a2c');
  c.fillStyle=h.sash;c.fillRect(14,49,36,5);c.strokeStyle=OUT;c.lineWidth=1;c.strokeRect(14,49,36,5);
  sEll(c,15,32,6.5,5.5,'#8a7a5a');sEll(c,49,32,6.5,5.5,'#8a7a5a');
  sDot(c,15,30,1,'#d8ae55');sDot(c,49,30,1,'#d8ae55');
  sEll(c,14,44,3.8,6,h.robe);sEll(c,50,44,3.8,6,h.robe);
  c.fillStyle=s;c.fillRect(29,24,6,6);
  sEll(c,32,19,8.6,9,s);
  sPoly(c,[25,24,39,24,36,33,32,36,28,33],'#3a2e22');
  sLine(c,[29,28,32,30,35,28],'#2a1e14',1);
  sPoly(c,[22,18,24,9,32,5,40,9,42,18,38,14,26,14],'#5a5448');
  sLine(c,[32,5,32,14],'#8a8273',1);
  sPoly(c,[30,4,34,4,36,0,28,0],'#b5352a');
  sLine(c,[25,16,30,17],'#2a1e14',2);sLine(c,[34,17,39,16],'#2a1e14',2);
  sEll(c,28.5,21,1.8,1.3,'#fff');sEll(c,35.5,21,1.8,1.3,'#fff');
  sDot(c,28.5,21.3,1.1,'#1b1208');sDot(c,35.5,21.3,1.1,'#1b1208');
  sEll(c,11,45,11,11,'#6e5a36');
  c.beginPath();c.arc(11,45,8,0,7);c.strokeStyle='#d8ae55';c.lineWidth=1.2;c.stroke();
  sDot(c,11,45,3.4,'#d8ae55');sDot(c,11,45,1.4,'#8a6a2c');
  for(let i=0;i<6;i++){const a=i*Math.PI/3;sLine(c,[11+Math.cos(a)*3.4,45+Math.sin(a)*3.4,11+Math.cos(a)*8,45+Math.sin(a)*8],'#8a6a2c',0.8);}
}
function artStaff(c,h,s){
  sPoly(c,[18,30,46,30,50,62,14,62],'#5a1a10');
  sPoly(c,[24,28,40,28,44,61,20,61],h.robe);sShade(c,[24,28,40,28,44,61,20,61]);
  sPoly(c,[20,56,24,50,28,57,32,49,36,57,40,50,44,56,44,62,20,62],h.trim);
  sPoly(c,[25,36,39,36,39,40,25,40],h.sash);
  sPoly(c,[21,20,19,46,24,52,25,30],'#1a1010');sPoly(c,[43,20,45,46,40,52,39,30],'#1a1010');
  c.fillStyle=s;c.fillRect(29,24,6,6);
  sEll(c,32,22,8,8.4,s);
  sPoly(c,[23,22,24,14,32,11,40,14,41,22,39,16,32,14,25,16],'#1a1010');
  sEll(c,32,14,13,3.2,'#2a1a14');
  sPoly(c,[20,14,44,14,38,5,33,0,31,0,27,5],'#2a1a14');
  sPoly(c,[32,8,35,4,33,2,30,4,29,6],'#f0c35a',1);
  sDot(c,24,27,1.3,'#d8ae55');sDot(c,40,27,1.3,'#d8ae55');
  sFace(c,32,23,'#1a1010','#c94a2c');
  sLine(c,[50,62,53,14],'#5a3a22',2.8);sLine(c,[50,62,53,14],'#8a6a40',1);
  const og=c.createRadialGradient(53,9,1,53,9,8);og.addColorStop(0,'#fff6c8');og.addColorStop(0.35,'#ffb347');og.addColorStop(1,'rgba(255,90,40,0)');
  c.fillStyle=og;c.beginPath();c.arc(53,9,8,0,7);c.fill();
  sDot(c,53,9,3.2,'#ffd27a');
  sEll(c,46,44,3.6,6,h.robe);sDot(c,50,46,2.2,s);
}
function heroArt(c,h){
  c.lineJoin='round';
  const el=EL[h.el],ag=c.createRadialGradient(32,34,4,32,34,32);
  ag.addColorStop(0,el+'aa');ag.addColorStop(1,el+'00');c.fillStyle=ag;c.fillRect(0,0,64,64);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(32,61,18,3.5,0,0,7);c.fill();
  ({sword:artSword,fan:artFan,shield:artShield,staff:artStaff})[h.acc](c,h,SKIN[h.acc]);
}
function heroArtOld(c,h){
  const el=EL[h.el],g=c.createRadialGradient(32,34,4,32,34,31);
  g.addColorStop(0,el+'99');g.addColorStop(1,el+'00');c.fillStyle=g;c.fillRect(0,0,64,64);
  if(h.long){c.fillStyle=h.hair;c.fillRect(20,20,5,26);c.fillRect(39,20,5,26);}
  c.fillStyle=h.robe;c.beginPath();c.moveTo(22,30);c.lineTo(42,30);c.lineTo(50,60);c.lineTo(14,60);c.fill();
  c.fillStyle=h.trim;c.fillRect(14,56,36,4);
  c.fillStyle=h.sash;c.fillRect(23,38,18,3);
  c.fillStyle='#f0cba0';c.beginPath();c.arc(32,21,8.5,0,7);c.fill();
  c.fillStyle=h.hair;c.beginPath();c.arc(32,19,9.5,Math.PI,0);c.lineTo(41.5,24);c.lineTo(22.5,24);c.fill();
  c.fillStyle='#2a1e14';c.fillRect(28,21,2,2.4);c.fillRect(34,21,2,2.4);
  if(h.acc==='sword'){c.strokeStyle='#dfe5ea';c.lineWidth=2.6;c.beginPath();c.moveTo(46,46);c.lineTo(58,8);c.stroke();c.strokeStyle=h.trim;c.lineWidth=2;c.beginPath();c.moveTo(43,41);c.lineTo(50,41);c.stroke();}
  if(h.acc==='fan'){c.fillStyle='#f4efe2';c.beginPath();c.moveTo(48,44);c.arc(48,44,12,-2.1,-1);c.fill();c.fillStyle=el;c.beginPath();c.moveTo(48,44);c.arc(48,44,6,-2.1,-1);c.fill();}
  if(h.acc==='shield'){c.fillStyle='#8a7a5a';c.beginPath();c.arc(15,42,10,0,7);c.fill();c.fillStyle=el;c.beginPath();c.arc(15,42,4.5,0,7);c.fill();}
  if(h.acc==='staff'){c.strokeStyle='#5a3a22';c.lineWidth=2.8;c.beginPath();c.moveTo(50,62);c.lineTo(52,14);c.stroke();c.fillStyle=el;c.beginPath();c.arc(52,11,6,0,7);c.fill();c.fillStyle='#fff3c4';c.beginPath();c.arc(52,11,2.5,0,7);c.fill();}
}
function beastArt(c,t,col){
  c.lineJoin='round';c.lineCap='round';
  const dark='#1b120e',gold='#e4bb61',glint='#fff0bd';
  if(t==='wolf'){
    // Lean forest demon wolf: mane, plated shoulders, long tail and talons.
    const fur=c.createLinearGradient(13,22,50,57);fur.addColorStop(0,'#b7b2a2');fur.addColorStop(.35,col);fur.addColorStop(1,'#353a39');
    sLine(c,[15,40,6,33,5,23,11,28],dark,8);sLine(c,[15,40,6,33,5,23,11,28],'#777f70',5);
    sPoly(c,[15,34,8,22,18,29,13,17,27,29,32,43,19,51], '#4d5a50',1.1);
    sEll(c,29,40,18,10,fur);sShade(c,[12,35,40,31,47,45,16,51]);
    sPoly(c,[18,33,24,27,28,36,25,47,16,45],'#899082',.8);
    sPoly(c,[27,34,34,29,38,40,34,48,24,47],'#69766a',.8);
    // Mane spikes along the neck.
    for(const [x,y] of [[31,29],[36,26],[40,25],[43,27]])sPoly(c,[x-3,y+7,x+1,y-3,x+4,y+8],x%2?'#858d7b':'#566557',.8);
    // Head, ears and muzzle.
    sPoly(c,[39,25,39,8,48,20],'#535c53',1);sPoly(c,[46,22,54,8,56,27],'#596357',1);
    sEll(c,46,30,10,8.5,fur);sPoly(c,[47,32,60,36,55,43,43,41],'#c1b8a2',1);
    sPoly(c,[53,35,57,39,55,41],'#fff0ce',.7);sPoly(c,[49,40,54,41,52,44],'#f0e6d1',.7);
    sEll(c,49,27,2.7,1.8,'#f7d66b');sDot(c,49.6,27,1.15,dark);sDot(c,48.4,26.2,.55,glint);
    sLine(c,[45,24,49,23,52,24],dark,1.4);
    sLine(c,[48,33,54,34],dark,.7);
    // Front and rear paws with metal-dark claws.
    for(const [x,y] of [[16,45],[26,47],[36,46],[43,43]]){
      sPoly(c,[x-3,y,x+3,y,x+4,59,x-2,59], '#626d61',1);
      sLine(c,[x-1,y+8,x-2,y+12], '#d4d0bd',1.1);sLine(c,[x+2,y+8,x+2,y+12],'#d4d0bd',1.1);
    }
    sLine(c,[19,37,23,34,26,37], '#c4c8ae',.9);sLine(c,[29,41,34,38,37,41],'#c4c8ae',.9);
    sGem(c,34,34,1.6,'#8fd17e');
  }else if(t==='golem'){
    // Ancient stone guardian with broken crown, rune cracks and a lit core.
    const rock=c.createLinearGradient(8,10,55,60);rock.addColorStop(0,'#c0b59a');rock.addColorStop(.35,col);rock.addColorStop(1,'#494a48');
    sPoly(c,[6,28,13,21,20,27,17,49,8,54],'#68665e',1.4);sPoly(c,[58,28,51,21,44,27,47,49,56,54],'#68665e',1.4);
    sPoly(c,[13,26,23,20,42,20,52,28,51,51,44,57,18,56,10,49],rock,1.5);
    sPoly(c,[17,25,22,18,26,25,32,17,37,25,43,18,48,27,43,32,20,32],'#8b897e',1.1);
    // Armored shoulders and forearm boulders.
    sPoly(c,[5,29,14,23,20,31,17,39,10,39],'#a29a88',1.2);sPoly(c,[59,29,50,23,44,31,47,39,54,39],'#a29a88',1.2);
    sLine(c,[8,31,13,34,17,31],gold,.8);sLine(c,[47,31,51,34,56,31],gold,.8);
    // Head and crystal crown.
    sPoly(c,[19,8,25,5,29,10,35,5,41,10,46,8,45,25,19,25],'#77776e',1.4);
    sPoly(c,[22,11,27,9,31,14,36,10,42,13,41,22,22,22],'#9e9b8d',1);
    sPoly(c,[20,9,23,0,30,8,33,1,37,9,44,2,45,13],'#777f7b',1.1);
    sLine(c,[23,4,27,11,30,6], '#d5c7a0',1);sLine(c,[37,8,41,4,43,11],'#d5c7a0',1);
    sEll(c,25,17,3.4,2.6,'#ffb45e');sEll(c,39,17,3.4,2.6,'#ffb45e');sDot(c,25,17,1.1,'#fff4c7');sDot(c,39,17,1.1,'#fff4c7');
    // Deep fissures converging at the core.
    sLine(c,[20,28,25,34,21,40,27,45],dark,1.8);sLine(c,[44,28,39,34,43,40,37,45],dark,1.8);
    sLine(c,[20,28,25,34,21,40], '#c2a26c',.6);sLine(c,[44,28,39,34,43,40],'#c2a26c',.6);
    const core=c.createRadialGradient(32,39,1,32,39,11);core.addColorStop(0,'#fff6c9');core.addColorStop(.3,'#ffbd65');core.addColorStop(1,'rgba(220,95,40,0)');
    c.fillStyle=core;c.beginPath();c.arc(32,39,11,0,7);c.fill();sGem(c,32,39,4,'#f3ae55');
    for(const [x,y] of [[16,46],[48,46],[20,52],[44,52]])sDot(c,x,y,1.1,gold);
    sPoly(c,[17,52,27,54,25,62,15,60],'#5b5a51');sPoly(c,[36,54,47,52,49,60,38,62],'#5b5a51');
  }else if(t==='snake'){
    // Emerald river serpent with segmented scales, swept horns and whiskers.
    c.beginPath();c.moveTo(7,58);c.bezierCurveTo(-3,34,19,29,27,39);c.bezierCurveTo(38,51,27,27,31,18);c.bezierCurveTo(34,7,46,7,49,17);
    c.strokeStyle=dark;c.lineWidth=15;c.stroke();
    const body=c.createLinearGradient(7,55,49,13);body.addColorStop(0,'#28543d');body.addColorStop(.35,col);body.addColorStop(.72,'#9bc77a');body.addColorStop(1,'#356b51');
    c.strokeStyle=body;c.lineWidth=11;c.stroke();c.strokeStyle='rgba(235,255,194,.5)';c.lineWidth=1.5;c.stroke();
    // Repeating scale glints across the coil.
    for(let i=0;i<8;i++){const x=8+i*4.1,y=52-Math.sin(i*.55)*9;c.beginPath();c.arc(x,y,2.1,.1,2.7);c.strokeStyle=i%2?'#b7d78d':'#d6e5a6';c.lineWidth=.65;c.stroke();}
    sEll(c,48,15,9,7.5,'#558d58');sPoly(c,[42,13,39,2,47,9],'#6da86c',1);sPoly(c,[51,12,58,4,56,16],'#6da86c',1);
    sLine(c,[42,9,41,4,44,8],gold,1);sLine(c,[54,9,59,4,57,11],gold,1);
    sPoly(c,[43,17,54,18,58,24,46,25],'#c1d39a',1);sPoly(c,[49,21,54,22,52,26],'#f5e8c4',.7);
    sEll(c,45,14,1.9,1.5,'#ffe276');sEll(c,52,14,1.9,1.5,'#ffe276');sDot(c,45.5,14,.8,dark);sDot(c,52.5,14,.8,dark);
    sLine(c,[55,19,62,17,64,14],'#dc6a54',1.4);sLine(c,[62,17,64,20],'#dc6a54',1.1);
    sLine(c,[42,20,37,24,34,23],'#a8c98a',.8);sLine(c,[54,20,59,25,62,25],'#a8c98a',.8);
    sGem(c,31,38,2.2,'#c8e58e');
    for(const [x,y] of [[11,46],[15,42],[20,40],[25,43]])sDot(c,x,y,.8,'#e3efb2');
  }else if(t==='bird'){
    // Ember phoenix: layered wing feathers, crest, breast and long flame tail.
    const wing=c.createLinearGradient(3,10,60,50);wing.addColorStop(0,'#ffd178');wing.addColorStop(.4,'#c34d2d');wing.addColorStop(1,'#6c211b');
    sPoly(c,[28,35,3,7,8,29,2,22,14,45,24,48], '#6f281d',1.2);
    sPoly(c,[36,35,61,7,56,29,62,22,50,45,40,48], '#6f281d',1.2);
    for(let i=0;i<5;i++){
      sPoly(c,[27,37,4+i*2,14+i*4,12+i*2,42,24,49],wing,.8);
      sPoly(c,[37,37,60-i*2,14+i*4,52-i*2,42,40,49],wing,.8);
    }
    sEll(c,32,39,13,12,wing);sShade(c,[19,33,45,33,44,49,20,50]);
    sMat(c,[25,32,39,32,40,46,24,46],'#f4a64c',.8);
    sEll(c,44,24,9,8.5,'#d76a35');
    sPoly(c,[39,18,34,3,45,13],'#ffd166',1);sPoly(c,[45,17,47,1,52,14],'#ee873b',1);
    sPoly(c,[51,22,62,27,51,31],'#f7d06b',1);
    sEll(c,47,22,2,1.7,'#fff0b3');sDot(c,47,22,.9,dark);
    sLine(c,[51,27,57,27],dark,.7);
    // Golden feather tips and flame-shaped tail streamers.
    for(let i=0;i<3;i++)sPoly(c,[27+i*4,47,23+i*5,58,31+i*4,53],i%2?'#f2a044':'#d44b27',.7);
    sLine(c,[25,46,20,57],gold,1);sLine(c,[39,46,44,57],gold,1);
    sPoly(c,[22,45,17,50,21,60,27,50],'#8b3422',.9);sPoly(c,[42,45,47,50,43,60,37,50],'#8b3422',.9);
    sGem(c,32,40,2.2,'#ffdf7a');
  }else if(t==='wraith'){
    // Wandering soul: torn spectral robes, floating hands and a sealed spirit core.
    const veil=c.createLinearGradient(18,10,45,62);veil.addColorStop(0,'rgba(221,247,255,.95)');veil.addColorStop(.55,col);veil.addColorStop(1,'rgba(35,54,78,.9)');
    sPoly(c,[22,22,42,22,51,53,42,47,35,62,29,49,17,59,14,45],veil,1.3);
    sEll(c,32,19,12,13,'#d9eaf0');sPoly(c,[22,18,25,7,32,1,39,7,43,18,38,14,26,14],col,1);
    sEll(c,27,20,2.5,2,'#b9f7ff');sEll(c,37,20,2.5,2,'#b9f7ff');sDot(c,27,20,1,dark);sDot(c,37,20,1,dark);
    sPoly(c,[27,27,37,27,34,33,30,33],'#263044',.8);sGem(c,32,42,4,gold);
    sLine(c,[18,33,7,41,12,48],col,3);sLine(c,[45,33,57,40,52,48],col,3);
    for(let i=0;i<4;i++)sDot(c,15+i*11,57-(i%2)*4,1.6,glint);
  }else if(t==='bat'){
    // Blood-winged cave bat with hooked wings and glowing eyes.
    const wing=c.createLinearGradient(2,8,60,52);wing.addColorStop(0,'#c66b7c');wing.addColorStop(.5,col);wing.addColorStop(1,'#29101e');
    sPoly(c,[29,30,3,7,8,42,17,33,19,52,30,44],wing,1.4);sPoly(c,[35,30,61,7,56,42,47,33,45,52,34,44],wing,1.4);
    sLine(c,[30,32,9,17,17,40,26,47],gold,.8);sLine(c,[34,32,55,17,47,40,38,47],gold,.8);
    sEll(c,32,35,9,13,'#3c1726');sEll(c,32,20,8,8,col);sPoly(c,[25,16,24,4,31,12],'#471c2c',1);sPoly(c,[39,16,40,4,33,12],'#471c2c',1);
    sEll(c,29,20,1.8,2,'#ffe17a');sEll(c,35,20,1.8,2,'#ffe17a');sDot(c,29,20,.7,dark);sDot(c,35,20,.7,dark);
    sLine(c,[32,25,32,31],gold,1);sPoly(c,[28,42,32,48,36,42],'#a53f50',.8);
  }else{
    // Huyết Long Ma Tôn: broad bat-dragon wings, horn crown, whiskers and molten scales.
    const wing=c.createLinearGradient(2,5,62,50);wing.addColorStop(0,'#f2d19a');wing.addColorStop(.45,col);wing.addColorStop(1,'#1b111c');
    sPoly(c,[27,33,2,4,7,35,3,30,5,55,20,48,29,43],wing,1.4);
    sPoly(c,[37,33,62,4,57,35,61,30,59,55,44,48,35,43],wing,1.4);
    for(let i=0;i<4;i++){
      sLine(c,[29,35,6+i*3,12+i*7,15+i*2,48],'#d87751',.9);
      sLine(c,[35,35,58-i*3,12+i*7,49-i*2,48],'#d87751',.9);
    }
    // Long armored torso, foreclaws and tail.
    sEll(c,32,42,15,13,col);sShade(c,[17,34,47,34,48,49,16,51]);
    sMat(c,[19,36,45,36,42,50,22,52],col,1.1);
    for(let i=0;i<5;i++){sPoly(c,[20+i*5,39,23+i*5,36,26+i*5,42,23+i*5,45],i%2?gold:col,.7);}
    c.beginPath();c.moveTo(31,49);c.bezierCurveTo(45,57,57,58,61,48);c.strokeStyle=dark;c.lineWidth=9;c.stroke();c.strokeStyle=col;c.lineWidth=6;c.stroke();
    sPoly(c,[51,51,61,43,59,56,52,59],'#a12e24',1);
    // Huge horned head and jaw.
    sEll(c,32,23,13,11,col);sShade(c,[20,19,44,19,43,31,21,32]);
    sPoly(c,[22,18,13,2,28,12],'#e0c79e',1.2);sPoly(c,[42,18,51,2,36,12],'#e0c79e',1.2);
    sPoly(c,[25,15,22,5,31,13],col,1);sPoly(c,[39,15,42,5,33,13],col,1);
    sPoly(c,[20,25,13,20,19,30,28,31],col,1);sPoly(c,[44,25,51,20,45,30,36,31],col,1);
    sEll(c,27,22,3.1,2.2,'#ffda63');sEll(c,37,22,3.1,2.2,'#ffda63');sDot(c,27,22,1.3,dark);sDot(c,37,22,1.3,dark);
    sLine(c,[23,18,27,17,30,19],dark,1.5);sLine(c,[34,19,37,17,41,18],dark,1.5);
    sPoly(c,[25,29,39,29,36,35,28,35],'#491616',1);sLine(c,[27,31,29,34], '#f3dfc3',1);sLine(c,[37,31,35,34],'#f3dfc3',1);
    // Whiskers, brow horns and molten crest.
    sLine(c,[21,26,9,24,4,18],'#d7a76b',1.2);sLine(c,[43,26,55,24,61,17],'#d7a76b',1.2);
    sLine(c,[23,30,12,34,6,32],'#c46b4b',.9);sLine(c,[41,30,52,34,58,32],'#c46b4b',.9);
    sPoly(c,[29,13,32,5,35,13],'#eac477',1);sGem(c,32,39,3.1,'#f45a32');
    for(const [x,y] of [[17,40],[22,47],[42,44],[47,39]])sGem(c,x,y,1.2,'#e7a64f');
  }
}

function beastArtOld(c,t,col){
  c.fillStyle=col;c.strokeStyle=col;c.lineCap='round';
  if(t==='wolf'){
    c.lineWidth=5;c.beginPath();c.moveTo(12,40);c.quadraticCurveTo(2,30,8,20);c.stroke();
    c.beginPath();c.ellipse(29,40,18,10,0,0,7);c.fill();
    c.beginPath();c.ellipse(46,30,9,8,0,0,7);c.fill();
    c.beginPath();c.moveTo(40,24);c.lineTo(42,12);c.lineTo(48,22);c.fill();
    c.beginPath();c.moveTo(47,22);c.lineTo(52,12);c.lineTo(54,24);c.fill();
    c.lineWidth=4;c.beginPath();c.moveTo(16,46);c.lineTo(16,60);c.moveTo(26,48);c.lineTo(26,60);c.moveTo(36,48);c.lineTo(36,60);c.moveTo(42,44);c.lineTo(44,56);c.stroke();
    c.fillStyle='#ffd166';c.beginPath();c.arc(50,28,1.9,0,7);c.fill();
  }else if(t==='golem'){
    c.fillRect(14,24,36,34);c.fillRect(20,8,24,18);c.fillRect(4,28,10,24);c.fillRect(50,28,10,24);
    c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;c.beginPath();c.moveTo(24,34);c.lineTo(32,44);c.lineTo(27,56);c.stroke();
    c.fillStyle='#ffb070';c.fillRect(25,14,5,4);c.fillRect(35,14,5,4);
  }else if(t==='snake'){
    c.lineWidth=11;c.beginPath();c.moveTo(8,56);c.bezierCurveTo(-4,30,44,36,30,20);c.bezierCurveTo(24,8,42,6,46,14);c.stroke();
    c.beginPath();c.arc(48,14,7.5,0,7);c.fill();
    c.fillStyle='#ffd166';c.fillRect(45,11,2.4,2.4);c.fillRect(51,11,2.4,2.4);
    c.strokeStyle='#d9473a';c.lineWidth=1.8;c.beginPath();c.moveTo(55,15);c.lineTo(61,13);c.lineTo(63,10);c.moveTo(61,13);c.lineTo(63,16);c.stroke();
  }else if(t==='bird'){
    c.beginPath();c.moveTo(30,34);c.lineTo(4,18);c.lineTo(12,44);c.fill();
    c.beginPath();c.moveTo(34,34);c.lineTo(60,18);c.lineTo(52,44);c.fill();
    c.beginPath();c.ellipse(32,38,13,10,0,0,7);c.fill();
    c.beginPath();c.arc(42,24,8.5,0,7);c.fill();
    c.fillStyle='#ffd166';c.beginPath();c.moveTo(36,18);c.lineTo(33,5);c.lineTo(42,15);c.fill();
    c.beginPath();c.moveTo(49,22);c.lineTo(58,26);c.lineTo(49,29);c.fill();
    c.fillStyle='#1b1208';c.fillRect(44,21,2.2,2.2);
  }else{
    c.fillStyle='#5a1410';
    c.beginPath();c.moveTo(28,30);c.lineTo(2,8);c.lineTo(8,40);c.lineTo(14,30);c.lineTo(4,56);c.lineTo(28,46);c.fill();
    c.beginPath();c.moveTo(36,30);c.lineTo(62,8);c.lineTo(56,40);c.lineTo(50,30);c.lineTo(60,56);c.lineTo(36,46);c.fill();
    c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.moveTo(32,50);c.quadraticCurveTo(54,62,60,50);c.stroke();
    c.fillStyle=col;c.beginPath();c.ellipse(32,40,14,12,0,0,7);c.fill();
    c.beginPath();c.ellipse(32,22,10,9,0,0,7);c.fill();
    c.fillStyle='#e9e0cc';c.beginPath();c.moveTo(25,15);c.lineTo(21,3);c.lineTo(30,12);c.fill();
    c.beginPath();c.moveTo(39,15);c.lineTo(43,3);c.lineTo(34,12);c.fill();
    c.fillStyle='#ffe066';c.beginPath();c.arc(28,21,2.2,0,7);c.arc(36,21,2.2,0,7);c.fill();
  }
}
function mk(key,fn){const cv=document.createElement('canvas');cv.width=cv.height=256;const g2=cv.getContext('2d');g2.scale(4,4);fn(g2);SPR[key]=cv;SPRU[key]=cv.toDataURL();}
function bakeSprites(){HEROES.forEach((h,i)=>heroRig(h,i));const all=[...MONS,BOSS,...ZONES.map(z=>z.boss)],done=new Set();all.forEach(t=>{if(done.has(t.spr))return;done.add(t.spr);mk(t.spr,c=>beastArt(c,t.art||t.spr,t.col));});}

const figOf=card=>card?card.querySelector('.rig,img'):null;
function sampleKF(kf,t){let i=0;while(i<kf.length-2&&kf[i+1][0]<t)i++;const[t0,x0,y0]=kf[i],[t1,x1,y1]=kf[i+1],u=(t-t0)/((t1-t0)||1);return[x0+(x1-x0)*u,y0+(y1-y0)*u];}
function ghost(src,r0,x,y){const d=document.createElement('img');d.src=src;d.style.cssText=`position:fixed;left:${r0.left+x}px;top:${r0.top+y}px;width:${r0.width}px;height:${r0.height}px;pointer-events:none;z-index:29;opacity:.5;filter:brightness(1.7) saturate(.5)`;document.body.appendChild(d);d.animate([{opacity:.5},{opacity:0,transform:'scale(.94)'}],{duration:300}).finished.then(()=>d.remove());}
function bodyMove(card,dx,dy,o={}){
  const img=figOf(card);if(!img)return null;
  const H=o.h??40,D=o.d??480,f=dx<0?-1:1,r0=img.getBoundingClientRect(),src=img.dataset.src||img.src;
  const kf=[[0,0,0,0,1,1],[.18,-dx*.12,-dy*.12,-10*f,.96,1.04],[.36,dx*.4,dy*.4-8,6*f,1,1],[.45,dx*.85,dy*.85-H,14*f,1.04,.96],[.55,dx,dy,8*f,1.12,.9],[.7,dx*.92,dy*.92,-4*f,1,1],[1,0,0,0,1,1]];
  const cd=img.parentElement;if(cd){cd.style.zIndex='6';setTimeout(()=>{cd.style.zIndex='';},D+80);}
  img.animate(kf.map(k=>({offset:k[0],transform:`translate(${k[1]}px,${k[2]}px) rotate(${k[3]}deg) scale(${f*k[4]},${k[5]})`})),{duration:D,easing:'ease-in-out'});
  [.3,.42].forEach(t=>setTimeout(()=>{const[gx,gy]=sampleKF(kf,t);ghost(src,r0,gx,gy);},t*D));
  return{t:D*0.55};
}
function hitReactOld(card,dir){const img=figOf(card);if(!img)return;const s=dir<0?-1:1;img.animate([{transform:'translate(0,0) rotate(0deg)'},{transform:`translate(${s*12}px,0) rotate(${-8*s}deg)`,offset:.25},{transform:'translate(0,0) rotate(0deg)'}],{duration:340,easing:'ease-out'}).finished.catch(()=>{});}
function castPoseOld(card){const img=figOf(card);if(!img)return;img.animate([{transform:'translate(0,0) scale(1,1)'},{transform:'translate(0,-14px) scale(.97,1.06)',offset:.35},{transform:'translate(0,-6px) scale(1.03,.97)',offset:.7},{transform:'translate(0,0) scale(1,1)'}],{duration:620,easing:'ease-out'}).finished.catch(()=>{});}
const PARTS={};
const RPV={au:[32,34],bl:[28.5,46],ba:[24.5,31],tr:[32,46],hd:[32,27],fl:[35.5,46],fa:[40.5,31],fx:[32,32]};
const partEl=(card,k)=>card?card.querySelector(`.pt[data-p="${k}"]`):null;
function partAnim(card,k,frames,ms){const el=partEl(card,k);if(el)el.animate(frames,{duration:ms});}
const kfr=list=>list.map(([t,d,e])=>({offset:t,transform:`rotate(${d}deg)`,easing:e||'ease-in-out'}));
function rigHTML(u){
  const P=PARTS[u.spr],pt=(k,b)=>{const o=RPV[k]||[32,32];return `<div class="pt" data-p="${k}" style="transform-origin:${o[0]/64*100}% ${o[1]/64*100}%">${b}</div>`;},im=k=>`<img src="${P[k]}" alt="">`;
  return `<div class="rig" data-src="${SPRU[u.spr]}">`+pt('au',im('au'))+pt('bl',im('bl'))+pt('ba',im('ba'))+pt('tr',im('tr'))+pt('hd',im('hd'))+pt('fl',im('fl'))+pt('fa',im('fa')+im('wp'))+pt('fx',im('fx'))+'</div>';
}
function rigCard(u){const d=card(u,true),im=d.querySelector('img'),w=document.createElement('div');w.innerHTML=rigHTML(u);im.replaceWith(w.firstElementChild);d.dataset.acc=u.acc||'';return d;}
function heroRig(h,i){
  // Each cultivator is assembled from animated layers plus a personal Dao aura.
  const ks=['au','bl','ba','tr','hd','fl','fa','wp','fx'],cv={},G={};
  for(const k of ks){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.scale(8,8);cv[k]=c;G[k]=g;}
  auraArt(G.au,h,i);
  ({sword:rigHan,fan:rigLiu,shield:rigThach,staff:rigYan,formation:rigFormation})[h.acc](G,h,SKIN[h.acc]||SKIN.fan);
  xianxiaFinish(G,h,i);
  flourishArt(G.fx,h,i);
  const out={},comp=document.createElement('canvas');comp.width=comp.height=512;const cg=comp.getContext('2d');
  for(const k of ks){out[k]=cv[k].toDataURL();cg.drawImage(cv[k],0,0);}
  const key='h'+i;SPR[key]=comp;SPRU[key]=comp.toDataURL();PARTS[key]=out;
}
function sMat(c,p,col,lw){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=col;c.fill();const g=c.createLinearGradient(p[0],p[1],p[0]+8,p[1]+26);g.addColorStop(0,'rgba(255,250,230,.22)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=g;c.fill();c.strokeStyle=OUT;c.lineWidth=lw||1.2;c.stroke();}
function sHead(c,x,y,rx,ry,skin){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=skin;c.fill();const g=c.createRadialGradient(x-2.5,y-3,1,x,y,rx+1);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(90,40,20,.28)');c.fillStyle=g;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();}
function sEyes(c,x,y,brow,iris,mood){for(const ex of[x-3.6,x+3.6]){sEll(c,ex,y+1,2.1,1.7,'#fbfaf4');sDot(c,ex,y+1.1,1.25,iris);sDot(c,ex,y+1.1,0.6,'#140d08');sDot(c,ex-0.5,y+0.4,0.45,'#ffffff');}sLine(c,[x-6.4,y-2.6+(mood||0),x-2,y-3.5],brow,1.5);sLine(c,[x+2,y-3.5,x+6.4,y-2.6+(mood||0)],brow,1.5);sLine(c,[x-1.2,y+4.4,x,y+5.2,x+1.2,y+4.4],'#8a4a3a',0.8);}

function sGem(c,x,y,r,col){
  const g=c.createRadialGradient(x-r*.35,y-r*.45,.2,x,y,r*1.35);g.addColorStop(0,'#fffde9');g.addColorStop(.22,col);g.addColorStop(1,'#302318');
  c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.78,y-r*.2);c.lineTo(x+r*.5,y+r*.82);c.lineTo(x-r*.55,y+r*.75);c.lineTo(x-r*.85,y-r*.18);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#f4d99a';c.lineWidth=.55;c.stroke();
  sLine(c,[x-r*.35,y-r*.45,x+r*.18,y+r*.25],'rgba(255,255,255,.65)',.55);
}

const CULT_AURA=[
  {glow:'#75dcb3',line:'#c5f8de',deep:'#275c49',rune:'#91e2bf'},
  {glow:'#78d7ed',line:'#e1fbff',deep:'#2e7194',rune:'#9feaff'},
  {glow:'#e8bd6c',line:'#fff0bd',deep:'#765628',rune:'#e6c47b'},
  {glow:'#ff8952',line:'#ffe0a0',deep:'#9b3c24',rune:'#ffb86d'},
  {glow:'#b99ae8',line:'#eadbff',deep:'#50406e',rune:'#d8c2ff'}
];
function sCloud(c,x,y,z,col){
  c.save();c.strokeStyle=col;c.lineWidth=.72;c.lineCap='round';c.beginPath();
  c.moveTo(x-z*1.2,y+z*.25);c.bezierCurveTo(x-z*1.1,y-z*.45,x-z*.35,y-z*.52,x-z*.12,y-z*.08);
  c.bezierCurveTo(x+z*.1,y-z*.75,x+z*.95,y-z*.48,x+z*.72,y+z*.05);
  c.bezierCurveTo(x+z*1.25,y+z*.02,x+z*1.25,y+z*.55,x+z*.72,y+z*.55);
  c.stroke();c.restore();
}
function sOrbit(c,x,y,rx,ry,col,w=0.7,rot=-.18){
  c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore();
}
function auraArt(c,h,i){
  const a=CULT_AURA[i],cx=32,cy=34;
  const glow=c.createRadialGradient(cx,cy,2,cx,cy,30);glow.addColorStop(0,a.glow+'44');glow.addColorStop(.55,a.glow+'20');glow.addColorStop(1,a.glow+'00');
  c.fillStyle=glow;c.beginPath();c.arc(cx,cy,30,0,Math.PI*2);c.fill();
  c.save();c.globalAlpha=.64;
  sOrbit(c,cx,cy,21,27,a.line,.72,-.18);sOrbit(c,cx,cy,17,23,a.glow,.52,.22);
  c.strokeStyle=a.rune;c.lineWidth=.55;
  for(let n=0;n<8;n++){
    const an=n*Math.PI/4-Math.PI/2,x1=cx+Math.cos(an)*22,y1=cy+Math.sin(an)*27,x2=cx+Math.cos(an)*25,y2=cy+Math.sin(an)*30;
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
    sDot(c,cx+Math.cos(an)*24,cy+Math.sin(an)*29,0.75,a.line);
  }
  // A small Dao seal sits behind the upper body, never obscuring the face.
  c.beginPath();c.arc(32,18,8,Math.PI*.12,Math.PI*.88);c.strokeStyle=a.line;c.lineWidth=.65;c.stroke();
  c.beginPath();c.arc(32,18,5.3,Math.PI*1.08,Math.PI*1.92);c.strokeStyle=a.glow;c.lineWidth=.55;c.stroke();
  sGem(c,32,9,1.7,a.glow);
  c.restore();
}
function xianxiaFinish(G,h,i){
  const a=CULT_AURA[i],gold='#e7c477';
  // Silk-streamer edging and traditional cloud brocade on the outer robe.
  if(i===0){
    sLine(G.ba,[15,31,10,38,8,47,11,54],a.line,1.15);sLine(G.ba,[18,34,14,42,13,51],gold,.62);
    sCloud(G.tr,22,37,2.7,a.line);sCloud(G.tr,42,37,2.7,a.line);
    sLine(G.tr,[25,48,22,53,19,58],gold,.8);sGem(G.tr,32,51,1.9,'#83d5ad');
    // Jade hair crown and long hairpin.
    sMat(G.hd,[25,8,28,3,36,3,40,8,37,11,28,11], '#254d40',.9);
    sLine(G.hd,[22,9,43,9],gold,1);sGem(G.hd,32,8,1.9,'#9de2c3');
    sLine(G.hd,[39,10,47,16],gold,.8);sDot(G.hd,47,16,1.1,'#9de2c3');
    sLine(G.wp,[44,35,58,8],'#d9fff0',.65);sDot(G.wp,58,8,1.2,'#c5f8de');
  }else if(i===1){
    sLine(G.ba,[17,34,11,42,9,51,13,58],a.line,1.1);sLine(G.ba,[46,33,52,42,55,51],a.glow,1);
    sCloud(G.tr,22,37,2.8,'#a4d9e7');sCloud(G.tr,42,37,2.8,'#a4d9e7');
    // Lotus crown, pearl earrings and fine falling silk chains.
    for(let k=0;k<5;k++){const an=-Math.PI*.92+k*Math.PI*.46;sEll(G.hd,39+Math.cos(an)*3.1,11+Math.sin(an)*2.3,1.25,2,'#d4f6f5');}
    sGem(G.hd,39,10,1.8,'#b5f0f2');sLine(G.hd,[43,15,47,23],gold,.65);sDot(G.hd,47,24,1.15,'#e4fdff');
    sLine(G.hd,[22,24,19,33],a.line,.65);sDot(G.hd,19,34,1,'#b5f0f2');
    sLine(G.tr,[26,47,23,53,21,58],a.line,.7);sGem(G.tr,22,55,1.3,'#b5f0f2');
    sLine(G.wp,[42,44,57,31],'#e5ffff',.65);sDot(G.wp,57,31,1.2,'#c7f8ff');
  }else if(i===2){
    // Engraved guardian plates and a vertical talisman strip.
    sLine(G.tr,[15,33,20,37,17,42],gold,.9);sLine(G.tr,[49,33,44,37,47,42],gold,.9);
    sCloud(G.tr,22,40,2.5,'#d8c18c');sCloud(G.tr,42,40,2.5,'#d8c18c');
    sMat(G.tr,[29,47,35,47,35,55,32,58,29,55],'#6b512a',.65);sLine(G.tr,[32,48,32,55],a.line,.65);sGem(G.tr,32,51,1.35,'#ffe5a0');
    // A crown crest makes the silhouette read as a celestial guardian.
    sPoly(G.hd,[27,7,29,0,32,6,35,0,38,8,35,11,29,11],gold,.85);sGem(G.hd,32,8,1.6,'#ffe6a0');
    sLine(G.hd,[24,12,19,18],gold,.65);sLine(G.hd,[40,12,45,18],gold,.65);
    sLine(G.wp,[4,31,4,56],'#f0d58b',.7);sDot(G.wp,4,31,1.3,'#fff0b8');
  }else if(i===3){
    // Phoenix-feather mantle, ember-patterned hem and flame crown.
    sPoly(G.ba,[15,37,10,42,13,49,18,44], '#b64e2d',.8);sPoly(G.ba,[45,36,52,41,49,49,44,44], '#e7a247',.8);
    sCloud(G.tr,22,37,2.7,'#ffc17a');sCloud(G.tr,42,37,2.7,'#ffc17a');
    sLine(G.tr,[24,48,21,53,18,58],gold,.8);sLine(G.tr,[40,48,43,53,46,58],gold,.8);
    sPoly(G.hd,[25,9,27,3,31,8,34,1,37,8,41,4,39,12,27,13],'#d85b30',.9);sGem(G.hd,32,8,1.6,'#ffe4a0');
    sLine(G.hd,[23,11,18,18],gold,.8);sLine(G.hd,[40,11,46,17],a.glow,.8);
    sLine(G.wp,[46,17,58,7],'#ffe4ad',.8);sDot(G.wp,58,7,1.6,'#fff0b7');
  }else{
    // Formation cultivator: a geometric talisman crown and seal lines on the robe.
    sLine(G.ba,[15,33,10,42,13,53],a.line,1.05);sLine(G.ba,[47,32,54,41,51,52],a.glow,.9);
    sCloud(G.tr,22,37,2.8,a.line);sCloud(G.tr,42,37,2.8,a.line);
    sLine(G.tr,[26,46,32,51,38,46],a.rune,.85);sGem(G.tr,32,51,1.8,a.glow);
    sPoly(G.hd,[24,10,27,3,32,8,37,3,41,11,37,14,27,14], '#655283',1);
    sGem(G.hd,32,8,2,a.glow);sLine(G.hd,[21,13,16,20],a.line,.7);sLine(G.hd,[43,13,48,20],a.line,.7);
    sLine(G.wp,[45,20,58,8],a.line,.7);sDot(G.wp,58,8,1.5,'#fff4d1');
  }
}
function flourishArt(c,h,i){
  const a=CULT_AURA[i];c.save();c.globalAlpha=.9;
  if(i===0){
    // Three tiny flying sword-lights orbit the sword cultivator.
    for(const [x,y,ang] of [[8,25,-.45],[53,30,.45],[12,48,.2]]){c.save();c.translate(x,y);c.rotate(ang);sPoly(c,[-1,-6,1,-3,1,4,0,7,-1,3],a.line,.55);sLine(c,[0,-4,0,4],'#fff',.45);c.restore();}
    sCloud(c,9,15,3,a.rune);sCloud(c,55,48,2.4,a.rune);
  }else if(i===1){
    // Floating lotus petals and water pearls.
    for(let k=0;k<5;k++){const an=-Math.PI/2+k*Math.PI*2/5,x=32+Math.cos(an)*25,y=34+Math.sin(an)*22;sEll(c,x,y,1.25,2.4,a.line);}
    for(const [x,y,r] of [[9,34,1.4],[54,18,1.2],[53,48,1.5],[15,12,1]]){sDot(c,x,y,r,a.glow);sDot(c,x-.35,y-.45,r*.35,'#fff');}
    sOrbit(c,32,34,25,30,a.line,.45,.25);
  }else if(i===2){
    // Floating seal-stones around a mountain guardian.
    for(const [x,y] of [[8,20],[55,18],[9,49],[54,47]]){sPoly(c,[x,y-2,x+2,y-1,x+2,y+2,x-1,y+2],a.line,.6);sDot(c,x+.3,y-.2,.5,'#fff3c8');}
    sOrbit(c,32,34,25,28,a.line,.55,-.12);
    sLine(c,[8,12,13,8,18,12],a.rune,.55);sLine(c,[46,55,51,59,56,54],a.rune,.55);
  }else if(i===3){
    // Ember sparks and a thin phoenix-wing arc.
    for(const [x,y,r] of [[8,21,1.4],[55,18,1.3],[9,48,1.2],[54,49,1.5],[18,8,1]]){sDot(c,x,y,r,a.glow);sDot(c,x-.25,y-.45,r*.35,'#fff4c5');}
    c.strokeStyle=a.line;c.lineWidth=.75;c.beginPath();c.moveTo(7,35);c.quadraticCurveTo(12,22,23,19);c.moveTo(57,35);c.quadraticCurveTo(52,22,41,19);c.stroke();
  }else{
    for(const [x,y] of [[9,18],[55,19],[10,48],[54,48]]){sOrbit(c,x,y,4,6,a.line,.65,.4);sDot(c,x,y,1.4,a.glow);}
    sOrbit(c,32,34,26,30,a.line,.65,.1);sOrbit(c,32,34,22,25,a.rune,.45,-.4);
    sGem(c,32,7,1.6,a.glow);
  }
  c.restore();
}

function rigHan(G,h,s){
  const r=h.robe,t=h.trim,gold='#e3bd67',jade='#7fc4a5',hair='#111a18';
  // Flowing rear coat and split robe tails.
  sMat(G.ba,[17,29,28,30,25,48,12,57,8,51,13,39], '#173d35',1.4);
  sMat(G.ba,[25,31,30,34,23,50,17,57,19,43], '#245648',1);
  sLine(G.ba,[17,41,14,51,10,54],gold,1.1);sLine(G.ba,[23,42,20,53,17,58],t,1.1);
  sDot(G.ba,13,42,2,gold);sDot(G.ba,13,42,0.8,'#fff0b4');
  // Boots, trousers and robe hem.
  sMat(G.bl,[24,45,32,45,31,59,21,59],'#1d302d');
  sMat(G.bl,[32,45,40,45,44,59,34,59],'#1d302d');
  sMat(G.bl,[20,56,31,56,31,61,19,61],'#201b16');sMat(G.bl,[34,56,44,56,47,61,34,61],'#201b16');
  sLine(G.bl,[22,59,30,59],gold,1);sLine(G.bl,[36,59,44,59],gold,1);
  sMat(G.bl,[19,45,28,46,25,58,17,61],r);sMat(G.bl,[34,46,42,45,47,60,39,58],r);
  sLine(G.bl,[20,49,25,52,23,56],t,1.1);sLine(G.bl,[39,50,43,53,44,57],t,1.1);
  // Layered jade robe, cross-collar and embroidered chest.
  sMat(G.tr,[17,29,25,27,32,31,40,27,47,31,46,49,16,49], '#163c34',1.5);
  sMat(G.tr,[23,29,41,29,45,48,19,48],r,1.2);
  sMat(G.tr,[27,29,37,29,32,42,25,35],'#e9e3cf',1);
  sMat(G.tr,[37,29,42,33,35,42,32,38],'#d5dfd2',1);
  sLine(G.tr,[24,34,31,40,28,48],gold,1.1);sLine(G.tr,[40,34,33,40,37,48],gold,1.1);
  sMat(G.tr,[18,31,24,29,27,38,20,42], '#285b4d',1);
  sMat(G.tr,[40,29,46,31,45,42,39,38], '#285b4d',1);
  sMat(G.tr,[18,42,46,42,45,47,19,47],h.sash,1.1);
  sLine(G.tr,[20,44,44,44],'#fff0b4',0.7);
  sGem(G.tr,32,44,3.1,jade);sLine(G.tr,[32,47,32,52],gold,1);
  sLine(G.tr,[27,34,24,39,26,41],gold,.8);sLine(G.tr,[37,34,40,39,38,41],gold,.8);
  sDot(G.tr,24,32,1.1,gold);sDot(G.tr,40,32,1.1,gold);
  // Neck, tied hair, jade clasp and calm face.
  sMat(G.hd,[28,24,36,24,36,31,28,31],s,1);
  sMat(G.hd,[19,16,21,39,26,49,29,31,36,31,40,49,46,39,45,16,32,8],hair,1.2);
  sMat(G.hd,[22,12,27,5,37,5,42,13,39,22,25,23],hair,1.2);
  sHead(G.hd,32,20,8.2,9,s);
  sMat(G.hd,[23,17,25,10,32,7,39,10,42,18,36,14,31,17,27,14],hair,1.1);
  sMat(G.hd,[29,10,35,10,34,19,31,22],hair,1);
  sEyes(G.hd,32,20,'#1a1712','#55412a',-.15);
  sLine(G.hd,[27,27,32,28,37,27],'#9b5542',.7);
  sEll(G.hd,32,5,4.6,3.3,'#1b2823');sGem(G.hd,32,5,2.1,jade);
  sLine(G.hd,[32,8,32,12],gold,1.1);sDot(G.hd,32,13,1.1,'#f3d98a');
  sLine(G.hd,[23,22,20,36,18,43],hair,2.2);sLine(G.hd,[41,22,44,36,46,42],hair,2.2);
  sLine(G.hd,[24,31,22,39],gold,.65);sLine(G.hd,[40,31,42,39],gold,.65);
  // Forearm guard and a long, bright-edged spirit sword.
  sMat(G.fa,[37,30,44,30,48,41,42,45],r,1.2);
  sMat(G.fa,[40,36,47,38,47,42,41,41],t,1);
  sLine(G.fa,[42,37,46,39],gold,1);sGem(G.fa,45,40,1.5,jade);
  sDot(G.fa,44,44,2.4,s);
  const blade=G.wp.createLinearGradient(43,40,59,9);blade.addColorStop(0,'#7b98a3');blade.addColorStop(.25,'#f8fff3');blade.addColorStop(.55,'#b9d7df');blade.addColorStop(1,'#f6e6b0');
  sPoly(G.wp,[42,40,46,37,60,7,57,17,45,43],blade,1.1);
  sLine(G.wp,[44,39,58,12],'#ffffff',1.2);sLine(G.wp,[46,39,58,17],'#668c9b',.65);
  sPoly(G.wp,[40,39,48,42,46,45,39,42],gold,1);sGem(G.wp,43,42,1.7,'#8ed8c0');
  sLine(G.wp,[42,44,38,49],'#553a25',2.3);sLine(G.wp,[41,43,37,48],'#d8ae55',.8);
  sDot(G.wp,37,49,1.6,gold);
}
function rigLiu(G,h,s){
  const r=h.robe,t=h.trim,sh=h.sash,hair='#29232c',gold='#c6a96c',ice='#a7e5ee';
  // Long hair and translucent trailing sleeves.
  sMat(G.ba,[20,17,24,22,21,43,13,56,8,53,15,35], '#293342',1.2);
  sMat(G.ba,[40,18,44,22,48,42,54,54,47,56,39,39], '#293342',1.2);
  sLine(G.ba,[17,31,14,46,10,53], '#7ca9c6',1.2);sLine(G.ba,[44,30,49,45,53,52],'#7ca9c6',1.2);
  sMat(G.ba,[15,31,23,29,20,43,12,48], '#bad4e1',.8);
  sMat(G.ba,[41,29,49,31,53,48,45,44], '#bad4e1',.8);
  // Pale layered skirt and delicate boots.
  sMat(G.bl,[23,45,32,45,31,60,20,60],'#dcebf0');sMat(G.bl,[33,45,41,45,45,60,34,60],'#dcebf0');
  sMat(G.bl,[18,56,31,56,31,61,17,61],'#32495b');sMat(G.bl,[34,56,45,56,48,61,34,61],'#32495b');
  sLine(G.bl,[20,58,30,58],gold,.9);sLine(G.bl,[36,58,45,58],gold,.9);
  sLine(G.bl,[22,48,25,53,22,57],t,1);sLine(G.bl,[39,48,43,53,44,57],t,1);
  // Silk hanfu, cloud collar and lotus embroidery.
  sMat(G.tr,[17,30,24,27,32,30,40,27,47,31,46,49,17,49],'#a8c8d6',1.2);
  sMat(G.tr,[22,29,42,29,46,48,18,48],r,1.2);
  sMat(G.tr,[26,29,38,29,32,40,25,34],'#f8f5ed',1);
  sMat(G.tr,[38,29,43,34,35,41,32,38],'#dcebf0',1);
  sMat(G.tr,[18,39,46,39,43,44,20,44],sh,1);
  sLine(G.tr,[20,44,44,44],gold,.7);sGem(G.tr,32,42,2.7,'#78c6d2');
  sLine(G.tr,[23,33,27,37,25,41],t,1);sLine(G.tr,[41,33,37,37,39,41],t,1);
  for(const [x,y] of [[25,35],[39,35],[29,38],[35,38]])sGem(G.tr,x,y,1.05,ice);
  sMat(G.tr,[17,31,24,30,25,38,19,42],'#eaf5f5',.8);
  sMat(G.tr,[40,30,47,32,44,42,39,38],'#eaf5f5',.8);
  // Face-framing locks, long hair, flower pin and blue eyes.
  sMat(G.hd,[19,12,22,27,20,48,26,54,28,33,36,33,39,54,46,47,43,24,45,12,32,5],hair,1.2);
  sMat(G.hd,[25,24,39,24,39,31,25,31],s,1);
  sHead(G.hd,32,20,8,8.7,s);
  sMat(G.hd,[23,18,24,10,31,7,39,10,42,19,37,15,32,17,27,14],hair,1.1);
  sMat(G.hd,[29,9,34,8,34,19,30,22],hair,1);
  sEyes(G.hd,32,20,'#352a32','#4f9bb7',-.2);
  sLine(G.hd,[28,27,32,28,36,27],'#bd786f',.6);
  sDot(G.hd,24,24,1.1,'#eaa5a6');sDot(G.hd,40,24,1.1,'#eaa5a6');
  sLine(G.hd,[24,15,18,31,17,41],hair,2);sLine(G.hd,[40,15,46,31,47,41],hair,2);
  // Lotus hair ornament and falling pearl chain.
  for(let i=0;i<6;i++){const a=i*Math.PI/3;sEll(G.hd,40+Math.cos(a)*2.6,12+Math.sin(a)*2.6,1.5,2,'#f4c5d2');}
  sGem(G.hd,40,12,1.8,'#f7e5a9');sLine(G.hd,[42,15,45,21],gold,.7);sDot(G.hd,45,22,1,'#f7e5a9');
  // Wide silk sleeve, hand and ornate folding fan.
  sMat(G.fa,[37,30,44,30,48,42,41,44],r,1);
  sMat(G.fa,[39,34,47,37,46,42,40,41],'#eff7f4',.8);
  sLine(G.fa,[40,37,46,39],t,.9);sDot(G.fa,44,43,2.2,s);
  const fan=G.wp.createRadialGradient(44,42,1,45,32,15);fan.addColorStop(0,'#fffdf1');fan.addColorStop(.55,'#c5eaf0');fan.addColorStop(1,'#5c9eb5');
  G.wp.beginPath();G.wp.moveTo(44,43);G.wp.arc(44,43,17,-2.35,-.35);G.wp.closePath();G.wp.fillStyle=fan;G.wp.fill();G.wp.strokeStyle=gold;G.wp.lineWidth=1.1;G.wp.stroke();
  for(let i=1;i<7;i++){const a=-2.35+i*2/7;sLine(G.wp,[44,43,44+Math.cos(a)*16.5,43+Math.sin(a)*16.5],i%2?'#6da9ba':'#dfc98c',.75);}
  sLine(G.wp,[44,43,58,30],gold,1.2);sGem(G.wp,44,43,2.2,'#77c5d4');
  sLine(G.wp,[44,44,42,58],'#7c5635',2);sLine(G.wp,[44,44,40,57],gold,.7);
  sDot(G.wp,40,58,1.4,'#f5db9a');
}
function rigThach(G,h,s){
  const r=h.robe,gold='#dfb968',metal='#8e8d82',dark='#333b3b',hair='#383127';
  // Broad mantle and segmented armored legs.
  sMat(G.ba,[10,28,22,26,25,43,17,55,9,51,14,39],'#4f3428',1.4);
  sMat(G.ba,[42,27,54,28,56,48,48,55,39,42],'#4f3428',1.4);
  sMat(G.bl,[22,45,31,45,30,59,20,59],'#55534a');sMat(G.bl,[33,45,42,45,45,59,35,59],'#55534a');
  sMat(G.bl,[19,55,31,55,31,61,18,61],'#342c27');sMat(G.bl,[35,55,45,55,48,61,35,61],'#342c27');
  sMat(G.bl,[20,47,29,47,27,53,19,53],metal,.9);sMat(G.bl,[35,47,43,47,46,53,36,53],metal,.9);
  sLine(G.bl,[20,57,30,57],gold,1);sLine(G.bl,[37,57,46,57],gold,1);
  // Heavy cuirass, layered pauldrons and a sun-stone crest.
  sMat(G.tr,[12,29,22,25,32,29,43,25,53,30,49,49,15,49],'#4c463b',1.6);
  sMat(G.tr,[20,29,44,29,46,47,18,47],r,1.2);
  sMat(G.tr,[24,30,40,30,42,44,22,44],metal,1.2);
  sMat(G.tr,[26,31,38,31,36,43,28,43],'#645f52',.9);
  sLine(G.tr,[32,31,32,44],gold,1.2);sGem(G.tr,32,37,3.1,'#e5b95b');
  sMat(G.tr,[12,29,24,25,27,34,20,40,12,38],'#756a55',1.3);
  sMat(G.tr,[40,26,51,29,53,38,44,40,37,34],'#756a55',1.3);
  for(const [x,y] of [[16,31],[21,30],[44,31],[49,33],[24,43],[40,43]])sGem(G.tr,x,y,1.05,gold);
  sMat(G.tr,[17,43,47,43,45,48,19,48],h.sash,1.2);sLine(G.tr,[19,45,45,45],'#f7dda0',.7);
  sLine(G.tr,[22,34,26,38,24,41],gold,.9);sLine(G.tr,[42,34,38,38,40,41],gold,.9);
  // Reinforced neck, stern face and crested helmet.
  sMat(G.hd,[28,23,36,23,36,31,28,31],s,1);
  sMat(G.hd,[20,12,22,28,25,35,32,31,39,35,43,28,44,12],hair,1.1);
  sHead(G.hd,32,19,8.5,9,s);
  sMat(G.hd,[23,19,24,9,32,5,40,9,42,19,38,14,26,14],metal,1.3);
  sMat(G.hd,[25,23,39,23,36,33,32,36,28,33],'#4c4030',1);
  sMat(G.hd,[22,16,25,8,32,3,39,8,42,17,37,13,27,13], '#9d9886',1.2);
  sLine(G.hd,[25,12,32,7,39,12],gold,1.2);sGem(G.hd,32,9,2.1,'#e3b65d');
  sMat(G.hd,[30,3,34,3,37,0,27,0],'#9a2f25',1);
  sEyes(G.hd,32,20,'#30261e','#4a3323',1.1);
  sLine(G.hd,[25,18,29,17],hair,1.8);sLine(G.hd,[35,17,39,18],hair,1.8);
  sLine(G.hd,[28,28,32,30,36,28],'#6f4433',1);
  // Arm bracer and broad round shield.
  sMat(G.fa,[36,29,44,29,49,40,42,45],metal,1.3);
  sMat(G.fa,[39,33,46,35,47,41,41,42],r,1);
  sLine(G.fa,[40,35,46,37],gold,1.2);sGem(G.fa,44,39,1.5,'#e6bd68');sDot(G.fa,44,44,2.4,s);
  sEll(G.wp,13,44,12,13,'#4f5048');sEll(G.wp,13,44,9.5,10.5,'#9a8c69');
  sEll(G.wp,13,44,7.5,8.5,'#57554b');
  G.wp.beginPath();G.wp.arc(13,44,9.6,0,7);G.wp.strokeStyle=gold;G.wp.lineWidth=1.3;G.wp.stroke();
  sPoly(G.wp,[13,35,18,42,13,53,8,42],'#d6b15f',1);sGem(G.wp,13,44,2.5,'#f4d77f');
  for(let i=0;i<8;i++){const a=i*Math.PI/4;sDot(G.wp,13+Math.cos(a)*10.5,44+Math.sin(a)*10.5,1,gold);}
}
function rigYan(G,h,s){
  const r=h.robe,gold='#f0c56d',flame='#f07836',hair='#211311';
  // Flame-like back ribbons and coat tails.
  sMat(G.ba,[18,28,27,28,25,43,19,57,10,54,15,41],'#57231b',1.2);
  sMat(G.ba,[37,29,47,27,52,42,48,56,39,48],'#57231b',1.2);
  sPoly(G.ba,[15,47,20,42,17,53,12,59],flame,1);sPoly(G.ba,[43,44,48,39,49,52,44,58],gold,1);
  sLine(G.ba,[19,42,15,51,12,54],gold,1);sLine(G.ba,[44,39,49,48,51,52],flame,1);
  // Dark leggings, fire-edged boots and robe panels.
  sMat(G.bl,[24,45,32,45,31,59,21,59],'#42231f');sMat(G.bl,[33,45,41,45,45,59,35,59],'#42231f');
  sMat(G.bl,[19,56,31,56,31,61,18,61],'#241817');sMat(G.bl,[35,56,45,56,48,61,35,61],'#241817');
  sMat(G.bl,[22,47,29,47,27,55,21,58],r);sMat(G.bl,[35,47,42,47,46,58,39,55],r);
  sPoly(G.bl,[20,56,24,51,27,57,31,50,31,61,19,61],flame,1);sPoly(G.bl,[35,56,39,51,42,57,46,50,48,61,35,61],gold,1);
  // Vermilion robe, flame lapels and golden talisman clasp.
  sMat(G.tr,[17,29,24,27,32,30,40,27,47,31,46,49,16,49],'#4b1b17',1.4);
  sMat(G.tr,[23,29,41,29,45,48,19,48],r,1.2);
  sMat(G.tr,[26,29,38,29,32,42,25,35],'#f5dfbb',1);
  sMat(G.tr,[38,29,43,34,35,42,32,38],'#f7c98a',1);
  sLine(G.tr,[24,33,29,39,25,46],gold,1.2);sLine(G.tr,[40,33,35,39,39,46],gold,1.2);
  sMat(G.tr,[18,41,46,41,44,47,20,47],h.sash,1.1);sLine(G.tr,[20,43,44,43],'#fff0b1',.8);
  sGem(G.tr,32,44,3.2,'#ff9a43');
  for(const [x,y] of [[23,35],[41,35],[25,39],[39,39]])sDot(G.tr,x,y,.9,'#ffdf8b');
  sPoly(G.tr,[18,31,24,29,26,35,20,39],flame,1);sPoly(G.tr,[40,29,46,31,44,39,38,35],gold,1);
  // Wild high ponytail, ember hair streaks and sharp red eyes.
  sMat(G.hd,[18,14,22,24,20,45,25,51,29,32,36,32,41,51,47,44,44,22,46,14,32,4],hair,1.2);
  sMat(G.hd,[25,24,39,24,39,31,25,31],s,1);
  sHead(G.hd,32,21,8,8.4,s);
  sMat(G.hd,[23,21,24,13,32,9,40,13,41,21,37,16,32,17,26,15],hair,1.1);
  sMat(G.hd,[28,13,33,10,34,20,30,22],hair,1);
  sLine(G.hd,[24,16,20,29,18,39],hair,2.2);sLine(G.hd,[40,15,45,29,46,39],hair,2.2);
  sLine(G.hd,[26,13,30,10,32,10],flame,1.2);sLine(G.hd,[37,14,40,19,42,25],gold,.9);
  sEyes(G.hd,32,21,'#23110d','#c44a27',-.65);
  sLine(G.hd,[27,27,32,28,37,27],'#803c2c',.7);
  sMat(G.hd,[27,10,32,4,41,2,48,5,42,10,35,9],hair,1.2);
  sLine(G.hd,[35,7,42,5,47,6],flame,1.3);sGem(G.hd,32,7,1.7,gold);
  // Sleeve, gold wrist ring and fire-orb staff.
  sMat(G.fa,[37,30,44,30,48,42,42,45],r,1.2);
  sMat(G.fa,[40,35,47,37,47,42,41,42], '#6a261c',1);
  sLine(G.fa,[40,38,47,40],gold,1.2);sGem(G.fa,45,40,1.4,'#ffb75e');sDot(G.fa,44,44,2.3,s);
  sLine(G.wp,[49,60,51,11],'#6d3e24',3.1);sLine(G.wp,[49,60,51,11],gold,.8);
  sPoly(G.wp,[46,21,51,13,56,21,51,25], '#9f4425',1);
  const og=G.wp.createRadialGradient(51,11,1,51,11,10);og.addColorStop(0,'#fff8d6');og.addColorStop(.25,'#ffc66d');og.addColorStop(.55,'#f06c2f');og.addColorStop(1,'rgba(255,60,20,0)');
  G.wp.fillStyle=og;G.wp.beginPath();G.wp.arc(51,11,9,0,7);G.wp.fill();sGem(G.wp,51,11,3,'#fff0ae');
  for(const [x,y] of [[43,19],[58,27],[46,32],[57,43]]){sDot(G.wp,x,y,1.2,flame);sDot(G.wp,x,y,0.45,'#fff0ac');}
}
function rigFormation(G,h,s){
  // Uses the layered silk-robe construction, then replaces the fan with a floating talisman array.
  rigLiu(G,h,s);
  const c=G.wp;c.clearRect(0,0,64,64);
  sLine(c,[49,59,49,12],'#76512d',2.3);sLine(c,[49,59,49,12],h.sash,0.8);
  sPoly(c,[43,12,55,12,57,29,45,30], '#e9d8ad',1.1);sLine(c,[45,16,55,16],h.trim,1);sLine(c,[46,21,54,21],h.trim,.8);sLine(c,[47,25,53,25],h.trim,.8);
  sGem(c,51,11,2.3,'#b89ae8');
  for(const [x,y,r] of [[39,20,3.2],[57,34,2.8],[43,43,2.5]]){sEll(c,x,y,r*1.45,r,'rgba(132,190,167,.28)');sEll(c,x,y,r,r*.68,'#e5d5a6');sLine(c,[x-r*.6,y,x+r*.6,y],h.trim,.7);sDot(c,x,y,1.0,'#fff2c4');}
  sLine(c,[41,28,37,34,39,39],h.sash,1);sLine(c,[55,31,59,37,56,43],h.sash,1);
}

function rigHanOld(G,h,s){
  const r=h.robe,t=h.trim;
  sPoly(G.ba,[20,30,28,30,26,41,19,43],r);sPoly(G.ba,[18,40,25,40,24,44,18,44],t,1.1);sDot(G.ba,20,43,2.2,s);
  sPoly(G.bl,[25,45,34,45,31,61,21,61],r);sShade(G.bl,[25,45,34,45,31,61,21,61]);sPoly(G.bl,[21,57,31,57,31,61,21,61],'#2a1a10',1.1);
  sPoly(G.tr,[23,29,41,29,44,48,20,48],r);sShade(G.tr,[23,29,41,29,44,48,20,48]);
  sPoly(G.tr,[27,29,37,29,32,37],'#e8e0cc',1);
  G.tr.fillStyle=h.sash;G.tr.fillRect(20,41,24,4);G.tr.strokeStyle=OUT;G.tr.lineWidth=1;G.tr.strokeRect(20,41,24,4);
  sPoly(G.tr,[21,45,43,45,44,48,20,48],t,1.1);
  G.hd.fillStyle=s;G.hd.fillRect(29,24,6,6);
  sPoly(G.hd,[27,27,37,27,36,31,28,31],'#8a2e1f',1);
  sEll(G.hd,32,20,8.5,9,s);
  sPoly(G.hd,[23.5,20,25,11,32,7.5,39,11,40.5,20,38,14,33,12,26,14],'#1a1510',1.2);
  sEll(G.hd,32,7,3.2,2.6,'#1a1510');sDot(G.hd,32,5.6,1.1,'#c94a2c');
  sFace(G.hd,32,20,'#1a1510','#1b1208');
  sPoly(G.fa,[37,30,44,30,46,40,41,43],r);sPoly(G.fa,[39,38,46,38,46,41,40,41],t,1.1);sDot(G.fa,44,42,2.3,s);
  sPoly(G.fl,[31,45,40,45,43,61,33,61],r);sShade(G.fl,[31,45,40,45,43,61,33,61]);sPoly(G.fl,[33,57,43,57,43,61,33,61],'#2a1a10',1.1);
  sLine(G.wp,[44,42,51.5,62.7],'#c9d3dc',2.6);sLine(G.wp,[44,42,51.5,62.7],'#f2f6fa',0.9);sLine(G.wp,[41.5,41.5,46.5,42.8],'#c9a45c',2.2);
}
function rigLiuOld(G,h,s){
  const r=h.robe,t=h.trim,sh=h.sash;
  sPoly(G.ba,[21,30,29,30,27,44,12,46,10,40],r);sPoly(G.ba,[18,34,24,33,22,40,12,44],'#c9d9e6',1.1);sDot(G.ba,20,43,2.2,s);
  sPoly(G.bl,[24,45,34,45,36,61,20,61],r);sShade(G.bl,[24,45,34,45,36,61,20,61]);
  sPoly(G.tr,[23,29,41,29,43,48,21,48],r);sShade(G.tr,[23,29,41,29,43,48,21,48]);
  for(const[x,y]of[[26,36],[36,36],[30,42],[24,44],[38,44]])sDot(G.tr,x,y,1.1,t);
  G.tr.fillStyle=sh;G.tr.fillRect(22,40,20,4);G.tr.strokeStyle=OUT;G.tr.lineWidth=1;G.tr.strokeRect(22,40,20,4);
  sPoly(G.tr,[34,40,40,40,42,56,36,52],sh);
  sPoly(G.hd,[21,20,19,50,24,54,28,30,36,30,40,54,45,50,43,20,32,11],'#2a2420');
  G.hd.fillStyle=s;G.hd.fillRect(29,24,6,6);
  sEll(G.hd,32,20,8,8.6,s);
  sPoly(G.hd,[24,20,25,12,32,9,39,12,40,20,36,14,28,14],'#2a2420');
  sPoly(G.hd,[24,20,22,27,26,30,25,20],'#2a2420');sPoly(G.hd,[40,20,42,27,38,30,39,20],'#2a2420');
  for(let i=0;i<5;i++){const a=i*1.257;sDot(G.hd,40+Math.cos(a)*2,12+Math.sin(a)*2,1.3,'#f4a6c0');}
  sDot(G.hd,40,12,0.9,'#ffd166');
  sFace(G.hd,32,20,'#2a2420','#1b1208');
  sDot(G.hd,28,24,1.5,'rgba(230,110,130,.45)');sDot(G.hd,36,24,1.5,'rgba(230,110,130,.45)');
  sPoly(G.fa,[37,30,44,30,46,40,41,43],r);sDot(G.fa,44,42,2.3,s);
  sPoly(G.fl,[32,45,41,45,44,61,30,61],r);sShade(G.fl,[32,45,41,45,44,61,30,61]);sPoly(G.fl,[30,57,44,57,44,61,30,61],t,1.1);
  G.wp.beginPath();G.wp.moveTo(44,42);G.wp.arc(44,42,13,-1.3,-0.2);G.wp.closePath();G.wp.fillStyle='#f4efe2';G.wp.fill();G.wp.strokeStyle=OUT;G.wp.lineWidth=1.2;G.wp.stroke();
  for(let i=1;i<4;i++){const a=-1.3+i*0.28;sLine(G.wp,[44,42,44+Math.cos(a)*12.5,42+Math.sin(a)*12.5],t,0.9);}
  sDot(G.wp,44,42,1.6,'#8a6a2c');
}
function rigThachOld(G,h,s){
  const r=h.robe;
  sPoly(G.ba,[20,30,28,30,26,44,16,46],'#5a2a20');
  sEll(G.ba,15,38,4.2,5,'#8a7a5a');sDot(G.ba,15,38,1.4,'#d8ae55');
  sPoly(G.bl,[25,45,34,45,31,61,21,61],'#5e5446');sPoly(G.bl,[22,52,33,52,31,58,23,58],'#8a7a5a',1);
  sPoly(G.tr,[21,28,43,28,45,48,19,48],r);sShade(G.tr,[21,28,43,28,45,48,19,48]);
  sPoly(G.tr,[24,31,40,31,38,46,26,46],'#8a7f6e');
  sLine(G.tr,[32,33,32,45],'#5a5044',1.2);
  sDot(G.tr,32,38,3,'#d8ae55');sDot(G.tr,32,38,1.4,'#8a6a2c');
  G.tr.fillStyle=h.sash;G.tr.fillRect(19,44,26,5);G.tr.strokeStyle=OUT;G.tr.lineWidth=1;G.tr.strokeRect(19,44,26,5);
  G.hd.fillStyle=s;G.hd.fillRect(29,24,6,6);
  sEll(G.hd,32,19,8.6,9,s);
  sPoly(G.hd,[25,24,39,24,36,33,32,36,28,33],'#3a2e22');
  sLine(G.hd,[29,28,32,30,35,28],'#2a1e14',1);
  sPoly(G.hd,[22,18,24,9,32,5,40,9,42,18,38,14,26,14],'#5a5448');
  sLine(G.hd,[32,5,32,14],'#8a8273',1);
  sPoly(G.hd,[30,4,34,4,36,0,28,0],'#b5352a');
  sLine(G.hd,[25,16,30,17],'#2a1e14',2);sLine(G.hd,[34,17,39,16],'#2a1e14',2);
  sEll(G.hd,28.5,21,1.8,1.3,'#fff');sEll(G.hd,35.5,21,1.8,1.3,'#fff');
  sDot(G.hd,28.5,21.3,1.1,'#1b1208');sDot(G.hd,35.5,21.3,1.1,'#1b1208');
  sPoly(G.fa,[37,30,44,30,46,40,41,43],r);sDot(G.fa,44,42,2.3,s);
  sPoly(G.fl,[31,45,40,45,43,61,33,61],'#5e5446');sPoly(G.fl,[34,52,42,52,41,58,35,58],'#8a7a5a',1);
  sEll(G.wp,47,50.5,9,9,'#6e5a36');
  G.wp.beginPath();G.wp.arc(47,50.5,6.5,0,7);G.wp.strokeStyle='#d8ae55';G.wp.lineWidth=1.2;G.wp.stroke();
  sDot(G.wp,47,50.5,2.8,'#d8ae55');sDot(G.wp,47,50.5,1.2,'#8a6a2c');
}
function rigYanOld(G,h,s){
  const r=h.robe;
  sPoly(G.ba,[20,30,28,30,26,42,19,44],r);sPoly(G.ba,[18,40,25,40,24,44,18,44],h.sash,1.1);sDot(G.ba,20,44,2.2,s);
  sPoly(G.bl,[25,45,34,45,31,61,21,61],r);sShade(G.bl,[25,45,34,45,31,61,21,61]);sPoly(G.bl,[21,57,25,53,28,58,31,52,31,61,21,61],h.trim,1);
  sPoly(G.tr,[23,29,41,29,44,48,20,48],r);sShade(G.tr,[23,29,41,29,44,48,20,48]);
  G.tr.fillStyle=h.sash;G.tr.fillRect(25,38,14,4);G.tr.strokeStyle=OUT;G.tr.lineWidth=1;G.tr.strokeRect(25,38,14,4);
  sPoly(G.hd,[21,20,19,46,24,52,25,30],'#1a1010');sPoly(G.hd,[43,20,45,46,40,52,39,30],'#1a1010');
  G.hd.fillStyle=s;G.hd.fillRect(29,24,6,6);
  sEll(G.hd,32,22,8,8.4,s);
  sPoly(G.hd,[23,22,24,14,32,11,40,14,41,22,39,16,32,14,25,16],'#1a1010');
  sEll(G.hd,32,14,13,3.2,'#2a1a14');
  sPoly(G.hd,[20,14,44,14,38,5,33,0,31,0,27,5],'#2a1a14');
  sPoly(G.hd,[32,8,35,4,33,2,30,4,29,6],'#f0c35a',1);
  sDot(G.hd,24,27,1.3,'#d8ae55');sDot(G.hd,40,27,1.3,'#d8ae55');
  sFace(G.hd,32,23,'#1a1010','#c94a2c');
  sPoly(G.fa,[37,30,44,30,46,40,41,43],r);sDot(G.fa,44,42,2.3,s);
  sPoly(G.fl,[31,45,40,45,43,61,33,61],r);sShade(G.fl,[31,45,40,45,43,61,33,61]);sPoly(G.fl,[33,57,37,53,40,58,43,52,43,61,33,61],h.trim,1);
  sLine(G.wp,[44,58,44,12],'#5a3a22',2.6);sLine(G.wp,[44,58,44,12],'#8a6a40',0.9);
  const og=G.wp.createRadialGradient(44,10,1,44,10,6);og.addColorStop(0,'#fff6c8');og.addColorStop(0.35,'#ffb347');og.addColorStop(1,'rgba(255,90,40,0)');
  G.wp.fillStyle=og;G.wp.beginPath();G.wp.arc(44,10,6,0,7);G.wp.fill();
  sDot(G.wp,44,10,2.6,'#ffd27a');
}
function swordPose(card,ms){
  partAnim(card,'fa',kfr([[0,0],[.3,-150,'ease-out'],[.55,25,'ease-in'],[1,0]]),ms);
  partAnim(card,'tr',kfr([[0,0],[.3,-9],[.55,13,'ease-in'],[1,0]]),ms);
  partAnim(card,'hd',kfr([[0,0],[.3,-7],[.55,9,'ease-in'],[1,0]]),ms);
  partAnim(card,'ba',kfr([[0,0],[.12,30],[.24,-10],[.36,-30],[.48,10],[.6,0],[1,0]]),ms);
  partAnim(card,'fl',kfr([[0,0],[.12,26],[.24,-6],[.36,-24],[.48,6],[.6,0],[1,0]]),ms);
  partAnim(card,'bl',kfr([[0,0],[.12,-22],[.24,6],[.36,24],[.48,-6],[.6,0],[1,0]]),ms);
}
function shieldPose(card,ms){
  partAnim(card,'fa',kfr([[0,0],[.3,-40,'ease-out'],[.55,62,'ease-in'],[1,0]]),ms);
  partAnim(card,'tr',kfr([[0,0],[.3,-7],[.55,12,'ease-in'],[1,0]]),ms);
  partAnim(card,'hd',kfr([[0,0],[.3,-5],[.55,8],[1,0]]),ms);
  partAnim(card,'fl',kfr([[0,0],[.12,24],[.24,-6],[.36,-22],[.48,6],[.6,0],[1,0]]),ms);
  partAnim(card,'bl',kfr([[0,0],[.12,-22],[.24,6],[.36,24],[.48,-6],[.6,0],[1,0]]),ms);
}
function castRig(card,ms){
  partAnim(card,'fa',kfr([[0,0],[.4,-58,'ease-out'],[.7,-36],[1,0]]),ms);
  partAnim(card,'ba',kfr([[0,0],[.4,-42,'ease-out'],[1,0]]),ms);
  partAnim(card,'tr',kfr([[0,0],[.4,-5],[.7,5],[1,0]]),ms);
  partAnim(card,'hd',kfr([[0,0],[.4,-6],[1,0]]),ms);
  partAnim(card,'fl',kfr([[0,0],[.4,10],[1,0]]),ms);
  partAnim(card,'bl',kfr([[0,0],[.4,-10],[1,0]]),ms);
}
function flinchRig(card,dir){const s=dir<0?-1:1;partAnim(card,'hd',kfr([[0,0],[.25,-12*s,'ease-out'],[1,0]]),340);partAnim(card,'tr',kfr([[0,0],[.25,-7*s,'ease-out'],[1,0]]),340);partAnim(card,'fa',kfr([[0,0],[.25,-18*s,'ease-out'],[1,0]]),340);}
function heroPose(card,ms){C&&(C.hit=(C.hit??-1)+1);heroSkillPose(card,C?C.sk:'',C?C.hit:0,ms);}
function hitReact(card,dir){if(partEl(card,'tr')){flinchRig(card,dir);return;}hitReactOld(card,dir);}
function castPose(card){if(partEl(card,'tr')){heroSkillPose(card,C?C.sk:'',C?C.hit:0,620);return;}castPoseOld(card);}
const _OLD_SKP={
  sword:{'Tấn công':{fa:[[0,0],[.3,-130,'ease-out'],[.55,35,'ease-in'],[1,0]],tr:[[0,0],[.3,-8],[.55,13,'ease-in'],[1,0]]},
    'Kiếm Khí Tam Trảm':[
      {fa:[[0,0],[.22,40,'ease-out'],[.48,-70,'ease-in'],[1,0]],tr:[[0,0],[.22,8],[.48,-10,'ease-in'],[1,0]]},
      {fa:[[0,0],[.22,-30,'ease-out'],[.48,70,'ease-in'],[1,0]],tr:[[0,0],[.22,-6],[.48,12,'ease-in'],[1,0]]},
      {fa:[[0,0],[.25,-120,'ease-out'],[.5,-10,'ease-in'],[1,0]],tr:[[0,0],[.25,-10],[.5,16,'ease-in'],[1,0]]}],
    'Vạn Kiếm Quy Tông':{fa:[[0,0],[.35,-175,'ease-out'],[.6,80,'ease-in'],[1,0]],tr:[[0,0],[.35,-14],[.6,16,'ease-in'],[1,0]],fl:[[0,0],[.35,20],[.6,-10],[1,0]],bl:[[0,0],[.35,-18],[.6,10],[1,0]]}},
  fan:{'Tấn công':{fa:[[0,0],[.3,-25,'ease-out'],[.55,60,'ease-in'],[1,0]],tr:[[0,0],[.3,-4],[.55,8,'ease-in'],[1,0]]},
    'Thanh Tâm Chú':{fa:[[0,0],[.5,-110,'ease-out'],[1,-100]],ba:[[0,0],[.5,-100,'ease-out'],[1,-90]],tr:[[0,0],[.5,-4],[1,-2]],hd:[[0,0],[.5,-6],[1,-3]]},
    'Vạn Mộc Hồi Xuân':{fa:[[0,0,'linear'],[1,720]],ba:[[0,0],[.5,-60],[1,0]],tr:[[0,0],[.5,-6],[1,0]],hd:[[0,0],[.5,-4],[1,0]]}},
  shield:{'Tấn công':{fa:[[0,0],[.3,-40,'ease-out'],[.55,62,'ease-in'],[1,0]],tr:[[0,0],[.3,-7],[.55,12,'ease-in'],[1,0]]},
    'Khiêu Khích':{hd:[[0,0],[.3,-18,'ease-out'],[.5,-18],[.7,4],[1,0]],tr:[[0,0],[.3,-12],[.5,-12],[.7,6],[1,0]],fa:[[0,0],[.3,-140,'ease-out'],[.55,30,'ease-in'],[.8,0],[1,0]],ba:[[0,0],[.3,-60],[.55,-60],[1,0]]},
    'Thái Sơn Áp Đỉnh':{fa:[[0,0],[.3,-170,'ease-out'],[.6,-170],[.75,75,'ease-in'],[1,0]],tr:[[0,0],[.3,-10],[.6,-10],[.75,14,'ease-in'],[1,0]],fl:[[0,0],[.3,25],[.6,25],[.75,-15],[1,0]],bl:[[0,0],[.3,-20],[.6,-20],[.75,12],[1,0]]}},
  staff:{'Tấn công':{fa:[[0,0],[.25,-25,'ease-out'],[.5,25,'ease-in'],[1,0]],tr:[[0,0],[.25,-3],[.5,10,'ease-in'],[1,0]]},
    'Hỏa Cầu Thuật':{fa:[[0,0],[.35,-45,'ease-out'],[.6,-40],[.75,20,'ease-in'],[1,0]],tr:[[0,0],[.35,-4],[.75,8],[1,0]]},
    'Phần Thiên Liệt Diễm':{fa:[[0,0,'linear'],[1,360]],tr:[[0,0],[.5,-5],[1,0]],fl:[[0,0],[.5,12],[1,0]],bl:[[0,0],[.5,-12],[1,0]]}}
};
function heroSkillPose(card,name,hit,ms){
  const T=SKP[card.dataset.acc]||{},S0=T[name]||T['Tấn công']||{};
  const sp=Array.isArray(S0)?S0[Math.max(0,hit|0)%S0.length]:S0;
  for(const k of['fa','ba','tr','hd','fl','bl'])if(sp[k])partAnim(card,k,kfr(sp[k]),ms);
}
let CUTK=0;
const SKK={'Hỏa Cầu Thuật':'fireball','Thái Sơn Áp Đỉnh':'slam','Kiếm Khí Tam Trảm':'melee'};
const _OLD_kindF=f=>f.spr==='wolf'?'pounce':'magic';
const shakeEl=el=>{if(el)(figOf(el)||el).animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}],{duration:320}).finished.catch(()=>{});};
function cutIn(src,name,skill,col,ms){
  const c=$('cut'),tk=++CUTK;
  c.style.setProperty('--c',col);c.querySelector('img').src=src;
  c.querySelector('.cn').textContent=name;c.querySelector('.cs').textContent=skill;
  c.hidden=false;
  c.animate([{opacity:0,transform:'translateX(-60px)'},{opacity:1,transform:'translateX(0)',offset:.18},{opacity:1,transform:'translateX(0)',offset:.8},{opacity:0,transform:'translateX(40px)'}],{duration:ms,easing:'ease-out'}).finished.catch(()=>{}).then(()=>{if(tk===CUTK)c.hidden=true;});
  return sleep(ms*0.6);
}
function fxRocks(p){for(let i=0;i<(LOW_POWER_VISUAL?4:7);i++){const an=Math.random()*6.28,r=40+Math.random()*40,d=fxAt(p.x,p.y,'width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:2px;background:#8a6a40;box-shadow:0 0 4px #000');d.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${Math.cos(an)*r}px,${Math.sin(an)*r-30}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:520,easing:'ease-out'}).finished.catch(()=>{}).then(()=>d.remove());}}
async function melee(a,b,col,H){
  const fa=figOf(a)||a,fb=figOf(b)||b,pa=ctrOf(fa),pb=ctrOf(fb);
  if(partEl(a,'fa'))heroPose(a,760);const m=bodyMove(a,(pb.x-pa.x)*0.72,(pb.y-pa.y)*0.72,{h:H,d:760});
  await sleep(m?m.t:280);
  fxSlash(pb,col);shakeEl(b);hitReact(b,pb.x-pa.x);
  await sleep(320);
}
async function meleeV8(a,b,col){
  const pa=ctrOf(a),pb=ctrOf(b);
  a.animate([{transform:'translate(0,0)'},{transform:`translate(${(pb.x-pa.x)*0.7}px,${(pb.y-pa.y)*0.7}px)`,offset:.45,easing:'ease-in'},{transform:'translate(0,0)'}],{duration:440}).finished.catch(()=>{});
  await sleep(190);fxSlash(pb,col);shakeEl(b);
  await sleep(250);
}
async function magic(a,b,col,sz){
  const fa=figOf(a)||a,fb=figOf(b)||b,pa=ctrOf(fa),pb=ctrOf(fb);
  castPose(a);
  await sleep(330);
  await fxProj(pa,pb,col,260,sz);
  shakeEl(b);hitReact(b,pb.x-pa.x);
}
async function magicV8(a,b,col,sz){
  const pa=ctrOf(a),pb=ctrOf(b);
  a.animate([{transform:'scale(1)'},{transform:'scale(1.08)',offset:.4},{transform:'scale(1)'}],{duration:320}).finished.catch(()=>{});
  await sleep(120);
  await fxProj(pa,pb,col,280,sz);shakeEl(b);
}
async function slam(a,b){
  const fa=figOf(a),pa=ctrOf(fa||a),pb=ctrOf(figOf(b)||b),dx=pb.x-pa.x,dy=pb.y-pa.y;if(partEl(a,'fa'))heroSkillPose(a,C?C.sk:'',C?C.hit:0,760);
  if(fa)fa.animate([{offset:0,transform:'translate(0,0) rotate(0deg)'},{offset:.2,transform:'translate(0,10px) rotate(0deg)'},{offset:.5,transform:`translate(${dx*.5}px,${dy*.5-90}px) rotate(-12deg)`},{offset:.8,transform:`translate(${dx*.9}px,${dy*.9}px) rotate(6deg)`},{offset:1,transform:'translate(0,0) rotate(0deg)'}],{duration:760,easing:'ease-in-out'});
  await sleep(600);
  fxRing(pb,'#b8945a',110);fxRocks(pb);shakeEl(b);hitReact(b,dx);
  await sleep(220);
}
async function slamV8(a,b){
  a.animate([{transform:'translateY(0)'},{transform:'translateY(-46px)',offset:.45},{transform:'translateY(0)'}],{duration:520}).finished.catch(()=>{});
  await sleep(300);
  const pb=ctrOf(b);fxRing(pb,'#b8945a',110);fxRocks(pb);shakeEl(b);
  await sleep(230);
}
function sfx(k){
  if(MUTE)return;
  AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const t0=AC.currentTime;
  const tone=(f,d,w,v,at=0,to=0)=>{
    const o=AC.createOscillator(),g=AC.createGain(),s=t0+at;
    o.type=w;o.frequency.setValueAtTime(f,s);
    if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);
    g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(0.001,s+d);
    o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d+0.05);
  };
  const noise=(d,v,at=0)=>{
    const b=AC.createBuffer(1,Math.floor(AC.sampleRate*d),AC.sampleRate),a=b.getChannelData(0);
    for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);
    const s=AC.createBufferSource(),g=AC.createGain();
    s.buffer=b;g.gain.value=v;s.connect(g);g.connect(AC.destination);s.start(t0+at);
  };
  const P={
    step:()=>{const f=152+Math.random()*46;tone(f,0.065,'triangle',0.052,0,f*.72);tone(92,0.045,'sine',0.028,0.006);noise(0.045,0.025,0.002);},
    ui:()=>{tone(760,0.055,'triangle',0.042,0,610);tone(1120,0.038,'sine',0.022,0.014,900);},
    swing:()=>{noise(0.12,0.08);tone(900,0.12,'sine',0.05,0,300);},
    hit:()=>{tone(140,0.2,'square',0.12,0,45);noise(0.1,0.2);},
    crit:()=>{tone(1000,0.25,'triangle',0.1,0,1800);tone(1500,0.2,'sine',0.06,0.04);noise(0.08,0.18);},
    skill:()=>[523,659,784].forEach((f,i)=>tone(f,0.25,'triangle',0.1,i*0.07)),
    ult:()=>{tone(110,0.9,'sawtooth',0.1,0,520);[392,523,659,784].forEach((f,i)=>tone(f,0.5,'sine',0.09,0.2+i*0.09));},
    heal:()=>[660,880,1100].forEach((f,i)=>tone(f,0.3,'sine',0.09,i*0.09)),
    alert:()=>{tone(280,0.35,'sawtooth',0.07,0,760);tone(760,0.25,'sine',0.07,0.3);},
    brk:()=>{tone(1400,0.12,'square',0.07,0,300);noise(0.12,0.16);},
    death:()=>tone(360,0.55,'triangle',0.13,0,70),
    win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,0.35,'triangle',0.12,i*0.12)),
    lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,0.45,'sawtooth',0.07,i*0.18)),
    stairs:()=>[784,988,1175].forEach((f,i)=>tone(f,0.3,'sine',0.1,i*0.1))
  };
  if(P[k])P[k]();
}

let VX=0,VY=0,FACE=1,LT=0;
const kindH=h=>h.acc==='fan'||h.acc==='staff'?'magic':'melee';
const kindFV7=f=>f.spr==='wolf'||f.spr==='golem'?'melee':'magic';
const ctrOf=el=>{if(!el||typeof el.getBoundingClientRect!=='function')return{x:innerWidth/2,y:innerHeight/2};const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};};
const cardEl=(side,i)=>$(side==='h'?'party':'foes').children[i];
function fxAt(x,y,css){const d=document.createElement('div');d.style.cssText=`position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:30;${css}`;document.body.appendChild(d);return d;}
function fxSlash(p,col){const d=fxAt(p.x,p.y,`width:120px;height:10px;margin:-5px 0 0 -60px;border-radius:6px;background:linear-gradient(90deg,transparent,${col},#fff,${col},transparent);box-shadow:0 0 12px ${col}`);return d.animate([{opacity:0,transform:'rotate(-38deg) scaleX(.2)'},{opacity:1,transform:'rotate(-38deg) scaleX(1)',offset:.4},{opacity:0,transform:'rotate(-38deg) scaleX(1.15)'}],{duration:240}).finished.catch(()=>{}).then(()=>d.remove());}
function fxRing(p,col,sz=64){const h=sz/2,d=fxAt(p.x,p.y,`width:${sz}px;height:${sz}px;margin:${-h}px 0 0 ${-h}px;border-radius:50%;border:3px solid ${col};box-shadow:0 0 14px ${col}`);return d.animate([{transform:'scale(.3)',opacity:1},{transform:'scale(1.9)',opacity:0}],{duration:420,easing:'ease-out'}).finished.catch(()=>{}).then(()=>d.remove());}
function fxRingV7(p,col){const d=fxAt(p.x,p.y,`width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;border:3px solid ${col};box-shadow:0 0 14px ${col}`);return d.animate([{transform:'scale(.3)',opacity:1},{transform:'scale(1.9)',opacity:0}],{duration:420,easing:'ease-out'}).finished.catch(()=>{}).then(()=>d.remove());}
function fxProj(a,b,col,dur,sz=18){const h=sz/2,d=fxAt(a.x,a.y,`width:${sz}px;height:${sz}px;margin:${-h}px 0 0 ${-h}px;border-radius:50%;background:radial-gradient(circle,#fff 0%,${col} 45%,transparent 72%);box-shadow:0 0 ${sz*0.7}px ${col}`);return d.animate([{transform:'translate(0,0) scale(.6)'},{transform:`translate(${b.x-a.x}px,${b.y-a.y}px) scale(1.4)`}],{duration:dur,easing:'cubic-bezier(.4,0,.2,1)'}).finished.catch(()=>{}).then(()=>d.remove());}
function fxProjV7(a,b,col,dur){const d=fxAt(a.x,a.y,`width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:radial-gradient(circle,#fff 0%,${col} 45%,transparent 72%);box-shadow:0 0 14px ${col}`);return d.animate([{transform:'translate(0,0) scale(.6)'},{transform:`translate(${b.x-a.x}px,${b.y-a.y}px) scale(1.4)`}],{duration:dur,easing:'cubic-bezier(.4,0,.2,1)'}).finished.catch(()=>{}).then(()=>d.remove());}
function fxHeal(p){for(let i=0;i<(LOW_POWER_VISUAL?4:7);i++){const d=fxAt(p.x+(Math.random()*44-22),p.y+14,'width:7px;height:7px;margin:-3px 0 0 -3px;border-radius:50%;background:#9ff0b8;box-shadow:0 0 8px #9ff0b8');d.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(-${46+Math.random()*34}px)`,opacity:0}],{duration:650+Math.random()*350,delay:i*55,fill:'both'}).finished.catch(()=>{}).then(()=>d.remove());}}
async function strike(fs,fi,ts,ti,col,kind){
  const a=cardEl(fs,fi),b=cardEl(ts,ti);if(!a||!b)return;
  if(kind==='melee'||kind==='pounce'||kind==='dive'){await melee(a,b,col,kind==='dive'?92:kind==='pounce'?62:44);return;}
  if(kind==='fireball'){
    castPose(a);await sleep(300);
    const pa=ctrOf(figOf(a)||a),pb=ctrOf(figOf(b)||b);
    fxProj(pa,pb,'#ffd27a',340,14);
    await fxProj(pa,pb,col,340,30);
    fxRing(pb,col,96);fxRing(pb,'#ffd27a',60);shakeEl(b);hitReact(b,pb.x-pa.x);
    await sleep(200);return;
  }
  if(kind==='slam'){await slam(a,b);return;}
  await magic(a,b,col,18);
}
async function strikeV8(fs,fi,ts,ti,col,kind){
  const a=cardEl(fs,fi),b=cardEl(ts,ti);if(!a||!b)return;
  if(kind==='melee')await melee(a,b,col);
  else if(kind==='fireball'){
    const pa=ctrOf(a),pb=ctrOf(b);
    a.animate([{transform:'scale(1)'},{transform:'scale(1.1)',offset:.4},{transform:'scale(1)'}],{duration:340}).finished.catch(()=>{});
    await sleep(110);
    fxProj(pa,pb,'#ffd27a',340,14);
    await fxProj(pa,pb,col,340,30);
    fxRing(pb,col,96);fxRing(pb,'#ffd27a',60);shakeEl(b);
    await sleep(200);
  }
  else if(kind==='slam')await slam(a,b);
  else await magic(a,b,col,18);
}
async function strikeV7(fs,fi,ts,ti,col,kind){
  const a=cardEl(fs,fi),b=cardEl(ts,ti);if(!a||!b)return;
  fx(fs,fi,fs==='h'?'lungeD':'lungeU');
  await sleep(110);
  const pa=ctrOf(a),pb=ctrOf(b);
  if(kind==='magic')await fxProj(pa,pb,col,300);
  else{fxSlash(pb,col);await sleep(120);}
}
async function strikeAll(fs,fi,ts,tis,col,name){
  const a=cardEl(fs,fi);if(!a)return;
  castPose(a);
  await sleep(160);
  const els=tis.map(ti=>cardEl(ts,ti)).filter(Boolean);
  if(name==='Vạn Kiếm Quy Tông'){
    for(const b of els){const pb=ctrOf(b);for(let i=0;i<6;i++){const d=fxAt(pb.x+(Math.random()*90-45),pb.y-260,`width:6px;height:46px;margin:-23px 0 0 -3px;border-radius:3px;background:linear-gradient(${col},#fff);box-shadow:0 0 10px ${col}`);d.animate([{transform:'translateY(0) rotate(12deg)',opacity:0},{transform:'translateY(0) rotate(12deg)',opacity:1,offset:.2},{transform:'translateY(300px) rotate(12deg)',opacity:0}],{duration:360,delay:i*70}).finished.then(()=>d.remove());}}
    await sleep(380);
    for(const b of els){fxRing(ctrOf(b),col,84);shakeEl(b);}
    await sleep(200);return;
  }
  if(name==='Phần Thiên Liệt Diễm'){
    els.forEach((b,j)=>{const pb=ctrOf(b),d=fxAt(pb.x,pb.y,'width:34px;height:260px;margin:-130px 0 0 -17px;border-radius:17px;background:linear-gradient(180deg,rgba(255,240,180,0),#ffd27a 30%,#ff7a2a 70%,rgba(255,60,20,.2));box-shadow:0 0 22px #ff8a3a');d.animate([{transform:'scaleY(0)',opacity:0},{transform:'scaleY(1)',opacity:1,offset:.35},{transform:'scaleY(1)',opacity:1,offset:.7},{transform:'scaleY(.2)',opacity:0}],{duration:620,delay:j*90,easing:'ease-out'}).finished.then(()=>d.remove());setTimeout(()=>{fxRing(pb,'#ff8a3a',90);shakeEl(b);},240+j*90);});
    await sleep(640);return;
  }
  for(const b of els){fxRing(ctrOf(b),col,80);shakeEl(b);}
  await sleep(200);
}
async function strikeAllV7(fs,fi,ts,tis,col){
  const a=cardEl(fs,fi);if(!a)return;
  fx(fs,fi,fs==='h'?'lungeD':'lungeU');
  await sleep(120);
  for(const ti of tis){const b=cardEl(ts,ti);if(b)fxRing(ctrOf(b),col);}
  await sleep(180);
}

// ========================= LỤC ĐẠO TU VI =========================
// Sáu đại cảnh giới đầu khai mở sáu tầng cơ chế. Các cảnh giới từ Hợp Thể
// trở đi chỉ thăng hoa những cơ chế này, không tạo thêm một nhánh rời rạc.
const ROLE_KITS={
'Kiếm Tu':{main:'Kiếm Ý Luân Hồi',core:'Tập trung một mục tiêu để tích Kiếm Ý. Đủ 3 tầng lập tức giải phóng Kiếm Trận diện rộng, sau đó tiếp tục chuỗi truy trảm.',subs:[
['Nhất Kiếm Định Tâm','Mỗi đòn đánh đơn mục tiêu tích 1 Kiếm Ý trên mục tiêu đang tập trung; đổi mục tiêu sẽ đặt lại chuỗi. Đủ 3 tầng tự động khai Kiếm Trận diện rộng.'],['Kiếm Trận Bạo Phát','Đủ 3 tầng lập tức gây sát thương lên toàn bộ địch, mục tiêu đang tập trung chịu thêm sát thương; kích hoạt ngay cả khi đòn thứ ba kết liễu mục tiêu.'],['Kiếm Ảnh Đồng Hành','Mỗi vòng, đòn đơn mục tiêu đầu tiên gọi Kiếm Ảnh đánh bồi 30% Công; đòn đánh bổ sung không tiêu hao lượt.'],['Thần Niệm Khóa Địch','Đánh trúng mục tiêu đang tụ lực có cơ hội phá thế; mục tiêu bị đánh dấu nhận thêm sát thương.'],['Hư Không Truy Trảm','Kết liễu một địch sẽ chuyển kiếm khí sang kẻ địch yếu nhất.'],['Vạn Kiếm Quy Nhất','Tuyệt kỹ tăng mạnh sát thương lên mục tiêu chủ lực; Kiếm Ý còn dư khuếch đại đòn kết liễu.']]},
'Pháp Tu':{main:'Pháp Ấn Cộng Minh',core:'Mỗi lần đánh diện rộng để lại Pháp Ấn. Đủ 3 ấn trên cùng mục tiêu kích nổ, lan vụ nổ sang toàn bộ địch và tạo chuỗi dư ba.',subs:[
['Linh Hỏa Pháp Ấn','Kỹ năng diện rộng đặt 1 ấn lên mỗi kẻ địch trúng chiêu.'],['Tam Ấn Bạo Liệt','Đủ 3 ấn tự kích nổ, gây sát thương lớn và lan sát thương diện rộng.'],['Pháp Tướng Dư Ba','Sau mỗi 2 lần thi triển diện rộng, tạo một đợt dư ba toàn sân.'],['Ngũ Hành Pháp Vực','Phản ứng nguyên tố làm tăng hiệu quả khống chế/suy yếu; địch trúng pháp vực giảm công.'],['Phá Giáp Liệt Vực','Đòn diện rộng bỏ qua một phần phòng ngự và gây Thiêu Đốt.'],['Thiên Hỏa Liên Hoàn','Tuyệt kỹ kích nổ toàn bộ Pháp Ấn còn tồn tại, mỗi vụ nổ có thể kích hoạt dư ba phụ.']]},
'Thể Tu':{main:'Khí Huyết Phản Chấn',core:'Chuyển sát thương nhận vào thành Khí Huyết, Linh Thuẫn và phản kích. Đỡ đúng thời điểm sẽ tạo phản chấn diện rộng và phá tụ lực.',subs:[
['Bất Hoại Khí Huyết','Mỗi lần nhận đòn tích 1 tầng Khí Huyết, giảm nhẹ sát thương kế tiếp.'],['Hộ Mạch Linh Thuẫn','Đủ 3 tầng tự tạo khiên theo Máu tối đa.'],['Trấn Mạch Hộ Đội','Khi Thể Tu còn sống, toàn đội giảm sát thương nhận vào.'],['Phản Chấn Phá Thế','Hộ Thể đúng lúc địch ra đòn sẽ phản kích và có thể ngắt chiêu tụ lực.'],['Khiêu Khích Nghịch Phạt','Khiêu khích khiến địch ưu tiên đánh Thể Tu; mỗi đòn bị đỡ đều trả sát thương.'],['Thái Sơn Chấn Kích','Đủ 6 tầng Khí Huyết tự động chấn kích toàn bộ địch; Hộ Thể đúng lúc Boss tung tuyệt kỹ cũng phản chấn diện rộng.']]},
'Y Tu':{main:'Dược Linh Thiên Tuần',core:'Hồi máu không chỉ cứu nguy: mỗi lần chữa trị đẩy lượt người được hồi, tạo Phúc Ấn khuếch đại sát thương và mở chuỗi hỗ trợ.',subs:[
['Thanh Tâm Dẫn Lượt','Khi dùng Thanh Tâm Chú, người chơi chọn một đồng đội còn sống; mục tiêu được hồi máu và đẩy 100% lên hành động kế tiếp. Chỉ đẩy một lần mỗi vòng cho mỗi nhân vật.'],['Dưỡng Mạch Thành Thuẫn','Hồi máu vượt mức chuyển thành Linh Thuẫn.'],['Dược Linh Phúc Ấn','Mỗi lần hồi máu tăng sát thương và giảm sát thương nhận vào cho toàn đội.'],['Tịnh Thế Linh Vực','Mỗi lần chữa trị làm suy yếu toàn bộ địch trong thời gian ngắn.'],['Hồi Thiên Hộ Mệnh','Một lần mỗi trận cứu đồng đội khỏi đòn kết liễu và cấp khiên.'],['Vạn Linh Đồng Tâm','Tuyệt kỹ hồi máu toàn đội đẩy các đồng đội còn sống lên trước hàng đợi (mỗi người tối đa một lần/vòng), cấp khiên và kích hoạt hợp kích phụ.']]},
'Trận Tu':{main:'Cửu Cung Trận Đồ',core:'Dựng trận buff toàn đội. Mỗi lần dùng Cửu Cung Trận tích Trận Văn; đủ ba tầng tự kích hoạt Trận Văn Cộng Minh, gọi toàn đội đánh phụ lên cả đàn. Tuyệt kỹ Thiên La Đại Trận cường hóa buff và cho người chơi chọn một đồng đội được đẩy lượt.',subs:[
['Trận Văn Sơ Khai','Mỗi lần dùng Cửu Cung Trận tích 1 Trận Văn. Đủ 3 tầng tự kích hoạt một đợt công kích phụ diện rộng.'],['Cửu Cung Hộ Mạch','Khi dựng trận, toàn đội nhận Linh Thuẫn nhỏ bằng 4% Máu tối đa.'],['Tam Tài Tụ Linh','Trận buff kéo dài thêm 1 lượt và tăng thêm hiệu quả sát thương.'],['Thiên Cơ Điều Động','Khi Trận Văn Cộng Minh kích hoạt, hồi 1 Điểm Đạo Thuật (tối đa 5).'],['Địa Võng Khóa Địch','Đợt cộng minh làm giảm 1 tầng phá thế của toàn bộ yêu thú còn sống.'],['Thiên La Đại Trận','Tuyệt kỹ buff mạnh 3 lượt, gây trận kích toàn sân và cho chọn một đồng đội được đẩy 100% lên hành động kế tiếp.']]}
};
const CULT_MILESTONES=[
 {realm:'Luyện Khí',name:'Đạo Mạch Sơ Khai',theme:{'Kiếm Tu':'Kiếm Ý · Nhất Kiếm Phá Địch','Pháp Tu':'Linh Hỏa · Quần Công Tụ Thế','Thể Tu':'Khí Huyết · Bất Hoại Phản Chấn','Y Tu':'Dược Linh · Phúc Ấn Đồng Đội','Trận Tu':'Trận Văn · Cửu Cung Khai Đồ'},roles:{
  'Kiếm Tu':'Mỗi đòn đánh đơn mục tiêu tích 1 tầng Kiếm Ý (hiển thị ngay trên thẻ Hàn Phong). Đủ 3 tầng sẽ tự động giải phóng Kiếm Trận diện rộng lên toàn bộ yêu thú, không tiêu hao lượt; mục tiêu chính chịu sát thương lớn nhất.','Pháp Tu':'Mỗi lần thi triển kỹ năng diện rộng đặt 1 Pháp Ấn lên từng kẻ địch trúng chiêu. Khi một mục tiêu đủ 3 ấn (từ Trúc Cơ), ấn tự nổ và lan sát thương sang cả đàn; tuyệt kỹ về sau có thể kích nổ toàn bộ ấn còn lại.','Thể Tu':'Mỗi lần bị đánh, Thạch Cương tích 1 Khí Huyết và phản lại 8% sát thương. Đủ 3 lần chịu đòn sẽ tự tạo Linh Thuẫn; các tầng sau mở phản kích diện rộng và phá chiêu tụ lực.','Y Tu':'Khi dùng Thanh Tâm Chú, bạn tự chọn đồng đội được chữa trị. Người đó lập tức được đẩy lên hành động kế tiếp trên thanh tốc độ (100% action advance); đồng thời toàn đội nhận Phúc Ấn tăng sát thương và giảm sát thương nhận vào.'}},
 {realm:'Trúc Cơ',name:'Trúc Cơ Định Đạo',theme:{'Kiếm Tu':'Kiếm Ý Tam Trảm','Pháp Tu':'Đan Hỏa Ấn Ký','Thể Tu':'Hộ Mạch Linh Thuẫn','Y Tu':'Dưỡng Mạch Thành Thuẫn','Trận Tu':'Cửu Cung Hộ Mạch'},roles:{
  'Kiếm Tu':'Đủ ba tầng Kiếm Ý, đòn tiếp theo gây thêm một kiếm kích bằng 45% Công rồi giải phóng Kiếm Ý. Đánh cùng mục tiêu là cách tích lũy nhanh nhất.','Pháp Tu':'Mỗi lần pháp thuật diện rộng đánh trúng một mục tiêu sẽ lưu Đan Hỏa Ấn trên mục tiêu đó. Đủ ba ấn phát nổ, gây sát thương bổ sung và lan một phần vụ nổ sang địch khác.','Thể Tu':'Cứ chịu đủ ba lần công kích sẽ tự tạo Linh Thuẫn bằng 8% Sinh lực tối đa. Khiên hấp thụ sát thương trước khi trừ máu.','Y Tu':'Lượng hồi máu vượt quá máu đã mất được chuyển 35% thành Linh Thuẫn cho người được chữa trị.'}},
 {realm:'Kim Đan',name:'Kim Đan Tụ Thế',theme:{'Kiếm Tu':'Kiếm Ảnh Tùy Thân','Pháp Tu':'Pháp Tướng Dư Ba','Thể Tu':'Trấn Mạch Hộ Đội','Y Tu':'Dược Linh Hóa Thân','Trận Tu':'Tam Tài Tụ Linh'},roles:{
  'Kiếm Tu':'Mỗi vòng một lần, đòn đơn thể gọi Kiếm Ảnh đánh bồi thêm 30% Công lên đúng mục tiêu đang bị tập trung.','Pháp Tu':'Sau mỗi hai lần thi triển pháp thuật diện rộng, Pháp Tướng tạo một đợt dư ba đánh tất cả địch còn sống bằng 25% Công.','Thể Tu':'Khi còn sống, Thạch Cương giảm 8% sát thương toàn đội phải nhận. Cơ chế này cộng dồn với phòng ngự và Hộ Thể nhưng không vượt trần giảm sát thương.','Y Tu':'Đầu mỗi vòng, tự động chữa trị đồng đội có tỷ lệ Sinh lực thấp nhất bằng 4% Sinh lực tối đa. Hồi máu tự động cũng kích hoạt Phúc Ấn.'}},
 {realm:'Nguyên Anh',name:'Nguyên Anh Xuất Khiếu',theme:{'Kiếm Tu':'Thần Niệm Khóa Địch','Pháp Tu':'Ngũ Hành Pháp Vực','Thể Tu':'Phản Chấn Phá Thế','Y Tu':'Tịnh Thế Linh Vực','Trận Tu':'Thiên Cơ Điều Động'},roles:{
  'Kiếm Tu':'Đòn đánh đơn thể đặt Thần Niệm, khiến mục tiêu nhận thêm sát thương từ cả đội. Một lần mỗi trận có thể chém đứt tụ lực của Boss, khiến thần thông bị gián đoạn.','Pháp Tu':'Đòn diện rộng phủ Pháp Vực, làm suy yếu Công kích của những kẻ trúng chiêu trong một lượt.','Thể Tu':'Khi đang Hộ Thể, phản kích được cường hóa mạnh. Nếu đỡ đúng đòn tụ lực, có thể phản chấn làm yêu thú mất lượt.','Y Tu':'Mỗi lần chữa trị, Thủy Nguyệt Tịnh Thế làm suy yếu toàn bộ yêu thú trong một lượt, giảm áp lực lên toàn đội.'}},
 {realm:'Hóa Thần',name:'Hóa Thần Ngự Đạo',theme:{'Kiếm Tu':'Hư Không Truy Trảm','Pháp Tu':'Phá Giáp Liệt Vực','Thể Tu':'Khiêu Khích Nghịch Phạt','Y Tu':'Hồi Thiên Hộ Mệnh','Trận Tu':'Địa Võng Khóa Địch'},roles:{
  'Kiếm Tu':'Khi kết liễu một yêu thú, kiếm khí truy trảm mục tiêu còn sống yếu nhất bằng 55% Công, tối đa một lần mỗi vòng.','Pháp Tu':'Pháp thuật diện rộng bỏ qua 22% hiệu quả Phòng ngự và có xác suất thiêu đốt mục tiêu. Đây là bước tăng sức mạnh rõ rệt khi đối mặt đàn quái.','Thể Tu':'Khiêu Khích kéo dài ba lượt. Trong thời gian này, mỗi kẻ địch đánh vào Thạch Cương đều phải chịu phản kích bổ sung.','Y Tu':'Một lần mỗi trận, khi đồng đội sắp nhận đòn kết liễu, Hồi Thiên giữ họ ở lại với 1 Sinh lực và tạo Linh Thuẫn cứu mạng.'}},
 {realm:'Đăng Thiên',name:'Đăng Thiên Hợp Đạo',theme:{'Kiếm Tu':'Vạn Kiếm Quy Nhất','Pháp Tu':'Thiên Hỏa Pháp Tướng','Thể Tu':'Thái Sơn Bất Động','Y Tu':'Vạn Linh Đồng Tâm','Trận Tu':'Thiên La Đại Trận'},roles:{
  'Kiếm Tu':'Vạn Kiếm Quy Tông chuyển thành tuyệt kỹ đơn mục tiêu: tăng 22% sát thương và xuyên 18% Phòng ngự. Các tầng Kiếm Ý tiếp tục khuếch đại đòn kết liễu.','Pháp Tu':'Phần Thiên Liệt Diễm cường hóa theo số lượng địch: càng đông càng đau. Mỗi lần thi triển thứ ba tạo thêm một đợt Thiên Hỏa bùng nổ trên toàn sân.','Thể Tu':'Toàn đội được giảm thêm sát thương. Khi Hộ Thể, Thạch Cương phản kích toàn bộ yêu thú bằng một đợt chấn kích diện rộng.','Y Tu':'Khi dùng tuyệt kỹ hồi máu toàn đội, kích hoạt Đồng Tâm: tăng mạnh sát thương, Tốc độ và giảm sát thương nhận vào; đồng thời cấp Linh Thuẫn cho cả đội trong ba lượt.'}}
];
// Trận Tu: sáu cảnh giới mở lần lượt các tầng của Cửu Cung Trận Đồ.
const formationMilestones=[
 'Dựng trận lần đầu mở Trận Văn. Mỗi lần Cửu Cung Trận được thi triển tăng 1/3 tầng; đủ ba tầng tự gọi bốn đồng đội đánh phụ diện rộng.',
 'Mỗi lần dựng trận, toàn đội nhận Linh Thuẫn bằng 4% Máu tối đa.',
 'Trận buff kéo dài thêm 1 lượt và tăng hiệu quả khuếch đại sát thương.',
 'Khi Trận Văn Cộng Minh kích hoạt, hồi 1 Điểm Đạo Thuật cho đội (tối đa 5).',
 'Đợt cộng minh làm suy yếu và giảm 1 tầng phá thế của toàn bộ yêu thú còn sống.',
 'Thiên La Đại Trận buff mạnh 3 lượt, gây trận kích toàn sân và cho người chơi chọn một đồng đội được đẩy 100% lên hành động kế tiếp.'
];
CULT_MILESTONES.forEach((m,i)=>{m.roles['Trận Tu']=formationMilestones[i];});

function cultTier(h){return cultInfo(h?.lv||1).tier;}
function cultAsc(h){return Math.max(0,cultTier(h)-5);}
function initCult(h){if(!h.cult)h.cult={};const d=h.cult;for(const [k,v] of Object.entries({swordStacks:0,swordTarget:null,swordEchoRound:-1,interruptUsed:false,areaCasts:0,shield:0,hitsTaken:0,bloodStacks:0,spellEchoRound:-1,reviveUsed:false,tempSpd:0,tempSpdTurns:0,chainRound:-1,guardBurstRound:-1,groupShieldRound:-1,formationMarks:0,formationBurstRound:-1}))if(d[k]===undefined)d[k]=v;return d;}
function resetCultivationBattle(){
  if(!S||!C)return;C.teamBuff=null;C.round=0;
  S.party.forEach(h=>{h.cult={swordStacks:0,swordTarget:null,swordEchoRound:-1,interruptUsed:false,areaCasts:0,shield:0,hitsTaken:0,bloodStacks:0,spellEchoRound:-1,reviveUsed:false,tempSpd:0,tempSpdTurns:0,chainRound:-1,guardBurstRound:-1,groupShieldRound:-1,formationMarks:0,formationBurstRound:-1};});
  C.foes.forEach(f=>{f.fireMark=0;f.divineMark=0;});
}
function afterCultHit(h,f,wasAlive,d,eff,cr){
  const tier=cultTier(h),asc=cultAsc(h),st=initCult(h),role=h.r;
  if(role==='Kiếm Tu'&&h._cultAction!=='aoe'){
    if(st.swordTarget!==f){st.swordTarget=f;st.swordStacks=0;}
    st.swordStacks=Math.min(3,(st.swordStacks||0)+1);
    if(st.swordStacks>=3){
      const targets=C.foes.filter(alive),extra=Math.round(h.atk*(.38+.025*asc));
      banner('KIẾM Ý VIÊN MÃN · KIẾM TRẬN KHAI');
      if(targets.length){
        for(const target of targets){const dealt=Math.round(extra*(target===f?1.35:.72));dmgFoe(target,dealt,'crit');}
        msg(`Kiếm Ý đủ 3 tầng: ${h.n} lập tức giải phóng Kiếm Trận diện rộng lên ${targets.length} mục tiêu, không tiêu hao lượt!`);
      }else msg(`Kiếm Ý của ${h.n} bùng nổ ngay khi đòn thứ ba kết liễu mục tiêu.`);
      st.swordStacks=0;gainDao(10,'Kiếm Ý viên mãn');
    }
    if(tier>=2&&st.swordEchoRound!==C.round&&alive(f)){
      st.swordEchoRound=C.round;const echo=Math.round(h.atk*(.30+.02*asc));dmgFoe(f,echo,'crit');msg(`Kiếm Ảnh tùy thân đánh bồi ${echo} sát thương.`);
    }
    if(tier>=3&&alive(f)){
      f.divineMark=2;f.vuln=Math.max(f.vuln||0,2);
      if((f.primed||f.intent==='charge')&&!st.interruptUsed){f.primed=false;f.intent='staggered';f.stun=true;st.interruptUsed=true;msg(`${h.n} dùng Thần Niệm chém đứt thế tụ lực của ${f.n}!`);}
    }
    if(tier>=4&&wasAlive&&f.hp<=0&&st.chainRound!==C.round){
      const next=C.foes.filter(alive).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
      if(next){st.chainRound=C.round;const chain=Math.round(h.atk*(.55+.025*asc));dmgFoe(next,chain,'crit');msg(`Hư Không Truy Trảm chuyển sát ý sang ${next.n}, gây ${chain} sát thương.`);}
    }
    if(tier>=5&&h._cultSkill==='ult'&&alive(f)){
      const stored=st.swordStacks||0;
      if(stored>0){
        const finisher=Math.round(h.atk*(.34+.18*stored+.025*asc));
        dmgFoe(f,finisher,'crit');st.swordStacks=0;
        banner('VẠN KIẾM QUY NHẤT · KIẾM TÂM TẬN DIỆT');
        msg(`Tuyệt kỹ tiêu thụ ${stored} tầng Kiếm Ý, bồi thêm ${finisher} sát thương xuyên giáp lên mục tiêu.`);
      }
    }
  }
  if(role==='Pháp Tu'&&h._cultAction==='aoe'){
    f.fireMark=(f.fireMark||0)+1;
    if(tier>=1&&f.fireMark>=3){f.fireMark=0;const burst=Math.round(h.atk*(.42+.025*asc));dmgFoe(f,burst,'crit');C.foes.filter(x=>x!==f&&alive(x)).forEach(x=>dmgFoe(x,Math.round(burst*.28)));msg(`Đan Hỏa tam ấn bạo phát, lan hỏa lên toàn đàn yêu thú!`);}
    if(tier>=3){f.weak=Math.max(f.weak||0,1);}
    if(tier>=4&&Math.random()<.28){f.burn=Math.max(f.burn||0,2);}
  }
}
function afterCultArea(h,list){
  if(h.r!=='Pháp Tu')return;
  const tier=cultTier(h),asc=cultAsc(h),st=initCult(h);st.areaCasts++;
  const interval=tier>=5?3:2;
  if(tier>=2&&st.areaCasts%interval===0){
    const targets=C.foes.filter(alive);const ratio=tier>=5?.42:.25;
    if(targets.length){banner('PHÁP TƯỚNG DƯ BA');targets.forEach(f=>dmgFoe(f,Math.round(h.atk*(ratio+.02*asc)),'crit'));msg('Pháp Tướng tạo dư ba, quét thêm toàn bộ địch còn sống.');}
  }
}
function applyHealerBless(healer,area){
  if(!C||!healer)return;
  const tier=cultTier(healer),asc=cultAsc(healer);
  const top=tier>=5&&area;
  const buff={turns:top?3:2,damage:top?.20+.015*asc:.04+.018*tier+.006*asc,guard:top?.10+.008*asc:.02+.012*tier+.004*asc,spd:top?8+asc*2:tier>=4?6+asc:0};
  if(!C.teamBuff)C.teamBuff={...buff};
  else{C.teamBuff.turns=Math.max(C.teamBuff.turns,buff.turns);C.teamBuff.damage=Math.max(C.teamBuff.damage,buff.damage);C.teamBuff.guard=Math.max(C.teamBuff.guard,buff.guard);C.teamBuff.spd=Math.max(C.teamBuff.spd,buff.spd);}
  if(top){msg('Vạn Linh Đồng Tâm: toàn đội được tăng Công kích, Tốc độ và Linh Thuẫn trong ba lượt.');}
}
function cultStatusLabel(h){
  const t=cultTier(h),c=initCult(h);
  if(h.r==='Kiếm Tu'&&t>=0)return `Kiếm Ý ${c.swordStacks}/3 · ${c.swordStacks>=3?'SẮP KHAI TRẬN':''}`;
  if(h.r==='Pháp Tu'&&t>=0){
    const maxMark=Math.max(0,...(C?.foes||[]).map(f=>f.fireMark||0));
    return `Pháp Ấn ${maxMark}/3 · Pháp thuật ${c.areaCasts||0}`;
  }
  if(h.r==='Thể Tu'&&t>=0)return `Khí Huyết ${(c.bloodStacks||0)}/6 · Hộ Mạch ${c.hitsTaken%3}/3${c.shield?` · Thuẫn ${Math.round(c.shield)}`:''}`;
  if(h.r==='Trận Tu'&&t>=0)return `Trận Văn ${(c.formationMarks||0)}/3 · ${C?.teamBuff?`Trận buff ${C.teamBuff.turns} lượt`:'Trận đồ chưa khai'}`;
  if(h.r==='Y Tu'&&t>=0)return `Dược Linh · ${C?.teamBuff?`Phúc Ấn ${C.teamBuff.turns} lượt`:'Đẩy lượt: chọn đồng đội khi hồi máu'}`;
  return '';
}
function onCultRoundStart(){
  if(!C||!S)return;
  const healer=S.party.find(h=>h.r==='Y Tu'&&h.cur>0&&cultTier(h)>=2);
  if(healer){const target=lowest();if(target&&target.cur<target.max*.96){healer._cultAction='heal';heal(target,.04,healer);healer._cultAction=null;msg('Dược Linh Hóa Thân tự động vận chuyển sinh cơ đầu vòng.');}}
}
function cultIncomingDamage(h,f,d,guarded,big){
  const healer=S.party.find(x=>x.r==='Y Tu'&&x.cur>0);
  if(C.teamBuff)d=Math.round(d*(1-Math.min(.32,C.teamBuff.guard||0)));
  const tank=S.party.find(x=>x.r==='Thể Tu'&&x.cur>0);
  if(tank){const tt=cultTier(tank);if(tt>=2)d=Math.round(d*(1-(tt>=5?.14:.08)));}
  const ownTier=cultTier(h),st=initCult(h);
  if(h.r==='Thể Tu'&&ownTier>=0)d=Math.round(d*.94);
  d=Math.round(d*(1-boonRank('body')*.03));
  // Khiên đã có từ trước hấp thụ trước; khi Hồi Thiên kích hoạt, khiên mới được giữ cho lượt sau.
  if(st.shield>0&&d>0){const absorbed=Math.min(st.shield,d);st.shield-=absorbed;d-=absorbed;if(absorbed>0)msg(`${h.n} dùng Linh Thuẫn hấp thụ ${absorbed} sát thương.`);}
  // Thần hộ mệnh của Y Tu: cứu một đồng đội khỏi đòn kết liễu đúng một lần mỗi trận.
  if(h.cur-d<=0&&healer&&cultTier(healer)>=4&&!initCult(healer).reviveUsed){
    initCult(healer).reviveUsed=true;d=Math.max(0,h.cur-1);st.shield+=Math.round(h.max*(.18+.02*cultAsc(healer)));msg(`Hồi Thiên Hộ Mệnh cứu ${h.n} khỏi đòn kết liễu, giữ lại 1 Sinh lực và tạo Linh Thuẫn!`);banner('HỒI THIÊN · MỘT NIỆM BẤT DIỆT');
  }
  return Math.max(0,d);
}
function afterCultIncoming(h,f,d,guarded,raw){
  if(!f||!alive(f))return;
  if(h.r==='Thể Tu'){
    const tier=cultTier(h),asc=cultAsc(h),st=initCult(h);st.hitsTaken++;
    let rate=.08+(tier>=3?.08:0)+(guarded&&tier>=3?.38:0)+boonRank('body')*.06;
    let riposte=Math.round(d*rate);
    if(tier>=4&&h.taunt>0)riposte+=Math.round(h.atk*(.18+.02*asc));
    if(riposte>0){dmgFoe(f,riposte,'crit');msg(`Khí Huyết Phản Chấn trả ${riposte} sát thương về ${f.n}.`);}
    if(tier>=1&&st.hitsTaken%3===0){const shield=Math.round(h.max*(.08+.01*asc));st.shield+=shield;msg(`Thể Tu tích đủ ba lần chịu đòn, ngưng tụ ${shield} Linh Thuẫn.`);}
    st.bloodStacks=(st.bloodStacks||0)+1;
    if(tier>=5&&st.bloodStacks>=6){
      st.bloodStacks=0;const shock=Math.round(h.atk*(.62+.05*asc));
      banner('THÁI SƠN CHẤN KÍCH · KHÍ HUYẾT PHÁ GIỚI');
      C.foes.filter(alive).forEach(x=>dmgFoe(x,shock,'crit'));
      msg(`Khí Huyết đạt sáu tầng: Thạch Cương tự động chấn kích toàn bộ yêu thú, mỗi mục tiêu chịu ${shock} sát thương.`);
      gainDao(12,'Thái Sơn Chấn Kích');
    }
    if(guarded&&tier>=3&&f.primed){f.primed=false;f.intent='staggered';f.stun=true;msg('Phản Chấn Phá Thế đánh tan thần thông đang tụ lực!');}
    if(guarded&&tier>=5&&st.guardBurstRound!==C.round){st.guardBurstRound=C.round;const burst=Math.round(h.atk*(.55+.04*asc));C.foes.filter(alive).forEach(x=>dmgFoe(x,burst,'crit'));banner('THÁI SƠN BẤT ĐỘNG');msg(`Thái Sơn Pháp Thân chấn kích toàn bộ địch, mỗi mục tiêu chịu ${burst} sát thương.`);}
  }
}
let MAP_FRAME_ACTIVE=false;
function wakeMapLoop(){
  if(MAP_FRAME_ACTIVE||!S||$('map-area').hidden||S.open||document.hidden)return;
  MAP_FRAME_ACTIVE=true;
  drawMap(performance.now());
  requestAnimationFrame(frame);
}
function frame(t){
  if(!S||$('map-area').hidden||S.open||document.hidden){MAP_FRAME_ACTIVE=false;return;}
  const dt=Math.min(0.05,((t-LT)||0)/1000);LT=t;
  const k=Math.min(1,dt*14),dp=S.p.x-VX;
  if(dp>0.05)FACE=1;else if(dp<-0.05)FACE=-1;
  VX+=(S.p.x-VX)*k;VY+=(S.p.y-VY)*k;
  let moving=Math.abs(S.p.x-VX)+Math.abs(S.p.y-VY)>.006;
  for(const m of S.mons){
    if(m.vx===undefined||Math.abs(m.vx-m.x)>3||Math.abs(m.vy-m.y)>3){m.vx=m.x;m.vy=m.y;}
    m.vx+=(m.x-m.vx)*k;m.vy+=(m.y-m.vy)*k;
    if(Math.abs(m.x-m.vx)+Math.abs(m.y-m.vy)>.006)moving=true;
  }
  drawMap(t);
  if(moving)requestAnimationFrame(frame);else MAP_FRAME_ACTIVE=false;
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeMapLoop();});
const KEYS={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const tag=(e.target&&e.target.tagName)||'';
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
  if(document.querySelector('#v9-library[open]')||document.getElementById('hhl-codex-modal')||document.getElementById('hhl-talk-overlay'))return;
  if(typeof window.__hhlReconcileUI==='function')window.__hhlReconcileUI();
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k==='Escape'){
    if(S&&!$('panel').hidden){e.preventDefault();closePanel();}
    else if(C&&(C.tmode||C.htmode)&&typeof cancelTarget==='function'){e.preventDefault();cancelTarget();}
    return;
  }
  if(!S||!document.body.classList.contains('game-started'))return;
  if(KEYS[k]){
    if(!C&&!S.open&&!S.routeActive){e.preventDefault();move(...KEYS[k]);}
    return;
  }
  if(k==='i'){e.preventDefault();bag();}
  else if(k==='m'&&!C){e.preventDefault();openMap();}
});
{
  let dpadTimer=0,dpadInterval=0;
  const stopDpad=()=>{if(dpadTimer){clearTimeout(dpadTimer);dpadTimer=0;}if(dpadInterval){clearInterval(dpadInterval);dpadInterval=0;}};
  window.addEventListener('pointerup',stopDpad);
  window.addEventListener('pointercancel',stopDpad);
  window.addEventListener('blur',stopDpad);
  document.querySelectorAll('[data-d]').forEach(b=>{
    const [dx,dy]=b.dataset.d.split(',').map(Number);
    b.addEventListener('pointerdown',e=>{
      e.preventDefault();stopDpad();
      move(dx,dy);
      dpadTimer=setTimeout(()=>{
        dpadInterval=setInterval(()=>{
          if(!S||C||S.open||S.routeActive){stopDpad();return;}
          move(dx,dy);
        },155);
      },240);
    });
    b.addEventListener('pointerleave',stopDpad);
    b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();move(dx,dy);}});
  });
}
let lastSwipeAt=0;
canvas.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
canvas.addEventListener('touchend',e=>{
  const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;
  if(Math.hypot(dx,dy)<24)return;
  lastSwipeAt=Date.now();
  if(Math.abs(dx)>Math.abs(dy))move(Math.sign(dx),0);else move(0,Math.sign(dy));
});
canvas.addEventListener('click',e=>{
  if(Date.now()-lastSwipeAt<350)return;
  if(typeof window.__hhlReconcileUI==='function')window.__hhlReconcileUI();
  if(!S||C||S.open||S.routeActive||!document.body.classList.contains('game-started'))return;
  const r=canvas.getBoundingClientRect(),ox=e.clientX-(r.left+r.width/2),oy=e.clientY-(r.top+r.height/2);
  if(Math.hypot(ox,oy)<14)return;
  if(Math.abs(ox)>Math.abs(oy))move(Math.sign(ox),0);else move(0,Math.sign(oy));
});
$('bag').onclick=()=>bag();
$('battlebag').onclick=()=>bag();
$('rosterb').onclick=()=>openRosterMenu();
$('cultb').onclick=()=>openCultivation();
$('mapb').onclick=()=>openMap();
$('snd').onclick=()=>setSoundMuted(!MUTE);
['a0','a1','a2','a3','a4'].forEach((id,i)=>$(id).onclick=()=>doAct(['basic','skill','ult','guard','combo'][i]));
$('a5').onclick=()=>openTacticalMenu();
if($('cancel-target'))$('cancel-target').onclick=cancelTarget;
syncBattleBag();
function resize(){
  const land=innerWidth>=760&&innerWidth>innerHeight;
  size=Math.max(200,Math.floor(land?Math.min(innerHeight-130,620,innerWidth*0.55):Math.min(innerWidth-20,520)));
  const r=devicePixelRatio||1;
  canvas.style.width=canvas.style.height=size+'px';
  canvas.width=canvas.height=Math.floor(size*r);
  ctx.setTransform(r,0,0,r,0,0);
  if(S)paint();
}
function resizeOld(){
  size=Math.floor(Math.min(innerWidth,520)-20);
  const r=devicePixelRatio||1;
  canvas.style.width=canvas.style.height=size+'px';
  canvas.width=canvas.height=Math.floor(size*r);
  ctx.setTransform(r,0,0,r,0,0);
  if(S)paint();
}
addEventListener('resize',resize);

// ===== INJECTED ANIME / DONGHUA GRAPHICS & ANIMATION ENGINE =====
// =====================================================================
// HỒNG HOANG LỘ — ANIME / DONGHUA CHARACTER ILLUSTRATION ENGINE v2
// Logical space: 256 x 256, baked at 512 x 512 (2x supersampled)
// Layers per hero:
//   au (Dao aura), bh (back hair & ribbons), ba (back arm/sleeve),
//   bl (back leg), tr (torso/hanfu/armor), fl (front leg),
//   hd (head/anime face/hair/ornaments), ey (blink eyelids),
//   fa (front arm/sleeve), wp (weapon/artifact), fx (orbiting spirit FX)
// =====================================================================

const ANIME_SKIN = {
  sword:     { base:'#ffeede', mid:'#f7d6bc', shade:'#dea990', blush:'#ee9390', line:'#5a322b', lip:'#b86058' },
  fan:       { base:'#fff4ed', mid:'#fae0d0', shade:'#e3b2a6', blush:'#f592a8', line:'#5c3133', lip:'#cc6672' },
  shield:    { base:'#f6d8b9', mid:'#e5bc96', shade:'#c48e6c', blush:'#d98672', line:'#4b2a1e', lip:'#9c503e' },
  staff:     { base:'#ffece2', mid:'#f7d0bc', shade:'#dba090', blush:'#f58178', line:'#522421', lip:'#c94c4a' },
  formation: { base:'#fff2ec', mid:'#f2d7cf', shade:'#d4aab2', blush:'#ea94b5', line:'#492a3d', lip:'#b86480' }
};

const ANIME_AURA = [
  { glow:'#59e3b8', hi:'#dbfff3', deep:'#144a3c', accent:'#f2cf7e', rune:'#9cf5d8' }, // Hàn Phong
  { glow:'#63daf7', hi:'#e8fcff', deep:'#185070', accent:'#f7dc92', rune:'#a8f0ff' }, // Liễu Nguyệt
  { glow:'#f2bd55', hi:'#fff3c7', deep:'#6b4218', accent:'#de4c35', rune:'#ffd980' }, // Thạch Cương
  { glow:'#ff7533', hi:'#ffe7b8', deep:'#7a1c12', accent:'#ffd25c', rune:'#ffab6b' }, // Diệm Linh
  { glow:'#b890fa', hi:'#f2e6ff', deep:'#3a2466', accent:'#f2ce7c', rune:'#dbbfff' }  // Tạ Vân Chi
];

function aPath(c, fn) { c.beginPath(); fn(c); }
function aFillStroke(c, fill, stroke, lw = 1.8) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke && lw > 0) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
}
function aGrad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [t, col] of stops) g.addColorStop(t, col);
  return g;
}
function aRad(c, x0, y0, r0, x1, y1, r1, stops) {
  const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
  for (const [t, col] of stops) g.addColorStop(t, col);
  return g;
}
function aCelFill(c, fn, baseFill, shadeCol, hiCol, stroke, lw = 1.8, dx = 8, dy = 6) {
  c.save();
  aPath(c, fn);
  c.fillStyle = baseFill;
  c.fill();
  c.save();
  c.clip();
  if (shadeCol) {
    c.translate(dx, dy);
    aPath(c, fn);
    c.strokeStyle = shadeCol;
    c.lineWidth = Math.max(8, Math.abs(dx) * 1.5 + Math.abs(dy) * 0.9);
    c.stroke();
  }
  if (hiCol) {
    c.translate(-dx * 1.9, -dy * 1.9);
    aPath(c, fn);
    c.strokeStyle = hiCol;
    c.lineWidth = 8.5;
    c.stroke();
  }
  c.restore();
  if (stroke && lw > 0) {
    aPath(c, fn);
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.stroke();
  }
  c.restore();
}
function aCloud(c, x, y, s, col, lw = 1.35) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-s * 1.4, s * 0.28);
  c.bezierCurveTo(-s * 1.35, -s * 0.55, -s * 0.45, -s * 0.65, -s * 0.15, -s * 0.08);
  c.bezierCurveTo(s * 0.1, -s * 0.85, s * 1.15, -s * 0.55, s * 0.85, s * 0.08);
  c.bezierCurveTo(s * 1.45, s * 0.05, s * 1.45, s * 0.65, s * 0.72, s * 0.62);
  c.bezierCurveTo(s * 0.2, s * 0.65, -s * 0.65, s * 0.62, -s * 1.05, s * 0.45);
  c.stroke();
  c.restore();
}
function aSparkle(c, x, y, r, col = '#ffffff', core = '#fffbe8') {
  c.save();
  c.translate(x, y);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(0, -r);
  c.quadraticCurveTo(r * 0.15, -r * 0.15, r, 0);
  c.quadraticCurveTo(r * 0.15, r * 0.15, 0, r);
  c.quadraticCurveTo(-r * 0.15, r * 0.15, -r, 0);
  c.quadraticCurveTo(-r * 0.15, -r * 0.15, 0, -r);
  c.closePath();
  c.fill();
  c.fillStyle = core;
  c.beginPath(); c.arc(0, 0, r * 0.24, 0, Math.PI * 2); c.fill();
  c.restore();
}
function aGem(c, x, y, r, main, hi = '#ffffff', deep = '#2b1810', rim = '#f5d78c') {
  c.save();
  c.translate(x, y);
  const g = aRad(c, -r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.25, [
    [0, hi], [0.28, main], [0.85, deep], [1, deep]
  ]);
  c.beginPath();
  c.moveTo(0, -r * 1.15); c.lineTo(r * 0.85, -r * 0.22); c.lineTo(r * 0.52, r * 0.95);
  c.lineTo(-r * 0.52, r * 0.95); c.lineTo(-r * 0.85, -r * 0.22); c.closePath();
  c.fillStyle = g; c.fill();
  c.strokeStyle = rim; c.lineWidth = Math.max(1.0, r * 0.18); c.lineJoin = 'round'; c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.beginPath(); c.moveTo(-r * 0.15, -r * 0.72); c.lineTo(r * 0.32, -r * 0.18);
  c.lineTo(-r * 0.18, r * 0.08); c.lineTo(-r * 0.48, -r * 0.25); c.closePath(); c.fill();
  c.restore();
}
function aPetal(c, x, y, rx, ry, ang, fill, stroke) {
  c.save();
  c.translate(x, y); c.rotate(ang);
  c.beginPath();
  c.moveTo(0, -ry);
  c.bezierCurveTo(rx * 1.2, -ry * 0.4, rx * 1.0, ry * 0.75, 0, ry);
  c.bezierCurveTo(-rx * 1.0, ry * 0.75, -rx * 1.2, -ry * 0.4, 0, -ry);
  c.closePath();
  aFillStroke(c, fill, stroke, stroke ? 0.9 : 0);
  c.restore();
}
function aTassel(c, x, y, len, col, bead = '#f0cc75', sway = 0) {
  c.save();
  aPath(c, cc => { cc.moveTo(x, y); cc.quadraticCurveTo(x + sway * 0.4, y + len * 0.5, x + sway, y + len); });
  c.strokeStyle = col; c.lineWidth = 2.6; c.lineCap = 'round'; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.32)'; c.lineWidth = 0.8; c.stroke();
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.moveTo(x + sway * 0.45, y + len * 0.45);
    c.quadraticCurveTo(x + sway * 0.8 + i * 1.9, y + len * 0.8, x + sway + i * 2.4, y + len * 1.06);
    c.strokeStyle = col; c.lineWidth = 1.3; c.stroke();
  }
  c.beginPath(); c.arc(x, y, 3.1, 0, Math.PI * 2);
  aFillStroke(c, bead, '#5a3b18', 1.0);
  c.fillStyle = '#fff9d6'; c.beginPath(); c.arc(x - 0.9, y - 0.9, 1.0, 0, Math.PI * 2); c.fill();
  c.restore();
}

// --- Gorgeous v2 Anime Head, Eyes & Soft Translucent Brows Over Bangs ---
// Returns a brow-drawing callback so callers draw hair bangs FIRST, then brows!
function aDrawAnimeFaceV2(G, opts) {
  const c = G.hd, ey = G.ey;
  const {
    cx = 128, cy = 76, w = 25, h = 26,
    jaw = 'soft',
    skin,
    irisTop, irisMid, irisBot,
    pupil = '#160d18',
    lash = '#1c1218',
    browCol = '#201824',
    eyeStyle = 'gentle', // 'sharp' | 'gentle' | 'fierce' | 'stern' | 'wise'
    mouth = 'smile',
    blushAlpha = 0.34,
    eyeScale = 1.0,
    eyeY = 5.2,
    eyeSpacing = 11.4,
    foreheadMark = null,
    earrings = null
  } = opts;

  const faceShape = cc => {
    const chW = jaw === 'strong' ? w * 0.36 : jaw === 'sharp' ? w * 0.26 : w * 0.28;
    const chinY = cy + h * (jaw === 'strong' ? 1.04 : 1.06);
    cc.moveTo(cx - w * 0.94, cy - h * 0.34);
    cc.bezierCurveTo(cx - w * 1.02, cy - h * 1.04, cx + w * 1.02, cy - h * 1.04, cx + w * 0.94, cy - h * 0.34);
    cc.bezierCurveTo(cx + w * 0.96, cy + h * 0.24, cx + w * 0.72, cy + h * 0.74, cx + chW, cy + h * 0.92);
    cc.quadraticCurveTo(cx, chinY + 2, cx - chW, cy + h * 0.92);
    cc.bezierCurveTo(cx - w * 0.72, cy + h * 0.74, cx - w * 0.96, cy + h * 0.24, cx - w * 0.94, cy - h * 0.34);
    cc.closePath();
  };

  // Delicate ears
  for (const s of [-1, 1]) {
    const ex = cx + s * (w * 0.94), ey0 = cy + 3;
    aPath(c, cc => cc.ellipse(ex, ey0, 4.4, 6.6, s * 0.16, 0, Math.PI * 2));
    aFillStroke(c, skin.mid, skin.line, 1.4);
    aPath(c, cc => cc.ellipse(ex - s * 0.5, ey0 + 0.5, 1.8, 3.3, s * 0.12, 0, Math.PI * 2));
    c.fillStyle = skin.shade; c.fill();
    if (earrings) earrings(c, ex, ey0 + 6, s);
  }

  // Face base with smooth airbrushed gradient
  const fGrad = aGrad(c, cx - w * 0.6, cy - h, cx + w * 0.65, cy + h, [
    [0, skin.base], [0.65, skin.mid], [1, skin.shade]
  ]);
  aPath(c, faceShape);
  c.fillStyle = fGrad; c.fill();

  c.save();
  aPath(c, faceShape); c.clip();
  // Soft shadow cast by hair bangs
  const bangSh = aGrad(c, cx, cy - h, cx, cy + 4, [
    [0, 'rgba(135,72,90,0.22)'], [0.6, 'rgba(165,98,110,0.06)'], [1, 'rgba(255,255,255,0)']
  ]);
  c.fillStyle = bangSh; c.fillRect(cx - w - 6, cy - h - 6, w * 2 + 12, h + 10);
  // Subtle cool-side cel shade on cheek edge
  aPath(c, cc => {
    cc.moveTo(cx + w * 0.58, cy - h * 0.4);
    cc.quadraticCurveTo(cx + w * 0.88, cy + h * 0.3, cx + w * 0.22, cy + h * 1.06);
    cc.lineTo(cx + w + 8, cy + h + 8); cc.lineTo(cx + w + 8, cy - h - 8); cc.closePath();
  });
  c.fillStyle = 'rgba(160,90,95,0.10)'; c.fill();

  // Warm rosy airbrush cheek blush
  if (blushAlpha > 0) {
    for (const s of [-1, 1]) {
      const bx = cx + s * (eyeSpacing + 2.4), by = cy + eyeY + 8.8;
      c.save();
      c.globalAlpha = blushAlpha;
      c.fillStyle = aRad(c, bx, by, 1, bx, by, 9.5, [[0, skin.blush], [1, 'rgba(240,140,145,0)']]);
      c.beginPath(); c.ellipse(bx, by, 9.5, 4.6, 0, 0, Math.PI * 2); c.fill();
      c.restore();
      if (blushAlpha >= 0.3) {
        c.fillStyle = 'rgba(255,255,255,0.52)';
        c.beginPath(); c.ellipse(bx + s * 1.5, by - 1.2, 2.2, 0.9, -0.2 * s, 0, Math.PI * 2); c.fill();
      }
    }
  }
  c.restore();

  // Fine colored anime jawline outline
  aPath(c, faceShape);
  c.strokeStyle = skin.line; c.lineWidth = 1.6; c.lineJoin = 'round'; c.stroke();

  if (foreheadMark) foreheadMark(c, cx, cy - 8.5);

  // Sleek almond anime eyes (upper lash drapes slightly over top of iris = charismatic donghua gaze!)
  const drawOneEye = (s) => {
    const ex = cx + s * eyeSpacing, ey0 = cy + eyeY;
    const isFem = eyeStyle === 'gentle' || eyeStyle === 'fierce' || eyeStyle === 'wise';
    const ew = (eyeStyle === 'sharp' ? 9.4 : eyeStyle === 'stern' ? 8.8 : 9.4) * eyeScale;
    const eh = (eyeStyle === 'gentle' ? 7.8 : eyeStyle === 'wise' ? 7.0 : eyeStyle === 'fierce' ? 7.2 : eyeStyle === 'stern' ? 5.6 : 6.4) * eyeScale;
    const outerLift = eyeStyle === 'fierce' ? -2.2 : eyeStyle === 'sharp' ? -1.6 : eyeStyle === 'wise' ? -1.0 : eyeStyle === 'stern' ? -0.9 : -0.5;
    const innerDrop = eyeStyle === 'fierce' ? 1.5 : eyeStyle === 'sharp' ? 0.9 : 0.4;

    // Delicate double-eyelid crease
    c.strokeStyle = 'rgba(130,72,62,0.34)'; c.lineWidth = 1.0; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(ex - s * ew * 0.68, ey0 - eh * 0.95 + innerDrop * 0.4);
    c.quadraticCurveTo(ex, ey0 - eh * 1.38, ex + s * ew * 0.78, ey0 - eh * 0.8 + outerLift * 0.7);
    c.stroke();

    // Almond sclera clip path
    const sclera = cc => {
      cc.moveTo(ex - s * ew, ey0 + innerDrop + 0.5);
      cc.bezierCurveTo(ex - s * ew * 0.45, ey0 - eh * 1.06, ex + s * ew * 0.58, ey0 - eh * 1.08 + outerLift * 0.5, ex + s * ew * 1.05, ey0 + outerLift);
      cc.bezierCurveTo(ex + s * ew * 0.58, ey0 + eh * 0.96, ex - s * ew * 0.48, ey0 + eh * 0.98, ex - s * ew, ey0 + innerDrop + 0.5);
      cc.closePath();
    };
    c.save();
    aPath(c, sclera);
    c.fillStyle = '#fffdf9'; c.fill();
    c.clip();

    // Soft cool shadow across top sclera (signature anime depth!)
    const sSh = aGrad(c, ex, ey0 - eh, ex, ey0 + 1, [
      [0, 'rgba(95,95,140,0.32)'], [1, 'rgba(95,95,140,0)']
    ]);
    c.fillStyle = sSh;
    c.fillRect(ex - ew - 4, ey0 - eh - 4, ew * 2 + 8, eh + 4);

    // Rich multi-layered jewel iris (slightly clipped under top lid for natural cool expression!)
    const ix = ex - s * 0.25, iy = ey0 + 0.1;
    const irx = ew * (isFem ? 0.56 : 0.50);
    const iry = eh * (isFem ? 1.08 : 1.02);
    const ig = aGrad(c, ix, iy - iry * 0.8, ix, iy + iry * 0.85, [
      [0, irisTop], [0.42, irisMid], [0.85, irisBot], [1, '#fffde6']
    ]);
    c.beginPath(); c.ellipse(ix, iy, irx, iry, 0, 0, Math.PI * 2);
    c.fillStyle = ig; c.fill();

    // Glowing lower crescent reflection inside iris
    c.beginPath(); c.ellipse(ix, iy + iry * 0.44, irx * 0.68, iry * 0.34, 0, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,235,0.52)'; c.fill();

    // Subtle iris ring edge
    c.beginPath(); c.ellipse(ix, iy, irx, iry, 0, 0, Math.PI * 2);
    c.strokeStyle = irisTop; c.lineWidth = 1.25; c.stroke();

    // Deep vertical-oval pupil
    c.beginPath(); c.ellipse(ix, iy - iry * 0.04, irx * 0.38, iry * 0.42, 0, 0, Math.PI * 2);
    c.fillStyle = pupil; c.fill();

    // Upper cast shadow across iris
    c.beginPath(); c.ellipse(ix, iy - iry * 0.42, irx * 1.02, iry * 0.55, 0, Math.PI, 0);
    c.fillStyle = 'rgba(18,10,28,0.34)'; c.fill();

    // Crisp jewel catchlights
    c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(ix - irx * 0.34, iy - iry * 0.28, irx * 0.32, iry * 0.24, -0.35, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(ix + irx * 0.34, iy + iry * 0.32, irx * 0.16, 0, Math.PI * 2); c.fill();
    c.globalAlpha = 0.72;
    c.beginPath(); c.arc(ix - irx * 0.16, iy + iry * 0.44, irx * 0.10, 0, Math.PI * 2); c.fill();
    c.globalAlpha = 1;
    c.restore();

    // Thick sculpted winged upper eyelash
    aPath(c, cc => {
      cc.moveTo(ex - s * ew * 1.02, ey0 + innerDrop + 0.7);
      cc.bezierCurveTo(ex - s * ew * 0.42, ey0 - eh * 1.15, ex + s * ew * 0.55, ey0 - eh * 1.18 + outerLift * 0.5, ex + s * ew * (isFem ? 1.32 : 1.18), ey0 + outerLift - (isFem ? 1.9 : 1.0));
      cc.quadraticCurveTo(ex + s * ew * 1.02, ey0 + outerLift + 1.6, ex + s * ew * 0.86, ey0 + outerLift + 0.9);
      cc.bezierCurveTo(ex + s * ew * 0.44, ey0 - eh * 0.72 + outerLift * 0.3, ex - s * ew * 0.42, ey0 - eh * 0.7, ex - s * ew * 0.92, ey0 + innerDrop + 1.0);
      cc.closePath();
    });
    c.fillStyle = lash; c.fill();

    // Extra delicate outer lash flick for female characters
    if (isFem) {
      c.strokeStyle = lash; c.lineWidth = 1.4; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(ex + s * ew * 0.94, ey0 + outerLift + 0.8);
      c.lineTo(ex + s * ew * 1.24, ey0 + outerLift + 1.8);
      c.stroke();
    }

    // Soft subtle lower lash accent
    c.strokeStyle = lash; c.globalAlpha = 0.65; c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(ex - s * ew * 0.36, ey0 + eh * 0.84);
    c.quadraticCurveTo(ex + s * ew * 0.18, ey0 + eh * 0.94, ex + s * ew * 0.74, ey0 + eh * 0.66);
    c.stroke();
    c.globalAlpha = 1;

    // Blink closed eyelid layer (G.ey)
    if (ey) {
      aPath(ey, cc => {
        cc.moveTo(ex - s * (ew + 2.0), ey0 + innerDrop - 0.8);
        cc.bezierCurveTo(ex - s * ew * 0.5, ey0 - eh * 1.32, ex + s * ew * 0.62, ey0 - eh * 1.34 + outerLift * 0.5, ex + s * (ew + 2.8), ey0 + outerLift - 2.2);
        cc.bezierCurveTo(ex + s * ew * 0.78, ey0 + eh * 1.15, ex - s * ew * 0.6, ey0 + eh * 1.2, ex - s * (ew + 2.0), ey0 + innerDrop - 0.8);
        cc.closePath();
      });
      ey.fillStyle = skin.mid; ey.fill();
      ey.beginPath();
      ey.moveTo(ex - s * (ew * 0.94), ey0 + 1.0);
      ey.quadraticCurveTo(ex, ey0 + eh * 0.58, ex + s * (ew * 1.16), ey0 + 0.4 + outerLift * 0.3);
      ey.strokeStyle = lash; ey.lineWidth = 2.4; ey.lineCap = 'round'; ey.stroke();
    }
  };
  drawOneEye(-1);
  drawOneEye(1);

  // Minimalist delicate anime nose (tiny highlight + soft shadow flick)
  c.fillStyle = 'rgba(160,92,82,0.55)';
  c.beginPath(); c.ellipse(cx + 0.8, cy + eyeY + 9.8, 1.0, 1.6, 0.25, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.65)';
  c.beginPath(); c.arc(cx - 0.4, cy + eyeY + 9.2, 0.8, 0, Math.PI * 2); c.fill();

  // Dainty expressive anime mouth
  const my = cy + eyeY + 15.6;
  c.strokeStyle = skin.lip; c.lineWidth = 1.4; c.lineCap = 'round';
  c.beginPath();
  if (mouth === 'smirk') {
    c.moveTo(cx - 4.2, my + 0.5); c.quadraticCurveTo(cx + 0.6, my + 1.5, cx + 5.2, my - 1.0);
  } else if (mouth === 'serene') {
    c.moveTo(cx - 4.0, my); c.quadraticCurveTo(cx, my + 2.4, cx + 4.0, my);
  } else if (mouth === 'firm') {
    c.moveTo(cx - 5.2, my + 0.4); c.quadraticCurveTo(cx, my - 0.4, cx + 5.2, my + 0.4);
  } else if (mouth === 'grin') {
    c.moveTo(cx - 5.0, my - 0.5); c.quadraticCurveTo(cx, my + 4.4, cx + 5.4, my - 1.2);
    c.fillStyle = '#c94f50'; c.fill();
    c.beginPath(); c.moveTo(cx - 3.8, my - 0.1); c.quadraticCurveTo(cx, my + 1.0, cx + 4.2, my - 0.6);
    c.strokeStyle = '#fff8f2'; c.lineWidth = 1.2;
  }
  c.stroke();

  // Return callback to draw translucent anime brows OVER hair bangs!
  return () => {
    for (const s of [-1, 1]) {
      const ex = cx + s * eyeSpacing, ey0 = cy + eyeY;
      const ew = (eyeStyle === 'sharp' ? 9.4 : eyeStyle === 'stern' ? 8.8 : 9.4) * eyeScale;
      const eh = (eyeStyle === 'gentle' ? 7.8 : eyeStyle === 'wise' ? 7.0 : eyeStyle === 'fierce' ? 7.2 : eyeStyle === 'stern' ? 5.6 : 6.4) * eyeScale;
      const by = ey0 - eh - (eyeStyle === 'stern' ? 3.2 : 5.4);
      const bInnerY = eyeStyle === 'fierce' || eyeStyle === 'stern' ? by + 2.8 : eyeStyle === 'sharp' ? by + 1.4 : by + 0.2;
      const bOuterY = eyeStyle === 'fierce' ? by - 2.4 : eyeStyle === 'sharp' ? by - 1.4 : eyeStyle === 'gentle' ? by + 1.2 : by - 0.4;
      c.save();
      c.globalAlpha = 0.78;
      c.strokeStyle = browCol;
      c.lineWidth = eyeStyle === 'stern' ? 2.8 : eyeStyle === 'sharp' ? 2.0 : 1.55;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(ex - s * ew * 0.78, bInnerY);
      c.quadraticCurveTo(ex + s * ew * 0.08, by - 2.0, ex + s * ew * 1.05, bOuterY);
      c.stroke();
      c.restore();
    }
  };
}

// --- Shared Hero Aura Ring (Celestial Xianxia Dao Circle) ---
function aDrawHeroAura(c, i) {
  const a = ANIME_AURA[i];
  const cx = 128, cy = 128;
  const glow = aRad(c, cx, cy - 10, 12, cx, cy, 118, [
    [0, a.glow + '52'], [0.45, a.glow + '20'], [0.8, a.glow + '08'], [1, a.glow + '00']
  ]);
  c.fillStyle = glow; c.fillRect(0, 0, 256, 256);

  // Sacred behind-head Dao halo ring
  c.save();
  c.translate(cx, 78);
  c.globalAlpha = 0.70;
  c.strokeStyle = aGrad(c, -48, -48, 48, 48, [[0, a.hi], [0.5, a.glow], [1, a.accent]]);
  c.lineWidth = 2.4;
  c.beginPath(); c.arc(0, 0, 54, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 1.0; c.setLineDash([7, 6]);
  c.beginPath(); c.arc(0, 0, 62, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]);
  for (let k = 0; k < 8; k++) {
    const an = k * Math.PI / 4;
    c.save(); c.translate(Math.cos(an) * 54, Math.sin(an) * 54); c.rotate(an);
    c.fillStyle = k % 2 === 0 ? a.hi : a.accent;
    c.beginPath(); c.moveTo(-4, 0); c.lineTo(0, -3.2); c.lineTo(5, 0); c.lineTo(0, 3.2); c.closePath(); c.fill();
    c.restore();
  }
  c.restore();

  // Tilted ground/body spirit orbit ellipse
  c.save();
  c.translate(cx, 158); c.rotate(-0.14);
  c.globalAlpha = 0.36; c.strokeStyle = a.hi; c.lineWidth = 1.4;
  c.beginPath(); c.ellipse(0, 0, 90, 30, 0, 0, Math.PI * 2); c.stroke();
  c.globalAlpha = 0.22; c.strokeStyle = a.accent; c.lineWidth = 1.0;
  c.beginPath(); c.ellipse(0, 0, 98, 36, 0, 0, Math.PI * 2); c.stroke();
  c.restore();
}

// =====================================================================
// HERO 0: HÀN PHONG — KIẾM TU (Thanh Liên Kiếm Đạo · Mộc)
// =====================================================================
function aHeroHan(G, h) {
  const s = ANIME_SKIN.sword;
  const line = '#132824', hairD = '#0f1c1e', hairM = '#214242', hairHi = '#6be8c4';
  const robe = '#1d6e58', robeD = '#0f3c30', robeL = '#3aa687', gold = '#edd078', jade = '#78f5c8';

  // BH: Sweeping high warrior ponytail & fluttering teal-ivory silk cloak
  const bh = G.bh;
  aCelFill(bh, c => {
    c.moveTo(114, 34);
    c.bezierCurveTo(64, 48, 42, 98, 50, 156);
    c.bezierCurveTo(60, 130, 72, 112, 66, 174);
    c.bezierCurveTo(84, 148, 98, 108, 104, 136);
    c.bezierCurveTo(114, 108, 122, 76, 126, 40);
    c.closePath();
  }, aGrad(bh, 50, 36, 112, 174, [[0, hairM], [0.55, hairD], [1, '#081012']]), 'rgba(0,0,0,0.28)', 'rgba(110,235,200,0.34)', line, 1.9, 5, 4);

  aCelFill(bh, c => {
    c.moveTo(100, 112);
    c.bezierCurveTo(62, 136, 40, 182, 30, 228);
    c.quadraticCurveTo(64, 214, 78, 230);
    c.quadraticCurveTo(96, 208, 110, 188);
    c.lineTo(124, 120); c.closePath();
  }, aGrad(bh, 36, 116, 120, 228, [[0, robeL], [0.45, robe], [1, robeD]]), 'rgba(5,25,20,0.34)', 'rgba(190,255,230,0.25)', line, 1.8, 6, 4);

  // Fluttering white-jade scarf right
  aCelFill(bh, c => {
    c.moveTo(148, 110); c.bezierCurveTo(192, 116, 220, 148, 230, 194);
    c.bezierCurveTo(212, 168, 192, 148, 160, 128); c.closePath();
  }, aGrad(bh, 148, 112, 230, 194, [[0, '#f2fff9'], [0.65, '#99e8cc'], [1, '#4ca88b']]), null, null, '#1a4f40', 1.4);

  // Gold ribbon tail left
  aCelFill(bh, c => {
    c.moveTo(106, 146); c.bezierCurveTo(78, 172, 62, 210, 48, 240);
    c.quadraticCurveTo(68, 232, 78, 214); c.quadraticCurveTo(94, 188, 116, 156); c.closePath();
  }, aGrad(bh, 48, 148, 116, 240, [[0, gold], [0.55, '#c9973b'], [1, '#855c1d']]), null, null, '#4d3310', 1.4);

  // BA: Back arm in sword-mudra stance
  aCelFill(G.ba, c => {
    c.moveTo(106, 112); c.bezierCurveTo(84, 122, 74, 144, 78, 168);
    c.quadraticCurveTo(92, 166, 102, 156); c.quadraticCurveTo(110, 136, 116, 120); c.closePath();
  }, aGrad(G.ba, 76, 112, 114, 168, [[0, robeL], [0.6, robe], [1, robeD]]), 'rgba(0,0,0,0.22)', 'rgba(180,255,225,0.28)', line, 1.8, 5, 4);
  aPath(G.ba, c => { c.moveTo(80, 162); c.quadraticCurveTo(92, 159, 100, 152); }); aFillStroke(G.ba, null, gold, 2.8);
  aPath(G.ba, c => { c.ellipse(86, 171, 6.6, 5.6, 0.3, 0, Math.PI * 2); }); aFillStroke(G.ba, s.mid, s.line, 1.5);
  aPath(G.ba, c => { c.moveTo(82, 175); c.lineTo(74, 183); c.moveTo(85, 176); c.lineTo(78, 185); }); aFillStroke(G.ba, null, s.line, 2.0);

  // BL & FL: Sleek agile legs & dark boots
  aCelFill(G.bl, c => { c.moveTo(110, 168); c.lineTo(126, 168); c.lineTo(118, 224); c.lineTo(98, 224); c.closePath(); }, '#1b2c2a', 'rgba(0,0,0,0.26)', null, line, 1.7);
  aCelFill(G.bl, c => { c.moveTo(96, 220); c.lineTo(118, 220); c.lineTo(118, 238); c.quadraticCurveTo(96, 242, 86, 236); c.quadraticCurveTo(86, 226, 96, 220); c.closePath(); }, '#16181c', null, null, '#0c0d10', 1.7);
  aPath(G.bl, c => { c.moveTo(95, 222); c.lineTo(116, 222); }); aFillStroke(G.bl, null, gold, 2.0);

  aCelFill(G.fl, c => { c.moveTo(132, 168); c.lineTo(152, 168); c.lineTo(162, 224); c.lineTo(140, 224); c.closePath(); }, '#213633', 'rgba(0,0,0,0.24)', null, line, 1.7);
  aCelFill(G.fl, c => { c.moveTo(140, 220); c.lineTo(162, 220); c.lineTo(174, 236); c.quadraticCurveTo(162, 243, 140, 239); c.closePath(); }, '#181c20', null, null, '#0c0d10', 1.7);
  aPath(G.fl, c => { c.moveTo(141, 222); c.lineTo(161, 222); }); aFillStroke(G.fl, null, gold, 2.0);

  // TR: Sleek waisted Xianxia hanfu + split ivory/emerald panels
  const tr = G.tr;
  aCelFill(tr, c => {
    c.moveTo(108, 148); c.lineTo(128, 148);
    c.bezierCurveTo(124, 184, 114, 212, 92, 230);
    c.quadraticCurveTo(92, 200, 102, 166); c.closePath();
  }, aGrad(tr, 92, 150, 128, 230, [[0, '#f6fcf9'], [0.6, '#d3ede3'], [1, '#79bfa8']]), 'rgba(20,70,55,0.18)', null, line, 1.6);
  aCelFill(tr, c => {
    c.moveTo(128, 148); c.lineTo(150, 148);
    c.bezierCurveTo(160, 178, 172, 204, 174, 230);
    c.quadraticCurveTo(146, 218, 134, 198); c.closePath();
  }, aGrad(tr, 128, 150, 174, 230, [[0, robeL], [0.5, robe], [1, robeD]]), 'rgba(0,0,0,0.22)', 'rgba(180,255,225,0.2)', line, 1.7);
  aCloud(tr, 153, 206, 6.8, gold, 1.3);
  aCelFill(tr, c => { c.moveTo(118, 152); c.lineTo(138, 152); c.lineTo(144, 222); c.lineTo(112, 222); c.closePath(); }, '#143830', null, null, line, 1.4);

  // Fitted upper torso
  aCelFill(tr, c => {
    c.moveTo(106, 110); c.quadraticCurveTo(128, 102, 152, 112);
    c.lineTo(154, 150); c.lineTo(104, 150); c.closePath();
  }, aGrad(tr, 104, 108, 154, 152, [[0, '#2f8a71'], [0.55, robe], [1, robeD]]), 'rgba(0,0,0,0.22)', 'rgba(190,255,225,0.28)', line, 1.8);
  // Ivory Y-collar
  aPath(tr, c => { c.moveTo(115, 107); c.lineTo(128, 134); c.lineTo(141, 107); c.lineTo(135, 105); c.lineTo(128, 122); c.lineTo(121, 105); c.closePath(); });
  aFillStroke(tr, '#f7fcf9', line, 1.3);
  aPath(tr, c => { c.moveTo(115, 108); c.lineTo(138, 146); c.moveTo(141, 108); c.lineTo(126, 134); }); aFillStroke(tr, null, gold, 2.2);
  // Sleek jade-silver pauldrons
  for (const [sgn, x0, x1] of [[-1, 96, 120], [1, 138, 162]]) {
    aCelFill(tr, c => {
      c.moveTo(x0, 110); c.quadraticCurveTo((x0 + x1) / 2, 102, x1, 110);
      c.lineTo(x1 - sgn * 3, 122); c.quadraticCurveTo((x0 + x1) / 2, 124, x0 + sgn * 3, 118); c.closePath();
    }, aGrad(tr, x0, 106, x1, 124, [[0, '#e8f7f1'], [0.55, '#89afa3'], [1, '#395a50']]), null, null, line, 1.5);
  }
  // Ornate slim belt + jade pendant
  aCelFill(tr, c => {
    c.moveTo(102, 146); c.quadraticCurveTo(128, 152, 154, 146);
    c.lineTo(153, 159); c.quadraticCurveTo(128, 165, 103, 159); c.closePath();
  }, aGrad(tr, 102, 146, 154, 162, [[0, '#f7da86'], [0.5, gold], [1, '#8c6122']]), null, null, '#4d3210', 1.6);
  aGem(tr, 128, 154, 6.4, jade, '#eafff6', '#0e4c3a', gold);
  aTassel(tr, 128, 161, 30, jade, gold, -3);

  // HD: Slender neck, handsome sharp anime face & lush asymmetric hair!
  const hd = G.hd;
  aCelFill(hd, c => { c.moveTo(121, 94); c.lineTo(135, 94); c.lineTo(137, 113); c.lineTo(119, 113); c.closePath(); }, s.mid, s.shade, null, s.line, 1.4, 3, 2);

  // Back hair crown cap (leaves neck & white collar cleanly visible!)
  aCelFill(G.bh, c => {
    c.moveTo(90, 68); c.bezierCurveTo(84, 104, 88, 136, 98, 156);
    c.lineTo(158, 156); c.bezierCurveTo(168, 134, 172, 104, 166, 68); c.closePath();
  }, hairD, null, null, line, 1.6);
  // Flowing silk crown ribbon arcs behind ponytail
  aCelFill(G.bh, c => {
    c.moveTo(116, 26); c.bezierCurveTo(86, 10, 56, 26, 46, 56);
    c.quadraticCurveTo(72, 34, 116, 34); c.closePath();
  }, aGrad(G.bh, 46, 14, 116, 56, [[0, "#c8fff0"], [0.6, "#3bc49c"], [1, "#165c49"]]), null, null, "#134a3a", 1.3);

  const drawBrows = aDrawAnimeFaceV2(G, {
    cx: 129, cy: 76, w: 24.5, h: 25.5, jaw: 'sharp', skin: s,
    irisTop: '#083a31', irisMid: '#26b08a', irisBot: '#a3ffe0',
    browCol: '#132422', lash: '#0d1a19',
    eyeStyle: 'sharp', mouth: 'smirk', blushAlpha: 0.14, eyeScale: 0.96, eyeY: 5.0, eyeSpacing: 11.2,
    foreheadMark: (c, x, y) => {
      c.save(); c.beginPath(); c.moveTo(x, y - 4.5); c.lineTo(x + 2.2, y); c.lineTo(x, y + 4.8); c.lineTo(x - 2.2, y); c.closePath();
      aFillStroke(c, jade, '#145946', 0.8); c.restore();
    }
  });

  // Lush asymmetric Xianxia swordsman bangs (tapered wisps sweeping across brow!)
  aCelFill(hd, c => {
    c.moveTo(92, 56);
    // Left sweeping lock framing jaw
    c.bezierCurveTo(82, 76, 86, 102, 98, 116);
    c.quadraticCurveTo(101, 98, 105, 82);
    // Asymmetric sweeping front strands
    c.bezierCurveTo(108, 68, 111, 66, 114, 79);
    c.bezierCurveTo(116, 62, 120, 56, 126, 75);
    c.bezierCurveTo(129, 54, 136, 52, 141, 72);
    c.bezierCurveTo(145, 56, 150, 58, 152, 80);
    // Right sleek cheek lock
    c.bezierCurveTo(155, 96, 155, 108, 158, 116);
    c.bezierCurveTo(170, 100, 174, 68, 162, 42);
    c.bezierCurveTo(148, 20, 108, 20, 92, 46);
    c.closePath();
  }, aGrad(hd, 96, 22, 160, 120, [[0, hairM], [0.55, hairD], [1, '#081112']]), 'rgba(0,0,0,0.2)', 'rgba(105,235,198,0.38)', line, 1.8, 4, 4);

  // Subtle loose wispy strands across the face edge
  hd.strokeStyle = hairD; hd.lineWidth = 2.0; hd.lineCap = 'round';
  hd.beginPath(); hd.moveTo(104, 54); hd.quadraticCurveTo(100, 88, 106, 116); hd.stroke();
  hd.beginPath(); hd.moveTo(154, 54); hd.quadraticCurveTo(158, 86, 150, 112); hd.stroke();
  // Glossy anime hair halo highlight
  aPath(hd, c => {
    c.moveTo(103, 46); c.quadraticCurveTo(128, 36, 152, 46);
    c.lineTo(147, 52); c.quadraticCurveTo(128, 44, 108, 52); c.closePath();
  });
  hd.fillStyle = 'rgba(115,245,205,0.42)'; hd.fill();
  drawBrows();

  // Jade crown bun + slanted hairpin
  aCelFill(hd, c => { c.ellipse(127, 26, 11.5, 8.5, -0.06, 0, Math.PI * 2); }, hairD, null, "rgba(110,235,200,0.3)", line, 1.6);
  aPath(hd, c => { c.moveTo(114, 29); c.lineTo(120, 17); c.lineTo(134, 17); c.lineTo(140, 29); c.quadraticCurveTo(127, 34, 114, 29); c.closePath(); });
  aFillStroke(hd, aGrad(hd, 114, 17, 140, 31, [[0, '#3e8571'], [1, '#12362d']]), gold, 1.6);
  aPath(hd, c => { c.moveTo(106, 32); c.lineTo(158, 18); }); aFillStroke(hd, null, gold, 2.8);
  aGem(hd, 127, 24, 4.0, jade, '#ffffff', '#0b4a37', gold);
  aSparkle(hd, 160, 17, 4.8, '#caffea');

  // FA: Front sword arm
  aCelFill(G.fa, c => {
    c.moveTo(148, 112); c.bezierCurveTo(168, 120, 178, 140, 172, 160);
    c.quadraticCurveTo(158, 160, 150, 152); c.bezierCurveTo(150, 136, 144, 124, 140, 116); c.closePath();
  }, aGrad(G.fa, 140, 112, 178, 160, [[0, robeL], [0.55, robe], [1, robeD]]), null, 'rgba(180,255,225,0.25)', line, 1.8);
  aCelFill(G.fa, c => { c.moveTo(152, 146); c.lineTo(170, 148); c.lineTo(169, 162); c.lineTo(150, 160); c.closePath(); }, aGrad(G.fa, 150, 146, 170, 162, [[0, '#dbeee8'], [1, '#4b7367']]), null, null, line, 1.4);
  aPath(G.fa, c => { c.moveTo(151, 154); c.lineTo(169, 156); }); aFillStroke(G.fa, null, gold, 2.0);
  aPath(G.fa, c => { c.ellipse(162, 165, 7.0, 5.8, -0.2, 0, Math.PI * 2); }); aFillStroke(G.fa, s.mid, s.line, 1.5);

  // WP: Thanh Liên Spirit Sword
  const wp = G.wp;
  wp.save();
  aPath(wp, c => { c.moveTo(158, 164); c.lineTo(234, 24); c.lineTo(222, 42); c.lineTo(172, 170); c.closePath(); });
  wp.fillStyle = aGrad(wp, 158, 164, 234, 24, [[0, 'rgba(114,240,195,0)'], [0.5, 'rgba(114,240,195,0.4)'], [1, 'rgba(235,255,248,0.8)']]); wp.fill();
  aPath(wp, c => { c.moveTo(162, 160); c.lineTo(230, 23); c.lineTo(224, 50); c.lineTo(172, 164); c.closePath(); });
  aFillStroke(wp, aGrad(wp, 158, 164, 230, 24, [[0, '#4d7c78'], [0.28, '#d9fff3'], [0.52, '#7de0c2'], [0.82, '#f6fffc'], [1, '#fff8d4']]), '#174239', 1.6);
  aPath(wp, c => { c.moveTo(167, 158); c.lineTo(226, 34); }); aFillStroke(wp, null, '#ffffff', 1.9);
  aPath(wp, c => { c.moveTo(148, 154); c.quadraticCurveTo(165, 162, 180, 156); c.lineTo(178, 167); c.quadraticCurveTo(164, 173, 148, 165); c.closePath(); });
  aFillStroke(wp, aGrad(wp, 148, 154, 180, 170, [[0, '#ffe8a3'], [0.5, gold], [1, '#855a1c']]), '#442b0e', 1.4);
  aGem(wp, 164, 162, 4.0, jade, '#ffffff', '#0b4a37', gold);
  aPath(wp, c => { c.moveTo(160, 167); c.lineTo(142, 192); }); aFillStroke(wp, null, '#1a2f2a', 6.8); aFillStroke(wp, null, gold, 1.6);
  aGem(wp, 140, 194, 3.2, gold, '#fffbe0', '#5a3a10', '#3d2508');
  aTassel(wp, 139, 198, 24, jade, gold, -6);
  wp.restore();

  // FX: Floating Spirit Swords
  const fx = G.fx;
  for (const [x, y, ang, sc] of [[38, 72, -0.58, 0.90], [218, 92, 0.52, 0.85], [52, 182, 0.28, 0.72]]) {
    fx.save(); fx.translate(x, y); fx.rotate(ang); fx.scale(sc, sc);
    aPath(fx, c => { c.moveTo(0, -24); c.lineTo(4.2, -8); c.lineTo(2.8, 14); c.lineTo(0, 22); c.lineTo(-2.8, 14); c.lineTo(-4.2, -8); c.closePath(); });
    aFillStroke(fx, aGrad(fx, 0, -24, 0, 22, [[0, '#ffffff'], [0.4, jade], [1, '#1c7c60']]), '#d8fff0', 0.9);
    aPath(fx, c => { c.moveTo(-5.5, 10); c.lineTo(5.5, 10); }); aFillStroke(fx, null, gold, 1.8);
    fx.restore();
  }
  aSparkle(fx, 228, 26, 10, '#d8fff2');
  aSparkle(fx, 68, 48, 7, '#99f2d4');
  aPetal(fx, 34, 126, 4.5, 10, -0.7, 'rgba(130,245,205,0.88)', null);
  aPetal(fx, 206, 166, 4.2, 8.5, 0.9, 'rgba(180,255,228,0.82)', null);
}

// =====================================================================
// HERO 1: LIỄU NGUYỆT — Y TU (Thủy Nguyệt Y Đạo · Thủy)
// =====================================================================
function aHeroLiu(G, h) {
  const s = ANIME_SKIN.fan;
  const line = '#28364f', hairD = '#1b2640', hairM = '#344c78', hairH = '#96dff7';
  const silk = '#f6fbfe', celadon = '#8cd3e8', azure = '#3982b8', gold = '#ecd07c', aqua = '#7ae8fa';

  // BH: Graceful billowing celestial silk scarf + long ink-blue hair
  const bh = G.bh;
  aCelFill(bh, c => {
    c.moveTo(86, 114); c.bezierCurveTo(38, 86, 20, 128, 36, 186);
    c.bezierCurveTo(44, 214, 58, 224, 64, 206);
    c.bezierCurveTo(48, 174, 54, 118, 92, 126); c.closePath();
  }, aGrad(bh, 26, 98, 88, 218, [[0, '#ecfcff'], [0.45, celadon], [1, azure]]), null, 'rgba(255,255,255,0.65)', '#28608a', 1.4);
  aCelFill(bh, c => {
    c.moveTo(164, 114); c.bezierCurveTo(212, 88, 232, 138, 216, 202);
    c.bezierCurveTo(206, 176, 204, 128, 160, 130); c.closePath();
  }, aGrad(bh, 164, 100, 228, 202, [[0, '#ecfcff'], [0.5, celadon], [1, azure]]), null, 'rgba(255,255,255,0.58)', '#28608a', 1.4);

  aCelFill(bh, c => {
    c.moveTo(84, 62);
    c.bezierCurveTo(68, 110, 58, 168, 66, 216);
    c.quadraticCurveTo(82, 198, 90, 186);
    c.quadraticCurveTo(100, 218, 118, 226); c.lineTo(148, 222);
    c.quadraticCurveTo(168, 206, 176, 182);
    c.quadraticCurveTo(188, 196, 194, 210);
    c.bezierCurveTo(196, 162, 184, 104, 168, 62); c.closePath();
  }, aGrad(bh, 128, 62, 128, 226, [[0, hairM], [0.48, hairD], [1, '#10192b']]), 'rgba(0,0,0,0.2)', 'rgba(160,230,255,0.28)', line, 1.8, 5, 4);

  // BA: Wide flowing back silk sleeve
  aCelFill(G.ba, c => {
    c.moveTo(106, 114); c.bezierCurveTo(82, 122, 60, 150, 58, 186);
    c.quadraticCurveTo(80, 194, 98, 170); c.quadraticCurveTo(106, 144, 114, 124); c.closePath();
  }, aGrad(G.ba, 58, 114, 114, 190, [[0, silk], [0.55, '#c6e6f5'], [1, '#68b2d6']]), 'rgba(30,80,120,0.14)', 'rgba(255,255,255,0.55)', line, 1.6);
  aPath(G.ba, c => { c.moveTo(62, 180); c.quadraticCurveTo(80, 182, 96, 164); }); aFillStroke(G.ba, null, azure, 2.2);
  aPath(G.ba, c => { c.ellipse(78, 164, 5.8, 4.8, 0.25, 0, Math.PI * 2); }); aFillStroke(G.ba, s.mid, s.line, 1.3);

  // BL & FL: Silk shoes
  aCelFill(G.bl, c => { c.ellipse(109, 232, 11.5, 6.2, -0.08, 0, Math.PI * 2); }, '#2c557a', null, null, line, 1.5);
  aCelFill(G.fl, c => { c.ellipse(144, 233, 12, 6.5, 0.08, 0, Math.PI * 2); }, '#32638c', null, null, line, 1.5);
  aPath(G.bl, c => { c.moveTo(101, 231); c.quadraticCurveTo(109, 226, 117, 231); }); aFillStroke(G.bl, null, gold, 1.5);
  aPath(G.fl, c => { c.moveTo(136, 232); c.quadraticCurveTo(144, 227, 152, 232); }); aFillStroke(G.fl, null, gold, 1.5);

  // TR: Layered Snow-White & Water-Azure Ruqun Hanfu
  const tr = G.tr;
  aCelFill(tr, c => {
    c.moveTo(102, 146); c.bezierCurveTo(86, 178, 72, 210, 68, 230);
    c.quadraticCurveTo(100, 238, 128, 236); c.quadraticCurveTo(158, 238, 188, 228);
    c.bezierCurveTo(182, 206, 168, 176, 152, 146); c.closePath();
  }, aGrad(tr, 128, 146, 128, 238, [[0, silk], [0.42, '#dff4fc'], [0.78, '#87cbe3'], [1, '#3d86b8']]), 'rgba(30,75,115,0.16)', 'rgba(255,255,255,0.58)', line, 1.7);
  tr.strokeStyle = 'rgba(55,126,179,0.32)'; tr.lineWidth = 1.25;
  for (const [x0, x1] of [[109, 88], [120, 108], [134, 144], [145, 166]]) {
    tr.beginPath(); tr.moveTo(x0, 154); tr.quadraticCurveTo((x0 + x1) * 0.5, 196, x1, 228); tr.stroke();
  }
  aCloud(tr, 105, 214, 7.0, '#f8feff', 1.25); aCloud(tr, 153, 212, 6.8, '#f8feff', 1.25);
  aPath(tr, c => { c.moveTo(71, 224); c.quadraticCurveTo(128, 234, 186, 222); }); aFillStroke(tr, null, gold, 1.9);

  aCelFill(tr, c => {
    c.moveTo(108, 112); c.quadraticCurveTo(128, 104, 148, 112); c.lineTo(152, 148); c.lineTo(104, 148); c.closePath();
  }, aGrad(tr, 104, 110, 152, 150, [[0, '#ffffff'], [0.6, '#d9f0f8'], [1, '#9fd4e8']]), null, null, line, 1.6);
  aPath(tr, c => { c.moveTo(116, 108); c.lineTo(128, 132); c.lineTo(140, 108); c.lineTo(135, 106); c.lineTo(128, 122); c.lineTo(121, 106); c.closePath(); });
  aFillStroke(tr, '#ffffff', azure, 1.3);
  aCelFill(tr, c => {
    c.moveTo(102, 140); c.quadraticCurveTo(128, 146, 154, 140);
    c.lineTo(154, 154); c.quadraticCurveTo(128, 160, 102, 154); c.closePath();
  }, aGrad(tr, 102, 142, 154, 156, [[0, '#62b7e3'], [0.5, azure], [1, '#1e4f7a']]), null, 'rgba(255,255,255,0.35)', line, 1.5);
  aGem(tr, 128, 148, 6.2, aqua, '#ffffff', '#1b5a7d', gold);
  aPath(tr, c => {
    c.moveTo(125, 155); c.bezierCurveTo(122, 178, 112, 198, 108, 218);
    c.lineTo(117, 212); c.bezierCurveTo(120, 196, 128, 176, 129, 155); c.closePath();
  });
  aFillStroke(tr, aGrad(tr, 110, 156, 128, 218, [[0, '#c2f3ff'], [1, azure]]), '#1f5075', 1.2);
  aTassel(tr, 128, 156, 28, '#ffd4e3', gold, 2);

  // HD: Luminous Serene Anime Face & Lush Midnight-Blue Hair
  const hd = G.hd;
  aCelFill(hd, c => { c.moveTo(122, 95); c.lineTo(134, 95); c.lineTo(135, 112); c.lineTo(121, 112); c.closePath(); }, s.mid, s.shade, null, s.line, 1.3, 3, 2);
  // Inner dark shadow strictly around upper skull on hd; long hair sits cleanly on bh!
  aCelFill(hd, c => {
    c.moveTo(92, 66); c.bezierCurveTo(90, 36, 108, 22, 128, 22);
    c.bezierCurveTo(148, 22, 166, 36, 164, 66); c.quadraticCurveTo(128, 78, 92, 66); c.closePath();
  }, hairD, null, null, line, 1.6);

  const drawBrows = aDrawAnimeFaceV2(G, {
    cx: 128, cy: 76, w: 25, h: 25.5, jaw: 'soft', skin: s,
    irisTop: '#0e3c6b', irisMid: '#37a4e0', irisBot: '#aef7ff',
    browCol: '#243554', lash: '#182136',
    eyeStyle: 'gentle', mouth: 'serene', blushAlpha: 0.40, eyeScale: 1.03, eyeY: 5.0, eyeSpacing: 11.2,
    foreheadMark: (c, x, y) => {
      aPetal(c, x, y, 2.0, 4.4, 0, '#5ad2f5', '#2a7da8');
      aPetal(c, x - 3.4, y + 1.0, 1.4, 3.0, -0.7, '#99ecff', null);
      aPetal(c, x + 3.4, y + 1.0, 1.4, 3.0, 0.7, '#99ecff', null);
    },
    earrings: (c, x, y) => {
      c.strokeStyle = gold; c.lineWidth = 1.0; c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x, y + 11); c.stroke();
      c.beginPath(); c.arc(x, y + 12, 2.8, 0, Math.PI * 2); aFillStroke(c, '#e8fbff', '#5ba5c9', 0.8);
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x - 0.9, y + 11, 1.0, 0, Math.PI * 2); c.fill();
    }
  });

  // Soft curved swept anime bangs & long face-framing hime locks
  aCelFill(hd, c => {
    c.moveTo(92, 56);
    c.bezierCurveTo(84, 82, 88, 110, 98, 128);
    c.quadraticCurveTo(102, 108, 104, 84);
    c.bezierCurveTo(107, 68, 112, 62, 116, 76);
    c.bezierCurveTo(118, 60, 124, 54, 129, 73);
    c.bezierCurveTo(132, 54, 138, 56, 142, 74);
    c.bezierCurveTo(146, 60, 150, 68, 152, 88);
    c.bezierCurveTo(154, 108, 156, 118, 158, 128);
    c.bezierCurveTo(170, 120, 174, 80, 164, 48);
    c.bezierCurveTo(150, 22, 106, 22, 92, 48); c.closePath();
  }, aGrad(hd, 98, 22, 162, 128, [[0, hairM], [0.55, hairD], [1, '#10192b']]), 'rgba(0,0,0,0.2)', 'rgba(155,228,255,0.42)', line, 1.8, 4, 3);

  aPath(hd, c => {
    c.moveTo(102, 46); c.quadraticCurveTo(128, 36, 154, 46);
    c.lineTo(149, 52); c.quadraticCurveTo(128, 44, 107, 52); c.closePath();
  });
  hd.fillStyle = 'rgba(165,235,255,0.52)'; hd.fill();
  drawBrows();

  // Half-up loop bun + blooming pink-pearl lotus hairpin
  aCelFill(hd, c => { c.ellipse(128, 28, 13.5, 8.5, 0, 0, Math.PI * 2); }, hairD, null, "rgba(155,228,255,0.28)", line, 1.6);
  for (let k = 0; k < 6; k++) {
    const an = -Math.PI * 0.9 + k * 0.42;
    aPetal(hd, 148 + Math.cos(an) * 7, 40 + Math.sin(an) * 5, 4.2, 8.0, an + Math.PI / 2, k % 2 ? '#ffe6ee' : '#f7b2cb', '#b86888');
  }
  aGem(hd, 148, 40, 3.8, '#ffe89c', '#ffffff', '#9c6e22', gold);
  hd.strokeStyle = gold; hd.lineWidth = 1.1; hd.beginPath(); hd.moveTo(154, 44); hd.quadraticCurveTo(164, 58, 162, 74); hd.stroke();
  for (const [px, py, pr] of [[158, 52, 2.0], [162, 63, 2.2], [162, 74, 2.8]]) {
    hd.beginPath(); hd.arc(px, py, pr, 0, Math.PI * 2); aFillStroke(hd, '#e8fbff', '#5ba5c9', 0.7);
  }

  // FA: Right sleeve holding Water-Moon fan gracefully to the side-lower
  aCelFill(G.fa, c => {
    c.moveTo(148, 116); c.bezierCurveTo(170, 124, 184, 148, 184, 180);
    c.quadraticCurveTo(164, 186, 154, 164); c.quadraticCurveTo(150, 142, 142, 126); c.closePath();
  }, aGrad(G.fa, 144, 116, 184, 184, [[0, silk], [0.55, '#c4e6f5'], [1, '#68b2d6']]), null, 'rgba(255,255,255,0.5)', line, 1.6);
  aPath(G.fa, c => { c.ellipse(169, 164, 5.8, 4.8, -0.35, 0, Math.PI * 2); }); aFillStroke(G.fa, s.mid, s.line, 1.3);

  // WP: Ornate Water-Moon Silk Folding Fan (tilted out cleanly so face shines!)
  const wp = G.wp;
  wp.save();
  wp.translate(174, 168);
  wp.rotate(0.28);
  const fGrad = aRad(wp, 0, 0, 6, 8, -26, 62, [[0, '#ffffff'], [0.38, '#dff9ff'], [0.72, '#73cde6'], [1, '#2a6f9e']]);
  wp.beginPath(); wp.moveTo(0, 0); wp.arc(0, 0, 58, -Math.PI * 0.86, -Math.PI * 0.14); wp.closePath();
  aFillStroke(wp, fGrad, gold, 2.2);
  wp.strokeStyle = 'rgba(255,255,255,0.75)'; wp.lineWidth = 1.4;
  wp.beginPath(); wp.arc(0, 0, 44, -Math.PI * 0.82, -Math.PI * 0.18); wp.stroke();
  wp.fillStyle = '#fff5c0'; wp.beginPath(); wp.arc(8, -32, 8.2, 0, Math.PI * 2); wp.fill();
  wp.fillStyle = '#73cde6'; wp.beginPath(); wp.arc(12, -34, 6.8, 0, Math.PI * 2); wp.fill();
  for (let i = 0; i <= 7; i++) {
    const an = -Math.PI * 0.86 + i * (Math.PI * 0.72) / 7;
    wp.strokeStyle = i === 0 || i === 7 ? gold : 'rgba(42,102,140,0.42)';
    wp.lineWidth = i === 0 || i === 7 ? 2.2 : 1.0;
    wp.beginPath(); wp.moveTo(0, 0); wp.lineTo(Math.cos(an) * 56, Math.sin(an) * 56); wp.stroke();
  }
  aGem(wp, 0, 0, 4.8, aqua, '#ffffff', '#1b5a7d', gold);
  aTassel(wp, -2, 6, 28, '#ffd0e0', gold, 5);
  wp.restore();

  // FX: Lotus petals & water pearls
  const fx = G.fx;
  for (const [x, y, ang] of [[40, 80, -0.5], [220, 72, 0.7], [58, 198, 0.3], [218, 178, -0.4], [194, 52, 1.1]]) {
    aPetal(fx, x, y, 5.2, 9.8, ang, aGrad(fx, x - 4, y - 8, x + 4, y + 8, [[0, '#fff0f6'], [1, '#f49fc1']]), '#c46a8c');
  }
  for (const [x, y, r] of [[46, 128, 5.2], [214, 134, 4.6], [76, 50, 3.8], [198, 196, 4.0]]) {
    fx.beginPath(); fx.arc(x, y, r, 0, Math.PI * 2);
    aFillStroke(fx, aRad(fx, x - r * 0.3, y - r * 0.3, 0.5, x, y, r, [[0, '#ffffff'], [0.45, '#a8f2ff'], [1, '#368ab8']]), '#e0fbff', 0.85);
  }
  aSparkle(fx, 188, 92, 9, '#d8fbff'); aSparkle(fx, 46, 152, 7, '#ffeef5');
}

// =====================================================================
// HERO 2: THẠCH CƯƠNG — THỂ TU (Trấn Nhạc Thể Đạo · Thổ)
// =====================================================================
function aHeroThach(G, h) {
  const s = ANIME_SKIN.shield;
  const line = '#291e14', hairD = '#2d2219', hairM = '#5e4631';
  const armor = '#827764', armorL = '#d1c5a4', armorD = '#3e382e', gold = '#f2c766', crimson = '#a83026';

  // BH: Sweeping Crimson War Cape
  aCelFill(G.bh, c => {
    c.moveTo(86, 108); c.bezierCurveTo(42, 128, 28, 178, 26, 228);
    c.quadraticCurveTo(64, 214, 84, 228); c.quadraticCurveTo(106, 204, 118, 220); c.lineTo(132, 116); c.closePath();
  }, aGrad(G.bh, 38, 112, 120, 228, [[0, '#c94336'], [0.55, crimson], [1, '#4f1512']]), 'rgba(0,0,0,0.34)', 'rgba(255,195,130,0.25)', '#330e0b', 2.0, 7, 5);
  aPath(G.bh, c => { c.moveTo(30, 220); c.quadraticCurveTo(72, 206, 114, 212); }); aFillStroke(G.bh, null, gold, 2.5);
  aCelFill(G.bh, c => {
    c.moveTo(166, 110); c.bezierCurveTo(198, 126, 214, 168, 210, 216);
    c.quadraticCurveTo(186, 206, 168, 214); c.lineTo(154, 118); c.closePath();
  }, aGrad(G.bh, 160, 110, 210, 216, [[0, crimson], [1, '#45120f']]), null, null, '#330e0b', 1.8);

  // BA: Armored left arm
  aCelFill(G.ba, c => { c.moveTo(96, 114); c.lineTo(74, 126); c.lineTo(68, 166); c.lineTo(94, 168); c.closePath(); },
    aGrad(G.ba, 68, 116, 96, 168, [[0, armorL], [0.5, armor], [1, armorD]]), 'rgba(0,0,0,0.28)', null, line, 1.9);
  aPath(G.ba, c => { c.ellipse(82, 173, 9.0, 7.8, 0.2, 0, Math.PI * 2); }); aFillStroke(G.ba, s.mid, s.line, 1.7);

  // BL & FL: Greaves & war boots
  for (const [grp, x0, x1, bx] of [[G.bl, 92, 122, 82], [G.fl, 134, 164, 140]]) {
    aCelFill(grp, c => { c.moveTo(x0, 168); c.lineTo(x1, 168); c.lineTo(x1 + (grp === G.fl ? 8 : -4), 224); c.lineTo(x0 + (grp === G.fl ? 6 : -6), 224); c.closePath(); },
      aGrad(grp, x0, 168, x1, 224, [[0, armor], [1, armorD]]), 'rgba(0,0,0,0.28)', null, line, 1.9);
    aCelFill(grp, c => { c.moveTo(x0 - 1, 190); c.lineTo(x1 + 2, 190); c.lineTo(x1, 206); c.quadraticCurveTo((x0 + x1) / 2, 212, x0, 206); c.closePath(); },
      aGrad(grp, x0, 190, x1, 210, [[0, armorL], [1, '#63594a']]), null, null, line, 1.5);
    aPath(grp, c => { c.moveTo(x0 + 4, 198); c.lineTo(x1 - 2, 198); }); aFillStroke(grp, null, gold, 1.6);
    aCelFill(grp, c => {
      c.moveTo(x0 - 4 + (grp === G.fl ? 8 : 0), 220); c.lineTo(x1 + 4 + (grp === G.fl ? 8 : 0), 220);
      c.lineTo(bx + (grp === G.fl ? 38 : 34), 238); c.quadraticCurveTo(bx + 18, 244, bx, 237); c.closePath();
    }, '#30251c', null, 'rgba(240,196,98,0.25)', '#140e09', 1.9);
  }

  // TR: Heavy sculpted bronze-gold cuirass & pauldrons
  const tr = G.tr;
  aCelFill(tr, c => {
    c.moveTo(92, 156); c.lineTo(164, 156); c.lineTo(172, 202);
    c.lineTo(148, 194); c.lineTo(128, 208); c.lineTo(108, 194); c.lineTo(84, 202); c.closePath();
  }, aGrad(tr, 90, 156, 168, 208, [[0, '#bd4235'], [0.6, crimson], [1, '#4f1512']]), 'rgba(0,0,0,0.3)', null, line, 1.9);
  aPath(tr, c => { c.moveTo(116, 158); c.lineTo(140, 158); c.lineTo(140, 196); c.lineTo(128, 206); c.lineTo(116, 196); c.closePath(); });
  aFillStroke(tr, aGrad(tr, 116, 158, 140, 206, [[0, '#9e8e72'], [1, '#4f4638']]), gold, 1.8);
  aCelFill(tr, c => {
    c.moveTo(88, 112); c.quadraticCurveTo(128, 100, 168, 112); c.lineTo(162, 160); c.lineTo(94, 160); c.closePath();
  }, aGrad(tr, 90, 108, 168, 162, [[0, armorL], [0.42, armor], [1, armorD]]), 'rgba(0,0,0,0.28)', 'rgba(255,235,175,0.28)', line, 2.0);
  aPath(tr, c => {
    c.moveTo(100, 118); c.lineTo(126, 122); c.lineTo(126, 144); c.quadraticCurveTo(112, 148, 98, 136); c.closePath();
    c.moveTo(156, 118); c.lineTo(130, 122); c.lineTo(130, 144); c.quadraticCurveTo(144, 148, 158, 136); c.closePath();
  });
  aFillStroke(tr, aGrad(tr, 100, 116, 156, 146, [[0, '#bfb192'], [1, '#5e5545']]), gold, 1.6);
  aGem(tr, 128, 132, 8.6, '#ffd66b', '#ffffff', '#8a4c12', gold);
  for (const sgn of [-1, 1]) {
    const px = 128 + sgn * 42;
    aCelFill(tr, c => {
      c.moveTo(px - sgn * 16, 108); c.bezierCurveTo(px + sgn * 12, 96, px + sgn * 28, 114, px + sgn * 22, 138);
      c.quadraticCurveTo(px + sgn * 4, 140, px - sgn * 18, 126); c.closePath();
    }, aGrad(tr, px - 18, 100, px + 22, 138, [[0, '#e0d2b0'], [0.45, '#8c7f68'], [1, '#473e30']]), 'rgba(0,0,0,0.28)', 'rgba(255,235,170,0.35)', line, 1.9);
    aPath(tr, c => { c.arc(px + sgn * 4, 120, 6.5, 0, Math.PI * 2); }); aFillStroke(tr, gold, '#4c3210', 1.4);
  }
  aCelFill(tr, c => {
    c.moveTo(92, 150); c.quadraticCurveTo(128, 158, 164, 150); c.lineTo(164, 166); c.quadraticCurveTo(128, 174, 92, 166); c.closePath();
  }, aGrad(tr, 92, 150, 164, 168, [[0, '#ffe08a'], [0.5, gold], [1, '#85581b']]), null, null, '#472d0e', 1.8);
  aGem(tr, 128, 160, 6.0, '#e04f38', '#ffe8a8', '#52150d', gold);

  // HD: Handsome rugged anime warrior head + spiky swept hair + golden war crown
  const hd = G.hd;
  aCelFill(hd, c => { c.moveTo(119, 94); c.lineTo(137, 94); c.lineTo(139, 113); c.lineTo(117, 113); c.closePath(); }, s.mid, s.shade, null, s.line, 1.6);
  aCelFill(hd, c => {
    c.moveTo(92, 74); c.quadraticCurveTo(80, 58, 92, 44); c.quadraticCurveTo(96, 26, 128, 20);
    c.quadraticCurveTo(160, 26, 164, 44); c.quadraticCurveTo(176, 58, 164, 74);
    c.quadraticCurveTo(160, 86, 154, 92); c.lineTo(102, 92); c.quadraticCurveTo(96, 86, 92, 74); c.closePath();
  }, hairD, null, null, line, 1.8);

  const drawBrows = aDrawAnimeFaceV2(G, {
    cx: 128, cy: 74, w: 26, h: 25.5, jaw: 'strong', skin: s,
    irisTop: '#593310', irisMid: '#df9426', irisBot: '#ffe98c',
    browCol: '#241810', lash: '#1c120c',
    eyeStyle: 'stern', mouth: 'firm', blushAlpha: 0.08, eyeScale: 0.96, eyeY: 5.0, eyeSpacing: 11.4
  });

  // Sweeping heroic spiky bangs
  aCelFill(hd, c => {
    c.moveTo(92, 58);
    c.bezierCurveTo(88, 84, 94, 98, 101, 102); c.lineTo(105, 76);
    c.bezierCurveTo(108, 60, 114, 58, 119, 73);
    c.bezierCurveTo(122, 56, 127, 50, 132, 71);
    c.bezierCurveTo(136, 54, 142, 56, 148, 72);
    c.lineTo(152, 98); c.bezierCurveTo(160, 86, 166, 74, 164, 58);
    c.bezierCurveTo(166, 30, 146, 20, 128, 22);
    c.bezierCurveTo(110, 20, 90, 30, 92, 58); c.closePath();
  }, aGrad(hd, 96, 22, 160, 80, [[0, hairM], [1, hairD]]), null, 'rgba(255,215,135,0.34)', line, 1.8);
  aPath(hd, c => { c.moveTo(104, 44); c.quadraticCurveTo(128, 36, 152, 44); c.lineTo(148, 50); c.quadraticCurveTo(128, 43, 108, 50); c.closePath(); });
  hd.fillStyle = 'rgba(255,210,130,0.35)'; hd.fill();
  drawBrows();

  // Golden war crown & sweeping crimson plume
  aCelFill(hd, c => {
    c.moveTo(108, 38); c.lineTo(114, 16); c.lineTo(122, 26); c.lineTo(128, 8);
    c.lineTo(134, 26); c.lineTo(142, 16); c.lineTo(148, 38);
    c.quadraticCurveTo(128, 46, 108, 38); c.closePath();
  }, aGrad(hd, 108, 10, 148, 42, [[0, '#fff0ad'], [0.45, gold], [1, '#8c5d1c']]), null, null, '#4a2e0e', 1.8);
  aGem(hd, 128, 32, 4.2, '#d94832', '#ffd8a8', '#52150d', gold);
  aCelFill(hd, c => {
    c.moveTo(124, 14); c.bezierCurveTo(112, -2, 80, 4, 72, 28);
    c.quadraticCurveTo(96, 18, 128, 22); c.closePath();
  }, aGrad(hd, 72, 4, 128, 24, [[0, '#ff734a'], [0.6, crimson], [1, '#4f120e']]), null, null, '#3b0e0b', 1.4);

  // FA & WP: Trấn Nhạc Mountain-Dragon Shield
  aCelFill(G.fa, c => { c.moveTo(154, 118); c.lineTo(178, 128); c.lineTo(182, 166); c.lineTo(156, 168); c.closePath(); },
    aGrad(G.fa, 154, 118, 182, 168, [[0, armorL], [0.5, armor], [1, armorD]]), null, null, line, 1.9);
  aPath(G.fa, c => { c.ellipse(169, 172, 8.8, 7.6, -0.15, 0, Math.PI * 2); }); aFillStroke(G.fa, s.mid, s.line, 1.6);

  const wp = G.wp;
  wp.save(); wp.translate(184, 162); wp.rotate(-0.08);
  const shShape = c => {
    c.moveTo(0, -48); c.quadraticCurveTo(32, -46, 38, -26);
    c.bezierCurveTo(40, 10, 26, 38, 0, 56); c.bezierCurveTo(-26, 38, -40, 10, -38, -26);
    c.quadraticCurveTo(-32, -46, 0, -48); c.closePath();
  };
  aCelFill(wp, shShape, aGrad(wp, -36, -48, 38, 56, [[0, '#f7d982'], [0.35, '#9c8353'], [0.8, '#4a3d2b'], [1, '#2b2217']]), 'rgba(0,0,0,0.34)', 'rgba(255,245,190,0.45)', '#2d1c0a', 2.4, 5, 5);
  wp.save(); wp.scale(0.8, 0.8); aPath(wp, shShape);
  aFillStroke(wp, aGrad(wp, -30, -36, 30, 44, [[0, '#786e5c'], [0.5, '#474036'], [1, '#26211c']]), gold, 2.2); wp.restore();
  aPath(wp, c => { c.moveTo(-22, 16); c.lineTo(-10, -4); c.lineTo(-2, 6); c.lineTo(0, -24); c.lineTo(4, 6); c.lineTo(12, -4); c.lineTo(22, 16); c.closePath(); });
  aFillStroke(wp, aGrad(wp, 0, -24, 0, 18, [[0, '#fff0b3'], [1, '#b5812d']]), '#422c0c', 1.4);
  aGem(wp, 0, 4, 8.8, '#ffce54', '#ffffff', '#75410d', gold);
  wp.restore();

  const fx = G.fx;
  for (const [x, y, ang] of [[38, 86, -0.25], [46, 178, 0.2], [218, 60, 0.35]]) {
    fx.save(); fx.translate(x, y); fx.rotate(ang);
    aPath(fx, c => { c.moveTo(0, -14); c.lineTo(8, -4); c.lineTo(6, 12); c.lineTo(0, 16); c.lineTo(-6, 12); c.lineTo(-8, -4); c.closePath(); });
    aFillStroke(fx, aGrad(fx, -6, -12, 6, 14, [[0, '#fff0bd'], [0.5, '#d6a44e'], [1, '#5c401c']]), '#ffe89c', 1.1);
    aPath(fx, c => { c.moveTo(0, -8); c.lineTo(0, 8); c.moveTo(-3, 0); c.lineTo(3, 0); }); aFillStroke(fx, null, '#fff8db', 1.1);
    fx.restore();
  }
  aSparkle(fx, 188, 108, 10, '#ffe89c');
}

// =====================================================================
// HERO 3: DIỆM LINH — PHÁP TU (Xích Viêm Pháp Đạo · Hỏa)
// =====================================================================
function aHeroYan(G, h) {
  const s = ANIME_SKIN.staff;
  const line = '#33120e', hairD = '#1f0d0d', hairM = '#591b18', hairTip = '#ff6b2e';
  const robe = '#b02c20', robeD = '#59120e', flame = '#ff8c38', gold = '#ffd46b';

  // BH: Blazing phoenix mantle & sweeping fiery crimson-tipped hair
  const bh = G.bh;
  aCelFill(bh, c => {
    c.moveTo(100, 112); c.bezierCurveTo(56, 128, 30, 174, 32, 218);
    c.lineTo(56, 200); c.lineTo(64, 232); c.lineTo(84, 206); c.lineTo(104, 224); c.lineTo(118, 146); c.closePath();
  }, aGrad(bh, 34, 120, 116, 232, [[0, '#ffd466'], [0.4, flame], [0.75, robe], [1, '#4f100c']]), 'rgba(0,0,0,0.28)', 'rgba(255,230,150,0.36)', line, 1.8, 5, 4);

  aCelFill(bh, c => {
    c.moveTo(86, 56);
    c.bezierCurveTo(56, 86, 46, 138, 58, 190);
    c.quadraticCurveTo(76, 168, 82, 154);
    c.quadraticCurveTo(92, 184, 112, 198); c.lineTo(148, 198);
    c.quadraticCurveTo(170, 184, 178, 154);
    c.quadraticCurveTo(188, 170, 200, 188);
    c.bezierCurveTo(210, 136, 196, 86, 168, 56); c.closePath();
  }, aGrad(bh, 128, 56, 128, 196, [[0, hairD], [0.45, hairM], [0.82, '#d93d24'], [1, hairTip]]), 'rgba(0,0,0,0.22)', 'rgba(255,160,75,0.38)', line, 1.9, 4, 4);

  // BA: Back sleeve summoning ember orb
  aCelFill(G.ba, c => {
    c.moveTo(106, 114); c.bezierCurveTo(82, 120, 66, 144, 62, 174);
    c.lineTo(82, 166); c.lineTo(94, 178); c.quadraticCurveTo(106, 154, 114, 124); c.closePath();
  }, aGrad(G.ba, 62, 114, 114, 178, [[0, robe], [0.7, robeD], [1, '#360a08']]), null, 'rgba(255,180,90,0.3)', line, 1.8);
  aPath(G.ba, c => { c.ellipse(80, 158, 5.8, 4.8, 0.2, 0, Math.PI * 2); }); aFillStroke(G.ba, s.mid, s.line, 1.4);
  G.ba.fillStyle = aRad(G.ba, 62, 136, 1, 62, 136, 15, [[0, '#fffbe0'], [0.4, '#ffae3d'], [0.8, 'rgba(255,60,20,0.35)'], [1, 'rgba(255,60,20,0)']]);
  G.ba.beginPath(); G.ba.arc(62, 136, 15, 0, Math.PI * 2); G.ba.fill();

  // BL & FL: Crimson-gold battle boots
  for (const [grp, x0, x1, bx] of [[G.bl, 102, 122, 92], [G.fl, 132, 154, 138]]) {
    aCelFill(grp, c => { c.moveTo(x0, 174); c.lineTo(x1, 174); c.lineTo(x1 - 2, 226); c.lineTo(x0 + 2, 226); c.closePath(); }, '#3d1512', null, null, line, 1.6);
    aCelFill(grp, c => { c.moveTo(x0 - 2, 212); c.lineTo(x1 + 2, 212); c.lineTo(bx + 26, 236); c.quadraticCurveTo(bx + 12, 242, bx, 235); c.closePath(); },
      aGrad(grp, bx, 212, bx + 26, 240, [[0, '#691c15'], [1, '#260a08']]), null, null, line, 1.7);
    aPath(grp, c => { c.moveTo(x0 - 1, 216); c.lineTo((x0 + x1) / 2, 208); c.lineTo(x1 + 1, 216); }); aFillStroke(grp, null, gold, 2.0);
  }

  // TR: Flame petal dress
  const tr = G.tr;
  aCelFill(tr, c => {
    c.moveTo(100, 148); c.lineTo(156, 148);
    c.bezierCurveTo(172, 178, 182, 204, 184, 224);
    c.lineTo(164, 212); c.lineTo(150, 228); c.lineTo(132, 206); c.lineTo(116, 226); c.lineTo(100, 208); c.lineTo(74, 222);
    c.bezierCurveTo(80, 198, 88, 172, 100, 148); c.closePath();
  }, aGrad(tr, 80, 148, 184, 228, [[0, '#df3b26'], [0.5, robe], [0.85, robeD], [1, '#3b0c09']]), 'rgba(0,0,0,0.26)', 'rgba(255,215,130,0.32)', line, 1.8);
  aPath(tr, c => { c.moveTo(76, 218); c.lineTo(100, 203); c.lineTo(116, 221); c.lineTo(132, 201); c.lineTo(150, 223); c.lineTo(164, 207); c.lineTo(182, 218); });
  aFillStroke(tr, null, gold, 2.2);
  aCelFill(tr, c => { c.moveTo(106, 110); c.quadraticCurveTo(128, 102, 150, 110); c.lineTo(154, 150); c.lineTo(102, 150); c.closePath(); },
    aGrad(tr, 102, 108, 154, 150, [[0, '#d43d2b'], [0.55, robe], [1, robeD]]), null, null, line, 1.8);
  aPath(tr, c => { c.moveTo(116, 108); c.lineTo(128, 132); c.lineTo(140, 108); c.lineTo(134, 106); c.lineTo(128, 122); c.lineTo(122, 106); c.closePath(); });
  aFillStroke(tr, '#fff2d8', gold, 1.3);
  aCelFill(tr, c => {
    c.moveTo(100, 142); c.quadraticCurveTo(128, 148, 156, 142); c.lineTo(156, 156); c.quadraticCurveTo(128, 162, 100, 156); c.closePath();
  }, aGrad(tr, 100, 144, 156, 160, [[0, '#fff0ad'], [0.5, gold], [1, '#b5631c']]), null, null, '#4d2208', 1.7);
  aGem(tr, 128, 150, 6.6, '#ff5d2e', '#fff6c4', '#661209', gold);
  aTassel(tr, 128, 158, 30, flame, gold, 4);

  // HD: Fierce charismatic pyromancer anime face & blazing hair
  const hd = G.hd;
  aCelFill(hd, c => { c.moveTo(122.5, 95); c.lineTo(133.5, 95); c.lineTo(135, 112); c.lineTo(121, 112); c.closePath(); }, s.mid, s.shade, null, s.line, 1.3);
  aCelFill(hd, c => {
    c.moveTo(90, 64); c.bezierCurveTo(88, 34, 106, 20, 128, 20);
    c.bezierCurveTo(150, 20, 168, 34, 166, 64); c.quadraticCurveTo(128, 76, 90, 64); c.closePath();
  }, hairD, null, null, line, 1.6);

  const drawBrows = aDrawAnimeFaceV2(G, {
    cx: 128, cy: 76, w: 24.5, h: 25.5, jaw: 'sharp', skin: s,
    irisTop: '#5c140e', irisMid: '#eb4d24', irisBot: '#ffe66e',
    browCol: '#2e100d', lash: '#210a08',
    eyeStyle: 'fierce', mouth: 'grin', blushAlpha: 0.34, eyeScale: 1.02, eyeY: 5.0, eyeSpacing: 11.2,
    foreheadMark: (c, x, y) => {
      aPath(c, cc => {
        cc.moveTo(x, y - 5.5); cc.quadraticCurveTo(x + 4, y - 0.5, x + 2, y + 4);
        cc.quadraticCurveTo(x, y + 5.6, x - 2, y + 4); cc.quadraticCurveTo(x - 4, y - 0.5, x, y - 5.5); cc.closePath();
      });
      aFillStroke(c, aGrad(c, x, y - 5, x, y + 5, [[0, '#fff099'], [1, '#e83d20']]), '#801c0e', 0.7);
    },
    earrings: (c, x, y) => { aGem(c, x, y + 6, 2.8, '#ff682e', '#fff6b8', '#661209', gold); }
  });

  // Fiery swept asymmetric bangs
  aCelFill(hd, c => {
    c.moveTo(90, 56);
    c.bezierCurveTo(82, 80, 86, 106, 96, 124);
    c.quadraticCurveTo(102, 104, 104, 82);
    c.bezierCurveTo(109, 68, 114, 62, 119, 77);
    c.bezierCurveTo(123, 56, 128, 52, 133, 74);
    c.bezierCurveTo(137, 54, 144, 58, 149, 78);
    c.bezierCurveTo(154, 98, 156, 114, 159, 124);
    c.bezierCurveTo(170, 120, 174, 80, 164, 48);
    c.bezierCurveTo(150, 22, 106, 22, 90, 48); c.closePath();
  }, aGrad(hd, 128, 22, 128, 142, [[0, hairD], [0.55, hairM], [1, hairTip]]), 'rgba(0,0,0,0.2)', 'rgba(255,195,95,0.4)', line, 1.8, 4, 3);

  aPath(hd, c => { c.moveTo(104, 46); c.quadraticCurveTo(128, 36, 152, 46); c.lineTo(148, 52); c.quadraticCurveTo(128, 44, 108, 52); c.closePath(); });
  hd.fillStyle = 'rgba(255,155,85,0.55)'; hd.fill();
  drawBrows();

  // Golden Phoenix Flame Crown
  aCelFill(hd, c => {
    c.moveTo(102, 38); c.lineTo(108, 18); c.lineTo(118, 30); c.lineTo(128, 6);
    c.lineTo(138, 30); c.lineTo(148, 18); c.lineTo(154, 38);
    c.quadraticCurveTo(128, 45, 102, 38); c.closePath();
  }, aGrad(hd, 102, 8, 154, 42, [[0, '#fff4a8'], [0.45, '#ff8e36'], [1, '#a62614']]), null, null, '#4d140a', 1.6);
  aGem(hd, 128, 31, 4.2, '#fff09c', '#ffffff', '#b83c18', gold);

  // FA & WP: Phoenix Fire Staff
  aCelFill(G.fa, c => {
    c.moveTo(148, 114); c.bezierCurveTo(168, 120, 182, 140, 182, 164);
    c.lineTo(164, 156); c.quadraticCurveTo(152, 138, 144, 124); c.closePath();
  }, aGrad(G.fa, 144, 114, 182, 164, [[0, robe], [1, robeD]]), null, null, line, 1.8);
  aPath(G.fa, c => { c.ellipse(174, 152, 6.0, 5.0, -0.25, 0, Math.PI * 2); }); aFillStroke(G.fa, s.mid, s.line, 1.4);

  const wp = G.wp;
  wp.save();
  aPath(wp, c => { c.moveTo(168, 238); c.lineTo(194, 66); });
  aFillStroke(wp, null, '#40180e', 9.5); aFillStroke(wp, null, '#b5602e', 5.6); aFillStroke(wp, null, gold, 1.6);
  aCelFill(wp, c => {
    c.moveTo(190, 88); c.bezierCurveTo(168, 76, 162, 48, 176, 30);
    c.quadraticCurveTo(178, 56, 194, 68); c.quadraticCurveTo(212, 58, 224, 32);
    c.bezierCurveTo(230, 56, 216, 82, 194, 88); c.closePath();
  }, aGrad(wp, 168, 30, 226, 88, [[0, '#fff2ad'], [0.5, gold], [1, '#a3351a']]), null, null, '#4a180c', 1.6);
  wp.fillStyle = aRad(wp, 198, 46, 2, 198, 46, 36, [[0, '#ffffff'], [0.22, '#fff099'], [0.5, '#ff7326'], [0.8, 'rgba(255,40,10,0.28)'], [1, 'rgba(255,40,10,0)']]);
  wp.beginPath(); wp.arc(198, 46, 36, 0, Math.PI * 2); wp.fill();
  aGem(wp, 198, 46, 9.0, '#ff8e2b', '#ffffff', '#9c1b0e', '#fff0a8');
  aPath(wp, c => { c.moveTo(190, 92); c.bezierCurveTo(172, 114, 176, 134, 164, 152); }); aFillStroke(wp, null, flame, 3.6);
  wp.restore();

  const fx = G.fx;
  for (const [x, y, r] of [[40, 74, 6.0], [54, 164, 4.8], [222, 112, 5.2], [216, 184, 4.6], [76, 38, 4.2]]) {
    fx.fillStyle = aRad(fx, x, y, 0.5, x, y, r * 2.2, [[0, '#fffbe0'], [0.35, '#ffae3d'], [1, 'rgba(255,60,10,0)']]);
    fx.beginPath(); fx.arc(x, y, r * 2.2, 0, Math.PI * 2); fx.fill();
  }
  aPetal(fx, 42, 122, 4.2, 12.5, -0.5, aGrad(fx, 38, 110, 46, 136, [[0, '#fff08a'], [0.5, '#ff7029'], [1, '#a61c12']]), null);
  aPetal(fx, 224, 148, 4.0, 11.5, 0.65, aGrad(fx, 220, 136, 228, 160, [[0, '#fff08a'], [0.5, '#ff7029'], [1, '#a61c12']]), null);
  aSparkle(fx, 198, 20, 9, '#fff0a8');
}

// =====================================================================
// HERO 4: TẠ VÂN CHI — TRẬN TU (Cửu Cung Trận Đạo · Mộc / Tử)
// =====================================================================
function aHeroFormation(G, h) {
  const s = ANIME_SKIN.formation;
  const line = '#291c3d', hairD = '#2a2145', hairM = '#645094', hairH = '#d4c2ff';
  const robe = '#4c3b75', robeD = '#241b3d', cream = '#f7f1ea', gold = '#edd078', violet = '#bc99ff';

  // BH: Starry deep-indigo outer mantle & cascading silvery-violet hair
  const bh = G.bh;
  aCelFill(bh, c => {
    c.moveTo(86, 110); c.bezierCurveTo(44, 128, 32, 180, 38, 228);
    c.quadraticCurveTo(72, 214, 96, 226); c.lineTo(126, 122); c.closePath();
  }, aGrad(bh, 36, 112, 120, 228, [[0, '#725ca8'], [0.5, robe], [1, '#1a122e']]), 'rgba(0,0,0,0.3)', 'rgba(210,185,255,0.3)', line, 1.8, 5, 4);
  for (const [sx, sy, sr] of [[58, 168, 2.2], [74, 196, 1.8], [52, 204, 1.6], [84, 152, 1.5]]) aSparkle(bh, sx, sy, sr * 2.1, '#ffe89c');

  aCelFill(bh, c => {
    c.moveTo(90, 52); c.bezierCurveTo(68, 94, 68, 150, 78, 206);
    c.quadraticCurveTo(94, 188, 104, 168); c.lineTo(154, 168);
    c.quadraticCurveTo(164, 188, 176, 206); c.bezierCurveTo(188, 152, 184, 92, 166, 52); c.closePath();
  }, aGrad(bh, 128, 52, 128, 206, [[0, hairM], [0.55, hairD], [1, '#171129']]), 'rgba(0,0,0,0.22)', 'rgba(225,205,255,0.34)', line, 1.8, 4, 3);

  // BA: Back sleeve + floating miniature golden luopan compass
  aCelFill(G.ba, c => {
    c.moveTo(106, 112); c.bezierCurveTo(80, 120, 60, 148, 56, 184);
    c.quadraticCurveTo(78, 190, 98, 168); c.quadraticCurveTo(106, 144, 114, 122); c.closePath();
  }, aGrad(G.ba, 56, 112, 114, 188, [[0, '#7863ad'], [0.55, robe], [1, robeD]]), null, 'rgba(215,190,255,0.32)', line, 1.8);
  aPath(G.ba, c => { c.moveTo(60, 176); c.quadraticCurveTo(80, 178, 96, 162); }); aFillStroke(G.ba, null, gold, 2.2);
  aPath(G.ba, c => { c.ellipse(78, 158, 5.8, 4.8, 0.2, 0, Math.PI * 2); }); aFillStroke(G.ba, s.mid, s.line, 1.3);
  G.ba.save(); G.ba.translate(70, 134);
  G.ba.strokeStyle = gold; G.ba.lineWidth = 1.5;
  G.ba.beginPath(); G.ba.ellipse(0, 0, 18, 7.8, -0.1, 0, Math.PI * 2); G.ba.stroke();
  G.ba.fillStyle = 'rgba(185,150,250,0.30)'; G.ba.fill();
  G.ba.beginPath(); G.ba.ellipse(0, 0, 9, 4, -0.1, 0, Math.PI * 2); G.ba.stroke();
  G.ba.restore();

  // BL & FL
  aCelFill(G.bl, c => { c.ellipse(110, 232, 11.5, 6.2, -0.08, 0, Math.PI * 2); }, '#2e224a', null, null, line, 1.5);
  aCelFill(G.fl, c => { c.ellipse(144, 233, 12, 6.5, 0.08, 0, Math.PI * 2); }, '#372859', null, null, line, 1.5);
  aPath(G.bl, c => { c.moveTo(102, 231); c.lineTo(118, 231); }); aFillStroke(G.bl, null, gold, 1.5);
  aPath(G.fl, c => { c.moveTo(136, 232); c.lineTo(152, 232); }); aFillStroke(G.fl, null, gold, 1.5);

  // TR: Scholar-Daoist Layered Hanfu
  const tr = G.tr;
  aCelFill(tr, c => {
    c.moveTo(102, 146); c.bezierCurveTo(86, 178, 72, 210, 68, 230);
    c.quadraticCurveTo(100, 238, 128, 236); c.quadraticCurveTo(158, 238, 188, 228);
    c.bezierCurveTo(182, 204, 168, 174, 154, 146); c.closePath();
  }, aGrad(tr, 128, 146, 128, 236, [[0, cream], [0.4, '#ded3f5'], [0.76, '#6f5a9e'], [1, '#2b2047']]), 'rgba(30,20,55,0.18)', 'rgba(255,255,255,0.48)', line, 1.7);
  aPath(tr, c => { c.moveTo(116, 152); c.lineTo(140, 152); c.lineTo(144, 228); c.lineTo(112, 228); c.closePath(); });
  aFillStroke(tr, aGrad(tr, 128, 152, 128, 228, [[0, '#3e2d61'], [1, '#1f1636']]), gold, 1.6);
  for (let r = 0; r < 3; r++) {
    const yy = 176 + r * 16;
    aPath(tr, c => { c.moveTo(120, yy); c.lineTo(136, yy); }); aFillStroke(tr, null, '#e8c46e', 1.5);
  }
  aPath(tr, c => { c.moveTo(72, 224); c.quadraticCurveTo(128, 234, 185, 222); }); aFillStroke(tr, null, gold, 2.0);
  aCelFill(tr, c => { c.moveTo(106, 112); c.quadraticCurveTo(128, 104, 150, 112); c.lineTo(154, 150); c.lineTo(102, 150); c.closePath(); },
    aGrad(tr, 104, 110, 154, 150, [[0, cream], [0.55, '#dfd4f2'], [1, '#9d8ac4']]), null, null, line, 1.7);
  aPath(tr, c => { c.moveTo(114, 108); c.lineTo(128, 134); c.lineTo(142, 108); }); aFillStroke(tr, null, robe, 4.8);
  aPath(tr, c => { c.moveTo(114, 108); c.lineTo(128, 134); c.lineTo(142, 108); }); aFillStroke(tr, null, gold, 1.5);
  aCelFill(tr, c => {
    c.moveTo(100, 142); c.quadraticCurveTo(128, 148, 156, 142); c.lineTo(156, 156); c.quadraticCurveTo(128, 162, 100, 156); c.closePath();
  }, aGrad(tr, 100, 142, 156, 158, [[0, '#7c62b3'], [0.5, robe], [1, '#1e1533']]), null, null, line, 1.6);
  aGem(tr, 128, 149, 6.4, violet, '#ffffff', '#371e63', gold);
  aTassel(tr, 128, 158, 28, violet, gold, -2);

  // HD: Wise serene anime strategist face & luminous silvery-violet hair
  const hd = G.hd;
  aCelFill(hd, c => { c.moveTo(122.5, 95); c.lineTo(133.5, 95); c.lineTo(135, 112); c.lineTo(121, 112); c.closePath(); }, s.mid, s.shade, null, s.line, 1.3);
  aCelFill(hd, c => {
    c.moveTo(90, 64); c.bezierCurveTo(88, 34, 106, 20, 128, 20);
    c.bezierCurveTo(150, 20, 168, 34, 166, 64); c.quadraticCurveTo(128, 76, 90, 64); c.closePath();
  }, hairD, null, null, line, 1.6);

  const drawBrows = aDrawAnimeFaceV2(G, {
    cx: 128, cy: 76, w: 24.5, h: 25.5, jaw: 'soft', skin: s,
    irisTop: '#311a5e', irisMid: '#9168e3', irisBot: '#ffe699',
    browCol: '#382a59', lash: '#1e1433',
    eyeStyle: 'wise', mouth: 'serene', blushAlpha: 0.28, eyeScale: 1.0, eyeY: 5.0, eyeSpacing: 11.2,
    foreheadMark: (c, x, y) => aSparkle(c, x, y, 4.8, '#edd078', '#fffbe6'),
    earrings: (c, x, y) => {
      c.strokeStyle = gold; c.lineWidth = 1.0; c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x, y + 9); c.stroke();
      aGem(c, x, y + 11, 2.8, violet, '#ffffff', '#371e63', gold);
    }
  });

  // Elegant asymmetric swept bangs + twin side braids
  aCelFill(hd, c => {
    c.moveTo(90, 56);
    c.bezierCurveTo(84, 82, 88, 108, 97, 126);
    c.quadraticCurveTo(102, 104, 104, 84);
    c.bezierCurveTo(114, 62, 122, 58, 128, 72);
    c.bezierCurveTo(132, 54, 140, 54, 149, 78);
    c.bezierCurveTo(153, 102, 155, 114, 158, 126);
    c.bezierCurveTo(168, 122, 174, 80, 164, 48);
    c.bezierCurveTo(150, 22, 106, 22, 90, 48); c.closePath();
  }, aGrad(hd, 98, 22, 160, 128, [[0, hairH], [0.42, hairM], [1, hairD]]), 'rgba(0,0,0,0.2)', 'rgba(240,228,255,0.48)', line, 1.8, 4, 3);
  aPath(hd, c => { c.moveTo(104, 46); c.quadraticCurveTo(128, 36, 152, 46); c.lineTo(148, 52); c.quadraticCurveTo(128, 44, 108, 52); c.closePath(); });
  hd.fillStyle = 'rgba(242,232,255,0.58)'; hd.fill();
  drawBrows();

  // Braided bun + Golden Crescent Crown + Amethyst pin
  aCelFill(hd, c => { c.ellipse(128, 28, 13, 8.2, 0, 0, Math.PI * 2); }, hairM, null, "rgba(235,220,255,0.3)", line, 1.6);
  aPath(hd, c => { c.arc(128, 18, 14, Math.PI * 0.12, Math.PI * 0.88); c.arc(128, 13, 13, Math.PI * 0.82, Math.PI * 0.18, true); c.closePath(); });
  aFillStroke(hd, aGrad(hd, 114, 12, 142, 32, [[0, '#fff2ad'], [1, '#b8862e']]), '#4a300e', 1.3);
  aGem(hd, 128, 24, 4.0, violet, '#ffffff', '#371e63', gold);
  aPath(hd, c => { c.moveTo(102, 38); c.lineTo(158, 22); }); aFillStroke(hd, null, gold, 2.2);
  aSparkle(hd, 160, 21, 5.2, '#e8d8ff');

  // FA & WP: Slender Jade Formation Staff
  aCelFill(G.fa, c => {
    c.moveTo(148, 116); c.bezierCurveTo(170, 122, 184, 146, 182, 176);
    c.quadraticCurveTo(164, 180, 154, 162); c.quadraticCurveTo(150, 140, 142, 124); c.closePath();
  }, aGrad(G.fa, 142, 116, 182, 178, [[0, '#7863ad'], [0.55, robe], [1, robeD]]), null, 'rgba(215,190,255,0.3)', line, 1.8);
  aPath(G.fa, c => { c.ellipse(168, 158, 5.8, 4.8, -0.3, 0, Math.PI * 2); }); aFillStroke(G.fa, s.mid, s.line, 1.3);

  const wp = G.wp;
  wp.save();
  aPath(wp, c => { c.moveTo(166, 232); c.lineTo(194, 62); });
  aFillStroke(wp, null, '#2e1d4a', 8.0); aFillStroke(wp, null, '#a48adb', 4.2); aFillStroke(wp, null, gold, 1.5);
  aPath(wp, c => { c.moveTo(194, 66); c.quadraticCurveTo(178, 48, 196, 24); c.quadraticCurveTo(214, 48, 194, 66); c.closePath(); });
  aFillStroke(wp, 'rgba(185,150,250,0.22)', gold, 2.4);
  aGem(wp, 196, 46, 6.4, violet, '#ffffff', '#371e63', gold);
  wp.restore();

  // FX: Glowing Nine-Palace Bagua Wheel & Hovering Talismans
  const fx = G.fx;
  fx.save(); fx.translate(208, 128); fx.rotate(-0.18);
  fx.strokeStyle = 'rgba(237,208,120,0.9)'; fx.lineWidth = 1.6;
  fx.beginPath(); fx.ellipse(0, 0, 26, 26, 0, 0, Math.PI * 2); fx.stroke();
  fx.fillStyle = 'rgba(160,120,245,0.18)'; fx.fill();
  fx.strokeStyle = 'rgba(225,205,255,0.88)'; fx.lineWidth = 1.0;
  fx.beginPath(); fx.ellipse(0, 0, 17, 17, 0, 0, Math.PI * 2); fx.stroke();
  for (let k = 0; k < 8; k++) {
    const an = k * Math.PI / 4;
    fx.strokeStyle = '#ffe9a8'; fx.lineWidth = 1.9;
    fx.beginPath(); fx.moveTo(Math.cos(an) * 19, Math.sin(an) * 19); fx.lineTo(Math.cos(an) * 24, Math.sin(an) * 24); fx.stroke();
  }
  aSparkle(fx, 0, 0, 7, '#f0e3ff'); fx.restore();

  for (const [tx, ty, ang] of [[38, 108, -0.28], [44, 186, 0.22]]) {
    fx.save(); fx.translate(tx, ty); fx.rotate(ang);
    aPath(fx, c => { c.rect(-6.5, -14, 13, 28); });
    aFillStroke(fx, aGrad(fx, 0, -14, 0, 14, [[0, '#fff4cf'], [1, '#e0c079']]), '#6e4918', 1.1);
    aPath(fx, c => { c.moveTo(0, -9); c.lineTo(0, 9); c.moveTo(-3.5, -3.5); c.lineTo(3.5, -3.5); c.moveTo(-3.5, 3.5); c.lineTo(3.5, 3.5); });
    aFillStroke(fx, null, '#a83428', 1.2); fx.restore();
  }
  aSparkle(fx, 196, 22, 9, '#f0e3ff'); aSparkle(fx, 62, 50, 7, '#ffe8a8');
}

// =====================================================================
// HỒNG HOANG LỘ — DONGHUA / ANIME BEAST & BOSS ARTICULATED RIG ENGINE
// Logical space: 256 x 256, baked at 512 x 512 (2x supersampled)
// Layers per monster/boss:
//   au (aura/halo), tl (tail/cape), wl (left wing), wr (right wing),
//   bd (body/legs), hd (head/eyes/horns/mane), cl (front claws/arms), fx (shards/FX)
// =====================================================================

function _hexRgb(hex) {
  const h = (hex || '#888888').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function _mixCol(hex, targetHex, t) {
  const [r1, g1, b1] = _hexRgb(hex), [r2, g2, b2] = _hexRgb(targetHex);
  const r = Math.round(r1 + (r2 - r1) * t), g = Math.round(g1 + (g2 - g1) * t), b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}
function _beastPalette(col, el, spr) {
  const glowMap = { 'Hỏa':'#ff8a3d', 'Mộc':'#6ff0a8', 'Thủy':'#7ae6ff', 'Thổ':'#f2c46d' };
  const deepMap = { 'Hỏa':'#2d0d0a', 'Mộc':'#0e241b', 'Thủy':'#0e1f33', 'Thổ':'#241c14' };
  const eyeMap  = { 'Hỏa':'#ffdf5e', 'Mộc':'#a6ff7a', 'Thủy':'#a8f8ff', 'Thổ':'#ffd466' };
  const isStorm = /storm|thunder/.test(spr || '');
  const isBlood = /blood/.test(spr || '');
  const isBone  = /bone|tomb/.test(spr || '');
  const isVoid  = /void|ancient/.test(spr || '');
  const glow = isStorm ? '#c4b0ff' : isVoid ? '#d6a6ff' : isBlood ? '#ff5c77' : isBone ? '#ffe5b0' : (glowMap[el] || '#f2c46d');
  const deep = isStorm ? '#1b1636' : isVoid ? '#1a0e29' : isBlood ? '#2e0a14' : isBone ? '#2b241c' : (deepMap[el] || '#1e1612');
  const eye  = isStorm ? '#e8e0ff' : isVoid ? '#f5b8ff' : isBlood ? '#ffeb70' : isBone ? '#ff9d52' : (eyeMap[el] || '#ffe066');
  return {
    base: col,
    hi: _mixCol(col, '#fff5e0', 0.42),
    mid: col,
    sh: _mixCol(col, deep, 0.56),
    line: _mixCol(col, '#0a0709', 0.72),
    glow, deep, eye, gold: '#f2ca72', isStorm, isBlood, isBone, isVoid
  };
}

function bDrawAura(c, p, isBoss, spr) {
  const cx = 128, cy = 128;
  const g = aRad(c, cx, cy, 10, cx, cy, 118, [
    [0, p.glow + (isBoss ? '66' : '40')],
    [0.5, p.glow + (isBoss ? '26' : '18')],
    [1, p.glow + '00']
  ]);
  c.fillStyle = g; c.fillRect(0, 0, 256, 256);

  if (isBoss) {
    c.save(); c.translate(cx, 116);
    if (spr === 'dragonstorm') {
      // Raijin thunder drum ring!
      c.strokeStyle = p.hi; c.lineWidth = 3.2;
      c.beginPath(); c.arc(0, 0, 92, 0, Math.PI * 2); c.stroke();
      for (let k = 0; k < 6; k++) {
        const an = -Math.PI / 2 + k * Math.PI / 3;
        const dx = Math.cos(an) * 92, dy = Math.sin(an) * 92;
        c.beginPath(); c.arc(dx, dy, 13, 0, Math.PI * 2);
        aFillStroke(c, aRad(c, dx, dy, 1, dx, dy, 13, [[0, '#fff'], [0.4, '#b89eff'], [1, '#3b2e75']]), p.gold, 2.2);
        c.strokeStyle = '#3b2266'; c.lineWidth = 1.6;
        c.beginPath(); c.arc(dx, dy, 6, 0, Math.PI * 1.4); c.stroke();
      }
    } else if (spr === 'dragonvoid') {
      // Shattered celestial emperor halo!
      c.strokeStyle = '#e6c9ff'; c.lineWidth = 4.0;
      for (const [a0, a1] of [[-2.7, -1.7], [-1.3, -0.35], [0.2, 1.1], [1.65, 2.55]]) {
        c.beginPath(); c.arc(0, -10, 92, a0, a1); c.stroke();
      }
      c.strokeStyle = p.gold; c.lineWidth = 1.8; c.setLineDash([8, 8]);
      c.beginPath(); c.arc(0, -10, 102, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
    } else {
      // Menacing boss spirit ring
      c.globalAlpha = 0.65;
      c.strokeStyle = p.glow; c.lineWidth = 2.6;
      c.beginPath(); c.arc(0, 0, 88, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = p.gold; c.lineWidth = 1.2; c.setLineDash([10, 8]);
      c.beginPath(); c.arc(0, 0, 97, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
    }
    c.restore();
  }
}

function bFierceEye(c, x, y, rx, ry, ang, eyeCol, slit = true, glowCol = '#ff6030') {
  c.save(); c.translate(x, y); c.rotate(ang);
  // Soft ominous glow
  c.fillStyle = aRad(c, 0, 0, 0.5, 0, 0, rx * 2.2, [[0, eyeCol + 'cc'], [0.45, glowCol + '55'], [1, glowCol + '00']]);
  c.beginPath(); c.arc(0, 0, rx * 2.2, 0, Math.PI * 2); c.fill();
  // Almond sharp eye
  c.beginPath();
  c.moveTo(-rx, 0); c.quadraticCurveTo(0, -ry * 1.45, rx, 0);
  c.quadraticCurveTo(0, ry * 1.1, -rx, 0); c.closePath();
  aFillStroke(c, aGrad(c, 0, -ry, 0, ry, [[0, '#ffffff'], [0.4, eyeCol], [1, glowCol]]), '#12080a', 1.4);
  if (slit) {
    c.fillStyle = '#12080a';
    c.beginPath(); c.ellipse(0.4, 0, rx * 0.18, ry * 0.85, 0, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(-rx * 0.25, -ry * 0.25, Math.max(1.2, ry * 0.28), 0, Math.PI * 2); c.fill();
  c.restore();
}

// =====================================================================
// 1. WOLF — Sleek Ferocious Donghua Demon Wolf (Faces LEFT toward heroes!)
// =====================================================================
function bArtWolf(G, p) {
  // TL: Huge flowing spirit-flame bushy tail
  aCelFill(G.tl, c => {
    c.moveTo(182, 134);
    c.bezierCurveTo(222, 118, 240, 76, 224, 48);
    c.bezierCurveTo(208, 72, 198, 92, 184, 72);
    c.bezierCurveTo(188, 102, 174, 120, 168, 134); c.closePath();
  }, aGrad(G.tl, 174, 134, 232, 48, [[0, p.sh], [0.55, p.base], [1, p.glow]]), 'rgba(0,0,0,0.3)', p.hi, p.line, 2.2, 6, 4);

  // BD: Lean muscular quadrupedal body & hind legs
  const bd = G.bd;
  // Back hind leg
  aCelFill(bd, c => { c.moveTo(160, 148); c.lineTo(184, 152); c.lineTo(192, 212); c.lineTo(174, 216); c.lineTo(166, 178); c.closePath(); }, p.sh, null, null, p.line, 2.0);
  // Muscular torso
  aCelFill(bd, c => {
    c.moveTo(78, 128); c.bezierCurveTo(114, 104, 168, 112, 190, 138);
    c.bezierCurveTo(192, 166, 164, 178, 122, 174);
    c.bezierCurveTo(88, 178, 66, 162, 78, 128); c.closePath();
  }, aGrad(bd, 80, 112, 186, 176, [[0, p.hi], [0.42, p.base], [1, p.sh]]), 'rgba(0,0,0,0.32)', 'rgba(255,255,255,0.28)', p.line, 2.4, 7, 5);
  // Front-side muscular hind leg + claws
  aCelFill(bd, c => { c.moveTo(146, 152); c.bezierCurveTo(174, 152, 186, 176, 168, 198); c.lineTo(182, 218); c.lineTo(160, 220); c.lineTo(150, 190); c.closePath(); },
    aGrad(bd, 152, 152, 180, 220, [[0, p.base], [1, p.sh]]), null, null, p.line, 2.2);
  // Back front-leg
  aCelFill(bd, c => { c.moveTo(96, 156); c.lineTo(114, 158); c.lineTo(106, 216); c.lineTo(90, 216); c.closePath(); }, p.sh, null, null, p.line, 2.0);

  // Flowing layered spirit mane across shoulders
  aCelFill(bd, c => {
    c.moveTo(74, 108); c.lineTo(92, 86); c.lineTo(104, 102); c.lineTo(124, 88); c.lineTo(132, 110);
    c.lineTo(154, 106); c.lineTo(142, 134); c.lineTo(126, 152); c.lineTo(96, 160); c.lineTo(68, 146); c.closePath();
  }, aGrad(bd, 70, 88, 150, 158, [[0, p.hi], [0.55, p.base], [1, p.sh]]), 'rgba(0,0,0,0.22)', p.glow, p.line, 2.0);

  // CL: Forward lunging armored foreleg & razor claws!
  aCelFill(G.cl, c => {
    c.moveTo(76, 148); c.bezierCurveTo(104, 150, 102, 182, 82, 198); c.lineTo(86, 220); c.lineTo(60, 222); c.quadraticCurveTo(64, 198, 72, 176); c.closePath();
  }, aGrad(G.cl, 62, 148, 102, 222, [[0, p.hi], [0.5, p.base], [1, p.sh]]), null, p.glow, p.line, 2.2);
  for (let i = 0; i < 3; i++) {
    aPath(G.cl, c => { c.moveTo(64 + i * 7, 216); c.lineTo(54 + i * 7, 228); c.lineTo(68 + i * 7, 222); c.closePath(); });
    aFillStroke(G.cl, '#fff6df', p.line, 1.3);
  }
  aGem(G.cl, 88, 160, 5.2, p.glow, '#ffffff', p.deep, p.gold);

  // HD: Fierce angular lupine head, swept ears, glowing eyes, snarling fangs!
  const hd = G.hd;
  // Back ear
  aCelFill(hd, c => { c.moveTo(78, 86); c.lineTo(72, 42); c.lineTo(98, 72); c.closePath(); }, p.sh, null, p.glow, p.line, 2.0);
  // Front ear
  aCelFill(hd, c => { c.moveTo(96, 86); c.lineTo(114, 38); c.lineTo(124, 84); c.closePath(); },
    aGrad(hd, 96, 40, 124, 86, [[0, p.hi], [1, p.sh]]), null, p.glow, p.line, 2.1);
  // Inner ear glow
  aPath(hd, c => { c.moveTo(104, 78); c.lineTo(113, 50); c.lineTo(118, 76); c.closePath(); }); aFillStroke(hd, p.glow, null, 0);
  // Skull & snarling muzzle
  aCelFill(hd, c => {
    c.moveTo(122, 92); c.bezierCurveTo(112, 68, 76, 68, 60, 88);
    c.lineTo(28, 106); c.lineTo(36, 118); c.lineTo(62, 118);
    c.lineTo(44, 130); c.lineTo(68, 136); c.quadraticCurveTo(106, 136, 124, 116); c.closePath();
  }, aGrad(hd, 30, 74, 124, 136, [[0, p.hi], [0.45, p.base], [1, p.sh]]), 'rgba(0,0,0,0.28)', 'rgba(255,255,255,0.28)', p.line, 2.3, 5, 4);
  // Fangs & glowing snarling mouth
  aPath(hd, c => { c.moveTo(34, 116); c.lineTo(64, 116); c.lineTo(48, 128); c.closePath(); });
  aFillStroke(hd, '#3a0e14', p.line, 1.4);
  for (const [fx, fy] of [[42, 117], [52, 117], [46, 125]]) {
    aPath(hd, c => { c.moveTo(fx - 3, fy); c.lineTo(fx, fy + (fy < 120 ? 8 : -6)); c.lineTo(fx + 3, fy); c.closePath(); });
    aFillStroke(hd, '#fffbe8', p.line, 0.9);
  }
  bFierceEye(hd, 76, 94, 10.5, 5.2, 0.22, p.eye, true, p.glow);
  // Spirit horn mark on forehead
  aPath(hd, c => { c.moveTo(74, 72); c.lineTo(84, 78); c.lineTo(74, 82); c.lineTo(68, 76); c.closePath(); });
  aFillStroke(hd, p.glow, p.line, 1.1);

  // FX: Elemental sparks & speed wisps
  aSparkle(G.fx, 44, 76, 8, p.glow);
  aSparkle(G.fx, 214, 58, 9, p.hi);
  aPetal(G.fx, 198, 136, 4.5, 10, 0.6, p.glow, null);
}

// =====================================================================
// 2. GOLEM — Towering Xianxia Armored Stone/Crystal Colossus
// =====================================================================
function bArtGolem(G, p) {
  // TL: Floating back energy monoliths
  for (const [x, y, ang] of [[52, 74, -0.35], [204, 74, 0.35]]) {
    G.tl.save(); G.tl.translate(x, y); G.tl.rotate(ang);
    aCelFill(G.tl, c => { c.moveTo(0, -32); c.lineTo(14, -8); c.lineTo(10, 26); c.lineTo(-10, 26); c.lineTo(-14, -8); c.closePath(); },
      aGrad(G.tl, -12, -30, 12, 26, [[0, p.hi], [0.5, p.base], [1, p.sh]]), null, p.glow, p.line, 2.0);
    aPath(G.tl, c => { c.moveTo(0, -18); c.lineTo(0, 14); }); aFillStroke(G.tl, null, p.glow, 2.4);
    G.tl.restore();
  }

  // BD: Massive armored chest, carved runes, blazing core & pillar legs
  const bd = G.bd;
  for (const [lx0, lx1] of [[84, 118], [138, 172]]) {
    aCelFill(bd, c => { c.moveTo(lx0, 174); c.lineTo(lx1, 174); c.lineTo(lx1 + 6, 232); c.lineTo(lx0 - 6, 232); c.closePath(); },
      aGrad(bd, lx0, 174, lx1, 232, [[0, p.base], [1, p.sh]]), 'rgba(0,0,0,0.32)', p.glow, p.line, 2.2);
    aPath(bd, c => { c.moveTo(lx0 + 4, 200); c.lineTo(lx1 - 4, 200); }); aFillStroke(bd, null, p.gold, 2.0);
  }
  aCelFill(bd, c => {
    c.moveTo(68, 92); c.lineTo(104, 74); c.lineTo(152, 74); c.lineTo(188, 92);
    c.lineTo(174, 182); c.lineTo(128, 198); c.lineTo(82, 182); c.closePath();
  }, aGrad(bd, 70, 74, 186, 198, [[0, p.hi], [0.42, p.base], [1, p.sh]]), 'rgba(0,0,0,0.36)', p.glow, p.line, 2.6, 8, 6);
  // Cracked rune fissures leading to glowing chest furnace!
  bd.strokeStyle = p.glow; bd.lineWidth = 2.6;
  for (const pts of [[[90, 108], [108, 128], [128, 136]], [[166, 108], [148, 128], [128, 136]], [[104, 172], [120, 152], [128, 136]], [[152, 172], [136, 152], [128, 136]]]) {
    bd.beginPath(); bd.moveTo(pts[0][0], pts[0][1]); bd.lineTo(pts[1][0], pts[1][1]); bd.lineTo(pts[2][0], pts[2][1]); bd.stroke();
  }
  const core = aRad(bd, 128, 136, 2, 128, 136, 36, [[0, '#ffffff'], [0.25, p.eye], [0.55, p.glow], [1, p.glow + '00']]);
  bd.fillStyle = core; bd.beginPath(); bd.arc(128, 136, 36, 0, Math.PI * 2); bd.fill();
  aGem(bd, 128, 136, 16, p.glow, '#ffffff', p.deep, p.gold);

  // CL: Huge floating boulder gauntlets & massive shoulder pauldrons!
  for (const sgn of [-1, 1]) {
    const sx = 128 + sgn * 78;
    // Shoulder boulder
    aCelFill(G.cl, c => {
      c.moveTo(sx - sgn * 24, 96); c.lineTo(sx + sgn * 12, 72); c.lineTo(sx + sgn * 34, 106);
      c.lineTo(sx + sgn * 22, 140); c.lineTo(sx - sgn * 18, 128); c.closePath();
    }, aGrad(G.cl, sx - 28, 72, sx + 30, 140, [[0, p.hi], [0.5, p.base], [1, p.sh]]), 'rgba(0,0,0,0.34)', p.glow, p.line, 2.4);
    // Floating massive fist
    aCelFill(G.cl, c => {
      c.moveTo(sx - sgn * 12, 144); c.lineTo(sx + sgn * 24, 140); c.lineTo(sx + sgn * 30, 186);
      c.lineTo(sx + sgn * 6, 206); c.lineTo(sx - sgn * 20, 188); c.closePath();
    }, aGrad(G.cl, sx - 22, 140, sx + 28, 206, [[0, p.hi], [0.45, p.base], [1, p.sh]]), 'rgba(0,0,0,0.34)', p.glow, p.line, 2.4);
    aGem(G.cl, sx + sgn * 8, 170, 6.2, p.glow, '#fff', p.deep, p.gold);
  }

  // HD: Fierce horned monolith helm & blazing visor eyes
  const hd = G.hd;
  aCelFill(hd, c => {
    c.moveTo(96, 48); c.lineTo(106, 20); c.lineTo(118, 42); c.lineTo(128, 12);
    c.lineTo(138, 42); c.lineTo(150, 20); c.lineTo(160, 48);
    c.lineTo(164, 92); c.lineTo(128, 108); c.lineTo(92, 92); c.closePath();
  }, aGrad(hd, 94, 14, 162, 108, [[0, p.hi], [0.45, p.base], [1, p.sh]]), 'rgba(0,0,0,0.34)', p.glow, p.line, 2.4);
  // Recessed dark visor
  aPath(hd, c => { c.moveTo(102, 62); c.lineTo(154, 62); c.lineTo(148, 86); c.lineTo(108, 86); c.closePath(); });
  aFillStroke(hd, '#141016', p.gold, 1.8);
  bFierceEye(hd, 115, 74, 9.5, 4.6, 0.14, p.eye, false, p.glow);
  bFierceEye(hd, 141, 74, 9.5, 4.6, -0.14, p.eye, false, p.glow);

  // FX: Orbiting rune shards
  aSparkle(G.fx, 128, 136, 14, p.eye);
  aSparkle(G.fx, 44, 148, 8, p.glow); aSparkle(G.fx, 212, 148, 8, p.glow);
}

// =====================================================================
// 3. SNAKE — Majestic Coiled Spirit Serpent (Faces LEFT!)
// =====================================================================
function bArtSnake(G, p) {
  // TL: Swirling tapered tail coil at lower right
  G.tl.save(); G.tl.lineCap = 'round';
  aPath(G.tl, c => { c.moveTo(192, 198); c.bezierCurveTo(234, 196, 236, 144, 194, 132); c.quadraticCurveTo(176, 126, 186, 110); });
  aFillStroke(G.tl, null, p.line, 20);
  aFillStroke(G.tl, null, p.base, 14);
  aFillStroke(G.tl, null, p.glow, 3.2);
  G.tl.restore();

  // BD: Lush sweeping S-curved iridescent body + glowing belly scutes!
  const bd = G.bd;
  bd.save(); bd.lineCap = 'round';
  aPath(bd, c => {
    c.moveTo(194, 200); c.bezierCurveTo(116, 234, 42, 224, 52, 182);
    c.bezierCurveTo(64, 142, 168, 174, 156, 126);
    c.bezierCurveTo(148, 92, 108, 88, 92, 72);
  });
  aFillStroke(bd, null, p.line, 38);
  aFillStroke(bd, null, aGrad(bd, 60, 210, 140, 72, [[0, p.sh], [0.45, p.base], [0.85, p.hi], [1, p.base]]), 30);
  aFillStroke(bd, null, 'rgba(255,255,230,0.42)', 4.5);
  bd.restore();
  // Golden scale diamonds along coil
  for (const [sx, sy] of [[84, 212], [128, 210], [164, 198], [148, 152], [124, 108]]) {
    aGem(bd, sx, sy, 6.2, p.glow, '#fff', p.deep, p.gold);
  }
  // Flared celestial cobra hood fins behind head!
  aCelFill(bd, c => {
    c.moveTo(96, 54); c.bezierCurveTo(138, 42, 162, 74, 150, 114);
    c.quadraticCurveTo(124, 120, 104, 104); c.closePath();
  }, aGrad(bd, 100, 48, 156, 116, [[0, p.hi], [0.55, p.base], [1, p.sh]]), null, p.glow, p.line, 2.2);

  // HD: Fierce horned serpent head, whiskers & forked tongue!
  const hd = G.hd;
  // Swept dragon-serpent horns
  aCelFill(hd, c => { c.moveTo(94, 52); c.bezierCurveTo(118, 26, 148, 18, 166, 26); c.quadraticCurveTo(136, 40, 110, 62); c.closePath(); },
    aGrad(hd, 94, 20, 166, 60, [[0, p.gold], [1, '#75501c']]), null, '#fff4bd', p.line, 1.8);
  // Forked tongue
  aPath(hd, c => { c.moveTo(38, 86); c.lineTo(14, 92); c.lineTo(6, 86); c.moveTo(14, 92); c.lineTo(8, 100); });
  aFillStroke(hd, null, '#ff4d63', 3.0);
  // Head & snout
  aCelFill(hd, c => {
    c.moveTo(112, 66); c.bezierCurveTo(106, 42, 66, 44, 48, 66);
    c.lineTo(30, 80); c.lineTo(48, 94); c.quadraticCurveTo(86, 104, 114, 86); c.closePath();
  }, aGrad(hd, 32, 48, 114, 100, [[0, p.hi], [0.45, p.base], [1, p.sh]]), 'rgba(0,0,0,0.28)', p.glow, p.line, 2.3);
  // Fangs
  for (const fx of [46, 56]) {
    aPath(hd, c => { c.moveTo(fx - 3, 86); c.lineTo(fx, 98); c.lineTo(fx + 3, 86); c.closePath(); });
    aFillStroke(hd, '#fffbe8', p.line, 0.9);
  }
  bFierceEye(hd, 68, 68, 9.5, 5.2, 0.2, p.eye, true, p.glow);
  // Spirit whiskers
  aPath(hd, c => { c.moveTo(48, 84); c.bezierCurveTo(32, 104, 52, 126, 26, 134); });
  aFillStroke(hd, null, p.gold, 2.2);

  aSparkle(G.fx, 34, 52, 9, p.glow); aSparkle(G.fx, 198, 110, 8, p.eye);
}

// =====================================================================
// 4. BIRD — Majestic Donghua Spirit Phoenix / Thunder Hawk / Void Raven
// =====================================================================
function bArtBird(G, p) {
  // TL: Long flowing twin phoenix ribbon tail feathers
  for (const [cx1, cy1, tx, ty] of [[158, 196, 196, 240], [134, 206, 152, 246], [108, 202, 98, 242]]) {
    aCelFill(G.tl, c => {
      c.moveTo(126, 156); c.bezierCurveTo(cx1, cy1, tx + 16, ty - 14, tx, ty);
      c.bezierCurveTo(tx - 16, ty - 18, cx1 - 24, cy1 - 12, 118, 156); c.closePath();
    }, aGrad(G.tl, 122, 156, tx, ty, [[0, p.base], [0.65, p.glow], [1, '#fff3bf']]), null, null, p.line, 1.8);
  }

  // WL: Huge layered swept LEFT wing!
  const drawWing = (ctx, sgn) => {
    const cx = 128;
    aCelFill(ctx, c => {
      c.moveTo(cx + sgn * 10, 128);
      c.bezierCurveTo(cx + sgn * 62, 66, cx + sgn * 104, 48, cx + sgn * 120, 42);
      c.lineTo(cx + sgn * 106, 78); c.lineTo(cx + sgn * 118, 92);
      c.lineTo(cx + sgn * 96, 114); c.lineTo(cx + sgn * 104, 130);
      c.lineTo(cx + sgn * 76, 146); c.lineTo(cx + sgn * 48, 162);
      c.lineTo(cx + sgn * 12, 156); c.closePath();
    }, aGrad(ctx, cx, 156, cx + sgn * 118, 42, [[0, p.sh], [0.42, p.base], [0.78, p.glow], [1, '#fff4cc']]), 'rgba(0,0,0,0.28)', p.hi, p.line, 2.2);
    // Feather ridge arcs
    ctx.strokeStyle = 'rgba(255,255,230,0.5)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx + sgn * (22 + i * 16), 132 - i * 14);
      ctx.quadraticCurveTo(cx + sgn * (54 + i * 16), 116 - i * 16, cx + sgn * (80 + i * 10), 92 - i * 14); ctx.stroke();
    }
  };
  drawWing(G.wl, -1);
  drawWing(G.wr, 1);

  // BD: Sleek aerodynamic breast & talons
  aCelFill(G.bd, c => { c.ellipse(128, 142, 34, 42, 0, 0, Math.PI * 2); },
    aGrad(G.bd, 128, 100, 128, 184, [[0, p.hi], [0.5, p.base], [1, p.sh]]), 'rgba(0,0,0,0.28)', p.glow, p.line, 2.2);
  aGem(G.bd, 128, 142, 9.2, p.glow, '#ffffff', p.deep, p.gold);
  // Claws
  for (const sgn of [-1, 1]) {
    aPath(G.cl, c => {
      c.moveTo(128 + sgn * 14, 174); c.lineTo(128 + sgn * 18, 198);
      c.moveTo(128 + sgn * 18, 198); c.lineTo(128 + sgn * 8, 210);
      c.moveTo(128 + sgn * 18, 198); c.lineTo(128 + sgn * 28, 208);
    });
    aFillStroke(G.cl, null, p.gold, 4.2);
  }

  // HD: Proud crested phoenix head & hooked golden beak (faces LEFT!)
  const hd = G.hd;
  // Towering triple crest plumes!
  for (const [tx, ty] of [[156, 40], [174, 52], [140, 32]]) {
    aCelFill(hd, c => { c.moveTo(126, 86); c.quadraticCurveTo(138, 60, tx, ty); c.quadraticCurveTo(148, 72, 134, 92); c.closePath(); },
      aGrad(hd, 126, 90, tx, ty, [[0, p.base], [1, p.eye]]), null, null, p.line, 1.7);
  }
  aCelFill(hd, c => { c.ellipse(122, 92, 24, 21, -0.1, 0, Math.PI * 2); },
    aGrad(hd, 102, 74, 144, 112, [[0, p.hi], [0.5, p.base], [1, p.sh]]), null, p.glow, p.line, 2.2);
  // Sharp hooked golden beak
  aCelFill(hd, c => { c.moveTo(100, 86); c.quadraticCurveTo(72, 86, 66, 104); c.quadraticCurveTo(84, 100, 102, 102); c.closePath(); },
    aGrad(hd, 68, 86, 102, 104, [[0, '#fff0ad'], [0.6, p.gold], [1, '#85581b']]), null, null, p.line, 1.8);
  bFierceEye(hd, 110, 88, 9.2, 4.8, 0.22, p.eye, true, p.glow);

  aSparkle(G.fx, 36, 56, 9, p.eye); aSparkle(G.fx, 222, 56, 9, p.glow);
}

// =====================================================================
// 5. WRAITH — Haunting Xianxia Fallen Immortal Ghost (NO goofy bedsheet!)
// =====================================================================
function bArtWraith(G, p) {
  // TL: Swirling torn spectral robes trailing in wind
  aCelFill(G.tl, c => {
    c.moveTo(84, 132); c.bezierCurveTo(64, 178, 52, 214, 72, 238);
    c.lineTo(96, 212); c.lineTo(116, 244); c.lineTo(138, 214);
    c.lineTo(162, 242); c.lineTo(180, 206); c.lineTo(196, 226);
    c.bezierCurveTo(196, 184, 182, 148, 172, 132); c.closePath();
  }, aGrad(G.tl, 128, 132, 128, 244, [[0, p.base], [0.55, p.sh], [1, p.deep + 'cc']]), null, p.glow, p.line, 2.0);

  // BD: Layered tattered immortal shroud & floating talisman seal
  aCelFill(G.bd, c => {
    c.moveTo(92, 104); c.quadraticCurveTo(128, 92, 164, 104);
    c.bezierCurveTo(176, 142, 178, 174, 158, 204);
    c.lineTo(128, 186); c.lineTo(96, 204); c.bezierCurveTo(78, 174, 80, 142, 92, 104); c.closePath();
  }, aGrad(G.bd, 128, 96, 128, 204, [[0, p.hi], [0.45, p.base], [1, p.deep]]), 'rgba(0,0,0,0.28)', p.glow, p.line, 2.2);
  // Sealed spirit chain chest talisman
  aPath(G.bd, c => { c.rect(116, 120, 24, 48); }); aFillStroke(G.bd, '#f2dfa8', '#5a3a18', 1.6);
  aPath(G.bd, c => { c.moveTo(128, 128); c.lineTo(128, 160); c.moveTo(122, 138); c.lineTo(134, 138); c.moveTo(122, 150); c.lineTo(134, 150); });
  aFillStroke(G.bd, null, '#b02820', 1.8);

  // CL: Floating clawed ghost hands holding glowing spirit lanterns!
  for (const [sgn, x, y] of [[-1, 56, 138], [1, 200, 138]]) {
    aCelFill(G.cl, c => {
      c.moveTo(x + sgn * 28, y - 24); c.quadraticCurveTo(x + sgn * 10, y - 4, x, y + 18);
      c.lineTo(x - sgn * 10, y + 4); c.quadraticCurveTo(x + sgn * 6, y - 14, x + sgn * 28, y - 24); c.closePath();
    }, aGrad(G.cl, x, y - 24, x, y + 18, [[0, p.hi], [1, p.base]]), null, p.glow, p.line, 1.8);
    // Floating ghost-fire lantern orb
    G.cl.fillStyle = aRad(G.cl, x, y + 22, 1, x, y + 22, 22, [[0, '#fff'], [0.35, p.eye], [0.7, p.glow + '66'], [1, p.glow + '00']]);
    G.cl.beginPath(); G.cl.arc(x, y + 22, 22, 0, Math.PI * 2); G.cl.fill();
  }

  // HD: Mysterious veiled spirit face beneath antique Daoist crown!
  const hd = G.hd;
  aCelFill(hd, c => {
    c.moveTo(92, 66); c.bezierCurveTo(86, 36, 108, 18, 128, 18);
    c.bezierCurveTo(148, 18, 170, 36, 164, 66);
    c.bezierCurveTo(160, 96, 146, 108, 128, 112); c.bezierCurveTo(110, 108, 96, 96, 92, 66); c.closePath();
  }, aGrad(hd, 94, 20, 162, 112, [[0, '#2a2236'], [0.6, '#14101c'], [1, '#0c0812']]), null, p.glow, p.line, 2.2);
  // Broken jade hair-crown & flowing veil ribbons
  aPath(hd, c => { c.moveTo(96, 36); c.lineTo(128, 16); c.lineTo(160, 36); c.lineTo(150, 48); c.lineTo(106, 48); c.closePath(); });
  aFillStroke(hd, aGrad(hd, 100, 18, 156, 48, [[0, p.hi], [1, p.sh]]), p.gold, 1.8);
  aGem(hd, 128, 32, 5.5, p.eye, '#fff', p.deep, p.gold);
  // Eerie pale flowing side spirit-locks framing hood
  aCelFill(hd, c => { c.moveTo(94, 48); c.quadraticCurveTo(78, 82, 84, 118); c.quadraticCurveTo(96, 98, 98, 68); c.closePath(); },
    aGrad(hd, 82, 48, 98, 118, [[0, p.hi], [1, p.sh]]), null, null, p.line, 1.6);
  aCelFill(hd, c => { c.moveTo(162, 48); c.quadraticCurveTo(178, 82, 172, 118); c.quadraticCurveTo(160, 98, 158, 68); c.closePath(); },
    aGrad(hd, 158, 48, 174, 118, [[0, p.hi], [1, p.sh]]), null, null, p.line, 1.6);
  // Glowing haunting eyes peering from dark hood!
  bFierceEye(hd, 112, 74, 10, 4.8, 0.16, p.eye, true, p.glow);
  bFierceEye(hd, 144, 74, 10, 4.8, -0.16, p.eye, true, p.glow);

  aSparkle(G.fx, 60, 74, 8, p.eye); aSparkle(G.fx, 198, 72, 9, p.glow);
}

// =====================================================================
// 6. BAT — Menacing Blood-Winged Fiend Bat
// =====================================================================
function bArtBat(G, p) {
  const drawBatWing = (ctx, sgn) => {
    const cx = 128;
    aCelFill(ctx, c => {
      c.moveTo(cx + sgn * 10, 122);
      c.bezierCurveTo(cx + sgn * 56, 56, cx + sgn * 102, 32, cx + sgn * 122, 42);
      c.quadraticCurveTo(cx + sgn * 108, 96, cx + sgn * 116, 158);
      c.quadraticCurveTo(cx + sgn * 84, 134, cx + sgn * 72, 168);
      c.quadraticCurveTo(cx + sgn * 48, 142, cx + sgn * 32, 178);
      c.quadraticCurveTo(cx + sgn * 20, 156, cx + sgn * 10, 146); c.closePath();
    }, aGrad(ctx, cx, 140, cx + sgn * 120, 42, [[0, p.deep], [0.55, p.base], [1, p.glow]]), null, p.hi, p.line, 2.2);
    // Golden bone wing ribs
    ctx.strokeStyle = p.gold; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + sgn * 12, 124); ctx.lineTo(cx + sgn * 78, 62); ctx.lineTo(cx + sgn * 120, 44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + sgn * 78, 62); ctx.lineTo(cx + sgn * 112, 150); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + sgn * 78, 62); ctx.lineTo(cx + sgn * 72, 162); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + sgn * 78, 62); ctx.lineTo(cx + sgn * 34, 170); ctx.stroke();
  };
  drawBatWing(G.wl, -1);
  drawBatWing(G.wr, 1);

  aCelFill(G.bd, c => { c.ellipse(128, 138, 30, 40, 0, 0, Math.PI * 2); },
    aGrad(G.bd, 128, 98, 128, 178, [[0, p.base], [1, p.deep]]), null, p.glow, p.line, 2.2);
  aPath(G.tl, c => { c.moveTo(128, 172); c.quadraticCurveTo(148, 210, 124, 232); });
  aFillStroke(G.tl, null, p.line, 8); aFillStroke(G.tl, null, p.glow, 3);
  aGem(G.bd, 128, 138, 7.6, p.glow, '#fff', p.deep, p.gold);

  const hd = G.hd;
  for (const sgn of [-1, 1]) {
    aCelFill(hd, c => { c.moveTo(128 + sgn * 12, 82); c.lineTo(128 + sgn * 34, 34); c.lineTo(128 + sgn * 34, 92); c.closePath(); },
      aGrad(hd, 128, 90, 128 + sgn * 34, 34, [[0, p.base], [1, p.sh]]), null, p.glow, p.line, 2.0);
  }
  aCelFill(hd, c => { c.ellipse(128, 96, 26, 22, 0, 0, Math.PI * 2); }, p.base, p.sh, p.hi, p.line, 2.2);
  bFierceEye(hd, 114, 94, 9.2, 5.2, 0.24, p.eye, true, p.glow);
  bFierceEye(hd, 142, 94, 9.2, 5.2, -0.24, p.eye, true, p.glow);
  // Fanged grin
  aPath(hd, c => { c.moveTo(112, 108); c.quadraticCurveTo(128, 118, 144, 108); }); aFillStroke(hd, null, '#1a080c', 2.4);
  for (const fx of [118, 138]) { aPath(hd, c => { c.moveTo(fx - 3, 109); c.lineTo(fx, 118); c.lineTo(fx + 3, 109); c.closePath(); }); aFillStroke(hd, '#fffbe8', p.line, 0.8); }
  aSparkle(G.fx, 44, 62, 8, p.glow); aSparkle(G.fx, 212, 62, 8, p.eye);
}

// =====================================================================
// 7. DRAGON BOSSES — 8 UNIQUE EPIC ANIME/DONGHUA BOSS SILHOUETTES!
// =====================================================================
function bArtDragon(G, p, spr) {
  // Unique wing shapes per boss variant
  const wingStyle = spr === 'dragonice' ? 'crystal' : spr === 'dragonforest' ? 'feathered' : spr === 'dragonvoid' ? 'celestial' : 'demon';

  const drawDragonWing = (ctx, sgn) => {
    const cx = 128;
    if (wingStyle === 'crystal') {
      // Crystalline ice-blade wings
      aCelFill(ctx, c => {
        c.moveTo(cx + sgn * 14, 126); c.lineTo(cx + sgn * 118, 36); c.lineTo(cx + sgn * 96, 86);
        c.lineTo(cx + sgn * 124, 104); c.lineTo(cx + sgn * 84, 128); c.lineTo(cx + sgn * 100, 152);
        c.lineTo(cx + sgn * 48, 158); c.lineTo(cx + sgn * 14, 150); c.closePath();
      }, aGrad(ctx, cx, 150, cx + sgn * 122, 36, [[0, p.sh], [0.5, '#7de0f5'], [1, '#f0ffff']]), null, '#ffffff', p.line, 2.2);
    } else if (wingStyle === 'celestial') {
      // Void emperor floating sword-feather wings
      aCelFill(ctx, c => {
        c.moveTo(cx + sgn * 16, 122); c.bezierCurveTo(cx + sgn * 66, 46, cx + sgn * 110, 26, cx + sgn * 126, 52);
        c.lineTo(cx + sgn * 98, 92); c.lineTo(cx + sgn * 118, 118); c.lineTo(cx + sgn * 76, 146);
        c.lineTo(cx + sgn * 90, 168); c.lineTo(cx + sgn * 18, 152); c.closePath();
      }, aGrad(ctx, cx, 150, cx + sgn * 124, 34, [[0, '#1e1033'], [0.5, '#7c4ab8'], [1, '#f2d9ff']]), null, '#ffe49e', '#1a0a2e', 2.2);
    } else {
      // Broad menacing demon-dragon wings with bone ribs
      aCelFill(ctx, c => {
        c.moveTo(cx + sgn * 14, 126); c.bezierCurveTo(cx + sgn * 56, 42, cx + sgn * 98, 18, cx + sgn * 124, 34);
        c.lineTo(cx + sgn * 112, 86); c.lineTo(cx + sgn * 124, 114); c.lineTo(cx + sgn * 102, 162);
        c.quadraticCurveTo(cx + sgn * 64, 138, cx + sgn * 50, 174); c.quadraticCurveTo(cx + sgn * 28, 154, cx + sgn * 14, 152); c.closePath();
      }, aGrad(ctx, cx, 154, cx + sgn * 124, 30, [[0, p.deep], [0.45, p.base], [0.85, p.glow], [1, '#fff0b8']]), 'rgba(0,0,0,0.28)', p.hi, p.line, 2.3);
      ctx.strokeStyle = spr === 'dragonbone' ? '#f2e6cf' : p.gold; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(cx + sgn * 16, 126); ctx.lineTo(cx + sgn * 82, 54); ctx.lineTo(cx + sgn * 122, 36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + sgn * 82, 54); ctx.lineTo(cx + sgn * 102, 156); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + sgn * 82, 54); ctx.lineTo(cx + sgn * 54, 168); ctx.stroke();
    }
  };
  drawDragonWing(G.wl, -1);
  drawDragonWing(G.wr, 1);

  // TL: Massive armored curling dragon tail with spiked fin tip
  G.tl.save(); G.tl.lineCap = 'round';
  aPath(G.tl, c => { c.moveTo(132, 172); c.bezierCurveTo(186, 224, 232, 206, 226, 146); });
  aFillStroke(G.tl, null, p.line, 28);
  aFillStroke(G.tl, null, aGrad(G.tl, 132, 172, 226, 146, [[0, p.sh], [0.5, p.base], [1, p.glow]]), 20);
  G.tl.restore();
  aCelFill(G.tl, c => { c.moveTo(222, 154); c.lineTo(240, 122); c.lineTo(234, 158); c.lineTo(212, 162); c.closePath(); },
    p.glow, null, '#fff', p.line, 1.8);

  // BD: Towering armored dragon torso + glowing belly scales + core gem
  const bd = G.bd;
  aCelFill(bd, c => { c.ellipse(128, 154, 48, 52, 0, 0, Math.PI * 2); },
    aGrad(bd, 128, 102, 128, 206, [[0, p.hi], [0.42, p.base], [1, p.deep]]), 'rgba(0,0,0,0.34)', p.glow, p.line, 2.5);
  // Belly scale armor segments
  for (let r = 0; r < 5; r++) {
    const yy = 128 + r * 14, ww = 30 - Math.abs(r - 2) * 5;
    aPath(bd, c => { c.moveTo(128 - ww, yy); c.quadraticCurveTo(128, yy + 9, 128 + ww, yy); c.lineTo(128 + ww - 3, yy + 8); c.quadraticCurveTo(128, yy + 16, 128 - ww + 3, yy + 8); c.closePath(); });
    aFillStroke(bd, r % 2 === 0 ? p.gold : p.hi, p.line, 1.2);
  }
  aGem(bd, 128, 146, 13, p.glow, '#ffffff', p.deep, p.gold);

  // CL: Menacing raised dragon foreclaws!
  for (const sgn of [-1, 1]) {
    const fx = 128 + sgn * 50;
    aCelFill(G.cl, c => {
      c.moveTo(fx - sgn * 14, 152); c.lineTo(fx + sgn * 12, 166); c.lineTo(fx + sgn * 10, 198);
      c.lineTo(fx - sgn * 16, 192); c.closePath();
    }, aGrad(G.cl, fx - 14, 152, fx + 12, 198, [[0, p.base], [1, p.sh]]), null, p.glow, p.line, 2.0);
    for (let k = -1; k <= 1; k++) {
      aPath(G.cl, c => { c.moveTo(fx + k * 7, 192); c.lineTo(fx + k * 10 + sgn * 4, 212); });
      aFillStroke(G.cl, null, '#fff4d4', 3.4);
    }
  }

  // HD: Epic sculpted boss head with DISTINCT horns/crowns per zone!
  const hd = G.hd;
  // Unique crown / horn architecture
  if (spr === 'dragonforest') {
    // Antlered Mountain Sovereign!
    for (const sgn of [-1, 1]) {
      aPath(hd, c => {
        c.moveTo(128 + sgn * 18, 62); c.lineTo(128 + sgn * 46, 22); c.lineTo(128 + sgn * 58, 8);
        c.moveTo(128 + sgn * 34, 38); c.lineTo(128 + sgn * 28, 12);
        c.moveTo(128 + sgn * 42, 28); c.lineTo(128 + sgn * 66, 26);
      });
      aFillStroke(hd, null, '#4d361d', 7.5); aFillStroke(hd, null, '#e3c98d', 4.0);
      aPetal(hd, 128 + sgn * 52, 18, 5, 11, sgn * 0.6, '#87f5a8', '#226b3c');
    }
  } else if (spr === 'dragonfire') {
    // Triple-crown Flame Hydra-Dragon with twin mini-flame serpent crests!
    for (const sgn of [-1, 1]) {
      aCelFill(hd, c => {
        c.moveTo(128 + sgn * 22, 74); c.bezierCurveTo(128 + sgn * 68, 54, 128 + sgn * 72, 14, 128 + sgn * 48, 12);
        c.quadraticCurveTo(128 + sgn * 58, 42, 128 + sgn * 26, 56); c.closePath();
      }, aGrad(hd, 128, 70, 128 + sgn * 64, 12, [[0, '#d04620'], [0.6, '#ff9c38'], [1, '#fff29c']]), null, null, p.line, 2.0);
    }
  } else if (spr === 'dragonvoid') {
    // Floating Void Sovereign crown & orbiting mini-swords!
    aPath(hd, c => {
      c.moveTo(92, 46); c.lineTo(106, 16); c.lineTo(118, 34); c.lineTo(128, 4);
      c.lineTo(138, 34); c.lineTo(150, 16); c.lineTo(164, 46); c.quadraticCurveTo(128, 56, 92, 46); c.closePath();
    });
    aFillStroke(hd, aGrad(hd, 96, 6, 160, 50, [[0, '#fff4ad'], [0.5, p.gold], [1, '#6a38a8']]), '#2a1245', 2.0);
  } else {
    // Classic sweeping curved imperial dragon horns
    for (const sgn of [-1, 1]) {
      aCelFill(hd, c => {
        c.moveTo(128 + sgn * 16, 62); c.bezierCurveTo(128 + sgn * 40, 26, 128 + sgn * 62, 16, 128 + sgn * 72, 8);
        c.quadraticCurveTo(128 + sgn * 54, 40, 128 + sgn * 28, 72); c.closePath();
      }, aGrad(hd, 128, 66, 128 + sgn * 70, 8, [[0, '#f7e5b5'], [0.6, p.gold], [1, '#6b471c']]), null, '#ffffff', p.line, 2.0);
    }
  }

  // Sweeping imperial cheek mane spikes (left & right!)
  for (const sgn of [-1, 1]) {
    aCelFill(hd, c => {
      c.moveTo(128 + sgn * 34, 72);
      c.lineTo(128 + sgn * 68, 66); c.lineTo(128 + sgn * 54, 86);
      c.lineTo(128 + sgn * 72, 100); c.lineTo(128 + sgn * 48, 108);
      c.lineTo(128 + sgn * 60, 126); c.lineTo(128 + sgn * 32, 118); c.closePath();
    }, aGrad(hd, 128, 70, 128 + sgn * 72, 126, [[0, p.hi], [0.55, p.base], [1, p.glow]]), null, p.glow, p.line, 2.0);
  }
  // Fierce sculpted dragon skull & angular snout
  aCelFill(hd, c => {
    c.moveTo(86, 82); c.bezierCurveTo(90, 50, 166, 50, 170, 82);
    c.lineTo(164, 108); c.lineTo(146, 126); c.lineTo(128, 134); c.lineTo(110, 126); c.lineTo(92, 108); c.closePath();
  }, aGrad(hd, 84, 52, 172, 134, [[0, p.hi], [0.42, p.base], [1, p.sh]]), 'rgba(0,0,0,0.34)', p.glow, p.line, 2.5);
  // Angular roaring upper snout bridge & nostrils
  aCelFill(hd, c => {
    c.moveTo(112, 74); c.lineTo(144, 74); c.lineTo(148, 104); c.lineTo(128, 112); c.lineTo(108, 104); c.closePath();
  }, aGrad(hd, 128, 72, 128, 112, [[0, p.hi], [0.6, p.base], [1, p.sh]]), null, 'rgba(255,255,255,0.28)', p.line, 1.8);
  // Fierce V-shaped roaring maw with inner elemental glow!
  aPath(hd, c => {
    c.moveTo(100, 106); c.quadraticCurveTo(128, 118, 156, 106);
    c.lineTo(144, 126); c.quadraticCurveTo(128, 132, 112, 126); c.closePath();
  });
  aFillStroke(hd, aRad(hd, 128, 118, 2, 128, 118, 26, [[0, p.eye], [0.45, p.glow], [1, '#1a0508']]), p.line, 1.9);
  // Curved predator fangs (outer long canines + smaller inner teeth!)
  for (const [fx, fh] of [[108, 16], [148, 16], [118, 9], [138, 9]]) {
    aPath(hd, c => { c.moveTo(fx - 3.6, 108); c.lineTo(fx, 108 + fh); c.lineTo(fx + 3.6, 108); c.closePath(); });
    aFillStroke(hd, '#fffbe8', p.line, 1.0);
  }
  // Nostrils with glowing ember dots
  hd.fillStyle = '#1a0508';
  hd.beginPath(); hd.ellipse(120, 102, 2.8, 1.8, 0.3, 0, Math.PI * 2); hd.fill();
  hd.beginPath(); hd.ellipse(136, 102, 2.8, 1.8, -0.3, 0, Math.PI * 2); hd.fill();
  // Heavy menacing brow ridges casting fierce dragon glare!
  aPath(hd, c => { c.moveTo(90, 74); c.lineTo(122, 86); c.lineTo(120, 76); c.closePath(); });
  aFillStroke(hd, p.sh, p.line, 1.6);
  aPath(hd, c => { c.moveTo(166, 74); c.lineTo(134, 86); c.lineTo(136, 76); c.closePath(); });
  aFillStroke(hd, p.sh, p.line, 1.6);
  // Narrow glowing fierce dragon slit eyes!
  bFierceEye(hd, 108, 86, 12.5, 4.8, 0.32, p.eye, true, p.glow);
  bFierceEye(hd, 148, 86, 12.5, 4.8, -0.32, p.eye, true, p.glow);
  // Flowing imperial dragon whiskers
  for (const sgn of [-1, 1]) {
    aPath(hd, c => { c.moveTo(128 + sgn * 36, 106); c.bezierCurveTo(128 + sgn * 72, 108, 128 + sgn * 96, 86, 128 + sgn * 112, 66); });
    aFillStroke(hd, null, p.gold, 2.6);
  }
  // Forehead boss crest gem
  aGem(hd, 128, 66, 7.6, p.eye, '#ffffff', p.deep, p.gold);

  // FX: Dramatic elemental boss aura sparks / floating void swords / thunder bolts
  const fx = G.fx;
  if (spr === 'dragonvoid') {
    for (const [x, y, ang] of [[32, 92, -0.4], [224, 92, 0.4], [46, 178, -0.15], [210, 178, 0.15]]) {
      fx.save(); fx.translate(x, y); fx.rotate(ang);
      aPath(fx, c => { c.moveTo(0, -24); c.lineTo(4.5, -6); c.lineTo(3, 18); c.lineTo(0, 24); c.lineTo(-3, 18); c.lineTo(-4.5, -6); c.closePath(); });
      aFillStroke(fx, aGrad(fx, 0, -24, 0, 24, [[0, '#fff'], [0.5, '#d19eff'], [1, '#4f2285']]), '#f2d9ff', 1.0);
      fx.restore();
    }
  }
  aSparkle(fx, 44, 50, 11, p.eye); aSparkle(fx, 212, 50, 11, p.glow);
  aSparkle(fx, 128, 18, 9, p.hi);
}

// Entry point: draws monster layers onto G = {au, tl, wl, wr, bd, hd, cl, fx}
function aDrawBeastRig(G, t) {
  const art = t.art || t.spr || 'dragon';
  const p = _beastPalette(t.col || '#8a1f1a', t.e || 'Hỏa', t.spr);
  bDrawAura(G.au, p, !!t.boss, t.spr);
  if (art === 'wolf') bArtWolf(G, p);
  else if (art === 'golem') bArtGolem(G, p);
  else if (art === 'snake') bArtSnake(G, p);
  else if (art === 'bird') bArtBird(G, p);
  else if (art === 'wraith') bArtWraith(G, p);
  else if (art === 'bat') bArtBat(G, p);
  else bArtDragon(G, p, t.spr);
}

// =====================================================================
// HỒNG HOANG LỘ — ANIME RIG, IDLE, VFX CANVAS & CHOREOGRAPHY ENGINE
// =====================================================================

const ANIME_HERO_RPV = {
  au:[128,128], bh:[128,108], ba:[106,120], bl:[116,174],
  tr:[128,158], fl:[142,174], hd:[128,102], ey:[128,82],
  fa:[148,122], wp:[164,162], fx:[128,128]
};
const ANIME_BEAST_RPV = {
  au:[128,128], tl:[164,158], wl:[118,132], wr:[138,132],
  bd:[128,150], hd:[128,96],  cl:[128,162], fx:[128,128]
};
const BEAST_PARTS = {};
const HERO_FN_MAP = {
  sword: aHeroHan, fan: aHeroLiu, shield: aHeroThach, staff: aHeroYan, formation: aHeroFormation
};

// Fine anime illustration pass: layered robe seams, embroidered hems, hair strands and bespoke weapon engravings.
// This runs once when sprites are baked, so the added detail has virtually no per-frame cost.
function aDrawHeroDetailAccents(G, h, i) {
  const gold=h.sash||'#edd078', element=EL[h.el]||'#8bcfb7';
  const tr=G.tr; tr.save(); tr.globalAlpha=.78; tr.lineCap='round'; tr.lineJoin='round';
  tr.strokeStyle=gold; tr.lineWidth=1.05;
  tr.beginPath();
  tr.moveTo(108,158); tr.quadraticCurveTo(104,190,88,218);
  tr.moveTo(148,158); tr.quadraticCurveTo(153,190,170,216);
  tr.moveTo(78,222); tr.quadraticCurveTo(128,238,181,221);
  tr.moveTo(116,164); tr.quadraticCurveTo(128,181,140,164);
  tr.stroke();
  tr.globalAlpha=.72; tr.fillStyle=gold;
  for(let r=0;r<4;r++){
    const y=184+r*9, x=128+(r%2?2:0);
    tr.beginPath();tr.moveTo(x,y-3);tr.lineTo(x+2.5,y);tr.lineTo(x,y+3);tr.lineTo(x-2.5,y);tr.closePath();tr.fill();
  }
  tr.globalAlpha=.55; tr.strokeStyle=element; tr.lineWidth=.9;
  for(let side of [-1,1]){
    tr.beginPath();tr.moveTo(128+side*18,174);tr.quadraticCurveTo(128+side*28,188,128+side*20,205);tr.stroke();
  }
  tr.restore();

  // Hair highlights add individual strands without changing the established silhouette or palette.
  const hd=G.hd; hd.save(); hd.globalAlpha=.48; hd.strokeStyle='#fff1cf'; hd.lineWidth=.85; hd.lineCap='round';
  hd.beginPath();
  hd.moveTo(99,47);hd.quadraticCurveTo(105,31,119,29);
  hd.moveTo(108,53);hd.quadraticCurveTo(116,39,125,38);
  hd.moveTo(151,45);hd.quadraticCurveTo(145,31,137,29);
  hd.moveTo(158,54);hd.quadraticCurveTo(151,42,144,40);
  hd.stroke();
  hd.globalAlpha=.34; hd.strokeStyle=element; hd.lineWidth=1.15;
  hd.beginPath();hd.moveTo(94,62);hd.quadraticCurveTo(91,86,101,97);hd.moveTo(162,62);hd.quadraticCurveTo(166,84,155,97);hd.stroke();hd.restore();

  // A tiny embroidered cuff and clasp on the forward arm/sleeve.
  const fa=G.fa; fa.save(); fa.globalAlpha=.76; fa.strokeStyle=gold; fa.lineWidth=1.15;
  fa.beginPath();fa.moveTo(132,153);fa.quadraticCurveTo(148,162,166,154);fa.moveTo(136,158);fa.quadraticCurveTo(150,167,164,159);fa.stroke();
  fa.fillStyle='#fff0ba';fa.beginPath();fa.arc(151,160,2.2,0,Math.PI*2);fa.fill();fa.restore();

  // Each weapon receives a different engraved / inlaid motif.
  const wp=G.wp; wp.save(); wp.lineCap='round'; wp.lineJoin='round'; wp.globalAlpha=.72;
  if(h.acc==='fan'){
    wp.translate(174,168); wp.strokeStyle=gold; wp.lineWidth=.95;
    for(let k=0;k<7;k++){const a=-Math.PI*.92+k*Math.PI*.84/6;wp.beginPath();wp.moveTo(0,0);wp.lineTo(Math.cos(a)*49,Math.sin(a)*49);wp.stroke();}
    wp.beginPath();wp.arc(0,0,13,-Math.PI*.9,-Math.PI*.08);wp.stroke();
    wp.fillStyle='#fff4d4';wp.beginPath();wp.arc(0,0,3,0,Math.PI*2);wp.fill();
  }else if(h.acc==='shield'){
    wp.strokeStyle=gold;wp.lineWidth=1.15;wp.beginPath();wp.ellipse(174,156,25,32,-.12,0,Math.PI*2);wp.stroke();
    wp.beginPath();wp.moveTo(174,133);wp.lineTo(174,178);wp.moveTo(158,156);wp.lineTo(190,156);wp.stroke();
    wp.fillStyle='#fff1bd';wp.beginPath();wp.arc(174,156,3.5,0,Math.PI*2);wp.fill();
  }else if(h.acc==='staff'||h.acc==='formation'){
    wp.strokeStyle=gold;wp.lineWidth=1.15;
    for(let y of [111,139,168,197]){wp.beginPath();wp.ellipse(184,y,6,2.7,0,0,Math.PI*2);wp.stroke();}
    wp.fillStyle='#fff0c5';wp.beginPath();wp.arc(184,139,2.4,0,Math.PI*2);wp.fill();
  }else{
    wp.strokeStyle='#e4fff1';wp.lineWidth=1.2;wp.beginPath();wp.moveTo(160,65);wp.quadraticCurveTo(173,130,190,210);wp.stroke();
    wp.strokeStyle=gold;wp.lineWidth=1.1;wp.beginPath();wp.moveTo(161,151);wp.lineTo(181,157);wp.moveTo(163,158);wp.lineTo(179,164);wp.stroke();
  }
  wp.restore();

  const fx=G.fx; fx.save(); fx.globalAlpha=.66; fx.strokeStyle=gold; fx.lineWidth=1.05;
  for(const [x,y,r] of [[48,94,4],[207,86,3.5],[58,197,3],[204,204,4]]){
    fx.beginPath();fx.moveTo(x-r,y);fx.lineTo(x,y-r*1.5);fx.lineTo(x+r,y);fx.lineTo(x,y+r*1.5);fx.closePath();fx.stroke();
  }
  fx.globalAlpha=.38;fx.strokeStyle=element;fx.beginPath();fx.arc(128,128,76,Math.PI*.12,Math.PI*.88);fx.stroke();fx.restore();
}

function aDrawBeastDetailAccents(G, t) {
  const c=G.bd, col=t.col||'#c69b68';
  c.save();c.globalAlpha=.24;c.strokeStyle='#fff0d1';c.lineWidth=1.05;c.lineCap='round';
  // Fine scale / armor etching across the central silhouette, intentionally subtle for every beast family.
  for(let row=0;row<3;row++)for(let k=0;k<5;k++){
    const x=91+k*18+(row%2?8:0),y=132+row*15;
    c.beginPath();c.moveTo(x-5,y);c.quadraticCurveTo(x,y+5,x+5,y);c.stroke();
  }
  c.restore();
  const fx=G.fx;fx.save();fx.globalAlpha=.32;fx.strokeStyle=col;fx.lineWidth=1.25;
  fx.beginPath();fx.arc(128,128,34,Math.PI*.16,Math.PI*.84);fx.stroke();
  for(let k=0;k<4;k++){const a=k*Math.PI/2;fx.beginPath();fx.moveTo(128+Math.cos(a)*41,128+Math.sin(a)*41);fx.lineTo(128+Math.cos(a)*49,128+Math.sin(a)*49);fx.stroke();}
  fx.restore();
}

function aBuildHeroRig(h, i) {
  const ks = ['au','bh','ba','bl','tr','fl','hd','ey','fa','wp','fx'];
  const cv = {}, G = {};
  for (const k of ks) {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const g = c.getContext('2d'); g.scale(2, 2);
    cv[k] = c; G[k] = g;
  }
  aDrawHeroAura(G.au, i);
  const fn = HERO_FN_MAP[h.acc] || aHeroHan;
  fn(G, h);
  aDrawHeroDetailAccents(G, h, i);
  const out = {}, comp = document.createElement('canvas'); comp.width = comp.height = 512;
  const cg = comp.getContext('2d');
  for (const k of ks) {
    out[k] = cv[k].toDataURL();
    if (k !== 'ey') cg.drawImage(cv[k], 0, 0);
  }
  const key = 'h' + i;
  SPR[key] = comp;
  SPRU[key] = comp.toDataURL();
  PARTS[key] = out;
  // Also create a clean zoomed bust portrait crop for diagonal anime cut-ins!
  const bust = document.createElement('canvas'); bust.width = bust.height = 384;
  bust.getContext('2d').drawImage(comp, 92, 12, 328, 328, 0, 0, 384, 384);
  if (!window.BUSTS) window.BUSTS = {};
  window.BUSTS[key] = bust.toDataURL();
}

function aBuildBeastRig(t) {
  const ks = ['au','tl','wl','wr','bd','hd','cl','fx'];
  const cv = {}, G = {};
  for (const k of ks) {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const g = c.getContext('2d'); g.scale(2, 2);
    cv[k] = c; G[k] = g;
  }
  aDrawBeastRig(G, t);
  aDrawBeastDetailAccents(G, t);
  const out = {}, comp = document.createElement('canvas'); comp.width = comp.height = 512;
  const cg = comp.getContext('2d');
  for (const k of ks) {
    out[k] = cv[k].toDataURL();
    cg.drawImage(cv[k], 0, 0);
  }
  SPR[t.spr] = comp;
  SPRU[t.spr] = comp.toDataURL();
  BEAST_PARTS[t.spr] = out;
  if (!window.BUSTS) window.BUSTS = {};
  const bust = document.createElement('canvas'); bust.width = bust.height = 384;
  bust.getContext('2d').drawImage(comp, 64, 16, 384, 384, 0, 0, 384, 384);
  window.BUSTS[t.spr] = bust.toDataURL();
}

// Overrides bakeSprites()
function bakeSprites() {
  HEROES.forEach((h, i) => aBuildHeroRig(h, i));
  const all = [...MONS, BOSS, ...ZONES.map(z => z.boss)], done = new Set();
  all.forEach(t => {
    if (done.has(t.spr)) return;
    done.add(t.spr);
    aBuildBeastRig(t);
  });
}

// Overrides rigHTML(u) — 11 articulated anime layers with staggered blink!
function rigHTML(u) {
  const P = PARTS[u.spr];
  if (!P) return `<img src="${SPRU[u.spr]}" alt="">`;
  const idx = parseInt((u.spr || 'h0').replace(/\D/g, ''), 10) || 0;
  const delay = (idx * 0.65).toFixed(2);
  const blinkDelay = (idx * 1.17 + 0.8).toFixed(2);
  const pt = (k, body, extraStyle = '') => {
    const o = ANIME_HERO_RPV[k] || [128, 128];
    return `<div class="pt" data-p="${k}" style="transform-origin:${(o[0]/256*100).toFixed(2)}% ${(o[1]/256*100).toFixed(2)}%;${extraStyle}">${body}</div>`;
  };
  const im = k => `<img src="${P[k]}" alt="">`;
  const slice = (key, jointName, top, bottom, pivot) => {
    const origin = `${(pivot[0]/256*100).toFixed(2)}% ${(pivot[1]/256*100).toFixed(2)}%`;
    const clip = `inset(${top}% 0 ${bottom}% 0)`;
    return `<div class="rig-slice" data-joint="${jointName}" style="clip-path:${clip};transform-origin:${origin}">${im(key)}</div>`;
  };
  const split2 = (key, upperEnd, lowerStart, upperOrigin, lowerOrigin) =>
    slice(key, `${key}-upper`, 0, 100-upperEnd, upperOrigin) +
    slice(key, `${key}-lower`, lowerStart, 0, lowerOrigin);
  // Three overlapping strips give hair, hands, and feet their own secondary follow-through.
  const split3 = (key, upperEnd, lowerStart, tipStart, upperOrigin, lowerOrigin, tipOrigin) =>
    slice(key, `${key}-upper`, 0, 100-upperEnd, upperOrigin) +
    slice(key, `${key}-lower`, lowerStart, 100-tipStart, lowerOrigin) +
    slice(key, `${key}-${key==='bh'?'tail':key==='bl'||key==='fl'?'foot':'hand'}`, tipStart, 0, tipOrigin);

  const hairAndCape = split3('bh', 58, 55, 76, [122,82], [112,150], [88,210]);
  const backArm = split3('ba', 64, 61, 67, [101,120], [88,160], [82,190]);
  const rearLeg = split3('bl', 83, 80, 91, [112,182], [106,218], [104,238]);
  const frontLeg = split3('fl', 83, 80, 91, [146,182], [152,218], [154,238]);
  const torso = split2('tr', 70, 67, [128,142], [128,188]);
  const frontArm = split3('fa', 64, 61, 66, [148,122], [165,158], [173,188]);
  const headAndBlink = im('hd') + `<div class="pt pt-ey" data-p="ey" style="animation-delay:${blinkDelay}s">${im('ey')}</div>`;
  return `<div class="rig hero-rig" data-src="${SPRU[u.spr]}" data-acc="${u.acc||''}" style="--d:${delay}s">`
    + pt('au', im('au'))
    + pt('bh', hairAndCape)
    + pt('ba', backArm)
    + pt('bl', rearLeg)
    + pt('tr', torso)
    + pt('fl', frontLeg)
    + pt('hd', headAndBlink)
    + pt('fa', frontArm)
    + pt('wp', im('wp'), `--d:${delay}s`)
    + pt('fx', im('fx'))
    + '</div>';
}

// New articulated beast rig HTML — every monster & boss moves!
function beastRigHTML(u) {
  const P = BEAST_PARTS[u.spr];
  if (!P) return `<img src="${SPRU[u.spr]}" alt="">`;
  const art = u.art || u.spr || 'dragon';
  const delay = ((Math.abs((u.n || '').length * 37 + (u.spd || 90)) % 100) / 35).toFixed(2);
  const pt = (k, body) => {
    const o = ANIME_BEAST_RPV[k] || [128, 128];
    return `<div class="pt" data-p="${k}" style="transform-origin:${(o[0]/256*100).toFixed(2)}% ${(o[1]/256*100).toFixed(2)}%">${body}</div>`;
  };
  const im = k => `<img src="${P[k]}" alt="">`;
  return `<div class="rig beast-rig art-${art}${u.boss ? ' boss-rig' : ''}" data-src="${SPRU[u.spr]}" data-art="${art}" style="--d:${delay}s">`
    + pt('au', im('au'))
    + pt('tl', im('tl'))
    + pt('wl', im('wl'))
    + pt('wr', im('wr'))
    + pt('bd', im('bd'))
    + pt('cl', im('cl'))
    + pt('hd', im('hd'))
    + pt('fx', im('fx'))
    + '</div>';
}

// Helper to rebuild #party cards cleanly (fixes Hàn Phong swap bug!)
function rebuildPartyCards() {
  if (!S || !S.party) return;
  $('party').replaceChildren(...S.party.map((h, slot) => {
    const d = rigCard(h);
    d.addEventListener('click', () => {
      if (S?.party?.[slot]) {
        if (C?.htmode) doHeroTgt(S.party[slot]);
        else openCharacterDetails(S.party[slot]);
      }
    });
    return d;
  }));
}

// Override card() so monsters ALSO render as articulated animated rigs!
function card(u, hero) {
  const d = document.createElement('div'); d.className = 'card';
  d.style.setProperty('--glow', EL[u.el || u.e] || '#4a3a26');
  const spriteHTML = hero ? rigHTML(u) : beastRigHTML(u);
  d.innerHTML = spriteHTML
    + `<div class="nm">${u.n}</div>`
    + (hero ? `<div class="rl">${u.r}</div>` : '')
    + `<div class="speed">TỐC ${Math.round(u.spd || 0)}</div>`
    + '<div class="bar hp"><i></i></div>'
    + (hero ? '<div class="bar en"><i></i></div><div class="bar xp"><i></i></div>' : '<div class="intent"></div><div class="pips"></div>')
    + '<div class="st"></div>' + (hero ? '' : '<div class="au"></div>');
  if (!hero) d.dataset.art = u.art || u.spr || 'dragon';
  return d;
}

// Fix kindF so ALL 24 monsters & 8 bosses use their real attack style!
const kindF = f => {
  const a = f.art || f.spr;
  if (a === 'wolf') return 'pounce';
  if (a === 'bird' || a === 'bat') return 'dive';
  if (a === 'golem') return 'slam';
  if (a === 'snake') return 'lash';
  if (a === 'wraith') return 'curse';
  if (a === 'dragon' || f.boss) return 'breath';
  return 'magic';
};

// =====================================================================
// FULL-SCREEN ANIME CANVAS 2D VFX ENGINE
// Curved crescent slashes, sword rains, fire pillars, lotus mandalas,
// Nine-Palace Bagua arrays, dragon beams, lightning bolts & hit sparks!
// =====================================================================
const VFX = (() => {
  let cv = null, cx = null, running = false;
  const objs = [];
  const MAX_OBJECTS = LOW_POWER_VISUAL ? 64 : 150;
  const FRAME_STEP = LOW_POWER_VISUAL ? 1000/30 : 1000/50;
  let lastFrame = 0;
  let hitStopUntil = 0;

  function ensure() {
    if (cv) return cv;
    cv = document.createElement('canvas');
    cv.id = 'vfx-cv';
    cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:35';
    document.body.appendChild(cv);
    cx = cv.getContext('2d');
    const fit = () => {
      const dpr = Math.min(LOW_POWER_VISUAL ? 1 : 1.5, window.devicePixelRatio || 1);
      cv.width = Math.floor(innerWidth * dpr);
      cv.height = Math.floor(innerHeight * dpr);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    addEventListener('resize', fit);
    return cv;
  }

  function add(o) {
    ensure();
    o.t0 = performance.now();
    if (objs.length >= MAX_OBJECTS) objs.splice(0, objs.length - MAX_OBJECTS + 1);
    objs.push(o);
    if (!running) { running = true; requestAnimationFrame(loop); }
  }

  function loop(now) {
    if (!cx || document.hidden) { running = false; return; }
    if (now - lastFrame < FRAME_STEP) { requestAnimationFrame(loop); return; }
    lastFrame = now;
    cx.clearRect(0, 0, innerWidth, innerHeight);
    const keep = [];
    for (const o of objs) {
      const p = (now - o.t0) / o.dur;
      if (p >= 1) continue;
      cx.save();
      o.draw(cx, Math.max(0, p), now);
      cx.restore();
      keep.push(o);
    }
    objs.length = 0;
    objs.push(...keep);
    if (objs.length) requestAnimationFrame(loop);
    else running = false;
  }

  document.addEventListener('visibilitychange', () => { if (!document.hidden && objs.length && !running) { running = true; requestAnimationFrame(loop); } });

  // Curved Anime Crescent Blade Slash!
  function slashArc(x, y, ang = -0.5, rad = 95, col = '#6bf5c8', dur = 280) {
    add({
      dur,
      draw(c, p) {
        const ease = 1 - Math.pow(1 - p, 3);
        const alpha = p < 0.35 ? 1 : (1 - (p - 0.35) / 0.65);
        c.translate(x, y); c.rotate(ang);
        c.globalAlpha = Math.max(0, alpha);
        const startA = -Math.PI * 0.72;
        const endA = startA + Math.PI * 1.44 * Math.min(1, ease * 1.35);
        const tailA = startA + Math.PI * 1.44 * Math.max(0, (p - 0.15) * 1.18);
        c.beginPath();
        c.arc(0, 0, rad * (0.9 + ease * 0.18), tailA, endA);
        c.arc(0, 0, rad * (0.68 + ease * 0.15), endA, tailA, true);
        c.closePath();
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 11 : 22;
        const g = c.createRadialGradient(0, 0, rad * 0.65, 0, 0, rad * 1.12);
        g.addColorStop(0, col); g.addColorStop(0.55, '#ffffff'); g.addColorStop(1, col);
        c.fillStyle = g; c.fill();
      }
    });
    sparks(x, y, col, LOW_POWER_VISUAL ? 7 : 10, rad * 0.9);
  }

  // Sparkling directional hit burst
  function sparks(x, y, col = '#ffe8a0', count = 12, speed = 85, dur = 420) {
    count = Math.min(count, LOW_POWER_VISUAL ? 7 : count);
    const items = Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2;
      const v = speed * (0.45 + Math.random() * 0.85);
      return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, sz: 2.5 + Math.random() * 4.5 };
    });
    add({
      dur,
      draw(c, p) {
        const e = 1 - Math.pow(1 - p, 2.5);
        c.globalAlpha = Math.max(0, 1 - p);
        for (const s of items) {
          const px = x + s.vx * e, py = y + s.vy * e + 28 * p * p;
          c.fillStyle = p < 0.3 ? '#ffffff' : col;
          c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 5 : 10;
          c.beginPath();
          c.moveTo(px - s.vx * 0.08, py - s.vy * 0.08);
          c.lineTo(px + s.sz, py);
          c.lineTo(px, py + s.sz * 0.45);
          c.closePath(); c.fill();
        }
      }
    });
  }

  // Crisp Expanding Impact Shockwave Rings + Speed Rays
  function shockwave(x, y, col = '#ffd27a', maxR = 110, dur = 460) {
    add({
      dur,
      draw(c, p) {
        const e = 1 - Math.pow(1 - p, 3);
        const r = maxR * (0.2 + 0.8 * e);
        c.globalAlpha = Math.max(0, 1 - p);
        c.strokeStyle = col; c.lineWidth = Math.max(1.5, 10 * (1 - p));
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 10 : 20;
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(1, 3.5 * (1 - p));
        c.beginPath(); c.arc(x, y, r * 0.82, 0, Math.PI * 2); c.stroke();
        // Radial impact speed lines
        const rays = LOW_POWER_VISUAL ? 6 : 10;
        for (let i = 0; i < rays; i++) {
          const an = i * Math.PI * 2 / rays + p * 0.15;
          const r0 = r * 0.55, r1 = r * 1.25;
          c.beginPath();
          c.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0);
          c.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1);
          c.strokeStyle = col; c.lineWidth = 2.2 * (1 - p); c.stroke();
        }
      }
    });
  }

  // Vạn Kiếm Quy Tông: Diagonal Rain of Glowing Jade-Gold Spirit Swords!
  function swordRain(x, y, col = '#75f2c4', count = 18) {
    count = Math.min(count, LOW_POWER_VISUAL ? 12 : count);
    for (let i = 0; i < count; i++) {
      const delay = i * (LOW_POWER_VISUAL ? 38 : 32);
      const tx = x + (Math.random() * 140 - 70);
      const ty = y + (Math.random() * 70 - 35);
      const sx = tx - 140 + (Math.random() * 40 - 20);
      const sy = ty - 340;
      setTimeout(() => {
        add({
          dur: 280,
          draw(c, p) {
            const px = sx + (tx - sx) * p, py = sy + (ty - sy) * p;
            const ang = Math.atan2(ty - sy, tx - sx) + Math.PI / 2;
            c.translate(px, py); c.rotate(ang);
            c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 8 : 16;
            c.globalAlpha = p < 0.85 ? 1 : (1 - p) / 0.15;
            // Energy trail
            const tg = c.createLinearGradient(0, -10, 0, 110);
            tg.addColorStop(0, col); tg.addColorStop(1, 'rgba(255,255,255,0)');
            c.fillStyle = tg; c.fillRect(-3, 0, 6, 110);
            // Sword blade
            c.fillStyle = '#ffffff';
            c.beginPath(); c.moveTo(0, -42); c.lineTo(6, -12); c.lineTo(3, 24); c.lineTo(-3, 24); c.lineTo(-6, -12); c.closePath(); c.fill();
            c.fillStyle = '#f2d075'; c.fillRect(-9, 10, 18, 4);
          }
        });
        setTimeout(() => sparks(tx, ty, col, LOW_POWER_VISUAL ? 3 : 4, 48, 240), 210);
      }, delay);
    }
  }

  // Towering Flame Pillar (Phần Thiên Liệt Diễm / Hỏa Vân Bát Hoang)
  function firePillar(x, y, col = '#ff732b', dur = 680) {
    add({
      dur,
      draw(c, p) {
        const w = (p < 0.25 ? p / 0.25 : 1 - (p - 0.25) / 0.75) * 64;
        const h = 320 * (p < 0.2 ? p / 0.2 : 1);
        c.globalAlpha = Math.max(0, p < 0.75 ? 1 : (1 - p) / 0.25);
        const g = c.createLinearGradient(x - w, y, x + w, y);
        g.addColorStop(0, 'rgba(255,70,20,0)');
        g.addColorStop(0.25, col);
        g.addColorStop(0.5, '#fff6cc');
        g.addColorStop(0.75, col);
        g.addColorStop(1, 'rgba(255,70,20,0)');
        c.fillStyle = g;
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 12 : 24;
        c.fillRect(x - w, y - h + 40, w * 2, h);
        // Base vortex ring
        c.strokeStyle = '#ffd56b'; c.lineWidth = 4 * (1 - p);
        c.beginPath(); c.ellipse(x, y + 36, w * 1.45, w * 0.42, 0, 0, Math.PI * 2); c.stroke();
      }
    });
    sparks(x, y, '#ffae42', LOW_POWER_VISUAL ? 8 : 16, 110, 620);
  }

  // Sacred Blooming Lotus Mandala (Thanh Tâm Chú / Vạn Mộc Hồi Xuân)
  function lotusBloom(x, y, col = '#7ef5c6', dur = 860) {
    add({
      dur,
      draw(c, p) {
        const e = 1 - Math.pow(1 - Math.min(1, p * 1.4), 3);
        const alpha = p < 0.7 ? 1 : (1 - p) / 0.3;
        c.translate(x, y + 26); c.scale(1, 0.42); c.rotate(p * 1.8);
        c.globalAlpha = Math.max(0, alpha * 0.9);
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 9 : 18;
        const r = 88 * e;
        c.strokeStyle = col; c.lineWidth = 3.2;
        c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
        for (let k = 0; k < 8; k++) {
          c.save(); c.rotate(k * Math.PI / 4);
          c.fillStyle = k % 2 === 0 ? col + '55' : '#ffffff44';
          c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(22 * e, -r * 0.55, 0, -r * 1.02);
          c.quadraticCurveTo(-22 * e, -r * 0.55, 0, -10); c.closePath(); c.fill();
          c.strokeStyle = '#ffffff'; c.lineWidth = 1.4; c.stroke();
          c.restore();
        }
      }
    });
    // Rising luminous petals
    const petals = Array.from({ length: LOW_POWER_VISUAL ? 7 : 12 }, () => ({ ox: Math.random() * 90 - 45, sp: 60 + Math.random() * 75, r: 4 + Math.random() * 4, ph: Math.random() * 6, col: Math.random() > 0.4 ? '#ffe4f0' : col }));
    add({
      dur: 900,
      draw(c, p) {
        c.globalAlpha = Math.max(0, 1 - p);
        for (const pt of petals) {
          const px = x + pt.ox + Math.sin(p * 6 + pt.ph) * 14, py = y + 20 - pt.sp * p;
          c.save(); c.translate(px, py); c.rotate(p * 4 + pt.ph);
          c.fillStyle = pt.col;
          c.beginPath(); c.ellipse(0, 0, pt.r * 0.6, pt.r * 1.3, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        }
      }
    });
  }

  // Nine-Palace Bagua Array (Cửu Cung Trận / Thiên La Đại Trận)
  function baguaArray(x, y, col = '#d1a8ff', maxR = 135, dur = 1100) {
    add({
      dur,
      draw(c, p) {
        const e = 1 - Math.pow(1 - Math.min(1, p * 2.2), 3);
        const alpha = p < 0.72 ? 1 : (1 - p) / 0.28;
        c.translate(x, y + 24); c.scale(1, 0.44); c.rotate(p * 2.4);
        c.globalAlpha = Math.max(0, alpha);
        const r = maxR * e;
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 12 : 22;
        c.strokeStyle = '#ffe599'; c.lineWidth = 4;
        c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
        c.fillStyle = col + '26'; c.fill();
        c.strokeStyle = col; c.lineWidth = 2.6;
        c.beginPath(); c.arc(0, 0, r * 0.72, 0, Math.PI * 2); c.stroke();
        // 8 trigrams + star web
        c.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4, a2 = (k + 3) * Math.PI / 4;
          c.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
          c.lineTo(Math.cos(a2) * r * 0.72, Math.sin(a2) * r * 0.72);
        }
        c.strokeStyle = '#fff0bd'; c.lineWidth = 1.6; c.stroke();
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4;
          c.save(); c.rotate(a);
          c.strokeStyle = '#ffe89c'; c.lineWidth = 3.2;
          c.beginPath(); c.moveTo(r * 0.80, -10); c.lineTo(r * 0.80, 10); c.stroke();
          c.beginPath(); c.moveTo(r * 0.88, -10); c.lineTo(r * 0.88, 10); c.stroke();
          c.restore();
        }
      }
    });
  }

  // Sweeping Elemental Dragon Breath Beam / Sky-Lance!
  function beam(x0, y0, x1, y1, col = '#ff7336', width = 34, dur = 480) {
    add({
      dur,
      draw(c, p) {
        const w = width * (p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8);
        c.globalAlpha = Math.max(0, p < 0.7 ? 1 : (1 - p) / 0.3);
        c.lineCap = 'round';
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 14 : 28;
        c.strokeStyle = col; c.lineWidth = w * 1.35;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        c.strokeStyle = '#fff9dc'; c.lineWidth = w * 0.52;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
      }
    });
    sparks(x1, y1, col, LOW_POWER_VISUAL ? 8 : 18, 120, 480);
  }

  // Jagged Branching Lightning Strike
  function lightning(x, y, col = '#c8b4ff', dur = 360) {
    const segs = [];
    let cx0 = x + (Math.random() * 60 - 30), cy0 = y - 280;
    for (let i = 1; i <= 8; i++) {
      const nx = x + (i === 8 ? 0 : (Math.random() * 48 - 24));
      const ny = cy0 + (y - cy0) * (i / 8);
      segs.push([cx0, cy0, nx, ny]); cx0 = nx; cy0 = ny;
    }
    add({
      dur,
      draw(c, p) {
        c.globalAlpha = Math.max(0, 1 - p);
        c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 10 : 20;
        c.strokeStyle = col; c.lineWidth = 8 * (1 - p) + 2;
        c.beginPath(); for (const s of segs) { c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); } c.stroke();
        c.strokeStyle = '#ffffff'; c.lineWidth = 3 * (1 - p) + 1; c.stroke();
      }
    });
    shockwave(x, y, col, 76, 360);
  }

  // Comet-Trail Elemental Projectile
  function orbTrail(x0, y0, x1, y1, col = '#ff8a3d', sz = 22, dur = 320) {
    return new Promise(res => {
      const ctrlX = (x0 + x1) / 2, ctrlY = Math.min(y0, y1) - 48;
      add({
        dur,
        draw(c, p) {
          const pos = t => {
            const it = 1 - t;
            return [it*it*x0 + 2*it*t*ctrlX + t*t*x1, it*it*y0 + 2*it*t*ctrlY + t*t*y1];
          };
          for (let i = 0; i < (LOW_POWER_VISUAL ? 4 : 6); i++) {
            const tp = Math.max(0, p - i * 0.045);
            const [tx, ty] = pos(tp);
            const r = sz * (1 - i * 0.14);
            c.globalAlpha = (1 - i * 0.15) * (p < 0.9 ? 1 : (1 - p) / 0.1);
            c.fillStyle = i === 0 ? '#ffffff' : col;
            c.shadowColor = col; c.shadowBlur = LOW_POWER_VISUAL ? 9 : 18;
            c.beginPath(); c.arc(tx, ty, r, 0, Math.PI * 2); c.fill();
          }
        }
      });
      setTimeout(() => { sparks(x1, y1, col, LOW_POWER_VISUAL ? 6 : 10, 80, 380); res(); }, dur);
    });
  }

  // Subtle ambient particles: battle-only, frame-capped, and restartable after hiding the battle.
  let ambCv = null, ambCx = null, ambParts = [], ambRunning = false, ambLast = 0;
  function initAmbient() {
    const bf = $('battlefield');
    if (!bf) return;
    if (!ambCv) {
      ambCv = document.createElement('canvas');
      ambCv.id = 'amb-cv';
      ambCv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:.72';
      bf.insertBefore(ambCv, bf.firstChild.nextSibling);
      ambCx = ambCv.getContext('2d');
      ambParts = Array.from({ length: LOW_POWER_VISUAL ? 12 : 24 }, () => ({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 0.04, vy: -0.025 - Math.random() * 0.055,
        r: 1.3 + Math.random() * 2.1, ph: Math.random() * 6.28
      }));
    }
    if (ambRunning || document.hidden || $('battle').hidden) return;
    ambRunning = true;
    const tick = now => {
      const b = $('battle');
      if (!ambCv || document.hidden || !b || b.hidden) { ambRunning = false; return; }
      const step = LOW_POWER_VISUAL ? 1000/20 : 1000/30;
      if (now - ambLast < step) { requestAnimationFrame(tick); return; }
      ambLast = now;
      const w = ambCv.clientWidth || 640, h = ambCv.clientHeight || 380;
      if (ambCv.width !== w || ambCv.height !== h) { ambCv.width = w; ambCv.height = h; }
      const terr = S ? (zoneAt(S.floor)?.terrain || 'forest') : 'forest';
      const colMap = { forest:'#9af5b8', ice:'#d6f7ff', lava:'#ffaa4d', ruins:'#e8d6ad', blood:'#ff6680', storm:'#c8b8ff', void:'#e0b8ff' };
      const ccol = colMap[terr] || '#e8d6ad';
      ambCx.clearRect(0, 0, w, h);
      for (const p of ambParts) {
        p.x = (p.x + p.vx * 0.016 + 1) % 1;
        if (terr === 'ice') p.y = (p.y + Math.abs(p.vy) * 0.012) % 1;
        else p.y = (p.y + p.vy * 0.016 + 1) % 1;
        const px = p.x * w + Math.sin(now * 0.0014 + p.ph) * 14, py = p.y * h;
        const al = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(now * 0.002 + p.ph));
        ambCx.globalAlpha = al; ambCx.fillStyle = ccol;
        ambCx.beginPath(); ambCx.arc(px, py, p.r, 0, Math.PI * 2); ambCx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return { ensure, slashArc, sparks, shockwave, swordRain, firePillar, lotusBloom, baguaArray, beam, lightning, orbTrail, initAmbient };
})();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('battle')&&!$('battle').hidden)VFX.initAmbient();});

// =====================================================================
// UPGRADED MULTI-PART ARTICULATED COMBAT POSES (Heroes + Monsters!)
// =====================================================================
const kft = list => list.map(([t, tr, e]) => ({ offset: t, transform: tr, easing: e || 'ease-in-out' }));
function pAnim(card, k, frames, ms) {
  const el = partEl(card, k);
  if (el) el.animate(frames, { duration: ms });
}

// Upgraded heroSkillPose: EVERY layer participates (hair whips back, cloak billows, legs brace, weapon sweeps!)
const SKP = {
  sword: {
    'Tấn công': {
      fa:[[0,0],[.22,-135,'ease-out'],[.48,48,'ease-in'],[.72,22],[1,0]],
      wp:[[0,0],[.22,-24],[.48,38],[1,0]],
      ba:[[0,0],[.22,30],[.48,-45],[1,0]],
      bh:[[0,0],[.22,12],[.48,-24],[1,0]],
      tr:[[0,0],[.22,-10],[.48,16,'ease-in'],[1,0]],
      hd:[[0,0],[.22,-6],[.48,10],[1,0]]
    },
    'Kiếm Khí Tam Trảm': [
      { fa:[[0,0],[.2,52,'ease-out'],[.46,-98,'ease-in'],[1,0]], wp:[[0,0],[.2,18],[.46,-36],[1,0]], bh:[[0,0],[.2,-14],[.46,24],[1,0]], tr:[[0,0],[.2,10],[.46,-12],[1,0]] },
      { fa:[[0,0],[.2,-60,'ease-out'],[.46,85,'ease-in'],[1,0]], wp:[[0,0],[.2,-20],[.46,34],[1,0]], bh:[[0,0],[.2,14],[.46,-26],[1,0]], tr:[[0,0],[.2,-10],[.46,16],[1,0]] },
      { fa:[[0,0],[.22,-160,'ease-out'],[.5,70,'ease-in'],[1,0]], wp:[[0,0],[.22,-26],[.5,42],[1,0]], bh:[[0,0],[.22,18],[.5,-30],[1,0]], tr:[[0,0],[.22,-14],[.5,20],[1,0]] }
    ],
    'Vạn Kiếm Quy Tông': {
      fa:[[0,0],[.3,-172,'ease-out'],[.55,-165],[.75,45,'ease-in'],[1,0]],
      ba:[[0,0],[.3,-90],[.55,-90],[1,0]],
      bh:[[0,0],[.3,-18],[.55,18],[.75,-26],[1,0]],
      tr:[[0,0],[.3,-12],[.75,14],[1,0]],
      hd:[[0,0],[.3,-10],[.75,8],[1,0]]
    }
  },
  fan: {
    'Tấn công': {
      fa:[[0,0],[.25,-48,'ease-out'],[.52,72,'ease-in'],[1,0]],
      wp:[[0,0],[.25,-18],[.52,42],[1,0]],
      bh:[[0,0],[.25,14],[.52,-20],[1,0]],
      tr:[[0,0],[.25,-6],[.52,10],[1,0]]
    },
    'Thanh Tâm Chú': {
      fa:[[0,0],[.35,-82,'ease-out'],[.72,-64],[1,0]],
      ba:[[0,0],[.35,-76,'ease-out'],[.72,-58],[1,0]],
      bh:[[0,0],[.4,-16],[.75,12],[1,0]],
      hd:[[0,0],[.4,-8],[1,0]]
    },
    'Vạn Mộc Hồi Xuân': {
      fa:[[0,0],[.45,-120,'ease-out'],[.75,20],[1,0]],
      ba:[[0,0],[.45,-90],[1,0]],
      bh:[[0,0],[.4,-20],[.7,18],[1,0]],
      tr:[[0,0],[.45,-8],[1,0]]
    }
  },
  shield: {
    'Tấn công': {
      fa:[[0,0],[.24,-45,'ease-out'],[.5,70,'ease-in'],[1,0]],
      bh:[[0,0],[.24,14],[.5,-24],[1,0]],
      tr:[[0,0],[.24,-10],[.5,16,'ease-in'],[1,0]],
      fl:[[0,0],[.24,-18],[.5,24],[1,0]]
    },
    'Khiêu Khích': {
      hd:[[0,0],[.25,-16],[.55,-14],[.75,6],[1,0]],
      tr:[[0,0],[.25,-12],[.55,-10],[.75,8],[1,0]],
      fa:[[0,0],[.25,-95],[.55,30,'ease-in'],[1,0]],
      ba:[[0,0],[.25,-65],[.55,-50],[1,0]],
      bh:[[0,0],[.25,-22],[.6,22],[1,0]]
    },
    'Thái Sơn Áp Đỉnh': {
      fa:[[0,0],[.28,-155,'ease-out'],[.6,-150],[.78,80,'ease-in'],[1,0]],
      bh:[[0,0],[.3,-24],[.78,30],[1,0]],
      tr:[[0,0],[.3,-14],[.78,20],[1,0]],
      fl:[[0,0],[.3,24],[.78,-18],[1,0]],
      bl:[[0,0],[.3,-20],[.78,16],[1,0]]
    }
  },
  staff: {
    'Tấn công': {
      fa:[[0,0],[.25,-52,'ease-out'],[.55,44,'ease-in'],[1,0]],
      wp:[[0,0],[.25,-16],[.55,22],[1,0]],
      bh:[[0,0],[.25,14],[.55,-20],[1,0]],
      tr:[[0,0],[.25,-6],[.55,12],[1,0]]
    },
    'Hỏa Vân Bát Hoang': {
      fa:[[0,0],[.32,-125,'ease-out'],[.62,-110],[.8,32,'ease-in'],[1,0]],
      ba:[[0,0],[.32,-70],[1,0]],
      bh:[[0,0],[.32,-20],[.65,24],[1,0]],
      tr:[[0,0],[.32,-10],[.8,10],[1,0]]
    },
    'Phần Thiên Liệt Diễm': {
      fa:[[0,0],[.35,-165,'ease-out'],[.65,45,'ease-in'],[1,0]],
      ba:[[0,0],[.35,-95],[1,0]],
      bh:[[0,0],[.35,-24],[.65,28],[1,0]],
      tr:[[0,0],[.35,-12],[.65,12],[1,0]]
    }
  },
  formation: {
    'Tấn công': {
      fa:[[0,0],[.24,-48,'ease-out'],[.52,42,'ease-in'],[1,0]],
      wp:[[0,0],[.24,-18],[.52,20],[1,0]],
      bh:[[0,0],[.24,10],[.52,-18],[1,0]]
    },
    'Cửu Cung Trận': {
      fa:[[0,0],[.35,-95,'ease-out'],[.68,-75],[1,0]],
      ba:[[0,0],[.35,-85],[1,0]],
      bh:[[0,0],[.35,-16],[.7,14],[1,0]],
      fx:[[0,0],[1,180]]
    },
    'Thiên La Đại Trận': {
      fa:[[0,0],[.35,-135,'ease-out'],[.7,15],[1,0]],
      ba:[[0,0],[.35,-100],[1,0]],
      bh:[[0,0],[.35,-22],[.7,22],[1,0]],
      fx:[[0,0],[1,360]]
    }
  }
};

function heroSkillPose(card, name, hit, ms) {
  const acc = card?.dataset?.acc || partEl(card, 'tr')?.parentElement?.dataset?.acc || '';
  const T = SKP[acc] || SKP.sword;
  const S0 = T[name] || T['Tấn công'] || {};
  const sp = Array.isArray(S0) ? S0[Math.max(0, hit | 0) % S0.length] : S0;
  for (const k of ['fa','ba','wp','bh','tr','hd','fl','bl','fx']) {
    if (sp[k]) partAnim(card, k, kfr(sp[k]), ms);
  }
  // Extra follow-through: loose hair, mantle and Dao aura react even when a skill has a custom arm pose.
  const followMs=Math.max(420,Math.min(ms,760));
  if(!sp.bh)partAnim(card,'bh',kfr([[0,0],[.28,-7,'ease-out'],[.62,10,'ease-in'],[1,0]]),followMs);
  if(!sp.hd)partAnim(card,'hd',kfr([[0,0],[.3,-3],[.64,4],[1,0]]),followMs);
  if(!sp.au)partAnim(card,'au',kfr([[0,0],[.34,-5,'ease-out'],[.72,5,'ease-in'],[1,0]]),followMs);
  if(!sp.fx)partAnim(card,'fx',kfr([[0,0],[.38,13,'ease-out'],[.76,-10,'ease-in'],[1,0]]),followMs);
}

// Monster articulated attack choreography!
function beastPose(card, kind, ms = 680) {
  if (!card) return;
  if (kind === 'pounce' || kind === 'lash') {
    partAnim(card, 'hd', kfr([[0,0],[.25,18,'ease-out'],[.52,-22,'ease-in'],[1,0]]), ms);
    partAnim(card, 'cl', kfr([[0,0],[.25,35],[.52,-48,'ease-in'],[1,0]]), ms);
    partAnim(card, 'tl', kfr([[0,0],[.25,-26],[.52,28],[1,0]]), ms);
    partAnim(card, 'bd', kfr([[0,0],[.25,8],[.52,-12],[1,0]]), ms);
  } else if (kind === 'dive') {
    partAnim(card, 'wl', kfr([[0,0],[.25,-42,'ease-out'],[.55,28,'ease-in'],[1,0]]), ms);
    partAnim(card, 'wr', kfr([[0,0],[.25,42,'ease-out'],[.55,-28,'ease-in'],[1,0]]), ms);
    partAnim(card, 'hd', kfr([[0,0],[.25,-12],[.55,18],[1,0]]), ms);
  } else if (kind === 'slam') {
    partAnim(card, 'cl', kfr([[0,0],[.32,-52,'ease-out'],[.62,38,'ease-in'],[1,0]]), ms);
    partAnim(card, 'bd', kfr([[0,0],[.32,-8],[.62,12],[1,0]]), ms);
    partAnim(card, 'hd', kfr([[0,0],[.32,-12],[.62,14],[1,0]]), ms);
  } else if (kind === 'breath') {
    partAnim(card, 'wl', kfr([[0,0],[.3,-32,'ease-out'],[.62,18],[1,0]]), ms);
    partAnim(card, 'wr', kfr([[0,0],[.3,32,'ease-out'],[.62,-18],[1,0]]), ms);
    partAnim(card, 'hd', kfr([[0,0],[.3,-20,'ease-out'],[.62,22,'ease-in'],[1,0]]), ms);
    partAnim(card, 'cl', kfr([[0,0],[.3,-24],[.62,26],[1,0]]), ms);
    partAnim(card, 'tl', kfr([[0,0],[.3,22],[.62,-24],[1,0]]), ms);
  } else {
    partAnim(card, 'cl', kfr([[0,0],[.35,-34],[.7,18],[1,0]]), ms);
    partAnim(card, 'hd', kfr([[0,0],[.35,-10],[.7,8],[1,0]]), ms);
    partAnim(card, 'tl', kfr([[0,0],[.35,16],[.7,-16],[1,0]]), ms);
  }
}

// Upgraded flinchRig (works for both heroes AND articulated beasts!)
function flinchRig(card, dir) {
  const s = dir < 0 ? -1 : 1;
  partAnim(card, 'hd', kfr([[0,0],[.22,-14*s,'ease-out'],[1,0]]), 340);
  partAnim(card, 'tr', kfr([[0,0],[.22,-8*s,'ease-out'],[1,0]]), 340);
  partAnim(card, 'bd', kfr([[0,0],[.22,-8*s,'ease-out'],[1,0]]), 340);
  partAnim(card, 'bh', kfr([[0,0],[.22,16*s,'ease-out'],[1,0]]), 380);
  partAnim(card, 'fa', kfr([[0,0],[.22,-22*s,'ease-out'],[1,0]]), 340);
  partAnim(card, 'wl', kfr([[0,0],[.22,-18*s,'ease-out'],[1,0]]), 340);
  partAnim(card, 'wr', kfr([[0,0],[.22,18*s,'ease-out'],[1,0]]), 340);
}
function hitReact(card, dir) {
  if (partEl(card, 'tr') || partEl(card, 'bd')) { flinchRig(card, dir); return; }
  hitReactOld(card, dir);
}
function castPose(card) {
  if (partEl(card, 'tr')) { heroSkillPose(card, C ? C.sk : '', C ? C.hit : 0, 720); return; }
  if (partEl(card, 'bd')) { beastPose(card, card.dataset.art === 'dragon' ? 'breath' : 'curse', 740); return; }
  castPoseOld(card);
}

// Upgraded multi-afterimage bodyMove (preserves facing without flipping heroes backwards!)
function bodyMove(card, dx, dy, o = {}) {
  const img = figOf(card); if (!img) return null;
  const H = o.h ?? 42, D = o.d ?? 540, dir = dx < 0 ? -1 : 1;
  const r0 = img.getBoundingClientRect(), src = img.dataset.src || img.src;
  const kf = [
    [0, 0, 0, 0, 1, 1],
    [0.18, -dx * 0.14, 4, -8 * dir, 1.04, 0.94],       // Anticipation crouch!
    [0.38, dx * 0.48, dy * 0.48 - H * 0.55, 8 * dir, 1.06, 0.96],
    [0.54, dx, dy, 12 * dir, 1.12, 0.90],               // Impact lunge!
    [0.72, dx * 0.92, dy * 0.92 - 6, -4 * dir, 1, 1],   // Follow-through rebound
    [1, 0, 0, 0, 1, 1]
  ];
  const cd = img.parentElement;
  if (cd) { cd.style.zIndex = '12'; setTimeout(() => { cd.style.zIndex = ''; }, D + 100); }
  img.animate(kf.map(k => ({
    offset: k[0],
    transform: `translate(${k[1]}px,${k[2]}px) rotate(${k[3]}deg) scale(${k[4]},${k[5]})`
  })), { duration: D, easing: 'cubic-bezier(.22,.61,.36,1)' });
  (LOW_POWER_VISUAL ? [0.27, 0.43] : [0.24, 0.34, 0.44]).forEach(t => setTimeout(() => {
    const [gx, gy] = sampleKF(kf, t);
    ghost(src, r0, gx, gy);
  }, t * D));
  return { t: D * 0.54 };
}

// Upgraded Diagonal Anime Speed-Line Cut-In!
async function cutIn(src, name, skill, col, ms, targetUnit = null, sceneMode = 'auto') {
  const c = $('cut'), token = ++CUTK;
  c.querySelectorAll('.cut-extra-slash').forEach(node => node.remove());
  if (window.__hhCutAnimations) {
    for (const old of window.__hhCutAnimations) { try { old.cancel(); } catch (e) {} }
  }
  const isHeroName = HEROES.findIndex(h => h.n === name);
  const heroIndex = isHeroName >= 0 ? isHeroName : HEROES.findIndex((h, i) => SPRU['h' + i] === src);
  const heroActor = heroIndex >= 0 ? { ...HEROES[heroIndex], spr: 'h' + heroIndex, hero: true } : null;
  const beastPool = [...(C?.foes || []), ...MONS, BOSS, ...ZONES.map(z => z.boss)];
  const beastActor = beastPool.find(x => x && (x.n === name || SPRU[x.spr] === src)) || null;
  const actor = heroActor || beastActor;
  const actorIsHero = !!heroActor;
  if (!targetUnit) targetUnit = actorIsHero ? (C?.foes?.find(alive) || null) : (S?.party?.find(alive) || null);
  const targetIsHero = !!targetUnit && (targetUnit.hero || HEROES.some(h => h.n === targetUnit.n));
  const mode = sceneMode === 'auto' ? (ms >= 1000 ? 'ult' : ms <= 600 ? 'basic' : 'skill') : sceneMode;
  const duration = mode === 'ult' ? 5000 : mode === 'basic' ? 2000 : 3000;
  const styleKey = actorIsHero ? (actor?.acc || 'mystic') : (actor?.art || 'beast');
  c.className = `cut-${mode}${actorIsHero ? ' scene-hero' : ' scene-beast'} cut-style-${styleKey}`;
  c.style.setProperty('--c', col || '#d8ae55');
  c.querySelector('.cn').textContent = name;
  c.querySelector('.cs').textContent = skill;
  c.hidden = false;
  c.classList.remove('cut-play');

  const actorSlot = c.querySelector('.cut-actor');
  const targetSlot = c.querySelector('.cut-target');
  actorSlot.replaceChildren();
  targetSlot.replaceChildren();
  const actorMarkup = actor ? (actorIsHero ? rigHTML(actor) : beastRigHTML(actor)) : `<img src="${src}" alt="">`;
  actorSlot.innerHTML = actorMarkup;
  if (targetUnit) targetSlot.innerHTML = targetIsHero ? rigHTML(targetUnit) : beastRigHTML(targetUnit);
  targetSlot.hidden = !targetUnit;
  const actorRig = actorSlot.querySelector('.rig');
  const targetRig = targetSlot.querySelector('.rig');
  const stage = c.querySelector('.cut-stage');
  const bg = c.querySelector('.cut-bg');
  const flash = c.querySelector('.cut-flash');
  const slash = c.querySelector('.cut-slash');
  const impact = c.querySelector('.cut-impact');
  const reduceFx = !!LOW_POWER_VISUAL;
  void c.offsetWidth;
  c.classList.add('cut-play');

  const anim = [];
  window.__hhCutAnimations = anim;
  const play = (el, frames, opts = {}) => {
    if (!el) return null;
    try {
      const a = el.animate(frames, {
        duration: opts.duration || duration,
        delay: opts.delay || 0,
        easing: opts.easing || 'cubic-bezier(.18,.78,.2,1)',
        fill: 'both'
      });
      anim.push(a);
      return a;
    } catch (e) { return null; }
  };
  const part = (root, key, frames, opts = {}) => play(root?.querySelector(`.pt[data-p="${key}"]`), frames, opts);
  const joint = (root, key, frames, opts = {}) => play(root?.querySelector(`[data-joint="${key}"]`), frames, opts);
  const frames = rows => rows.map(([offset, transform, easing]) => ({ offset, transform, ...(easing ? { easing } : {}) }));
  const ease = 'cubic-bezier(.16,.82,.22,1)';

  // The camera stages the approach, follows the dash, then holds on the hit.
  play(stage, mode === 'ult' ? [
    { transform: 'scale(.91) translate3d(0,0,0)', offset: 0 },
    { transform: 'scale(.98) translate3d(0,-1%,0)', offset: .22 },
    { transform: 'scale(1.08) translate3d(-1.5%,0,0)', offset: .43 },
    { transform: 'scale(1.23) translate3d(-3.5%,-1%,0)', offset: .73 },
    { transform: 'scale(1.12) translate3d(-2%,0,0)', offset: .86 },
    { transform: 'scale(1.02) translate3d(0,0,0)', offset: 1 }
  ] : mode === 'skill' ? [
    { transform: 'scale(.94) translate3d(0,0,0)', offset: 0 },
    { transform: 'scale(1) translate3d(0,0,0)', offset: .34 },
    { transform: 'scale(1.17) translate3d(-2.5%,0,0)', offset: .66 },
    { transform: 'scale(1.08) translate3d(-1%,0,0)', offset: .83 },
    { transform: 'scale(1) translate3d(0,0,0)', offset: 1 }
  ] : [
    { transform: 'scale(.96) translate3d(0,0,0)', offset: 0 },
    { transform: 'scale(1.12) translate3d(-2%,0,0)', offset: .66 },
    { transform: 'scale(1) translate3d(0,0,0)', offset: 1 }
  ], { easing: 'ease-in-out' });
  play(bg, [
    { transform: 'scale(1.08) translate3d(2%,0,0)' },
    { transform: 'scale(1.2) translate3d(-3%,1%,0)' }
  ], { easing: 'ease-in-out' });

  // Three different choreography lengths: quick strike, chained skill, and multi-beat ultimate.
  const heroBasic = [
    { transform: 'translate3d(-2vw,1vh,0) scale(.9) rotate(-8deg)', offset: 0 },
    { transform: 'translate3d(-1vw,0,0) scale(.94) rotate(-5deg)', offset: .2 },
    { transform: 'translate3d(11vw,-2vh,0) scale(1.02) rotate(3deg)', offset: .4 },
    { transform: 'translate3d(34vw,-4vh,0) scale(1.13) rotate(12deg)', offset: .63 },
    { transform: 'translate3d(39vw,-1vh,0) scale(1.1) rotate(-7deg)', offset: .74 },
    { transform: 'translate3d(13vw,0,0) scale(1.04) rotate(2deg)', offset: .87 },
    { transform: 'translate3d(0,0,0) scale(1) rotate(0)', offset: 1 }
  ];
  const heroSkill = [
    { transform: 'translate3d(-2vw,2vh,0) scale(.87) rotate(-9deg)', offset: 0 },
    { transform: 'translate3d(-3vw,0,0) scale(.92) rotate(-5deg)', offset: .17 },
    { transform: 'translate3d(12vw,-6vh,0) scale(1.04) rotate(5deg)', offset: .38 },
    { transform: 'translate3d(40vw,-4vh,0) scale(1.16) rotate(14deg)', offset: .61 },
    { transform: 'translate3d(46vw,-1vh,0) scale(1.12) rotate(-10deg)', offset: .72 },
    { transform: 'translate3d(19vw,1vh,0) scale(1.05) rotate(4deg)', offset: .86 },
    { transform: 'translate3d(0,0,0) scale(1) rotate(0)', offset: 1 }
  ];
  const heroUlt = [
    { transform: 'translate3d(-2vw,2vh,0) scale(.82) rotate(-9deg)', offset: 0 },
    { transform: 'translate3d(1vw,-5vh,0) scale(.94) rotate(2deg)', offset: .18 },
    { transform: 'translate3d(12vw,-12vh,0) scale(1.02) rotate(-7deg)', offset: .34 },
    { transform: 'translate3d(17vw,-8vh,0) scale(1.08) rotate(3deg)', offset: .48 },
    { transform: 'translate3d(36vw,-5vh,0) scale(1.16) rotate(13deg)', offset: .64 },
    { transform: 'translate3d(47vw,-2vh,0) scale(1.2) rotate(-14deg)', offset: .75 },
    { transform: 'translate3d(32vw,0,0) scale(1.13) rotate(8deg)', offset: .84 },
    { transform: 'translate3d(12vw,1vh,0) scale(1.04) rotate(-3deg)', offset: .93 },
    { transform: 'translate3d(0,0,0) scale(1) rotate(0)', offset: 1 }
  ];
  const beastBasic = [
    { transform: 'translate3d(0,1vh,0) scale(.9) rotate(5deg)', offset: 0 },
    { transform: 'translate3d(-8vw,-1vh,0) scale(1.02) rotate(-4deg)', offset: .34 },
    { transform: 'translate3d(-34vw,-3vh,0) scale(1.14) rotate(-12deg)', offset: .63 },
    { transform: 'translate3d(-40vw,-1vh,0) scale(1.1) rotate(7deg)', offset: .74 },
    { transform: 'translate3d(-12vw,0,0) scale(1.04) rotate(-2deg)', offset: .88 },
    { transform: 'translate3d(0,0,0) scale(1) rotate(0)', offset: 1 }
  ];
  const beastSkill = [
    { transform: 'translate3d(0,2vh,0) scale(.86) rotate(8deg)', offset: 0 },
    { transform: 'translate3d(-10vw,-5vh,0) scale(1) rotate(-5deg)', offset: .34 },
    { transform: 'translate3d(-40vw,-4vh,0) scale(1.15) rotate(-14deg)', offset: .62 },
    { transform: 'translate3d(-46vw,-1vh,0) scale(1.12) rotate(10deg)', offset: .73 },
    { transform: 'translate3d(-17vw,1vh,0) scale(1.05) rotate(-4deg)', offset: .87 },
    { transform: 'translate3d(0,0,0) scale(1) rotate(0)', offset: 1 }
  ];
  const beastUlt = [
    { transform: 'translate3d(0,2vh,0) scale(.82) rotate(8deg)', offset: 0 },
    { transform: 'translate3d(-4vw,-8vh,0) scale(.98) rotate(-4deg)', offset: .2 },
    { transform: 'translate3d(-16vw,-12vh,0) scale(1.05) rotate(8deg)', offset: .4 },
    { transform: 'translate3d(-38vw,-5vh,0) scale(1.17) rotate(-12deg)', offset: .65 },
    { transform: 'translate3d(-47vw,-2vh,0) scale(1.2) rotate(14deg)', offset: .76 },
    { transform: 'translate3d(-26vw,1vh,0) scale(1.1) rotate(-6deg)', offset: .88 },
    { transform: 'translate3d(0,0,0) scale(1) rotate(0)', offset: 1 }
  ];
  const actorFrames = actorIsHero ? (mode === 'ult' ? heroUlt : mode === 'skill' ? heroSkill : heroBasic)
    : (mode === 'ult' ? beastUlt : mode === 'skill' ? beastSkill : beastBasic);
  play(actorSlot, actorFrames, { easing: ease });

  const impactAt = mode === 'ult' ? duration*.72 : mode === 'skill' ? duration*.62 : duration*.61;
  if (targetUnit && targetRig) {
    const dir = actorIsHero ? 1 : -1;
    play(targetSlot, [
      { transform: `translate3d(0,0,0) scale(.8) rotate(0deg)`, offset: 0 },
      { transform: `translate3d(0,0,0) scale(.8) rotate(0deg)`, offset: .48 },
      { transform: `translate3d(${dir*3}vw,-1vh,0) scale(.77) rotate(${dir*7}deg)`, offset: .58 },
      { transform: `translate3d(${dir*10}vw,1vh,0) scale(.73) rotate(${dir*16}deg)`, offset: .72 },
      { transform: `translate3d(${dir*7}vw,0,0) scale(.76) rotate(${dir*8}deg)`, offset: .84 },
      { transform: `translate3d(0,0,0) scale(.8) rotate(0deg)`, offset: 1 }
    ], { easing: 'cubic-bezier(.12,.7,.2,1)' });
  }

  // Every painted segment has its own pivot: sleeves, forearms, wrists, robe, head, hair and feet.
  if (actorIsHero && actorRig) {
    const acc = actor.acc || 'sword';
    const weapon = {
      sword: [[0,'rotate(-6deg)'],[.23,'rotate(-54deg)'],[.48,'rotate(-84deg)'],[.65,'rotate(76deg)'],[.77,'rotate(32deg)'],[1,'rotate(0deg)']],
      fan: [[0,'rotate(-8deg)'],[.22,'rotate(-68deg)'],[.48,'rotate(42deg)'],[.66,'rotate(128deg)'],[.82,'rotate(35deg)'],[1,'rotate(0deg)']],
      shield: [[0,'rotate(-5deg)'],[.24,'rotate(-38deg)'],[.5,'rotate(-72deg)'],[.68,'rotate(48deg)'],[.82,'rotate(12deg)'],[1,'rotate(0deg)']],
      staff: [[0,'rotate(-4deg)'],[.22,'rotate(-88deg)'],[.48,'rotate(148deg)'],[.67,'rotate(62deg)'],[.84,'rotate(-18deg)'],[1,'rotate(0deg)']],
      formation: [[0,'rotate(0deg)'],[.24,'rotate(-62deg)'],[.46,'rotate(96deg)'],[.68,'rotate(-118deg)'],[.85,'rotate(22deg)'],[1,'rotate(0deg)']]
    }[acc] || [[0,'rotate(0deg)'],[.3,'rotate(-65deg)'],[.65,'rotate(75deg)'],[1,'rotate(0deg)']];
    const armSpan = mode === 'ult' ? duration*.78 : duration*.72;
    const armDelay = mode === 'ult' ? duration*.12 : duration*.08;
    const weaponFrames = frames(weapon);
    const armUpper = acc === 'shield'
      ? [[0,'rotate(0deg)'],[.28,'rotate(-38deg)'],[.52,'rotate(-62deg)'],[.7,'rotate(34deg)'],[1,'rotate(0deg)']]
      : acc === 'formation'
        ? [[0,'rotate(0deg)'],[.25,'rotate(-52deg)'],[.48,'rotate(78deg)'],[.7,'rotate(-45deg)'],[1,'rotate(0deg)']]
        : [[0,'rotate(0deg)'],[.24,'rotate(-32deg)'],[.49,'rotate(-48deg)'],[.67,'rotate(46deg)'],[.82,'rotate(12deg)'],[1,'rotate(0deg)']];
    const armLower = acc === 'fan'
      ? [[0,'rotate(0deg)'],[.28,'rotate(-25deg)'],[.5,'rotate(58deg)'],[.68,'rotate(92deg)'],[.84,'rotate(-18deg)'],[1,'rotate(0deg)']]
      : [[0,'rotate(0deg)'],[.28,'rotate(-18deg)'],[.51,'rotate(24deg)'],[.67,acc==='sword'?'rotate(94deg)':'rotate(72deg)'],[.84,'rotate(-12deg)'],[1,'rotate(0deg)']];
    joint(actorRig,'fa-upper',frames(armUpper),{duration:armSpan,delay:armDelay,easing:ease});
    joint(actorRig,'fa-lower',frames(armLower),{duration:armSpan,delay:armDelay+duration*.025,easing:ease});
    joint(actorRig,'fa-hand',frames([[0,'rotate(0deg)'],[.3,'rotate(-14deg)'],[.55,'rotate(25deg)'],[.72,'rotate(-34deg)'],[1,'rotate(0deg)']]),{duration:armSpan*.78,delay:armDelay+duration*.06});
    joint(actorRig,'ba-upper',frames([[0,'rotate(0deg)'],[.28,'rotate(22deg)'],[.52,'rotate(-24deg)'],[.72,'rotate(12deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:armDelay*.6});
    joint(actorRig,'ba-lower',frames([[0,'rotate(0deg)'],[.3,'rotate(18deg)'],[.55,'rotate(-36deg)'],[.76,'rotate(10deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:armDelay*.6+duration*.025});
    joint(actorRig,'ba-hand',frames([[0,'rotate(0deg)'],[.32,'rotate(12deg)'],[.58,'rotate(-28deg)'],[.8,'rotate(8deg)'],[1,'rotate(0deg)']]),{duration:armSpan*.8,delay:armDelay*.6+duration*.06});
    part(actorRig,'wp',weaponFrames,{duration:armSpan,delay:armDelay+duration*.03,easing:ease});
    joint(actorRig,'tr-upper',frames([[0,'rotate(0deg)'],[.25,'rotate(-7deg)'],[.5,`rotate(${acc==='shield'?-16:12}deg)`],[.7,'rotate(-8deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.05});
    joint(actorRig,'tr-lower',frames([[0,'rotate(0deg)'],[.28,'rotate(5deg)'],[.54,'rotate(-10deg)'],[.74,'rotate(6deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.07});
    part(actorRig,'hd',frames([[0,'rotate(0deg)'],[.22,'rotate(-7deg)'],[.48,'rotate(8deg)'],[.72,'rotate(-5deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.06});
    joint(actorRig,'bh-upper',frames([[0,'rotate(0deg)'],[.3,'rotate(-7deg)'],[.54,'rotate(5deg)'],[.78,'rotate(-3deg)'],[1,'rotate(0deg)']]),{duration:duration*.9,delay:duration*.05});
    joint(actorRig,'bh-lower',frames([[0,'rotate(0deg)'],[.28,'rotate(-12deg)'],[.58,'rotate(18deg)'],[.82,'rotate(-8deg)'],[1,'rotate(0deg)']]),{duration:duration*.9,delay:duration*.08});
    joint(actorRig,'bh-tail',frames([[0,'rotate(0deg)'],[.3,'rotate(-18deg)'],[.62,'rotate(28deg)'],[.84,'rotate(-14deg)'],[1,'rotate(0deg)']]),{duration:duration*.88,delay:duration*.1});
    joint(actorRig,'bl-upper',frames([[0,'rotate(0deg)'],[.28,'rotate(18deg)'],[.5,'rotate(-12deg)'],[.74,'rotate(6deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.04});
    joint(actorRig,'bl-lower',frames([[0,'rotate(0deg)'],[.32,'rotate(-24deg)'],[.56,'rotate(12deg)'],[.78,'rotate(-5deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.12});
    joint(actorRig,'bl-foot',frames([[0,'rotate(0deg)'],[.36,'rotate(-12deg)'],[.6,'rotate(18deg)'],[.82,'rotate(-5deg)'],[1,'rotate(0deg)']]),{duration:armSpan*.82,delay:duration*.14});
    joint(actorRig,'fl-upper',frames([[0,'rotate(0deg)'],[.28,'rotate(-18deg)'],[.52,'rotate(12deg)'],[.76,'rotate(-5deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.02});
    joint(actorRig,'fl-lower',frames([[0,'rotate(0deg)'],[.32,'rotate(24deg)'],[.58,'rotate(-16deg)'],[.8,'rotate(5deg)'],[1,'rotate(0deg)']]),{duration:armSpan,delay:duration*.1});
    joint(actorRig,'fl-foot',frames([[0,'rotate(0deg)'],[.36,'rotate(12deg)'],[.6,'rotate(-18deg)'],[.82,'rotate(5deg)'],[1,'rotate(0deg)']]),{duration:armSpan*.82,delay:duration*.12});
    part(actorRig,'fx',frames([[0,'rotate(0deg) scale(.9)'],[.35,'rotate(-20deg) scale(1.08)'],[.7,'rotate(28deg) scale(1.12)'],[1,'rotate(0deg) scale(1)']]),{duration:duration*.92});
  } else if (actorRig) {
    const animal = actor?.art || 'dragon';
    part(actorRig,'hd',frames([[0,'rotate(0deg)'],[.3,'rotate(-18deg)'],[.58,'rotate(22deg)'],[1,'rotate(0deg)']]),{duration:duration*.72,delay:duration*.1});
    for (const [key, vals] of [['bd',[[0,'rotate(0deg)'],[.35,'rotate(-12deg)'],[.62,'rotate(15deg)'],[1,'rotate(0deg)']]],['cl',[[0,'rotate(0deg)'],[.34,'rotate(-42deg)'],[.6,'rotate(56deg)'],[1,'rotate(0deg)']]],['tl',[[0,'rotate(0deg)'],[.3,'rotate(-22deg)'],[.62,'rotate(28deg)'],[1,'rotate(0deg)']]]]) part(actorRig,key,frames(vals),{duration:duration*.84,delay:duration*.08});
    if (animal === 'bird' || animal === 'bat' || animal === 'dragon') {
      part(actorRig,'wl',frames([[0,'rotate(0deg)'],[.32,'rotate(-44deg)'],[.62,'rotate(34deg)'],[1,'rotate(0deg)']]),{duration:duration*.78});
      part(actorRig,'wr',frames([[0,'rotate(0deg)'],[.32,'rotate(44deg)'],[.62,'rotate(-34deg)'],[1,'rotate(0deg)']]),{duration:duration*.78});
    }
  }

  if (targetRig) {
    if (targetIsHero) {
      part(targetRig,'hd',frames([[0,'rotate(0deg)'],[.55,'rotate(0deg)'],[.65,'rotate(-16deg)'],[.84,'rotate(4deg)'],[1,'rotate(0deg)']]),{duration:duration*.65,delay:duration*.42});
      joint(targetRig,'tr-lower',frames([[0,'rotate(0deg)'],[.58,'rotate(0deg)'],[.68,'rotate(12deg)'],[.86,'rotate(-5deg)'],[1,'rotate(0deg)']]),{duration:duration*.65,delay:duration*.42});
      joint(targetRig,'fa-upper',frames([[0,'rotate(0deg)'],[.58,'rotate(0deg)'],[.68,'rotate(24deg)'],[.86,'rotate(-8deg)'],[1,'rotate(0deg)']]),{duration:duration*.65,delay:duration*.42});
      joint(targetRig,'bh-tail',frames([[0,'rotate(0deg)'],[.58,'rotate(0deg)'],[.7,'rotate(20deg)'],[.9,'rotate(-10deg)'],[1,'rotate(0deg)']]),{duration:duration*.7,delay:duration*.42});
    } else {
      for (const [key, vals] of [['hd',[[0,'rotate(0deg)'],[.55,'rotate(0deg)'],[.65,'rotate(-18deg)'],[.84,'rotate(5deg)'],[1,'rotate(0deg)']]],['bd',[[0,'rotate(0deg)'],[.56,'rotate(0deg)'],[.68,'rotate(12deg)'],[.86,'rotate(-4deg)'],[1,'rotate(0deg)']]],['cl',[[0,'rotate(0deg)'],[.55,'rotate(0deg)'],[.68,'rotate(32deg)'],[.86,'rotate(-12deg)'],[1,'rotate(0deg)']]],['tl',[[0,'rotate(0deg)'],[.56,'rotate(0deg)'],[.68,'rotate(-26deg)'],[.88,'rotate(10deg)'],[1,'rotate(0deg)']]]]) part(targetRig,key,frames(vals),{duration:duration*.7,delay:duration*.42});
    }
  }

  // A sharp strike, hit-stop flash, and restrained double trail. FX stay attached to the cinematic stage.
  const hitDelay = impactAt;
  play(slash,[
    {opacity:0,transform:'translate(-50%,-50%) rotate(-38deg) scale(.08,.18)',offset:0},
    {opacity:1,transform:'translate(-50%,-50%) rotate(-12deg) scale(1.2,1)',offset:.28},
    {opacity:0,transform:'translate(-50%,-50%) rotate(15deg) scale(1.5,.72)',offset:1}
  ],{duration:mode==='ult'?820:520,delay:hitDelay,easing:'cubic-bezier(.08,.84,.18,1)'});
  play(impact,[
    {opacity:0,transform:'translate(-50%,-50%) scale(.12)'},
    {opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.28},
    {opacity:0,transform:'translate(-50%,-50%) scale(2.35)',offset:1}
  ],{duration:mode==='ult'?780:560,delay:hitDelay,easing:'ease-out'});
  play(flash,[{opacity:0},{opacity:mode==='ult'?.78:.48,offset:.22},{opacity:0}],{duration:mode==='ult'?920:560,delay:hitDelay});
  if (!reduceFx && mode === 'ult' && actorRig) {
    const echo = actorRig.cloneNode(true);
    echo.classList.add('cut-echo-rig');
    actorSlot.insertBefore(echo, actorRig);
    play(echo,[
      {opacity:0,transform:'translate3d(-12px,0,0) scale(.95)',offset:0},
      {opacity:.34,transform:'translate3d(-44px,-5px,0) scale(1.02)',offset:.3},
      {opacity:0,transform:'translate3d(-82px,0,0) scale(1.08)',offset:1}
    ],{duration:duration*.72,delay:duration*.18,easing:'ease-out'});
    const extraSlash = slash.cloneNode(true);
    extraSlash.classList.add('cut-extra-slash');
    extraSlash.style.left = actorIsHero ? '59%' : '41%';
    extraSlash.style.top = '43%';
    extraSlash.style.opacity = '0';
    stage.appendChild(extraSlash);
    play(extraSlash,[
      {opacity:0,transform:'translate(-50%,-50%) rotate(28deg) scale(.08,.2)'},
      {opacity:.95,transform:'translate(-50%,-50%) rotate(8deg) scale(1.1,1)',offset:.3},
      {opacity:0,transform:'translate(-50%,-50%) rotate(-18deg) scale(1.45,.7)',offset:1}
    ],{duration:620,delay:duration*.79,easing:'ease-out'});
  }
  // Small camera shake is synchronized with the contact frame, without overriding the camera zoom.
  play(c,[
    {transform:'translate3d(0,0,0)'},
    {transform:'translate3d(-7px,2px,0)',offset:.22},
    {transform:'translate3d(6px,-2px,0)',offset:.48},
    {transform:'translate3d(-3px,1px,0)',offset:.72},
    {transform:'translate3d(0,0,0)',offset:1}
  ],{duration:260,delay:hitDelay,easing:'ease-out'});

  await sleep(duration);
  if (token === CUTK) {
    for (const a of anim) { try { a.cancel(); } catch (e) {} }
    c.classList.remove('cut-play');
    c.hidden = true;
    actorSlot.replaceChildren();
    targetSlot.replaceChildren();
    c.querySelectorAll('.cut-extra-slash').forEach(node => node.remove());
    window.__hhCutAnimations = null;
  }
}

async function melee(a, b, col, H) {
  const fa = figOf(a) || a, fb = figOf(b) || b, pa = ctrOf(fa), pb = ctrOf(fb);
  const dx = pb.x - pa.x, dy = pb.y - pa.y;
  if (partEl(a, 'fa')) heroPose(a, 740);
  else if (partEl(a, 'bd')) beastPose(a, a.dataset.art === 'bird' || a.dataset.art === 'bat' ? 'dive' : a.dataset.art === 'snake' ? 'lash' : 'pounce', 740);
  const m = bodyMove(a, dx * 0.72, dy * 0.72, { h: H ?? 46, d: 740 });
  await sleep(m ? m.t : 340);
  const hitAng = [-0.55, 0.55, -1.25][(C?.hit || 0) % 3];
  VFX.slashArc(pb.x, pb.y, hitAng, 92, col, 280);
  VFX.shockwave(pb.x, pb.y, col, 78, 340);
  shakeEl(b);
  hitReact(b, dx);
  await sleep(280);
}

async function magic(a, b, col, sz) {
  const fa = figOf(a) || a, fb = figOf(b) || b, pa = ctrOf(fa), pb = ctrOf(fb);
  castPose(a);
  await sleep(280);
  await VFX.orbTrail(pa.x, pa.y - 10, pb.x, pb.y, col, sz ? sz * 0.8 : 16, 300);
  VFX.shockwave(pb.x, pb.y, col, 74, 340);
  shakeEl(b);
  hitReact(b, pb.x - pa.x);
}

async function slam(a, b) {
  const fa = figOf(a), pa = ctrOf(fa || a), pb = ctrOf(figOf(b) || b), dx = pb.x - pa.x, dy = pb.y - pa.y;
  if (partEl(a, 'fa')) heroSkillPose(a, C ? C.sk : '', C ? C.hit : 0, 780);
  else if (partEl(a, 'bd')) beastPose(a, 'slam', 780);
  if (fa) {
    fa.animate([
      { offset: 0, transform: 'translate(0,0) rotate(0deg) scale(1,1)' },
      { offset: 0.2, transform: 'translate(0,12px) scale(1.06,.92)' },
      { offset: 0.48, transform: `translate(${dx * 0.5}px,${dy * 0.5 - 105}px) rotate(-14deg) scale(.96,1.08)` },
      { offset: 0.78, transform: `translate(${dx * 0.86}px,${dy * 0.86}px) rotate(8deg) scale(1.14,.86)` },
      { offset: 1, transform: 'translate(0,0) rotate(0deg) scale(1,1)' }
    ], { duration: 780, easing: 'cubic-bezier(.25,.7,.35,1)' });
  }
  await sleep(590);
  VFX.shockwave(pb.x, pb.y + 12, '#f0c462', 135, 480);
  fxRocks(pb);
  shake();
  shakeEl(b);
  hitReact(b, dx);
  await sleep(220);
}

async function strike(fs, fi, ts, ti, col, kind) {
  const a = cardEl(fs, fi), b = cardEl(ts, ti); if (!a || !b) return;
  if (kind === 'melee' || kind === 'pounce' || kind === 'dive' || kind === 'lash') {
    await melee(a, b, col, kind === 'dive' ? 98 : kind === 'pounce' ? 68 : 46);
    return;
  }
  if (kind === 'breath') {
    const pa = ctrOf(figOf(a) || a), pb = ctrOf(figOf(b) || b);
    beastPose(a, 'breath', 720);
    await sleep(260);
    VFX.beam(pa.x, pa.y - 16, pb.x, pb.y, col, 32, 420);
    VFX.shockwave(pb.x, pb.y, col, 96, 400);
    shake(); shakeEl(b); hitReact(b, pb.x - pa.x);
    await sleep(240); return;
  }
  if (kind === 'curse') {
    const pa = ctrOf(figOf(a) || a), pb = ctrOf(figOf(b) || b);
    beastPose(a, 'curse', 660);
    await sleep(240);
    await VFX.orbTrail(pa.x, pa.y - 16, pb.x, pb.y, col, 18, 300);
    VFX.shockwave(pb.x, pb.y, col, 82, 380);
    shakeEl(b); hitReact(b, pb.x - pa.x); return;
  }
  if (kind === 'fireball') {
    castPose(a); await sleep(260);
    const pa = ctrOf(figOf(a) || a), pb = ctrOf(figOf(b) || b);
    await VFX.orbTrail(pa.x, pa.y - 10, pb.x, pb.y, col, 22, 320);
    VFX.firePillar(pb.x, pb.y, col, 520);
    VFX.shockwave(pb.x, pb.y, '#ffd27a', 98, 380);
    shakeEl(b); hitReact(b, pb.x - pa.x);
    await sleep(180); return;
  }
  if (kind === 'slam') { await slam(a, b); return; }
  await magic(a, b, col, 18);
}

async function strikeAll(fs, fi, ts, tis, col, name) {
  const a = cardEl(fs, fi); if (!a) return;
  castPose(a);
  await sleep(180);
  const pa = ctrOf(figOf(a) || a);
  const els = tis.map(ti => cardEl(ts, ti)).filter(Boolean);
  if (!els.length) return;
  if (name === 'Vạn Kiếm Quy Tông') {
    const mid = ctrOf(els[Math.floor(els.length / 2)]);
    VFX.swordRain(mid.x, mid.y, col, 24);
    await sleep(420);
    for (const b of els) { const pb = ctrOf(b); VFX.shockwave(pb.x, pb.y, col, 88, 380); shakeEl(b); }
    shake(); await sleep(240); return;
  }
  if (name === 'Phần Thiên Liệt Diễm' || name === 'Hỏa Vân Bát Hoang') {
    els.forEach((b, j) => {
      const pb = ctrOf(b);
      setTimeout(() => { VFX.firePillar(pb.x, pb.y, '#ff732b', 620); shakeEl(b); }, j * 80);
    });
    shake(); await sleep(560); return;
  }
  if (fs === 'f' && a.dataset.art === 'dragon') {
    // Epic Dragon Boss sweeping elemental breath OR thunder storm!
    els.forEach((b, j) => {
      const pb = ctrOf(b);
      setTimeout(() => {
        if (/storm/i.test(col) || col === '#4a86c5') VFX.lightning(pb.x, pb.y, '#a8e6ff', 380);
        else VFX.beam(pa.x, pa.y - 18, pb.x, pb.y, col, 28, 420);
        VFX.shockwave(pb.x, pb.y, col, 88, 360);
        shakeEl(b);
      }, j * 70);
    });
    shake(); await sleep(500); return;
  }
  for (const b of els) {
    const pb = ctrOf(b);
    VFX.slashArc(pb.x, pb.y, -0.5, 76, col, 260);
    VFX.shockwave(pb.x, pb.y, col, 80, 340);
    shakeEl(b);
  }
  await sleep(220);
}

// Wrap castFormationSkill & heal fx with lotus mandala / Nine-Palace Bagua array!
const _origFxHeal = fxHeal;
fxHeal = function(p) {
  VFX.lotusBloom(p.x, p.y, '#7ef5c6', 840);
  _origFxHeal(p);
};
const _origCastFormation = castFormationSkill;
castFormationSkill = async function(h, ultimate, advanceTarget = null) {
  const hi = S.party.indexOf(h), a = cardEl('h', hi);
  if (a) castPose(a);
  const partyRect = $('party').getBoundingClientRect();
  VFX.baguaArray(partyRect.left + partyRect.width / 2, partyRect.top + partyRect.height * 0.62, ultimate ? '#d8adff' : '#edd078', ultimate ? 210 : 155, ultimate ? 1200 : 950);
  if (ultimate) {
    C.foes.filter(alive).forEach((f, j) => {
      const b = cardEl('f', C.foes.indexOf(f));
      if (b) setTimeout(() => { const pb = ctrOf(b); VFX.lightning(pb.x, pb.y, '#d6b0ff', 420); shakeEl(b); }, 180 + j * 90);
    });
    shake();
  }
  await _origCastFormation(h, ultimate, advanceTarget);
};

// Also ensure ambient particles start as soon as battle renders
const _origStartBattle = startBattle;
startBattle = function(m) {
  _origStartBattle(m);
  setTimeout(() => { VFX.ensure(); VFX.initAmbient(); }, 60);
};


bakeSprites();

// Main menu, save slot and opening roster. The combat scene / character animation engine is untouched.
let openingRoster=new Set(START_HERO_INDICES);
function getStoredRun(){
  try{
    // Ưu tiên bản lưu V9 đang được game sử dụng; SAVE_KEY cũ đã bị vô hiệu hóa.
    if(typeof v9GetSave==='function'){
      const current=v9GetSave();
      if(current)return current;
    }
    const raw=localStorage.getItem(SAVE_KEY);
    if(!raw)return null;
    const data=JSON.parse(raw);
    const g=data?.game;
    if(data?.version!==1||!g||!Array.isArray(g.party)||g.party.length<1||g.party.length>5||!Array.isArray(g.g)||!Array.isArray(g.mons))return null;
    if(!Number.isFinite(Number(g.floor))||!g.p||!Array.isArray(g.marks)||!Array.isArray(g.seen))return null;
    return data;
  }catch(e){return null;}
}
function saveRunCheckpoint(){
  // Save only safe exploration checkpoints. Battles and open choice panels resume from the last safe point.
  if(!S||C||S.open||S.routeChoosing||S.routeReturnToChoice)return;
  try{
    const payload={version:1,savedAt:Date.now(),game:S,heroIndices:START_HERO_INDICES,IID};
    localStorage.setItem(SAVE_KEY,JSON.stringify(payload));
  }catch(e){/* Storage may be unavailable in private browsing; the current run remains playable. */}
}
function refreshSaveStatus(){
  const data=getStoredRun();
  const valid=!!data;
  const game=data?.game||{};
  const label=valid?`Đã có bản lưu · Tầng ${game.floor||1} · Tuần ${game.week||game.v9?.chapter||1} · ${new Date(data.savedAt||Date.now()).toLocaleString('vi-VN')}`:'Chưa có bản lưu trên thiết bị này.';
  if($('menu-save-status'))$('menu-save-status').textContent=valid?label:'Chưa có bản lưu. Hãy tạo một hành trình mới.';
  if($('save-menu-status'))$('save-menu-status').textContent=valid?label:'Chưa có bản lưu. Tạo hành trình mới để bắt đầu.';
  if($('save-continue'))$('save-continue').disabled=!valid;
  if($('menu-continue'))$('menu-continue').disabled=!valid;
}
function showStartView(view){
  ['start-home','start-save-menu','start-settings','start-selection'].forEach(id=>$(id).hidden=id!==view);
  refreshSaveStatus();
  syncSoundSettingsLabel();
}
function syncSoundSettingsLabel(){
  const label=MUTE?'Âm thanh: Tắt':'Âm thanh: Bật';
  if($('settings-sound'))$('settings-sound').textContent=label;
  if($('snd'))$('snd').textContent=MUTE?'🔇 Tắt tiếng':'🔊 Âm thanh';
}
function setSoundMuted(value){
  MUTE=!!value;
  try{localStorage.setItem(SETTINGS_KEY,MUTE?'muted':'on');}catch(e){}
  syncSoundSettingsLabel();
}
function renderOpeningScreen(){
  const host=$('start-heroes');
  if(!host)return;
  host.replaceChildren();
  HEROES.forEach((hero,index)=>{
    const selected=openingRoster.has(index);
    const card=document.createElement('button');
    card.type='button';
    card.className='start-hero'+(selected?' selected':'');
    card.setAttribute('aria-pressed',selected?'true':'false');
    card.innerHTML=`
      <span class="start-hero-mark">${selected?'✓':'+'}</span>
      <span class="start-portrait"><img src="${SPRU['h'+index]}" alt="${hero.n}" loading="eager"></span>
      <span class="start-hero-copy">
        <b class="start-hero-name">${hero.n}</b>
        <small class="start-hero-role">${hero.r}</small>
        <span class="start-hero-path">${hero.path}</span>
        <span class="start-hero-style">${hero.style}</span>
        <span class="start-hero-stats"><i>HP ${hero.hp}</i><i>CÔNG ${hero.atk}</i><i>THỦ ${hero.def}</i><i>TỐC ${hero.spd}</i></span>
      </span>`;
    card.addEventListener('click',()=>{
      openingRoster=new Set([index]);
      $('start-notice').textContent=hero.n+' là nhân vật chính duy nhất lúc khởi hành. Bốn người còn lại sẽ gia nhập qua các tuyến cốt truyện riêng.';
      renderOpeningScreen();
    });
    host.appendChild(card);
  });
  const count=openingRoster.size;
  $('start-count').textContent=count+'/1';
  $('start-begin').disabled=count!==1;
  $('start-begin').setAttribute('aria-disabled',count===1?'false':'true');
}
function beginChosenRun(){
  if(openingRoster.size!==1)return;
  START_HERO_INDICES=[...openingRoster];
  C=null;
  $('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
  $('start-screen').hidden=true;
  document.body.classList.add('game-started');
  newGame('Bạn bước vào Hồng Hoang một mình. Dấu 招 chỉ nơi có thể gặp đồng hành.');
  rebuildPartyCards();
  paint();
  VFX.ensure();
}
function continueSavedRun(){
  const data=getStoredRun();
  if(!data){refreshSaveStatus();return;}
  try{
    S=data.game;
    C=null;
    START_HERO_INDICES=Array.isArray(data.heroIndices)&&data.heroIndices.length===4?data.heroIndices:[1,4,2,3];
    IID=Number.isFinite(data.IID)?data.IID:IID;
    S.open=false;S.routeChoosing=false;S.routeReturnToChoice=false;S.routeChoices=null;
    $('start-screen').hidden=true;$('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
    document.body.classList.add('game-started');
    rebuildPartyCards();
    bakeMap();
    resize();
    paint();
    VFX.ensure();
    if(S.routeActive)setTimeout(()=>{if(S&&!C&&!S.open&&S.routeActive)openRouteChoice();},180);
  }catch(e){
    console.error('Không thể khôi phục bản lưu:',e);
    S=null;C=null;
    $('start-screen').hidden=false;document.body.classList.remove('game-started');
    showStartView('start-save-menu');
    $('save-menu-status').textContent='Bản lưu không thể khôi phục. Hãy tạo hành trình mới.';
  }
}
try{MUTE=localStorage.getItem(SETTINGS_KEY)==='muted';}catch(e){}
$('menu-start').addEventListener('click',()=>showStartView('start-save-menu'));
$('menu-continue').addEventListener('click',()=>v9Continue());
$('menu-settings').addEventListener('click',()=>showStartView('start-settings'));
$('save-new').addEventListener('click',()=>{
  // A fresh run always begins with one protagonist, even when the previous
  // saved run had already recruited the full five-person party.
  const leadName=typeof V12_PROTAGONIST==='string'?V12_PROTAGONIST:'Hàn Phong';
  let leadIndex=HEROES.findIndex(hero=>hero.n===leadName);
  if(leadIndex<0)leadIndex=Array.isArray(START_HERO_INDICES)?START_HERO_INDICES[0]:0;
  if(!Number.isInteger(leadIndex)||!HEROES[leadIndex])leadIndex=0;
  openingRoster=new Set([leadIndex]);
  START_HERO_INDICES=[leadIndex];
  $('start-notice').textContent='Chọn một nhân vật chính. Bốn người còn lại sẽ gia nhập qua các tuyến cốt truyện riêng.';
  renderOpeningScreen();showStartView('start-selection');
});
$('save-continue').addEventListener('click',()=>v9Continue());
$('save-back').addEventListener('click',()=>showStartView('start-home'));
$('settings-back').addEventListener('click',()=>showStartView('start-home'));
$('settings-sound').addEventListener('click',()=>setSoundMuted(!MUTE));
$('roster-back').addEventListener('click',()=>showStartView('start-save-menu'));
$('start-begin').addEventListener('click',beginChosenRun);
try{MUTE=localStorage.getItem(SETTINGS_KEY)==='muted';}catch(e){}
syncSoundSettingsLabel();
renderOpeningScreen();
showStartView('start-home');

resize();

// Hồng Hoang Lộ V9 — dữ liệu và quy tắc hành trình, độc lập với giao diện.
const V9Core = (() => {
  const chapters = [
    {
      name:'Tiếng chuông dưới rừng', place:'Thanh Khâu Cổ Lâm',
      intro:'Một tiếng chuông vang lên từ lòng đất. Những người bước vào rừng đều quên mất tên mình, trừ người mang dấu ấn trên cổ tay.',
      boss:'Sơn Quân giữ chiếc chuông cuối cùng. Trong tiếng ngân, nó gọi người mang dấu ấn bằng tên của những kẻ đã chết từ rất lâu.',
      entries:[
        ['Lá thư không người gửi','Một lá thư mọc từ thân cây. Người viết xin đừng đánh thức chuông, vì rừng đang che chở những cái tên bị xóa.','records','Chép lại lá thư','mercy','Gửi lời an ủi vào rễ cây'],
        ['Người giữ rễ','Một lão nhân dùng chính ký ức để giữ rễ cây sống. Ông hỏi liệu người chết có được quyền lãng quên.','mercy','Hứa bảo vệ ký ức của ông','truth','Hỏi về dấu ấn trên tay'],
        ['Chuông nứt','Bên trong vết nứt có một dòng chữ: Thiên Đạo từng được viết bởi người phàm.','truth','Lần theo nét chữ','pact','Chạm vào lời thề trong chuông']
      ]
    },
    {
      name:'Bản án trong băng', place:'Hàn Uyên Băng Cốc',
      intro:'Băng lưu giữ những khoảnh khắc đã bị xóa khỏi lịch sử. Một nữ sử quan tên Tịch Lam xin bạn tìm lại trang cuối của bản án.',
      boss:'Huyền Giao giữ trang án trong băng. Bản án kết tội chính những người từng dựng nên Thiên Đạo.',
      entries:[
        ['Bóng người trong băng','Một đứa trẻ lặp lại cùng câu hỏi mỗi khi băng rạn: mẹ có còn nhớ con không?','mercy','Trấn an đứa trẻ','records','Ghi lại khoảnh khắc trong băng'],
        ['Trang án thứ bảy','Tịch Lam nói bản án bị sửa bằng mực từ Hỏa Vực. Cô muốn bạn giữ kín tên người chép án.','pact','Hứa giữ kín danh tính','truth','Đọc dấu mực dưới lớp băng'],
        ['Mùa đông bị bỏ quên','Một mùa đông nguyên vẹn nằm trong viên băng nhỏ. Giải phóng nó sẽ làm tan một phần ký ức của thung lũng.','mercy','Để ký ức được yên nghỉ','records','Sao lưu mùa đông vào sổ']
      ]
    },
    {
      name:'Lửa của người phàm', place:'Xích Viêm Hỏa Vực',
      intro:'Lò lửa nuôi cả một thành phố đang cạn. Người thợ rèn tên Cửu Đăng thú nhận chính ông đã đốt những trang sử để giữ dân sống sót.',
      boss:'Viêm Xà canh lò thiên hỏa. Nếu lò tắt, thành phố sẽ lạnh đi. Nếu lò cháy tiếp, ký ức của dân sẽ thành tro.',
      entries:[
        ['Tro biết nói','Tro bay lên thành khuôn mặt người thợ đầu tiên. Ông để lại cách giữ lò cháy bằng sự đồng thuận.','truth','Đọc công thức trong tro','mercy','Đưa tro về với gia đình'],
        ['Lò thứ hai','Cửu Đăng giấu một lò nhỏ cần linh thạch từ mỗi người. Nó có thể chia sẻ gánh nặng của cả thành.','pact','Hứa cùng chia sẻ chi phí','records','Ghi lại thiết kế lò'],
        ['Tên trên đáy lò','Tên bạn xuất hiện trên đáy lò, được khắc trước khi bạn ra đời.','truth','Tìm nguồn gốc nét khắc','mercy','Xóa dấu để người khác không bị liên lụy']
      ]
    },
    {
      name:'Thành không bóng', place:'Vạn Cốt Hoang Nguyên',
      intro:'Một thành phố chỉ còn bóng người trên tường. Tịch Lam nhận ra những cái tên bị xóa đều đi qua nơi này.',
      boss:'Quân Chủ Vạn Cốt đòi một cái tên để đổi lấy đường qua thành. Nó không nhận ra tên của chính mình.',
      entries:[
        ['Bữa cơm trống','Một bàn cơm tự bày bát mỗi đêm. Bóng người ngồi đó chờ ai đó gọi đúng tên.','mercy','Ngồi lại cùng họ','records','Đếm và chép tên trên bát'],
        ['Người thu tên','Một người đưa thư xin bạn mang lời nhắn cho con gái ông ở bên kia thành.','pact','Nhận lời đưa thư','truth','Hỏi ai đã lấy mất tên ông'],
        ['Cổng không khóa','Cánh cổng mở bằng một lời thú nhận. Dòng khắc nói rằng mọi cánh cổng đều từng là nhà.','truth','Đọc lời thú nhận cổ','mercy','Thừa nhận nỗi sợ của đội']
      ]
    },
    {
      name:'Biển giữ lời thề', place:'U Minh Huyết Hải',
      intro:'Biển trả lại những lời hứa chưa hoàn thành. Trong thủy triều đỏ, một người lái đò mang giọng nói giống hệt Tịch Lam.',
      boss:'Hải Chủ biết lời thề của từng người. Nó hỏi liệu một lời hứa bị cưỡng ép có còn là lời hứa.',
      entries:[
        ['Con đò hai bờ','Người lái đò muốn bạn chọn cứu một chiếc thuyền trống hay giữ lời hẹn với người đợi ở bờ xa.','pact','Giữ lời hẹn với người đợi','mercy','Quay lại giúp chiếc thuyền'],
        ['Sóng trả thư','Thư của Tịch Lam nói cô đã tự xóa tên mình để không bị bản án tìm thấy.','records','Giữ bức thư làm chứng','truth','Đọc phần chữ hiện dưới nước'],
        ['Lời thề rỗng','Một lời thề cũ đang giữ biển không tràn vào đất liền. Có thể viết lại nó bằng ý chí tự nguyện.','pact','Đề nghị lời thề mới','mercy','An ủi người đã bị buộc thề']
      ]
    },
    {
      name:'Phía sau màn trời', place:'Cửu Thiên Lôi Trì',
      intro:'Sấm vẽ những đường nứt trên bầu trời. Sau mỗi vết nứt là một bàn tay đang sửa lại thế giới.',
      boss:'Lôi Tướng bảo vệ cỗ máy ghi chép thiên mệnh. Mỗi lần máy chạy, một khả năng khác của thế giới biến mất.',
      entries:[
        ['Bản sao của bạn','Một phiên bản khác của đội đã quay về từ đây. Họ không nhớ vì sao đã chọn quay lại.','truth','So sánh hai dòng ký ức','mercy','Cho họ một nơi nghỉ ngơi'],
        ['Nhịp sấm','Ba tiếng sấm tạo thành mã mở kho lưu trữ. Tịch Lam để lại một nhịp cuối còn thiếu.','records','Ghi lại nhịp sấm','truth','Giải nghĩa nhịp còn thiếu'],
        ['Người gác máy','Người gác máy muốn rời chức nhưng sợ trời sập. Bạn có thể hứa trông máy trong chốc lát.','pact','Nhận lời trông máy','mercy','Cho ông biết ông được quyền nghỉ']
      ]
    },
    {
      name:'Ngã rẽ Hỗn Nguyên', place:'Táng Tiên Cấm Địa',
      intro:'Cuối đường là một trang giấy trắng lớn bằng bầu trời. Từ những ký ức đã thu thập, Tịch Lam hiện hình trước trang giấy và nhớ lại tên mình.',
      boss:'Tinh Uyên hiện hình từ những lựa chọn bị bỏ qua. Khi nó ngã xuống, trang giấy sẽ chờ một dòng chữ mới.',
      entries:[
        ['Trang đầu tiên','Trang đầu cho thấy Thiên Đạo được tạo ra để ngăn thế giới lặp lại một ngày vô tận. Cái giá là ký ức của mọi người.','truth','Đọc sự thật cuối cùng','records','Sao chép trang đầu'],
        ['Tên của Tịch Lam','Tịch Lam xin bạn gọi tên cô trước khi bước vào trang trắng. Cô đã đi cùng bạn từ tiếng chuông đầu tiên.','mercy','Gọi tên Tịch Lam','pact','Hứa cùng cô viết lại lịch sử'],
        ['Bốn dấu ấn','Dấu ấn trên cổ tay bạn tách thành bốn chữ. Chúng là chữ ký của những người từng chọn kết thúc vòng lặp.','records','Giữ lại bốn chữ ký','truth','Tìm ý nghĩa của chữ ký thứ tư']
      ]
    }
  ];
  const rooms = {
    battle:['Đàn yêu thú','⚔','Giao chiến với một đàn thường. Thắng nhận tu vi và chiến lợi phẩm.'],
    elite:['Dị thú tinh anh','✦','Trận khó hơn, có thêm vật liệu và cơ hội nhận trang bị tốt.'],
    ambush:['Phục kích','☾','Địch vào trận với lợi thế tốc độ. Thắng nhận thêm linh thạch.'],
    cache:['Bảo khố niêm phong','◇','Nhận một trang bị và 2 vật liệu.'],
    spring:['Linh tuyền','☯','Hồi 35% sinh lực cho người còn sống và 20 linh lực.'],
    market:['Chợ lữ hành','🏮','Mua vật liệu, hồi phục hoặc trang bị bằng linh thạch.'],
    shrine:['Đạo đàn','✧','Chọn một Đạo Ấn cho phần còn lại của hành trình.'],
    archive:['Tàng thư các','▤','Đọc một mảnh ký ức của khu vực và chọn cách xử lý.'],
    relic:['Di vật cổ','◈','Nhận một di vật và chọn nâng cấp chỉ số căn cơ.'],
    puzzle:['Mê trận ký tự','⌘','Giải câu đố ngắn để nhận thưởng. Sai sẽ mất sinh lực.'],
    caravan:['Đoàn lữ hành','♧','Giúp đoàn lữ hành để nhận tài nguyên hoặc giữ sức cho đội.'],
    forge:['Lò luyện khí','♨','Đổi linh thạch lấy vật liệu hoặc cường hóa trang bị đang mặc.'],
    fissure:['Khe nứt linh mạch','◉','Đổi sinh lực lấy linh thạch và trang bị hiếm.'],
    refuge:['Trạm nghỉ cổ','⌂','Hồi 25% sinh lực và nhận một lựa chọn chuẩn bị.'],
    site:['Di tích khu vực','▧','Khám phá một địa điểm có lựa chọn và phần thưởng riêng.'],
    secret:['Thư khố ẩn','✺','Dấu ấn đã mở lối đến thư khố bí mật.']
  };
  // Mỗi di tích có hai cách xử lý và phần thưởng khác nhau.
  const sites=[
    [
      ['Giếng Rễ Ngủ','Giếng giữ tiếng nói của những người mất tên.','Gọi những tiếng nói về','mercy','heal','Đọc mạch rễ','truth','mats'],
      ['Vườn Chuông Rỗng','Một vườn chuông mọc quanh cây tổ. Mỗi chuông cất một ký ức.','Sao chép âm ngân','records','gold','Thề giữ vườn','pact','gear']
    ],[
      ['Hồ Bản Sao','Mặt hồ phản chiếu những ngày chưa từng xảy ra.','Đọc một ngày đã mất','truth','gold','Giữ bản sao trong sổ','records','mats'],
      ['Nhà Trú Đông','Những bóng người co ro sau cửa băng.','Chia linh lực sưởi ấm','mercy','heal','Đề nghị cùng mở cửa','pact','gear']
    ],[
      ['Xưởng Tro Sáng','Một lò nguội vẫn rực sáng khi nghe tiếng người.','Góp sức sửa lò','pact','gear','Ghi công thức lò','records','mats'],
      ['Bể Nhiệt Bỏ Hoang','Dưới đáy bể là vật liệu còn nguyên, nhưng hơi nóng chưa tan.','Lấy mẫu bằng linh lực','truth','mats','Dẫn hơi về khu dân cư','mercy','heal']
    ],[
      ['Quảng Trường Bóng','Những cái bóng tự họp chợ mỗi khi trời tối.','Hỏi về người thu tên','truth','gold','Giữ lời cho họ','pact','gear'],
      ['Kho Tên Thất Lạc','Mỗi thẻ đá khắc một cái tên chưa có người nhận.','Chép thẻ vào sổ','records','mats','Trả tên cho bóng người','mercy','heal']
    ],[
      ['Bến Đò Không Bờ','Một chiếc đò chờ lời thề của người qua sông.','Hứa đưa thư sang bờ','pact','gear','Đọc thư dưới đáy đò','truth','gold'],
      ['Hải Đăng Lời Hứa','Ngọn đèn cháy bằng những lời hứa chưa hoàn thành.','Giúp hoàn thành lời hứa','mercy','heal','Ghi lại lời hứa','records','mats']
    ],[
      ['Đài Đo Sấm','Một cỗ đài đếm những lần thế giới đổi hướng.','Đọc nhịp sấm bị bỏ qua','truth','gear','Ghi biểu đồ sấm','records','mats'],
      ['Khoảng Trống Giữa Mây','Một người gác trời đang cố giữ cánh cửa mở.','Thay phiên người gác','pact','heal','Cho người gác nghỉ','mercy','gold']
    ],[
      ['Thư Khố Trang Trắng','Những trang giấy lơ lửng ghi lại các lựa chọn chưa thành.','Đọc dòng chữ cuối','truth','gear','Lưu một trang vào sổ','records','mats'],
      ['Bàn Viết Thiên Mệnh','Bàn viết có bốn chỗ ngồi và một chỗ trống dành cho Tịch Lam.','Mời Tịch Lam cùng viết','pact','heal','Trả lại chiếc ghế trống','mercy','gold']
    ]
  ];
  const secrets=[
    ['Hành Lang Ngoài Sử','Một hành lang nằm ngoài các trang sử. Người bước qua nghe thấy tiếng chân của chính mình.'],
    ['Phòng Lưu Ký','Một giọng nói đề nghị giữ lại một ký ức để đổi lấy linh vật.'],
    ['Vườn Ngày Chưa Đến','Trong vườn, những ngày chưa xảy ra nở thành hoa. Tịch Lam để lại một dấu chỉ đường.']
  ];
  const gates = [
    ['Cổng chính','◈','Trận thủ lĩnh tiêu chuẩn.','normal'],
    ['Cổng tốc hành','➶','Thủ lĩnh nhanh hơn 18 tốc độ. Thắng nhận thêm 45 linh thạch.','swift'],
    ['Cổng trấn ấn','▣','Thủ lĩnh có thêm 25% sinh lực và khiên. Thắng nhận thêm 3 vật liệu.','ward'],
    ['Cổng nghịch lưu','☄','Thủ lĩnh mạnh hơn 20% công và 12 tốc độ. Thắng nhận thêm trang bị hiếm.','rage']
  ];
  const achievements = {
    first:['Bước chân đầu tiên','Hoàn thành một phòng.'],
    archive:['Người chép sử','Đọc một tàng thư.'],
    mercy:['Bàn tay ấm','Chọn lòng trắc ẩn ba lần trong một lượt.'],
    truth:['Vết nứt sự thật','Thu thập ba dấu sự thật trong một lượt.'],
    pact:['Người giữ lời','Nhận ba lời thề trong một lượt.'],
    elite:['Qua cửa khó','Hạ một dị thú tinh anh.'],
    boss:['Phá phong ấn','Vượt thủ lĩnh khu vực đầu tiên.'],
    half:['Qua nửa đường','Đến khu vực thứ tư.'],
    relic:['Dấu tích cổ','Khám phá một di vật.'],
    puzzle:['Giải trận','Giải đúng một mê trận.'],
    codex:['Đủ mặt bí cảnh','Gặp 12 loại phòng khác nhau.'],
    ending:['Trang cuối','Đạt một kết thúc.'],
    allEnd:['Vạn khả năng','Mở khóa cả năm kết thúc.'],
    death:['Một kiếp đã qua','Kết thúc một hành trình vì thất bại.'],
    sites:['Dấu chân bảy cõi','Khám phá 7 di tích khác nhau.'],
    secret:['Ngoài trang sử','Bước vào một thư khố ẩn.']
  };
  const endings = [
    {id:'seal',name:'Phong Ấn Vĩnh Hằng',desc:'Bạn khóa trang giấy để vòng lặp không trở lại. Thế giới bình yên, nhưng những cái tên bị xóa vẫn ngủ dưới rừng.'},
    {id:'rewrite',name:'Vạn Dân Khai Đạo',desc:'Bạn cùng Tịch Lam trao quyền viết thiên mệnh cho mọi người. Ký ức trở về, và không ai còn phải sống theo một bản án duy nhất.'},
    {id:'witness',name:'Sử Quan Vô Danh',desc:'Bạn lưu lại mọi khả năng vào một cuốn sử sống. Tịch Lam mang nó đi khắp cõi, để không một câu chuyện nào bị quên.'},
    {id:'pact',name:'Minh Ước Lưỡng Giới',desc:'Bạn ký một minh ước tự nguyện giữa người sống và ký ức. Biển rút đi, để hai bờ cùng tồn tại.'},
    {id:'return',name:'Một Ngày Mới',desc:'Bạn trả trang giấy về cho những người đã mất. Vòng lặp dừng lại, nhưng bạn và những người từng đồng hành vẫn nhớ con đường đã qua.'}
  ];
  const puzzles = [
    ['Ba bia ghi lần lượt Mộc, Hỏa, Thổ. Theo vòng tương sinh trong trận này, sau Hỏa là gì?',['Thổ','Thủy','Mộc'],0,'Hỏa sinh Thổ.'],
    ['Chuông thứ nhất ngân 1 lần, thứ hai 2 lần, thứ ba 4 lần. Chuông thứ tư ngân mấy lần?',['6','8','10'],1,'Mỗi chuông ngân gấp đôi chuông trước.'],
    ['Một bia viết: “Chỉ một trong hai câu đúng”. Bia A nói B sai, bia B nói cả hai đúng. Bia nào đúng?',['Bia B','Cả hai','Bia A'],2,'Nếu A đúng thì B sai, phù hợp điều kiện chỉ một câu đúng.'],
    ['Bốn dấu ấn lần lượt là tròn, vuông, tròn, vuông. Dấu tiếp theo là gì?',['Vuông','Tròn','Tam giác'],1,'Hai hình luân phiên.'],
    ['Một trang có 9 dòng, mỗi lần lật mất 2 dòng. Sau 3 lần còn mấy dòng?',['3','5','6'],0,'9 − 2 × 3 = 3.']
  ];
  const normalPool = Object.keys(rooms).filter(x=>x!=='secret');
  function rand(v) {
    v.seed = (Math.imul(v.seed,1664525)+1013904223)>>>0;
    return v.seed / 4294967296;
  }
  function pick(v,a){return a[Math.floor(rand(v)*a.length)];}
  function shuffle(v,a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand(v)*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function create(seed){return {version:9,seed:seed>>>0,chapter:0,step:0,offers:[],flags:{records:0,mercy:0,pact:0,truth:0},lore:[],visited:[],journal:[],gate:null,ending:null,tonics:2};}
  function offers(v){
    if(v.step===6)return gates.map((g,i)=>({type:'gate',index:i,id:g[3]}));
    const mandatory=v.step===0?['archive','battle']:v.step===1?['market']:v.step===2?['site'] : v.step===3?['elite','archive'] :
      v.step===4?['refuge']:v.step===5?['site','spring']:[];
    const pool=shuffle(v,normalPool.filter(x=>!mandatory.includes(x)));
    const chosen=[...mandatory,...pool.slice(0,4-mandatory.length)];
    if(v.step>1&&v.flags.truth+v.flags.records>=2&&!chosen.includes('secret')&&rand(v)<.32)
      chosen[chosen.length-1]='secret';
    return shuffle(v,chosen).map(type=>({type,index:type==='archive'?Math.min(2,Math.floor(v.step/2.5)):type==='puzzle'?Math.floor(rand(v)*puzzles.length):type==='site'?(v.step>=4?1:0):type==='secret'?Math.floor(rand(v)*secrets.length):0}));
  }
  function advance(v){
    if(v.step===6){if(v.chapter===6)return false;v.chapter++;v.step=0;}
    else v.step++;
    v.gate=null;v.offers=offers(v);return true;
  }
  function record(v,text){v.journal.push({chapter:v.chapter,step:v.step,text});}
  function flag(v,key){if(Object.hasOwn(v.flags,key))v.flags[key]++;}
  function availableEndings(v){
    return [endings[0],...(v.flags.truth>=2?[endings[1]]:[]),...(v.flags.records>=2?[endings[2]]:[]),...(v.flags.pact>=2?[endings[3]]:[]),...(v.flags.mercy>=2?[endings[4]]:[])];
  }
  return {chapters,rooms,sites,secrets,gates,achievements,endings,puzzles,create,rand,pick,shuffle,offers,advance,record,flag,availableEndings};
})();

// Tích hợp hành trình theo phòng vào hệ thống chiến đấu của V8.
const V9_SAVE='hong-hoang-lo-v11-map-run';
const V9_META='hong-hoang-lo-v11-chronicle';
const V9_PREF='hong-hoang-lo-v11-preferences';
let v9Meta={version:9,ach:[],rooms:[],lore:[],sites:[],secrets:[],endings:[],history:[],best:0,runs:0};
let v9Decision=null,v9Finished=false,v9ResolvingWin=false,v9HubSignature='',v9StorageOK=true;
const v9Memory={};
let v9Prefs={speed:2};
try{
  const m=JSON.parse(localStorage.getItem(V9_META)||'null');
  if(m&&m.version===9)v9Meta={...v9Meta,...m};
  const p=JSON.parse(localStorage.getItem(V9_PREF)||'null');
  if(p&&[1,2,4].includes(p.speed))v9Prefs=p;
}catch(e){v9StorageOK=false;}
globalThis.HHL9_SPEED=v9Prefs.speed;
function v9Store(key,value){
  v9Memory[key]=JSON.stringify(value);
  try{localStorage.setItem(key,JSON.stringify(value));v9StorageOK=true;return true;}
  catch(e){v9StorageOK=false;return false;}
}
function v9SaveMeta(){v9Store(V9_META,v9Meta);}
function v9Unique(list,x){if(!list.includes(x))list.push(x);}
function v9Ach(id){
  if(!V9Core.achievements[id]||v9Meta.ach.includes(id))return;
  v9Meta.ach.push(id);v9SaveMeta();
  if(S&&!v9Finished)msg('Thành tựu mới · '+V9Core.achievements[id][0]);
}
function v9Check(){
  if(!S?.v9)return;
  const v=S.v9;
  if(v.chapter>=3)v9Ach('half');
  if(v.visited.length>=8)v9Ach('codex');
  if(v.flags.mercy>=3)v9Ach('mercy');
  if(v.flags.truth>=3)v9Ach('truth');
  if(v.flags.pact>=3)v9Ach('pact');
  if(v9Meta.sites.length>=7)v9Ach('sites');
}
function v9Sync(){
  const v=S.v9;
  S.floor=v.chapter*7+v.step+1;S.week=v.chapter+1;S.zone=V9Core.chapters[v.chapter].place;
  S.routeActive=false;S.routeChoosing=false;S.routeReturnToChoice=false;S.routeChoices=null;
  v9Meta.best=Math.max(v9Meta.best,S.floor);v9Check();
}
function v9InitCompatMap(){
  // Các bảng tương thích cho giao diện cũ. Người chơi không cần di chuyển trên bản đồ.
  const grid=fn=>Array.from({length:ROWS},(_,y)=>Array.from({length:COLS},(_,x)=>fn(x,y)));
  S.g=grid((x,y)=>x===20&&y===20?1:0);S.marks=grid(()=>null);S.seen=grid(()=>0);
  S.p={x:20,y:20};S.mons=[];
}
function v9NewFloor(){
  document.body.classList.add('v9-active');
  if(!S.v9){
    v9Finished=false;v9HubSignature='';
    S.v9=V9Core.create((Date.now()^Math.floor(Math.random()*4294967296))>>>0);
    S.gold=45;S.mats=3;v9InitCompatMap();
    S.v9.offers=V9Core.offers(S.v9);
    V9Core.record(S.v9,'Khởi hành cùng '+S.party.map(h=>h.n).join(', ')+'.');
  }else{
    const before=S.v9.chapter;
    if(!V9Core.advance(S.v9)){v9OpenEnding();return;}
    if(S.v9.chapter>before&&S.v9.flags.mercy>=2){
      S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*.08)));
      msg('Lòng trắc ẩn dẫn đường: đội hồi 8% sinh lực khi sang khu vực mới.');
    }
  }
  v9Sync();v9HubSignature='';paint();v9SaveHub();
}
function v9GetSave(){
  try{
    const d=JSON.parse(v9Memory[V9_SAVE]||localStorage.getItem(V9_SAVE)||'null');
    if(!d||d.version!==9||!d.game?.v9||(!Array.isArray(d.game.party)||d.game.party.length<1||d.game.party.length>5)||
      !['hub','battle-start','battle-turn'].includes(d.phase))return null;
    return d;
  }catch(e){
    try{return JSON.parse(v9Memory[V9_SAVE]||'null');}catch(_){return null;}
  }
}
function v9ClearSave(){
  delete v9Memory[V9_SAVE];
  try{localStorage.removeItem(V9_SAVE);}catch(e){v9StorageOK=false;}
}
function v9SaveHub(){
  if(!S?.v9||C||v9Finished)return;
  v9Store(V9_SAVE,{version:9,phase:'hub',savedAt:Date.now(),game:S,IID,heroIndices:START_HERO_INDICES});
  refreshSaveStatus();
}
function v9UnitRef(u){
  const h=S.party.indexOf(u);if(h>=0)return 'h'+h;
  const f=C.foes.indexOf(u);return f>=0?'f'+f:null;
}
function v9ResolveRef(ref){
  if(typeof ref!=='string')return null;
  return ref[0]==='h'?S.party[Number(ref.slice(1))]||null:C.foes[Number(ref.slice(1))]||null;
}
function v9SaveBattle(phase){
  if(!S?.v9||!C||C.over||v9Finished)return;
  const battle={
    foes:C.foes,sp:C.sp,tac:C.tac,dao:C.dao,tacticUsed:C.tacticUsed,mod:C.mod,
    round:C.round,qi:C.qi,q:(C.q||[]).map(v9UnitRef),teamBuff:C.teamBuff||null,
    xp:C.xp,sk:C.sk||'',hit:C.hit??-1
  };
  try{
    const serialized=JSON.stringify({version:9,phase,savedAt:Date.now(),game:S,battle,IID,heroIndices:START_HERO_INDICES},
      (key,value)=>{
        if(key==='swordTarget')return value?C.foes.indexOf(value):-1;
        if(key==='intentTarget')return value?S.party.indexOf(value):-1;
        return value;
      });
    const d=JSON.parse(serialized);
    if(v9Decision&&phase==='battle-turn')d.game.party[v9Decision.index].en=v9Decision.energy;
    v9Store(V9_SAVE,d);
  }catch(e){v9StorageOK=false;}
}
function v9ResumeBattle(d){
  const b=d.battle;
  C={...b,res:null,tres:null,hres:null,tmode:false,htmode:false,htcaster:null,cur:null,over:false,inCombo:false};
  C.q=(b.q||[]).map(v9ResolveRef).filter(Boolean);
  for(const f of C.foes)if(typeof f.intentTarget==='number')f.intentTarget=S.party[f.intentTarget]||null;
  for(const h of [...S.party,...(S.reserve||[])])if(h.cult&&typeof h.cult.swordTarget==='number')
    h.cult.swordTarget=C.foes[h.cult.swordTarget]||null;
  $('map-area').hidden=true;$('battle').hidden=false;$('tbar').hidden=false;
  $('arena-allies').appendChild($('party'));
  $('foes').classList.toggle('pack',C.foes.length>=4);
  $('foes').replaceChildren(...C.foes.map(f=>{const el=card(f,false);if(f.boss)el.classList.add('boss');el.onclick=()=>doTgt(f);return el;}));
  const zone=zoneAt(S.floor);
  $('battlefield').dataset.biome=zone.terrain;
  $('battle').style.setProperty('--battle-sky',zone.battle[0]);$('battle').style.setProperty('--battle-mid',zone.battle[1]);$('battle').style.setProperty('--battle-ground',zone.battle[2]);
  $('battle-zone').textContent=zone.name.toUpperCase();
  $('battle-round-label').textContent='GIAO CHIẾN · TIẾP TỤC';
  $('battle-mod').hidden=!C.mod;$('battle-mod').textContent=C.mod?'DỊ BIẾN · '+C.mod.n+': '+C.mod.d:'';
  v9BattleTools();paint();v9Run(d.phase==='battle-turn');
}
function v9Continue(){
  const d=v9GetSave();if(!d)return;
  try{
    S=d.game;C=null;v9Finished=false;v9Decision=null;v9ResolvingWin=false;bakeMap();
    START_HERO_INDICES=d.heroIndices||[1,4,2,3];IID=Number.isFinite(d.IID)?d.IID:IID;
    S.open=false;S.routeChoosing=false;S.routeReturnToChoice=false;S.routeActive=false;
    if(window.HHLTalk&&typeof window.HHLTalk.forceClear==='function')window.HHLTalk.forceClear();
    else document.getElementById('hhl-talk-overlay')?.remove();
    document.body.classList.add('game-started','v9-active');
    if(typeof v12Notice==='function')v12Notice('');
    $('start-screen').hidden=true;$('panel').hidden=true;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
    rebuildPartyCards();resize();
    if(d.phase!=='hub'&&d.battle){v9ResumeBattle(d);return;}
    if(S.v9?.pending&&['battle','elite','ambush','gate','v11-recruit'].includes(S.v9.pending.type))S.v9.pending=null;
    paint();
    if(S.v9?.pending){
      v9OpenPending();
      if(typeof window.__hhlReconcileUI==='function')window.__hhlReconcileUI();
    }
  }catch(e){
    console.error(e);S=null;C=null;document.body.classList.remove('game-started','v9-active');
    $('start-screen').hidden=false;showStartView('start-save-menu');
    $('save-menu-status').textContent='Không thể khôi phục bản lưu này.';
  }
}
function v9RefreshStatus(){
  const d=v9GetSave();
  const ch=(d?.game?.v9?.chapter||0);
  const place=V9Core.chapters[ch]?.place||('Hồi '+(ch+1));
  const text=d
    ? 'Bản lưu · Hồi '+(ch+1)+'/7 · '+place+' · Tầng '+(d.game.floor||1)+'/49 · '+new Date(d.savedAt).toLocaleString('vi-VN')
    : 'Chưa có bản lưu trên trình duyệt này.';
  if($('menu-save-status'))$('menu-save-status').textContent=text;
  if($('save-menu-status'))$('save-menu-status').textContent=text;
  if($('save-continue'))$('save-continue').disabled=!d;
  if($('menu-continue'))$('menu-continue').disabled=!d;
}
function v9SetSpeed(speed){
  if(![1,2,4].includes(speed))return;
  v9Prefs.speed=speed;globalThis.HHL9_SPEED=speed;v9Store(V9_PREF,v9Prefs);
  document.body.classList.toggle('v9-quick',speed===4);
  document.querySelectorAll('[data-v9-speed]').forEach(el=>{
    el.setAttribute('aria-pressed',Number(el.dataset.v9Speed)===speed?'true':'false');
  });
}
function v9SpeedControl(){
  const box=P_('div',undefined,'v9-speed');
  box.appendChild(P_('span','Tốc độ trận'));
  for(const [n,l] of [[1,'1×'],[2,'2×'],[4,'Nhanh']]){
    const b=BTN(l,()=>v9SetSpeed(n));b.dataset.v9Speed=n;
    b.setAttribute('aria-pressed',String(v9Prefs.speed===n));box.appendChild(b);
  }
  return box;
}
function v9BattleTools(){
  let el=$('v9-battle-speed');
  if(!el){el=P_('div');el.id='v9-battle-speed';$('battle').insertBefore(el,$('battle').firstChild);}
  el.replaceChildren(v9SpeedControl());
}
function v9Visit(type){
  v9Unique(S.v9.visited,type);v9Unique(v9Meta.rooms,type);v9SaveMeta();v9Check();
}
function v9Record(text){V9Core.record(S.v9,text);msg(text);}
function v9RewardGate(id){
  if(id==='swift')S.gold+=45;
  if(id==='ward')S.mats+=3;
  if(id==='rage')addItem(mkItem(3+Math.floor(Math.random()*2)));
  if(S.v9.flags.pact>=2)S.gold+=15;
  if(S.v9.flags.records>=2)S.mats+=1;
}
function v9Complete(text){
  if(!S?.v9||v9Finished)return;
  S.v9.pending=null;v9Ach('first');v9Record(text);
  S.open=false;$('panel').hidden=true;
  v9NewFloor();
}
function v9BeginBattle(type,gate='normal'){
  const v=S.v9,zone=zoneAt(S.floor),boss=type==='gate';
  const growth=weekGrowth(S.week),local=1+.10*v.step;
  const t=boss?zone.boss:zone.foes[Math.floor(V9Core.rand(v)*zone.foes.length)];
  const foe={...t,hp:Math.round(t.hp*growth.hp*local*(boss?1.18:1.58)),
    atk:Math.round(t.atk*growth.atk*local*1.38),def:Math.round(t.def*growth.def*1.32),
    spd:Math.round(t.spd+(S.week-1)*2.5+v.step),boss,regionBoss:boss,x:20,y:20};
  v.pending={type,gate};S.open=false;$('panel').hidden=true;
  startBattle(foe);
  // Các hệ số V9 áp dụng cả đàn. Thử thách tinh anh và cổng có luật riêng.
  for(const f of C.foes){
    f.hp=Math.round(f.hp*1.30);f.max=f.hp;f.atk=Math.round(f.atk*1.22);
    f.def=Math.round(f.def*1.15);f.spd+=12+(S.week-1)*2;
    if(type==='ambush')f.spd+=22;
  }
  if(type==='elite'&&!foe.boss){
    const f=C.foes[0];f.elite=true;f.trait='hardened';f.hp=Math.round(f.hp*1.45);
    f.max=f.hp;f.atk=Math.round(f.atk*1.2);f.spd+=8;
  }
  if(boss){
    const f=C.foes[0];
    f.hp=Math.round(f.hp*1.12);f.max=f.hp;f.atk=Math.round(f.atk*1.08);
    const insight=Math.min(.10,Math.floor(v.flags.truth/2)*.05);
    if(insight){f.hp=Math.round(f.hp*(1-insight));f.max=f.hp;msg('Dấu sự thật hé lộ điểm yếu của thủ lĩnh.');}
    if(gate==='swift')f.spd+=18;
    if(gate==='ward'){f.hp=Math.round(f.hp*1.25);f.max=f.hp;f.ward=Math.round(f.max*.15);}
    if(gate==='rage'){f.atk=Math.round(f.atk*1.2);f.spd+=12;}
  }
  C.xp=Math.round(C.xp*1.4);v9BattleTools();paint();v9SaveBattle('battle-start');
}
function v9OpenPending(){
  const p=S?.v9?.pending;if(!p)return;
  if(p.type==='ending'){v9OpenEnding();return;}
  if(p.type==='site'){
    const key=S.v9.chapter+':'+p.index,site=V9Core.sites[S.v9.chapter][p.index];
    const known=(S.v9.sites||[]).includes(key);
    if(known){openPanel(site[0],[P_('p','Di tích này đã được khám phá.')],[{l:'Rời đi',f:()=>v9Complete('Rời '+site[0]+'.')}]);return;}
    openPanel(site[0],[P_('p',site[1]),P_('p','Mỗi lựa chọn để lại một dấu ấn và phần thưởng riêng.','sm')],
      [2,5].map(i=>({l:site[i]+' · '+({heal:'hồi phục',gold:'linh thạch',mats:'vật liệu',gear:'trang bị'}[site[i+2]]),f:()=>{
        V9Core.flag(S.v9,site[i+1]);v9SiteReward(site[i+2]);
        S.v9.sites??=[];v9Unique(S.v9.sites,key);v9Unique(v9Meta.sites,key);v9SaveMeta();v9Check();
        v9Complete(site[0]+' · '+site[i]+'.');
      }})));return;
  }
  if(p.type==='secret'){
    const site=V9Core.secrets[p.index],key=String(p.index);
    if((S.v9.secrets||[]).includes(key)){
      openPanel(site[0],[P_('p','Thư khố đã được mở trong hành trình này.')],[{l:'Rời đi',f:()=>v9Complete('Rời thư khố cũ.')}]);return;
    }
    openPanel(site[0],[P_('p',site[1]),P_('p','Đổi 20% sinh lực hiện tại của đội để nhận một trang bị phẩm Bảo hoặc Thần.','sm')],[
      {l:'Mở thư khố',f:()=>{
        S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.max(1,Math.round(h.cur*.8)));
        addItem(mkItem(Math.random()<.25?4:3));S.v9.secrets??=[];v9Unique(S.v9.secrets,key);v9Unique(v9Meta.secrets,key);
        v9SaveMeta();v9Ach('secret');v9Complete('Mở '+site[0]+'.');
      }},
      {l:'Giữ nguyên phong ấn',f:()=>v9Complete('Rời thư khố ẩn.')}
    ]);return;
  }
  if(p.type==='archive'){
    const chapter=V9Core.chapters[S.v9.chapter],entry=chapter.entries[p.index],key=S.v9.chapter+':'+p.index;
    const known=S.v9.lore.includes(key);
    const opts=known?[{l:'Rời tàng thư',f:()=>v9Complete('Trở lại tàng thư cũ.')}]:[2,4].map(i=>({
      l:entry[i+1],f:()=>{
        const flag=entry[i];V9Core.flag(S.v9,flag);v9Unique(S.v9.lore,key);v9Unique(v9Meta.lore,key);
        v9SaveMeta();v9Ach('archive');v9Check();S.mats+=1;
        v9Complete(entry[0]+' · '+entry[i+1]+'.');
      }}));
    openPanel(entry[0],[P_('p',entry[1]),P_('p',known?'Đã ghi vào sổ.':'Lựa chọn sẽ ảnh hưởng đến kết thúc. Nhận 1 vật liệu.','sm')],opts);return;
  }
  if(p.type==='puzzle'){
    const q=V9Core.puzzles[p.index];
    openPanel('MÊ TRẬN KÝ TỰ',[P_('p',q[0]),P_('p','Đúng nhận 35 linh thạch và 2 vật liệu. Sai mất 18% sinh lực hiện tại.','sm')],
      q[1].map((answer,i)=>({l:answer,f:()=>{
        if(i===q[2]){S.gold+=35;S.mats+=2;v9Ach('puzzle');v9Complete('Giải đúng mê trận. '+q[3]);}
        else{S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.max(1,Math.round(h.cur*.82)));v9Complete('Mê trận phản chấn. '+q[3]);}
      }})));return;
  }
  if(p.type==='relic'){
    const choices=[['Căn cơ công +4','atk',4],['Sinh lực tối đa +24','hp',24],['Phòng ngự +3','def',3]];
    openPanel('DI VẬT CỔ',[P_('p','Khắc một di vật vào căn cơ của cả đội trong lượt này.')],choices.map(([l,k,n])=>({l,f:()=>{
      S.party.forEach(h=>{h.base[k]+=n;recalc(h);});v9Ach('relic');v9Complete('Thu nhận di vật · '+l+'.');
    }})));return;
  }
  if(p.type==='caravan'){
    openPanel('ĐOÀN LỮ HÀNH',[P_('p','Đoàn xe mắc kẹt trong sương. Giúp họ khiến cả đội mất 12% sinh lực hiện tại, đổi lấy 50 linh thạch và 2 vật liệu.')],[
      {l:'Giúp đoàn xe',f:()=>{S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.max(1,Math.round(h.cur*.88)));S.gold+=50;S.mats+=2;V9Core.flag(S.v9,'mercy');v9Complete('Giúp đoàn lữ hành.');}},
      {l:'Giữ sức và lên đường',f:()=>v9Complete('Đi qua đoàn lữ hành.')}
    ]);return;
  }
  if(p.type==='fissure'){
    openPanel('KHE NỨT LINH MẠCH',[P_('p','Khe nứt trả giá bằng 30% sinh lực hiện tại của cả đội, đổi lấy một trang bị phẩm Bảo hoặc Thần và 30 linh thạch.')],[
      {l:'Thu linh vật',f:()=>{S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.max(1,Math.round(h.cur*.7)));addItem(mkItem(Math.random()<.2?4:3));S.gold+=30;v9Complete('Thu linh vật từ khe nứt.');}},
      {l:'Rời khe nứt',f:()=>v9Complete('Rời khe nứt.')}
    ]);return;
  }
  if(p.type==='shrine'){
    const picks=V9Core.shuffle(S.v9,RUN_BOONS.filter(b=>boonRank(b.id)<b.max)).slice(0,3);
    if(!picks.length){S.gold+=25;v9Complete('Đạo ấn đã viên mãn, nhận 25 linh thạch.');return;}
    openPanel('ĐẠO ĐÀN',picks.map(b=>P_('p',b.n+' · '+b.d,'sm')),picks.map(b=>({l:b.n,f:()=>{
      const owned=S.runBoons.find(x=>x.id===b.id);if(owned)owned.rank++;else S.runBoons.push({id:b.id,rank:1});
      v9Complete('Lĩnh ngộ '+b.n+'.');
    }})));return;
  }
  if(p.type==='market'||p.type==='forge'||p.type==='refuge'){
    v9Services(p.type);return;
  }
}
function v9SiteReward(kind){
  if(kind==='gold')S.gold+=40;
  if(kind==='mats')S.mats+=3;
  if(kind==='gear')addItem(mkItem(Math.max(1,rollRarity())));
  if(kind==='heal')S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*.25)));
}
function v9Services(type){
  const titles={market:'CHỢ LỮ HÀNH',forge:'LÒ LUYỆN KHÍ',refuge:'TRẠM NGHỈ CỔ'};
  const healTeam=n=>S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*n)));
  const options=type==='market'?[
    ['Hồi 35% sinh lực · 30 linh thạch',30,()=>healTeam(.35)],
    ['2 vật liệu · 20 linh thạch',20,()=>S.mats+=2],
    ['Trang bị ngẫu nhiên · 45 linh thạch',45,()=>addItem(mkItem(rollRarity()))]
  ]:type==='forge'?[
    ['3 vật liệu · 24 linh thạch',24,()=>S.mats+=3]
  ]:[
    ['Điều tức · Hồi 25% sinh lực',0,()=>healTeam(.25)],
    ['Tắm linh trì · Hồi 60% sinh lực · 30 linh thạch',30,()=>healTeam(.60)],
    ['Chuẩn bị · +25 linh lực',0,()=>S.party.filter(h=>h.cur>0).forEach(h=>h.en=Math.min(100,h.en+25))]
  ];
  const extra=type==='forge'?[{l:'Chọn trang bị để cường hóa',f:v9ForgePanel}]:[];
  if(type==='market')extra.push({l:'Chiêu mộ tu sĩ dự bị',f:v9RecruitPanel});
  openPanel(titles[type],[P_('p','Chọn một dịch vụ rồi tiếp tục hành trình.'),P_('p','Linh thạch hiện có · '+S.gold,'sm')],
    [...options.map(([l,c,fn])=>({l,d:S.gold<c,f:()=>{if(S.gold<c)return;S.gold-=c;fn();v9Complete(titles[type]+' · '+l+'.');}})),
      ...extra,{l:'Rời đi',f:()=>v9Complete('Rời '+titles[type].toLowerCase()+'.')}]);
}
function v9RecruitPanel(){
  const owned=new Set([...S.party,...(S.reserve||[])].map(h=>h.heroId||h.n));
  const cost=90+S.floor*2,level=Math.max(1,Math.round(S.party.reduce((a,h)=>a+h.lv,0)/4));
  const choices=HEROES.map((h,i)=>({h,i})).filter(({h})=>!owned.has(h.n));
  const buttons=choices.map(({h,i})=>({l:h.n+' · '+h.r+' · '+cost+' linh thạch',d:S.gold<cost,f:()=>{
    if(S.gold<cost)return;
    S.gold-=cost;S.reserve??=[];S.reserve.push(makeHero(i,level));
    v9Complete('Chiêu mộ '+h.n+' vào đội dự bị. Có thể đổi đội hình ở phòng tiếp theo.');
  }}));
  if(!choices.length)buttons.push({l:'Tất cả tu sĩ đã có trong đội',d:true});
  buttons.push({l:'Quay lại',f:()=>v9Services('market')});
  openPanel('CHIÊU MỘ TU SĨ',[P_('p','Tu sĩ mới vào đội dự bị ở cảnh giới tương đương đội hiện tại.')],buttons);
}
function v9ForgePanel(){
  const items=S.party.flatMap(h=>Object.values(h.eq).filter(it=>it&&it.r<4).map(it=>({h,it})));
  const nodes=[P_('p','Chọn trang bị đang mặc để thăng phẩm. Chi phí tùy phẩm hiện tại.','sm')];
  const buttons=items.map(({h,it})=>{
    const gold=36*(it.r+1),mats=2*(it.r+1);
    return {l:h.n+' · '+itName(it)+' · '+gold+' linh thạch + '+mats+' vật liệu',
      d:S.gold<gold||S.mats<mats,f:()=>{upgrade(it);v9Complete('Cường hóa '+itName(it)+' của '+h.n+'.');}};
  });
  if(!items.length)nodes.push(P_('p','Không có trang bị phù hợp để cường hóa.'));
  buttons.push({l:'Quay lại',f:()=>v9Services('forge')});
  openPanel('CHỌN TRANG BỊ',nodes,buttons);
}
function v9Choose(index){
  if(!S?.v9||C||S.open||S.v9.pending||v9Finished)return;
  const v=S.v9,o=v.offers[index];if(!o)return;
  const type=o.type;v9Visit(type);
  if(type==='gate'){v9BeginBattle('gate',o.id);return;}
  if(['battle','elite','ambush'].includes(type)){v9BeginBattle(type);return;}
  const unused=type==='archive'?[0,1,2].find(i=>!v.lore.includes(v.chapter+':'+i)):undefined;
  v.pending={type,index:unused??o.index};v9SaveHub();
  if(type==='cache'){
    addItem(mkItem(Math.max(1,rollRarity())));S.mats+=2;const d=window.HHL_DAOTANG?.onChestOpen?.('cache',S);
    v9Complete(d?.dropped&&d.manual?`Mở bảo khố, nhận trang bị, 2 vật liệu và bí tịch [${d.quality?.badge||'Hoàng'}] ${d.manual.name}!`:'Mở bảo khố, nhận trang bị và 2 vật liệu.');
  }else if(type==='spring'){
    S.party.filter(h=>h.cur>0).forEach(h=>{h.cur=Math.min(h.max,h.cur+Math.round(h.max*.35));h.en=Math.min(100,h.en+20);});
    v9Complete('Điều tức tại linh tuyền.');
  }else v9OpenPending();
}

async function v9Run(resume=false){
  if(!resume)await sleep(650);
  let first=resume;
  while(C&&!C.over){
    if(!first){
      C.round++;C.tacticUsed=false;onCultRoundStart();
      if(C.mod?.id==='ancientArray'&&C.round>1&&C.round%3===0){
        C.foes.filter(alive).forEach(f=>f.ward=(f.ward||0)+Math.round(f.max*.045));
        msg('Cổ Trận Hộ Vực cấp linh thuẫn cho yêu thú.');
      }
      planIntents();C.q=orderUnits();C.qi=0;C.q.forEach(u=>u._advanceRound=-1);
      renderTurns();paint();
    }
    const start=first?C.qi:0;first=false;
    for(let i=start;i<C.q.length;i++){
      if(!C||C.over)return;
      C.qi=i;const u=C.q[i];if(!alive(u))continue;
      try{
        if(u.hero){
          v9Decision={index:S.party.indexOf(u),energy:u.en};
          await heroTurn(u);v9Decision=null;
        }else await foeTurn(u);
      }catch(err){
        console.error('Lỗi trong lượt chiến đấu V9, tự động khôi phục:',err);
        v9Decision=null;
        if(C){C.cur=null;C.res=null;C.tres=null;C.tmode=false;C.hres=null;C.htmode=false;C.pendingActName=null;}
      }
      if(!C||C.over)return;
      const r=result();if(r){await end(r);return;}
      C.qi=i+1;renderTurns();
    }
    if(!C||C.over)return;
    const endRoundRes=result();if(endRoundRes){await end(endRoundRes);return;}
    S.party.forEach(h=>{if(h.taunt)h.taunt--;});
    if(C.teamBuff){C.teamBuff.turns--;if(C.teamBuff.turns<=0)C.teamBuff=null;}
    S.party.forEach(h=>{if(h.cult&&h.cult.tempSpdTurns>0){h.cult.tempSpdTurns--;if(h.cult.tempSpdTurns<=0)h.cult.tempSpd=0;}});
    C.tac=Math.min(3,(C.tac||0)+1);
    if(C.mod?.id==='spiritTide'){
      S.party.filter(h=>h.cur>0).forEach(h=>h.en=Math.min(100,h.en+12));
      if(C.round%2===0)C.sp=Math.min(5,C.sp+1);
      msg('Linh Triều dâng: toàn đội nhận thêm 12 Linh lực.');
    }
    C.foes.forEach(f=>{if(f.vuln>0&&f.hp>0)f.vuln--;});
    S.party.forEach(h=>{if(h.guardTurns>0)h.guardTurns=0;});
  }
}
async function v9End(resultCode){
  C.over=true;v9Decision=null;
  emitBattleEnd(resultCode==='win',C);
  if(resultCode==='lose'){
    sfx('lose');v9FinishRun(null);return;
  }
  v9ResolvingWin=true;
  const boss=C.foes.some(f=>f.boss),elite=C.foes.some(f=>f.elite);
  const pending=S.v9.pending||{},xp=C.xp;
  S.party.forEach(h=>{if(h.cult)h.cult.swordTarget=null;});
  addXp(xp);
  S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*.12)));
  if(boss)S.v9.tonics=2;
  if(boss&&S.v9.chapter<6){
    S.party.forEach(h=>{h.base.atk+=8;h.base.hp+=45;h.base.def+=4;recalc(h);});
    msg('Phá phong ấn · Cả đội tăng 8 Công, 45 Sinh lực và 4 Phòng ngự căn cơ.');
  }
  C=null;restorePartyLane();$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
  if(elite)v9Ach('elite');
  if(boss){v9Ach('boss');v9RewardGate(pending.gate);}
  msg('Chiến thắng · Nhận '+xp+' tu vi. Đội còn sống hồi 12% sinh lực.');
  if((boss||elite)&&S.runBoons&&S.v9.step!==6){
    S.v9.pending=null;
    await chooseRunBoon(boss?'Thắng thủ lĩnh':'Thắng dị thú tinh anh');
  }
  v9ResolvingWin=false;
  v9Complete(boss?'Vượt thủ lĩnh '+V9Core.chapters[S.v9.chapter].place+'.':'Thắng trận · +'+xp+' tu vi.');
}
function v9TacticalMenu(){
  if(!C||!C.res||C.over||C.tacticUsed||C.tac<1)return;
  const n=S.v9.tonics||0;
  const nodes=[P_('p','Điểm Chiến Thuật · '+C.tac+'/3. Mỗi vòng dùng một lệnh, không mất lượt nhân vật.','sm'),
    P_('p','Linh dược · '+n+'/2. Tốn 2 điểm để hồi 30% sinh lực cho cả đội còn sống. Hồi đầy liều khi hạ thủ lĩnh.','item')];
  openPanel('ĐẠO LỆNH · CHIẾN THUẬT',nodes,[
    {l:'Dồn Hỏa Lực · 1',f:()=>openTacticTargets('focus')},
    {l:'Hộ Tâm Trận · 1',f:()=>useTactic('guard')},
    {l:'Phá Trận Đoạt Thế · 2',d:C.tac<2,f:()=>openTacticTargets('break')},
    {l:'Linh dược · 2',d:C.tac<2||n<1,f:()=>{
      if(!C||C.tacticUsed||C.tac<2||!S.v9.tonics)return;
      C.tac-=2;C.tacticUsed=true;S.v9.tonics--;
      S.party.filter(h=>h.cur>0).forEach(h=>h.cur=Math.min(h.max,h.cur+Math.round(h.max*.30)));
      msg('Linh dược hồi 30% sinh lực cho cả đội còn sống.');closePanel();paint();
    }},
    {l:'Quay lại',f:closePanel}
  ]);
}
function v9OpenEnding(){
  if(!S?.v9)return;
  S.v9.pending={type:'ending'};v9SaveHub();
  const choices=V9Core.availableEndings(S.v9);
  const nodes=[P_('p','Trang giấy trắng chờ một dòng chữ. Tịch Lam đặt bút vào tay bạn.'),P_('p','Mỗi kết thúc phản ánh những lựa chọn trong tàng thư và trên đường đi.','sm')];
  for(const e of choices)nodes.push(P_('p',e.name+' · '+e.desc,'item'));
  nodes.push(P_('p','Mở thêm kết thúc bằng cách thu thập sự thật, bản ghi, lời thề hoặc lòng trắc ẩn trong các lượt sau.','sm'));
  openPanel('DÒNG CUỐI CỦA THIÊN ĐẠO',nodes,choices.map(e=>({l:e.name,f:()=>{
    S.v9.ending=e.id;v9FinishRun(e);
  }})));
}
function v9FinishRun(ending){
  if(v9Finished)return;
  v9Finished=true;v9Decision=null;
  const v=S.v9;
  if(ending){
    v9Unique(v9Meta.endings,ending.id);v9Ach('ending');
    if(v9Meta.endings.length===V9Core.endings.length)v9Ach('allEnd');
    V9Core.record(v,'Kết thúc · '+ending.name+'.');
  }else{v9Ach('death');V9Core.record(v,'Hành trình kết thúc vì cả đội gục ngã.');}
  const summary={date:Date.now(),floor:S.floor,chapter:v.chapter,ending:ending?.id||null,
    party:S.party.map(h=>h.n),journal:[...v.journal],flags:{...v.flags},visited:[...v.visited]};
  v9Meta.runs++;v9Meta.history.unshift(summary);v9Meta.history=v9Meta.history.slice(0,20);
  v9Meta.best=Math.max(v9Meta.best,S.floor);v9SaveMeta();v9ClearSave();
  C=null;restorePartyLane();$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
  const title=ending?ending.name:'Hành trình đã kết thúc';
  const nodes=[P_('p',ending?ending.desc:'Dấu ấn lặng đi. Lượt chơi này đã kết thúc và toàn bộ sức mạnh, trang bị, tài nguyên của lượt đã mất.'),
    P_('p','Tầng '+S.floor+'/49 · '+V9Core.chapters[v.chapter].place+' · '+v.visited.length+' loại phòng','item'),
    P_('p','Đội hình · '+summary.party.join(' · '),'sm'),
    P_('p','Bản ghi và thành tựu được giữ trong Sổ Hồng Hoang. Lượt mới bắt đầu từ đầu.','sm')];
  openPanel(title,nodes,[{l:'Về màn hình chính',f:v9Home},{l:'Xem nhật ký',f:()=>v9Library('journal',true)}]);
}
function v9Home(){
  S=null;C=null;v9Decision=null;v9HubSignature='';v9ResolvingWin=false;v9Finished=false;
  if(typeof window.__hhlPendingBoon==='function'){const r=window.__hhlPendingBoon;window.__hhlPendingBoon=null;r(null);}
  if(window.HHLTalk&&typeof window.HHLTalk.forceClear==='function')window.HHLTalk.forceClear();
  else document.getElementById('hhl-talk-overlay')?.remove();
  document.getElementById('v11-cinema')?.remove();
  document.getElementById('han-sword-awakening')?.remove();
  document.getElementById('hhl-codex-modal')?.remove();
  if(typeof restorePartyLane==='function')restorePartyLane();
  $('panel').hidden=true;$('start-screen').hidden=false;$('battle').hidden=true;$('tbar').hidden=true;$('map-area').hidden=false;
  document.body.classList.remove('game-started','v9-active');
  showStartView('start-home');
}
function v9Export(){
  const run=v9GetSave();
  if(!run){alert('Chưa có bản lưu V11 để xuất.');return;}
  const blob=new Blob([JSON.stringify({format:'HHL11',run,chronicle:v9Meta},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=P_('a');
  a.href=url;a.download='Hong_Hoang_Lo_V11_Save.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function v9Import(file){
  if(!file)return;
  try{
    const data=JSON.parse(await file.text()),d=data.run;
    if(data.format!=='HHL11'||d?.version!==9||!d.game?.v9||!Array.isArray(d.game.g)||d.game.g.length!==41||
      !Array.isArray(d.game.party)||(d.game.party.length<1||d.game.party.length>5)||
      !Number.isInteger(d.game.v9.chapter)||d.game.v9.chapter<0||d.game.v9.chapter>6||
      !Number.isInteger(d.game.v9.step)||d.game.v9.step<0||d.game.v9.step>6||
      !['hub','battle-start','battle-turn'].includes(d.phase)||
      (d.phase!=='hub'&&!Array.isArray(d.battle?.foes)))throw Error('Bản lưu không hợp lệ');
    if(v9GetSave()&&!hhlConfirm('Nhập sẽ thay thế bản lưu V11 hiện tại. Tiếp tục?'))return;
    if(data.chronicle?.version===9){
      for(const k of ['ach','rooms','lore','sites','secrets','endings'])
        if(Array.isArray(data.chronicle[k]))for(const x of data.chronicle[k])v9Unique(v9Meta[k],x);
      v9Meta.best=Math.max(v9Meta.best,Number(data.chronicle.best)||0);v9SaveMeta();
    }
    v9Store(V9_SAVE,d);v9RefreshStatus();alert('Đã nhập bản lưu V11.');
  }catch(e){alert('Không thể nhập bản lưu V11. Hãy chọn tệp JSON đã xuất từ V11.');}
}
function v9Library(tab='codex',fromSummary=false){
  const dialog=$('v9-library'),body=$('v9-library-body');
  body.replaceChildren();
  const nav=P_('div',undefined,'v9-tabs');
  for(const [id,label] of [['codex','Khám phá'],['ach','Thành tựu'],['journal','Nhật ký'],['ends','Kết thúc'],['help','Hướng dẫn']]){
    const b=BTN(label,()=>v9Library(id,fromSummary));b.setAttribute('aria-pressed',String(id===tab));nav.appendChild(b);
  }
  body.appendChild(nav);
  const item=(title,desc)=>{
    const el=P_('section',undefined,'v9-entry');el.append(P_('b',title),P_('p',desc));body.appendChild(el);
  };
  if(tab==='help'){
    item('Hành tẩu','Dùng WASD, phím mũi tên, nút hướng hoặc vuốt để đi. Quái tuần tra và truy đuổi cả khi bạn đứng yên. Gặp dấu 招 để chiêu mộ. Hạ thủ lĩnh để mở lối xoáy.');
    item('Chiến đấu','Chọn hành động khi đến lượt, quan sát ý định của đối thủ và dùng Hộ Thể, Chiến Thuật hoặc Hợp Kích khi phù hợp. Chiến Thuật có linh dược dùng chung, hồi đầy khi hạ thủ lĩnh. Có thể đổi tốc độ 1×, 2× hoặc Nhanh trong trận.');
    item('Đội hình','Có thể chiêu mộ tu sĩ còn thiếu tại Chợ Lữ Hành rồi đổi người qua mục Đội hình. Y Tu giúp đội duy trì sinh lực trong các trận dài.');
    item('Khám phá','Tàng thư và di tích cho dấu ấn. Dấu sự thật làm yếu thủ lĩnh, bản ghi và lời thề tăng thưởng, lòng trắc ẩn giúp hồi phục khi sang khu vực. Dấu sự thật và bản ghi còn mở lối đến thư khố ẩn.');
    item('Lưu và thua','Game tự lưu khi khám phá và ở đầu lượt chọn hành động. Nếu đóng giữa hoạt cảnh, bạn trở lại quyết định gần nhất. Khi cả đội gục ngã, bản lưu và sức mạnh của lượt đó bị xóa. Sổ, thành tựu và nhật ký vẫn được giữ.');
    item('Bản lưu di động','Trong menu Bắt đầu, chọn Xuất bản lưu hoặc Nhập bản lưu để chuyển sang trình duyệt hay thiết bị khác. V11 dùng bản lưu riêng. Bản lưu V8 và V9 không tương thích.');
  }else if(tab==='codex'){
    body.appendChild(P_('p','Loại phòng đã gặp · '+v9Meta.rooms.length+'/'+(Object.keys(V9Core.rooms).length+1),'sm'));
    for(const [id,r] of Object.entries(V9Core.rooms)){
      const known=v9Meta.rooms.includes(id);item(known?r[1]+' '+r[0]:'Chưa khám phá',known?r[2]:'Gặp loại phòng này trong hành trình để mở ghi chép.');
    }
    if(v9Meta.rooms.includes('gate'))item('◈ Thủ lĩnh','Hạ thủ lĩnh để mở lối xoáy xuống tầng tiếp theo.');
    body.appendChild(P_('h3','Mảnh ký ức · '+v9Meta.lore.length+'/21'));
    for(const key of v9Meta.lore){
      const [c,i]=key.split(':').map(Number),entry=V9Core.chapters[c]?.entries[i];
      if(entry)item(entry[0],entry[1]);
    }
    body.appendChild(P_('h3','Di tích · '+v9Meta.sites.length+'/14'));
    for(const key of v9Meta.sites){
      const [c,i]=key.split(':').map(Number),site=V9Core.sites[c]?.[i];
      if(site)item(site[0],site[1]);
    }
    for(const key of v9Meta.secrets){
      const site=V9Core.secrets[Number(key)];if(site)item(site[0],site[1]);
    }
  }else if(tab==='ach'){
    body.appendChild(P_('p','Đã mở '+v9Meta.ach.length+'/'+Object.keys(V9Core.achievements).length+' thành tựu.','sm'));
    for(const [id,a] of Object.entries(V9Core.achievements))item((v9Meta.ach.includes(id)?'✦ ':'◇ ')+a[0],a[1]);
  }else if(tab==='ends'){
    for(const e of V9Core.endings)item(v9Meta.endings.includes(e.id)?e.name:'Kết thúc chưa mở',
      v9Meta.endings.includes(e.id)?e.desc:'Hoàn thành hành trình và chọn kết thúc này để lưu vào sổ.');
  }else{
    if(S?.v9){
      body.appendChild(P_('h3','Hành trình hiện tại'));
      const entries=S.v9.journal.slice(-35).reverse();
      for(const j of entries)item('Khu vực '+(j.chapter+1)+' · Phòng '+(j.step+1),j.text);
    }
    body.appendChild(P_('h3','Các hành trình đã kết thúc'));
    if(!v9Meta.history.length)body.appendChild(P_('p','Chưa có hành trình nào được tổng kết.','sm'));
    for(const h of v9Meta.history){
      const e=V9Core.endings.find(x=>x.id===h.ending);
      const detail=P_('details',undefined,'v9-entry'),summary=P_('summary', (e?.name||'Thất bại')+' · Phòng '+h.floor+' · '+new Date(h.date).toLocaleDateString('vi-VN'));
      detail.append(summary,P_('p',h.party.join(' · '),'sm'));
      for(const j of h.journal.slice().reverse())detail.appendChild(P_('p',j.text,'sm'));
      body.appendChild(detail);
    }
  }
  $('v9-library-close').onclick=()=>{dialog.close();if(fromSummary&&v9Finished&&S)v9Home();};
  if(!dialog.open)dialog.showModal();
}
function v9RenderHub(){
  const hub=$('v9-hub');if(!hub)return;
  const show=!!(S?.v9&&!C&&!S.open&&!v9Finished&&document.body.classList.contains('game-started'));
  hub.hidden=!show;if(!show)return;
  const v=S.v9,signature=[v.chapter,v.step,JSON.stringify(v.offers),!!v.pending].join('|');
  if(signature===v9HubSignature)return;
  v9HubSignature=signature;hub.replaceChildren();
  const ch=V9Core.chapters[v.chapter],zone=zoneAt(S.floor);
  hub.style.setProperty('--v9-accent',zone.pal.f||'#e0b35a');
  const intro=P_('section',undefined,'v9-intro');
  intro.append(P_('div','HỒI '+(v.chapter+1)+' / 7 · '+ch.place.toUpperCase(),'v9-kicker'),
    P_('h2',ch.name),P_('p',v.step===6?ch.boss:ch.intro));
  const progress=P_('div',undefined,'v9-progress');
  for(let i=0;i<7;i++){const d=P_('i');d.className=i<v.step?'done':i===v.step?'current':'';progress.appendChild(d);}
  progress.setAttribute('aria-label','Phòng '+(v.step+1)+' trên 7');intro.appendChild(progress);hub.appendChild(intro);
  hub.appendChild(P_('h3',v.step===6?'Chọn một cổng thủ lĩnh':'Chọn một trong bốn phòng','v9-heading'));
  hub.appendChild(P_('p',v.step===6?'Mỗi cổng có mức thử thách và phần thưởng riêng.':'Xem phần thưởng và rủi ro trước khi bước vào. Mỗi lựa chọn tiến thêm một phòng.','v9-caption'));
  const grid=P_('div',undefined,'v9-room-grid');
  v.offers.forEach((o,i)=>{
    const r=o.type==='gate'?V9Core.gates[o.index]:V9Core.rooms[o.type];
    // Cổng dùng cùng chỉ số với thứ tự trong danh sách.
    const gate=o.type==='gate'?V9Core.gates[i]:null;
    let [name,icon,desc]=gate||r;
    if(o.type==='site'){
      const site=V9Core.sites[v.chapter][o.index];name=site[0];desc=site[1]+' Chọn một trong hai cách khám phá.';
    }
    if(o.type==='secret'){name=V9Core.secrets[o.index][0];desc='Thư khố ẩn đã mở nhờ dấu sự thật và bản ghi. Có thể đổi sinh lực lấy linh vật hiếm.';}
    const b=BTN('',()=>v9Choose(i));b.className='v9-room v9-room-'+o.type;
    b.append(P_('span',icon,'v9-icon'),P_('b',name),P_('small',desc),P_('em','Bước vào ›'));
    grid.appendChild(b);
  });
  hub.appendChild(grid);
  const tools=P_('div',undefined,'v9-tools');
  for(const [label,fn] of [['🎒 Túi đồ',bag],['🧘 Tu vi',openCultivation],['👥 Đội hình',openRosterMenu],
    ['▤ Sổ khám phá',()=>v9Library('codex')],['✦ Thành tựu',()=>v9Library('ach')],['Nhật ký',()=>v9Library('journal')],
    ['Lưu & về menu',()=>{v9SaveHub();v9Home();}]]){
    tools.appendChild(BTN(label,fn));
  }
  hub.append(tools,v9SpeedControl(),P_('p','Dấu sự thật làm yếu thủ lĩnh; bản ghi và lời thề tăng thưởng. Lòng trắc ẩn giúp hồi phục khi sang khu vực mới.','v9-caption'),
    P_('p','Linh dược chiến thuật · '+(v.tonics||0)+'/2 · Thắng trận hồi 12% sinh lực cho người còn sống.','v9-caption'),
    P_('p',v9StorageOK?'Tự lưu khi khám phá và ở lượt quyết định. Khi thua, lượt chơi sẽ kết thúc.':'Trình duyệt không cho tự lưu. Hãy xuất bản lưu trong menu trước khi đóng trang.','v9-caption'));
}

// Thay luồng bản đồ cũ bằng phòng và nối các điểm lưu có thể khôi phục.
nextFloor=v9NewFloor;
run=v9Run;
end=v9End;


saveRunCheckpoint=()=>{};
getStoredRun=v9GetSave;
refreshSaveStatus=v9RefreshStatus;
openMap=()=>v9Library('codex');
openTacticalMenu=v9TacticalMenu;
$('a5').onclick=v9TacticalMenu;
const v9OriginalPaint=paint;
paint=function(){
  v9OriginalPaint();v9RenderHub();
  if(S?.v9){
    const g=weekGrowth(S.week),local=1+.10*S.v9.step;
    const diff=activeDifficulty();
    $('week-power').textContent=diff.badge+' · Yêu thú: HP ×'+(g.hp*local*diff.enemyHp).toFixed(2)+' · Công ×'+(g.atk*local*diff.enemyAtk).toFixed(2)+' · Thủ ×'+(g.def*diff.enemyDef).toFixed(2);
    $('week-power').style.color=diff.color||'';
  }
  if(C?.res&&v9Decision)v9SaveBattle('battle-turn');
  else if(S?.v9&&!C&&!S.v9.pending&&!v9Finished&&!v9ResolvingWin)v9SaveHub();
};
const v9OriginalClose=closePanel;
closePanel=function(){
  const modalVisible=($('panel')&&!$('panel').hidden)||!!document.getElementById('hhl-talk-overlay');
  if(S?.v9?.pending&&!C&&!v9Finished&&modalVisible)return;
  if(S?.v9?.pending&&!modalVisible&&S.v9.pending.type!=='v12-ending')S.v9.pending=null;
  return v9OriginalClose();
};
const v9OriginalCut=cutIn,v9OriginalStrike=strike,v9OriginalStrikeAll=strikeAll;
cutIn=async function(...args){try{return await v9OriginalCut(...args);}catch(err){console.warn('CutIn bị lỗi, bỏ qua hiệu ứng:',err);}};
strike=async function(...args){if(v9Prefs.speed===4)return;try{return await v9OriginalStrike(...args);}catch(err){console.warn('Strike FX bị lỗi, bỏ qua hiệu ứng:',err);}};
strikeAll=async function(...args){if(v9Prefs.speed===4)return;try{return await v9OriginalStrikeAll(...args);}catch(err){console.warn('StrikeAll FX bị lỗi, bỏ qua hiệu ứng:',err);}};
const v9Hub=P_('section');v9Hub.id='v9-hub';v9Hub.hidden=true;
$('map-area').parentElement.insertBefore(v9Hub,$('map-area'));
const v9LibraryDialog=P_('dialog');v9LibraryDialog.id='v9-library';
v9LibraryDialog.innerHTML='<div class="v9-library-head"><h2>Sổ Hồng Hoang</h2><button id="v9-library-close" type="button">Đóng</button></div><div id="v9-library-body"></div>';
document.body.appendChild(v9LibraryDialog);
v9LibraryDialog.addEventListener('cancel',e=>{
  if(v9Finished&&S){e.preventDefault();v9LibraryDialog.close();v9Home();}
});
const v9HomeButton=BTN('▤ Sổ Hồng Hoang',()=>v9Library('codex'));
v9HomeButton.className='start-begin menu-secondary';$('start-home').querySelector('.start-menu-actions').appendChild(v9HomeButton);
$('settings-back').before(v9SpeedControl());
const v9SaveTools=P_('div',undefined,'v9-tools');
const v9File=P_('input');v9File.type='file';v9File.accept='.json,application/json';v9File.hidden=true;
v9File.onchange=()=>{v9Import(v9File.files[0]);v9File.value='';};
v9SaveTools.append(BTN('Xuất bản lưu',v9Export),BTN('Nhập bản lưu',()=>v9File.click()),v9File);
$('start-save-menu').appendChild(v9SaveTools);
$('mapb').textContent='▤ Sổ Hồng Hoang';$('mapb').onclick=()=>v9Library('codex');
v9SetSpeed(v9Prefs.speed);v9RefreshStatus();
addEventListener('pagehide',()=>{
  if(C?.res&&v9Decision)v9SaveBattle('battle-turn');
  else if(S?.v9&&!C&&!v9Finished&&!v9ResolvingWin)v9SaveHub();
});
