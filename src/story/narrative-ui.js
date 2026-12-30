
/* === MERGED MODULE: dialogue-ui.js === */
/* HHL Dialogue UI — Full Xianxia Visual Novel Stage + 3-Tier Vietnamese Voice Engine. */
(()=>{
  'use strict';
  if(window.__HHL_DIALOGUE_UI__)return;
  window.__HHL_DIALOGUE_UI__=true;

  const $id=id=>document.getElementById(id);
  let active=null,typingTimer=0,autoTimer=0;
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();

  /* --------------------------------------------------------------------------
   * 1. 3-Tier Vietnamese Voice Engine (Native vi-VN → Online MP3 → Offline Chime)
   * ------------------------------------------------------------------------*/
  const speechSupported=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
  let voiceEnabled=true,voiceMode='auto',autoPlay=false,speechRun=0;
  let activeUtterance=null,speakDelayTimer=0,resumeKeepAlive=0,activeAudio=null,audioUnlocked=false;
  try{
    const saved=localStorage.getItem('hhl-dialogue-voice');
    if(saved!==null)voiceEnabled=saved==='on';
    voiceMode=localStorage.getItem('hhl-dialogue-voice-mode')||'auto';
    autoPlay=localStorage.getItem('hhl-dialogue-autoplay')==='on';
  }catch(_){}

  const vietnameseVoices=()=>{
    if(!speechSupported)return [];
    try{
      return (speechSynthesis.getVoices()||[]).filter(v=>{
        const lang=String(v.lang||'');
        const name=String(v.name||'');
        return /^vi(?:[-_]|$)/i.test(lang)||/vietnam|tiếng việt|namminh|hoaimy/i.test(name);
      });
    }catch(_){return [];}
  };
  const namedVoice=(voices,name)=>voices.find(v=>new RegExp(name,'i').test(v.name||''))||null;

  function resolveProtagonistName(){
    try{
      if(typeof S!=='undefined'&&S){
        if(S.v12?.protagonist)return S.v12.protagonist;
        if(S.party?.[0]?.n)return S.party[0].n;
      }
      if(typeof V12_PROTAGONIST==='string'&&V12_PROTAGONIST)return V12_PROTAGONIST;
    }catch(_){}
    return 'Hàn Phong';
  }

  function resolveSpeakerName(raw){
    const s=clean(raw);
    if(!s||/^nhân vật chính$/i.test(s))return resolveProtagonistName();
    return s;
  }

  function chooseVietnameseVoice(line,voices){
    if(!voices.length||voiceMode==='online')return null;
    if(voiceMode==='male')return namedVoice(voices,'NamMinh|Nam')||voices[0];
    if(voiceMode==='female')return namedVoice(voices,'HoaiMy|Linh|An')||voices[0];
    if(voiceMode.startsWith('voice:')){
      const key=voiceMode.slice(6);
      return voices.find(v=>(v.voiceURI||v.name)===key)||voices[0];
    }
    const who=resolveSpeakerName(line?.speaker);
    const female=['Liễu Nguyệt','Diệm Linh','Tạ Vân Chi','Tịch Lam','Ninh Chiêu','Bạch Tố Cầm','Lục Nương'].includes(who);
    const preferred=female?namedVoice(voices,'HoaiMy|Linh|An'):namedVoice(voices,'NamMinh|Nam');
    return preferred||namedVoice(voices,female?'NamMinh':'HoaiMy')||voices[0];
  }

  function unlockAudioChannel(){
    if(audioUnlocked)return;
    audioUnlocked=true;
    try{
      if(!activeAudio){
        activeAudio=new Audio();
        activeAudio.preload='auto';
      }
      if(speechSupported){try{speechSynthesis.getVoices();}catch(_){}}
    }catch(_){}
  }
  ['pointerdown','keydown'].forEach(ev=>window.addEventListener(ev,unlockAudioChannel,{capture:true,passive:true}));

  function clearAutoTimer(){
    if(autoTimer){clearTimeout(autoTimer);autoTimer=0;}
  }

  function stopVoice(){
    speechRun++;
    clearAutoTimer();
    if(speakDelayTimer){clearTimeout(speakDelayTimer);speakDelayTimer=0;}
    if(resumeKeepAlive){clearInterval(resumeKeepAlive);resumeKeepAlive=0;}
    activeUtterance=null;
    if(activeAudio){
      try{
        activeAudio.onended=null;
        activeAudio.onerror=null;
        activeAudio.pause();
        activeAudio.removeAttribute('src');
        activeAudio.load();
      }catch(_){}
    }
    if(!speechSupported)return;
    try{speechSynthesis.cancel();}catch(_){}
  }

  function speakerRate(speaker,role){
    const name=resolveSpeakerName(speaker);
    if(name==='Thạch Cương'||name==='Thiên Khắc')return .92;
    if(name==='Hàn Phong'||name==='Kỷ Trầm')return .96;
    if(name==='Diệm Linh')return 1.04;
    if(name==='Người dẫn chuyện'||/dẫn chuyện|nhân chứng|hồi âm|bản ghi/i.test(role||''))return .96;
    return 1.0;
  }

  function speakerPitch(speaker){
    const name=resolveSpeakerName(speaker);
    if(name==='Thạch Cương'||name==='Thiên Khắc')return .86;
    if(name==='Hàn Phong'||name==='Tạ Huyền')return .95;
    if(name==='Diệm Linh')return 1.08;
    if(name==='Liễu Nguyệt'||name==='Tạ Vân Chi'||name==='Tịch Lam'||name==='Ninh Chiêu')return 1.04;
    return 1.0;
  }

  function splitTtsChunks(text,maxLen=155){
    const s=clean(text).replace(/[“”"]/g,'');
    if(!s)return [];
    const raw=s.split(/(?<=[.!?;:,])\s+/u).map(x=>x.trim()).filter(Boolean);
    const out=[];
    let buf='';
    const flush=()=>{if(buf){out.push(buf);buf='';}};
    for(const part of (raw.length?raw:[s])){
      if(part.length>maxLen){
        flush();
        let rest=part;
        while(rest.length>maxLen){
          let cut=rest.lastIndexOf(' ',maxLen);
          if(cut<50)cut=maxLen;
          out.push(rest.slice(0,cut).trim());
          rest=rest.slice(cut).trim();
        }
        if(rest)out.push(rest);
      }else if((buf?(buf+' '+part):part).length<=maxLen){
        buf=buf?(buf+' '+part):part;
      }else{
        flush();
        buf=part;
      }
    }
    flush();
    return out;
  }

  function onlineTtsUrls(chunk){
    const q=encodeURIComponent(chunk);
    return [
      'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=vi&q='+q,
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q='+q
    ];
  }

  function playSingleAudioUrl(url,rate,token){
    return new Promise((resolve,reject)=>{
      if(token!==speechRun){resolve(false);return;}
      const audio=activeAudio||new Audio();
      activeAudio=audio;
      let settled=false;
      const done=(ok,err)=>{
        if(settled)return;
        settled=true;
        clearTimeout(guard);
        audio.onended=null;
        audio.onerror=null;
        if(ok)resolve(true);
        else reject(err||new Error('audio-error'));
      };
      const guard=setTimeout(()=>done(false,new Error('timeout')),14000);
      audio.onended=()=>done(true);
      audio.onerror=()=>done(false,new Error('load-failed'));
      audio.volume=typeof window.HHL_VOICE_VOL==='number'?Math.max(0,Math.min(1,window.HHL_VOICE_VOL)):.95;
      audio.src=url;
      audio.playbackRate=rate;
      const p=audio.play();
      if(p&&typeof p.then==='function'){
        p.then(()=>{
          if(token!==speechRun){try{audio.pause();}catch(_){}done(true);return;}
          audio.playbackRate=rate;
        }).catch(err=>done(false,err));
      }
    });
  }

  async function speakOnlineVietnamese(line,token){
    const chunks=splitTtsChunks(line.text);
    if(!chunks.length)return false;
    const rate=speakerRate(line.speaker,line.role);
    setVoiceStatus('🔊 Đang đọc bằng giọng Việt trực tuyến…');
    for(const chunk of chunks){
      if(token!==speechRun)return true;
      const urls=onlineTtsUrls(chunk);
      let played=false;
      for(const url of urls){
        if(token!==speechRun)return true;
        try{
          await playSingleAudioUrl(url,rate,token);
          played=true;
          break;
        }catch(err){
          if(err&&err.name==='NotAllowedError'){
            setVoiceStatus('Chạm vào hộp thoại hoặc bấm "Nghe thử" để mở tiếng lồng tiếng.');
            return false;
          }
        }
      }
      if(!played)return false;
    }
    return true;
  }

  function playOfflineVoiceChime(line,token){
    try{
      const Ctx=window.AudioContext||window.webkitAudioContext;
      if(!Ctx||token!==speechRun)return;
      const ctx=(typeof AC!=='undefined'&&AC)?AC:new Ctx();
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
      const base=speakerPitch(line.speaker)*330;
      const notes=[base,base*1.125,base*1.25];
      notes.forEach((f,i)=>{
        const t=ctx.currentTime+i*0.065;
        const o=ctx.createOscillator(),g=ctx.createGain();
        o.type='triangle';
        o.frequency.setValueAtTime(f,t);
        g.gain.setValueAtTime(0.0001,t);
        g.gain.linearRampToValueAtTime(0.045,t+0.012);
        g.gain.exponentialRampToValueAtTime(0.0008,t+0.11);
        o.connect(g);g.connect(ctx.destination);
        o.start(t);o.stop(t+0.13);
      });
    }catch(_){}
  }

  function waitForVietnameseVoice(line,token){
    if(voiceMode==='online')return Promise.resolve(null);
    const ready=chooseVietnameseVoice(line,vietnameseVoices());
    if(ready)return Promise.resolve(ready);
    if(!speechSupported)return Promise.resolve(null);
    return new Promise(resolve=>{
      let settled=false,interval=0,timeout=0;
      const finish=voice=>{
        if(settled)return;
        settled=true;
        if(interval)clearInterval(interval);
        if(timeout)clearTimeout(timeout);
        try{speechSynthesis.removeEventListener('voiceschanged',check);}catch(_){}
        resolve(voice||null);
      };
      const check=()=>{
        if(token!==speechRun)return finish(null);
        const voice=chooseVietnameseVoice(line,vietnameseVoices());
        if(voice)finish(voice);
      };
      try{speechSynthesis.addEventListener('voiceschanged',check);}catch(_){}
      interval=setInterval(check,100);
      timeout=setTimeout(()=>finish(chooseVietnameseVoice(line,vietnameseVoices())),450);
      try{speechSynthesis.getVoices();}catch(_){}
    });
  }

  function setVoiceStatus(message){
    const status=document.querySelector('#hhl-talk-overlay .hhl-talk-voice-status');
    if(status){
      status.textContent=message;
      if(voiceEnabled||/Nghe thử|Đang đọc|Chạm vào/i.test(message))status.hidden=false;
    }
  }

  function syncVoiceButton(root){
    const button=root?.querySelector('.hhl-talk-voice');
    const select=root?.querySelector('.hhl-talk-voice-select');
    const status=root?.querySelector('.hhl-talk-voice-status');
    const autoBtn=root?.querySelector('.hhl-vn-auto');
    if(autoBtn){
      autoBtn.setAttribute('aria-pressed',String(autoPlay));
      autoBtn.textContent=autoPlay?'⏸ Tự chạy: Bật':'▶ Tự chạy';
      autoBtn.classList.toggle('on',autoPlay);
    }
    if(!button)return;
    const voices=vietnameseVoices();
    button.disabled=false;
    button.textContent=voiceEnabled?'🔊 Lồng tiếng: Bật':'🔇 Lồng tiếng: Tắt';
    button.setAttribute('aria-pressed',String(voiceEnabled));
    button.title='Ưu tiên giọng tiếng Việt trên máy; tự chuyển sang giọng Việt trực tuyến trên Chrome.';
    if(select){
      const current=voiceMode;
      const options=[
        ['auto','Tự chọn thông minh'],
        ['online','Giọng Việt trực tuyến']
      ];
      if(namedVoice(voices,'NamMinh|Nam'))options.push(['male','Nam Minh · Nam (máy)']);
      if(namedVoice(voices,'HoaiMy|Linh|An'))options.push(['female','Hoài Mỹ / Nữ (máy)']);
      voices.forEach(v=>{
        const key=v.voiceURI||v.name;
        if(!options.some(o=>o[0]==='voice:'+key))options.push(['voice:'+key,v.name+' ('+v.lang+')']);
      });
      select.replaceChildren();
      options.forEach(([value,label])=>{
        const opt=document.createElement('option');
        opt.value=value;
        opt.textContent=label;
        select.appendChild(opt);
      });
      select.value=options.some(o=>o[0]===current)?current:'auto';
      select.disabled=false;
    }
    if(status){
      status.hidden=!voiceEnabled;
      if(voiceMode==='online'||!voices.length){
        status.textContent='Sẵn sàng đọc tiếng Việt (Giọng Việt trực tuyến · tương thích Chrome/Mobile).';
      }else{
        const male=namedVoice(voices,'NamMinh'),female=namedVoice(voices,'HoaiMy');
        status.textContent=male&&female?'Đã tìm thấy giọng Việt Nam Minh và Hoài Mỹ.':'Đang dùng giọng tiếng Việt: '+voices[0].name+' ('+voices[0].lang+').';
      }
    }
  }

  function speakNativeVoice(voice,line,token){
    return new Promise((resolve,reject)=>{
      if(token!==speechRun){resolve(false);return;}
      const utterance=new SpeechSynthesisUtterance(clean(line.text));
      activeUtterance=utterance;
      utterance.voice=voice;
      utterance.lang=voice.lang||'vi-VN';
      utterance.rate=speakerRate(line.speaker,line.role);
      utterance.pitch=speakerPitch(line.speaker);
      utterance.volume=typeof window.HHL_VOICE_VOL==='number'?Math.max(0,Math.min(1,window.HHL_VOICE_VOL)):.95;
      let started=false,settled=false;
      const finish=(ok,err)=>{
        if(settled)return;
        settled=true;
        if(resumeKeepAlive){clearInterval(resumeKeepAlive);resumeKeepAlive=0;}
        clearTimeout(startGuard);
        if(activeUtterance===utterance)activeUtterance=null;
        if(ok)resolve(true);
        else reject(err||new Error('native-tts-failed'));
      };
      const startGuard=setTimeout(()=>{
        if(!started&&token===speechRun)finish(false,new Error('native-start-timeout'));
      },2200);
      utterance.onstart=()=>{
        started=true;
        clearTimeout(startGuard);
        if(token===speechRun)setVoiceStatus('🔊 Đang đọc bằng '+voice.name+'.');
        resumeKeepAlive=setInterval(()=>{
          if(token!==speechRun){clearInterval(resumeKeepAlive);resumeKeepAlive=0;return;}
          try{if(speechSynthesis.paused)speechSynthesis.resume();}catch(_){}
        },5000);
      };
      utterance.onend=()=>finish(true);
      utterance.onerror=event=>{
        if(event?.error==='canceled'||event?.error==='interrupted'){finish(true);return;}
        finish(false,new Error(event?.error||'speech-error'));
      };
      speakDelayTimer=setTimeout(()=>{
        speakDelayTimer=0;
        if(token!==speechRun){finish(true);return;}
        try{
          window.speechSynthesis.resume();
          window.speechSynthesis.speak(utterance);
        }catch(err){finish(false,err);}
      },55);
    });
  }

  async function speakLine(line,isTest){
    stopVoice();
    const token=speechRun;
    if(!isTest&&(!voiceEnabled||(typeof MUTE!=='undefined'&&MUTE)))return false;
    if(!line||!line.text)return false;
    try{
      const voice=await waitForVietnameseVoice(line,token);
      if(token!==speechRun||(!isTest&&(!active||active.lines[active.index]!==line)))return false;
      if(voice){
        try{
          await speakNativeVoice(voice,line,token);
          return token===speechRun;
        }catch(nativeErr){
          console.warn('[HHL Dialogue] Giọng hệ thống lỗi, chuyển sang giọng Việt trực tuyến:',nativeErr);
        }
      }
      if(token!==speechRun||(!isTest&&(!active||active.lines[active.index]!==line)))return false;
      const okOnline=await speakOnlineVietnamese(line,token);
      if(okOnline)return token===speechRun;
      if(token!==speechRun)return false;
      playOfflineVoiceChime(line,token);
      setVoiceStatus('Đang ngoại tuyến hoặc trình duyệt chặn phát tự động · bấm "Nghe thử" để kiểm tra.');
      return false;
    }catch(error){
      console.warn('[HHL Dialogue] Lỗi phát giọng tiếng Việt:',error);
      playOfflineVoiceChime(line,token);
      setVoiceStatus('Không phát được giọng trực tuyến lúc này · bấm "Nghe thử" hoặc đổi giọng.');
      return false;
    }
  }

  if(speechSupported){
    try{speechSynthesis.addEventListener('voiceschanged',()=>{
      const root=document.getElementById('hhl-talk-overlay');
      if(root)syncVoiceButton(root);
    });}catch(_){}
  }

  /* --------------------------------------------------------------------------
   * 2. Donghua / Xianxia Anime Character Portrait Studio & Biome Atmosphere
   * ------------------------------------------------------------------------*/
  const SKIN_TONES={
    fair:   {base:'#f8e4d4',mid:'#ebd0bc',shade:'#cfa992',blush:'#e89b96',lip:'#cf847c'},
    warm:   {base:'#f2d5bc',mid:'#e1bc9c',shade:'#bd9170',blush:'#df8f84',lip:'#c2796e'},
    tanned: {base:'#dfba98',mid:'#ca9e78',shade:'#a17552',blush:'#c77d6d',lip:'#a86557'},
    spirit: {base:'#eaf2f6',mid:'#d3e2ea',shade:'#a9c0ce',blush:'#b2c9de',lip:'#9fb9cc'}
  };

  const NPC_PROFILES={
    'Tịch Lam':       {archetype:'maiden_long', skin:'spirit', isSpirit:true,  accent:'#7ad4d4',trim:'#e2ffff',robe:'#1f444c',cloak:'#10252c',hair:'#dfe9f2',hairHi:'#ffffff',eye:'#5ce8ff',brow:'gentle', mouth:'serene',   ornament:'lotus',   prop:'bell',    desc:'Sử Quan Chuông Vỡ'},
    'Tàn Thanh':      {archetype:'elder_sage',  skin:'warm',   isSpirit:false, accent:'#79b97e',trim:'#dcf5d4',robe:'#24422a',cloak:'#122416',hair:'#b8c2be',hairHi:'#eef5f2',eye:'#c49a4c',brow:'elder',  mouth:'serene',   ornament:'pin',     prop:'bell',    desc:'Người Giữ Nghi Lễ'},
    'Lục Nương':      {archetype:'village_bun', skin:'warm',   isSpirit:false, accent:'#cfa167',trim:'#f6e2be',robe:'#3f4859',cloak:'#222833',hair:'#2b2422',hairHi:'#544743',eye:'#6b4b38',brow:'gentle', mouth:'worried',  ornament:'comb',    prop:'lantern', desc:'Người Dân Trấn Mộc Tê'},
    'Thiên Khắc':     {archetype:'noble_crown', skin:'spirit', isSpirit:true,  accent:'#e8b854',trim:'#fff1be',robe:'#3c2b12',cloak:'#1a1207',hair:'#f2e2b6',hairHi:'#fffbe6',eye:'#ffcf4d',brow:'sharp',  mouth:'stern',    ornament:'imperial',prop:'halo',    desc:'Ý Chí Quy Luật Cân Bằng'},
    'Tạ Huyền':       {archetype:'noble_crown', skin:'fair',   isSpirit:true,  accent:'#9c88e8',trim:'#e8e0ff',robe:'#252048',cloak:'#120f26',hair:'#cfcce3',hairHi:'#f5f3ff',eye:'#a68eff',brow:'sharp',  mouth:'serene',   ornament:'coronet', prop:'compass', desc:'Kiến Trúc Sư Tầng Lõi'},
    'Kỷ Trầm':        {archetype:'noble_crown', skin:'warm',   isSpirit:false, accent:'#68b38f',trim:'#ccf5df',robe:'#1c352c',cloak:'#0e1c17',hair:'#1e2528',hairHi:'#465359',eye:'#52b88a',brow:'furrowed',mouth:'stern',   ornament:'coronet', prop:'seal',    desc:'Chấp Danh Sứ'},
    'Ninh Chiêu':     {archetype:'archivist_bob',skin:'spirit',isSpirit:true,  accent:'#95b6e8',trim:'#e8f2ff',robe:'#27334a',cloak:'#141b29',hair:'#2c3445',hairHi:'#6a7a99',eye:'#8fc6ff',brow:'gentle', mouth:'serene',   ornament:'ribbon',  prop:'lantern', desc:'Đầu Danh Nhân Chứng'},
    'Cửu Đăng':       {archetype:'elder_sage',  skin:'tanned', isSpirit:false, accent:'#e38449',trim:'#ffdec2',robe:'#4a2316',cloak:'#241009',hair:'#6e584e',hairHi:'#a88f82',eye:'#e8843c',brow:'elder',  mouth:'smile',    ornament:'band',    prop:'lantern', desc:'Người Lưu Trữ Lò Lửa'},
    'Bạch Tố Cầm':    {archetype:'maiden_long', skin:'spirit', isSpirit:true,  accent:'#84c5e8',trim:'#e8f9ff',robe:'#264459',cloak:'#132430',hair:'#eef7fc',hairHi:'#ffffff',eye:'#73d4ff',brow:'gentle', mouth:'serene',   ornament:'tiara',   prop:'prism',   desc:'Người Sáng Lập · Lưu Ảnh'},
    'Từ Mặc':         {archetype:'veteran_short',skin:'tanned',isSpirit:true,  accent:'#c2a170',trim:'#f5e4c2',robe:'#3b3226',cloak:'#1c1812',hair:'#524c45',hairHi:'#877f75',eye:'#c99a52',brow:'furrowed',mouth:'stern',   ornament:'scar',    prop:'shield',  desc:'Người Thứ Mười Ba'},
    'Mặc Thư':        {archetype:'elder_sage',  skin:'fair',   isSpirit:true,  accent:'#c4a46b',trim:'#f5e7c6',robe:'#302920',cloak:'#17140f',hair:'#24201c',hairHi:'#544c44',eye:'#c49a4a',brow:'gentle', mouth:'serene',   ornament:'pin',     prop:'scroll',  desc:'Người Sáng Lập · Tàng Danh'},
    'Tố Hà':          {archetype:'maiden_long', skin:'fair',   isSpirit:true,  accent:'#d9758b',trim:'#ffe0e8',robe:'#3d1f2d',cloak:'#1d0e16',hair:'#2e1c26',hairHi:'#6b4258',eye:'#f08aa2',brow:'gentle', mouth:'worried',  ornament:'lotus',   prop:'lantern', desc:'Người Sáng Lập · Hồi Âm'},
    'Lôi Quân Hạo':   {archetype:'noble_crown', skin:'warm',   isSpirit:true,  accent:'#9084e8',trim:'#e5e0ff',robe:'#24214a',cloak:'#100f26',hair:'#302d59',hairHi:'#7a74bd',eye:'#b5a3ff',brow:'sharp',  mouth:'stern',    ornament:'coronet', prop:'halo',    desc:'Người Sáng Lập · Giới Hạn'},
    'Xích Ly':        {archetype:'maiden_long', skin:'warm',   isSpirit:true,  accent:'#eb7b3f',trim:'#ffe0bd',robe:'#4f2014',cloak:'#260e08',hair:'#5e2116',hairHi:'#ad4632',eye:'#ff9a47',brow:'sharp',  mouth:'smile',    ornament:'tiara',   prop:'lantern', desc:'Người Sáng Lập · Chuyển Hóa'},
    'Vân Tịch':       {archetype:'maiden_long', skin:'fair',   isSpirit:true,  accent:'#6fd4a0',trim:'#dcffee',robe:'#1f4739',cloak:'#0f261e',hair:'#1e302b',hairHi:'#4f7a6d',eye:'#69e6ad',brow:'gentle', mouth:'serene',   ornament:'lotus',   prop:'scroll',  desc:'Người Sáng Lập · Khai Danh'},
    'Liễu An':        {archetype:'young_twin',  skin:'spirit', isSpirit:true,  accent:'#7ad2eb',trim:'#e6fbff',robe:'#2a4c5e',cloak:'#152933',hair:'#2b3d4a',hairHi:'#67889e',eye:'#7de0ff',brow:'gentle', mouth:'worried',  ornament:'ribbon',  prop:'lantern', desc:'Hồi Âm Của Em Gái'},
    'Tàn Danh':       {archetype:'noble_crown', skin:'spirit', isSpirit:true,  accent:'#d95e5e',trim:'#ffd8c2',robe:'#2b181b',cloak:'#12090b',hair:'#3a3538',hairHi:'#7d7378',eye:'#ff6b57',brow:'sharp',  mouth:'stern',    ornament:'cracked', prop:'halo',    desc:'Tàn Niệm Bị Xóa Tên'}
  };

  const BIOME_ATMOSPHERE={
    forest: {top:'#0b1c17',mid:'#173328',low:'#0d1c16',glow:'#84d498',particle:'#b7f0a8',label:'Thanh Khâu · Linh Lâm'},
    ice:    {top:'#091826',mid:'#16354a',low:'#0c1a26',glow:'#88dcff',particle:'#d2f4ff',label:'Hàn Uyên · Băng Cốc'},
    lava:   {top:'#1d0b0c',mid:'#3e1713',low:'#1a0c0a',glow:'#ff8b47',particle:'#ffbe6b',label:'Xích Viêm · Lò Lửa'},
    ruins:  {top:'#1c1812',mid:'#362d20',low:'#17130e',glow:'#e0be7c',particle:'#f2dfb6',label:'Vạn Cốt · Cổ Thành'},
    blood:  {top:'#190a15',mid:'#381526',low:'#140912',glow:'#e8687f',particle:'#ff9cab',label:'Vong Hải · Huyết Triều'},
    storm:  {top:'#0e0f24',mid:'#24224a',low:'#0c0d1c',glow:'#a8a0ff',particle:'#d7d2ff',label:'Cửu Thiên · Lôi Trì'},
    void:   {top:'#080612',mid:'#1d1330',low:'#07050f',glow:'#c79cff',particle:'#e4ccff',label:'Táng Tiên · Cấm Địa'}
  };

  function currentBiomeTheme(){
    try{
      if(typeof zoneAt==='function'&&typeof S!=='undefined'&&S?.floor){
        const z=zoneAt(S.floor);
        if(z&&BIOME_ATMOSPHERE[z.terrain])return BIOME_ATMOSPHERE[z.terrain];
      }
    }catch(_){}
    return BIOME_ATMOSPHERE.forest;
  }

  function shadeHex(hex,amt){
    const h=String(hex||'#445566').replace('#','');
    if(h.length!==6)return hex;
    const n=parseInt(h,16);
    const clamp=v=>Math.max(0,Math.min(255,v));
    const r=clamp(((n>>16)&255)+amt),g=clamp(((n>>8)&255)+amt),b=clamp((n&255)+amt);
    return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
  }

  function makeNpcPortraitUri(name,profile){
    const p=profile||{archetype:'archivist_bob',skin:'warm',isSpirit:false,accent:'#c9a45c',trim:'#f5e2b5',robe:'#2b333d',cloak:'#15191f',hair:'#24201e',hairHi:'#544b46',eye:'#78a8c4',brow:'gentle',mouth:'serene',ornament:'pin',prop:'scroll'};
    // Use the exact same 512x512 cel-shaded Donghua/Xianxia rendering engine as the playable heroes!
    if(typeof document!=='undefined'&&typeof aCelFill==='function'&&typeof aDrawAnimeFaceV2==='function'){
      try{
        const cv=document.createElement('canvas');
        cv.width=cv.height=512;
        const c=cv.getContext('2d');
        c.scale(2,2); // Logical 256 x 256 matching aHeroHan/aHeroLiu/etc.

        const isFemale=p.archetype==='maiden_long'||p.archetype==='village_bun'||p.archetype==='young_twin'||p.archetype==='archivist_bob';
        const isElder=p.archetype==='elder_sage';
        const isNoble=p.archetype==='noble_crown';
        const isYoung=p.archetype==='young_twin';
        const skinMap={
          fair:  {base:'#fff4ed',mid:'#fae0d0',shade:'#e3b2a6',blush:'#f592a8',line:'#5c3133',lip:'#cc6672'},
          warm:  {base:'#ffeede',mid:'#f7d6bc',shade:'#dea990',blush:'#ee9390',line:'#5a322b',lip:'#b86058'},
          tanned:{base:'#f6d8b9',mid:'#e5bc96',shade:'#c48e6c',blush:'#d98672',line:'#4b2a1e',lip:'#9c503e'},
          spirit:{base:'#f2fbff',mid:'#dceef7',shade:'#aec9db',blush:'#b2c9de',line:'#3a4d61',lip:'#8ea8be'}
        };
        const sk=skinMap[p.skin]||skinMap.warm;
        const line=shadeHex(p.cloak,-18);
        const robeL=shadeHex(p.robe,28);
        const robeD=p.cloak;
        const gold=p.trim||'#edd078';
        const acc=p.accent||'#78c8b8';
        const eyeTop=shadeHex(p.eye,-55),eyeMid=p.eye,eyeBot=shadeHex(p.eye,55);

        // 1. Celestial Xianxia Aura & Back-Prop Halo
        const auraR=p.isSpirit||isNoble?114:98;
        const auraG=aRad(c,128,118,12,128,128,auraR,[[0,acc+'52'],[0.48,acc+'22'],[0.82,acc+'08'],[1,acc+'00']]);
        c.fillStyle=auraG; c.fillRect(0,0,256,256);

        if(p.isSpirit||p.prop==='halo'||p.prop==='compass'||p.prop==='bell'||isNoble){
          c.save(); c.translate(128,78); c.globalAlpha=p.isSpirit?0.72:0.52;
          c.strokeStyle=aGrad(c,-48,-48,48,48,[[0,gold],[0.5,acc],[1,gold]]);
          c.lineWidth=2.2; c.beginPath(); c.arc(0,0,52,0,Math.PI*2); c.stroke();
          c.lineWidth=1.0; c.setLineDash([6,6]); c.beginPath(); c.arc(0,0,60,0,Math.PI*2); c.stroke();
          c.setLineDash([]);
          for(let k=0;k<8;k++){
            const an=k*Math.PI/4;
            c.save(); c.translate(Math.cos(an)*52,Math.sin(an)*52); c.rotate(an);
            c.fillStyle=k%2===0?gold:acc;
            c.beginPath(); c.moveTo(-3.6,0); c.lineTo(0,-2.8); c.lineTo(4.6,0); c.lineTo(0,2.8); c.closePath(); c.fill();
            c.restore();
          }
          if(p.prop==='compass'){
            c.strokeStyle=gold; c.lineWidth=1.2;
            c.beginPath(); c.moveTo(-44,0); c.lineTo(44,0); c.moveTo(0,-44); c.lineTo(0,44); c.stroke();
            c.beginPath(); c.arc(0,0,34,0,Math.PI*2); c.stroke();
          }
          c.restore();
        }
        // Subtle spirit orbit ribbon
        c.save(); c.translate(128,162); c.rotate(-0.12); c.globalAlpha=p.isSpirit?0.40:0.24;
        c.strokeStyle=gold; c.lineWidth=1.3; c.beginPath(); c.ellipse(0,0,84,26,0,0,Math.PI*2); c.stroke(); c.restore();

        if(p.isSpirit)c.globalAlpha=0.95;

        // 2. Back Hair & Flowing Xianxia Silk Scarf/Cloak
        const hGrad=aGrad(c,88,32,168,200,[[0,p.hairHi],[0.38,p.hair],[1,shadeHex(p.hair,-32)]]);
        if(p.archetype==='maiden_long'){
          aCelFill(c,cc=>{
            cc.moveTo(96,54); cc.bezierCurveTo(64,104,54,168,48,224);
            cc.quadraticCurveTo(86,216,104,230); cc.lineTo(152,230);
            cc.quadraticCurveTo(170,216,208,224); cc.bezierCurveTo(202,168,192,104,160,54); cc.closePath();
          },hGrad,'rgba(0,0,0,0.28)',p.hairHi+'44',line,1.8,5,4);
        }else if(p.archetype==='young_twin'){
          for(const s of [-1,1]){
            aCelFill(c,cc=>{
              cc.moveTo(128+s*22,64); cc.bezierCurveTo(128+s*56,82,128+s*64,132,128+s*48,168);
              cc.quadraticCurveTo(128+s*34,152,128+s*26,116); cc.closePath();
            },hGrad,'rgba(0,0,0,0.26)',p.hairHi+'44',line,1.7,4,3);
          }
          aCelFill(c,cc=>{cc.ellipse(128,74,30,30,0,0,Math.PI*2);},hGrad,'rgba(0,0,0,0.22)',null,line,1.6);
        }else if(p.archetype==='village_bun'){
          aCelFill(c,cc=>{cc.ellipse(128,38,18,15,0,0,Math.PI*2);},hGrad,'rgba(0,0,0,0.25)',p.hairHi+'55',line,1.7);
          aCelFill(c,cc=>{
            cc.moveTo(98,64); cc.bezierCurveTo(90,104,96,136,108,144);
            cc.lineTo(148,144); cc.bezierCurveTo(160,136,166,104,158,64); cc.closePath();
          },hGrad,'rgba(0,0,0,0.24)',null,line,1.6);
        }else if(p.archetype==='archivist_bob'){
          if(p.ornament==='pin'){
            aCelFill(c,cc=>{cc.ellipse(128,43,12,10,0,0,Math.PI*2);},hGrad,'rgba(0,0,0,0.25)',p.hairHi+'55',line,1.5);
          }
          aCelFill(c,cc=>{
            cc.moveTo(94,64); cc.bezierCurveTo(84,110,86,154,96,174);
            cc.quadraticCurveTo(128,182,160,174); cc.bezierCurveTo(170,154,172,110,162,64); cc.closePath();
          },hGrad,'rgba(0,0,0,0.26)',p.hairHi+'44',line,1.7,4,3);
        }else if(isNoble||isElder){
          aCelFill(c,cc=>{cc.ellipse(128,37,14,12,0,0,Math.PI*2);},hGrad,'rgba(0,0,0,0.25)',p.hairHi+'55',line,1.6);
          aCelFill(c,cc=>{
            cc.moveTo(98,58); cc.bezierCurveTo(72,102,64,162,62,216);
            cc.quadraticCurveTo(96,210,128,218); cc.quadraticCurveTo(160,210,194,216);
            cc.bezierCurveTo(192,162,184,102,158,58); cc.closePath();
          },hGrad,'rgba(0,0,0,0.28)',p.hairHi+'38',line,1.8,5,4);
        }else{
          aCelFill(c,cc=>{
            cc.moveTo(96,56); cc.bezierCurveTo(88,92,90,122,102,134);
            cc.lineTo(154,134); cc.bezierCurveTo(166,122,168,92,160,56); cc.closePath();
          },hGrad,'rgba(0,0,0,0.25)',null,line,1.6);
        }

        // Flowing back mantle & celestial scarf
        aCelFill(c,cc=>{
          cc.moveTo(98,112); cc.bezierCurveTo(64,136,44,180,38,228);
          cc.quadraticCurveTo(74,218,96,232); cc.lineTo(160,232);
          cc.quadraticCurveTo(182,218,218,228); cc.bezierCurveTo(212,180,192,136,158,112); cc.closePath();
        },aGrad(c,48,112,208,232,[[0,robeL],[0.5,p.robe],[1,robeD]]),'rgba(0,0,0,0.32)',acc+'38',line,1.8,6,4);

        if(isFemale||p.isSpirit){
          // Floating Xianxia silk scarf behind shoulders
          aCelFill(c,cc=>{
            cc.moveTo(86,118); cc.bezierCurveTo(46,128,28,158,24,198);
            cc.bezierCurveTo(44,178,66,154,96,136); cc.closePath();
          },aGrad(c,24,118,96,198,[[0,'#fffdf6'],[0.6,gold],[1,acc]]),null,null,line,1.3);
          aCelFill(c,cc=>{
            cc.moveTo(170,118); cc.bezierCurveTo(210,128,228,158,232,198);
            cc.bezierCurveTo(212,178,190,154,160,136); cc.closePath();
          },aGrad(c,160,118,232,198,[[0,'#fffdf6'],[0.6,gold],[1,acc]]),null,null,line,1.3);
        }

        // 3. Boots & Layered Hanfu Skirt / Tunic
        if(!isFemale){
          aCelFill(c,cc=>{cc.moveTo(106,214);cc.lineTo(124,214);cc.lineTo(122,238);cc.quadraticCurveTo(104,242,96,236);cc.closePath();},'#181b20',null,null,'#0d0e12',1.6);
          aCelFill(c,cc=>{cc.moveTo(132,214);cc.lineTo(150,214);cc.lineTo(160,236);cc.quadraticCurveTo(150,242,134,238);cc.closePath();},'#181b20',null,null,'#0d0e12',1.6);
        }
        // Flowing Hanfu lower panels (ivory inner + main outer panels + cloud embroidery)
        aCelFill(c,cc=>{
          cc.moveTo(106,148); cc.lineTo(150,148);
          cc.bezierCurveTo(162,182,172,214,174,236);
          cc.quadraticCurveTo(128,244,82,236);
          cc.bezierCurveTo(84,214,94,182,106,148); cc.closePath();
        },aGrad(c,92,150,164,238,[[0,'#f8f4ea'],[0.55,'#dfd7c8'],[1,shadeHex(p.robe,18)]]),'rgba(0,0,0,0.20)',null,line,1.6);
        aCelFill(c,cc=>{
          cc.moveTo(102,150); cc.lineTo(124,150); cc.bezierCurveTo(118,186,108,214,84,232); cc.quadraticCurveTo(84,200,96,166); cc.closePath();
        },aGrad(c,84,150,124,232,[[0,robeL],[0.55,p.robe],[1,robeD]]),'rgba(0,0,0,0.24)',acc+'28',line,1.6);
        aCelFill(c,cc=>{
          cc.moveTo(132,150); cc.lineTo(154,150); cc.bezierCurveTo(160,186,170,214,174,232); cc.quadraticCurveTo(152,220,138,196); cc.closePath();
        },aGrad(c,132,150,174,232,[[0,robeL],[0.55,p.robe],[1,robeD]]),'rgba(0,0,0,0.24)',acc+'28',line,1.6);
        aCloud(c,152,208,6.0,gold,1.25);

        // 4. Fitted Upper Hanfu Torso, Crossed Y-Collar, Pauldrons & Ornate Belt
        const shW=isFemale||isYoung?22:26;
        aCelFill(c,cc=>{
          cc.moveTo(128-shW,112); cc.quadraticCurveTo(128,104,128+shW,112);
          cc.lineTo(128+shW+2,152); cc.lineTo(128-shW-2,152); cc.closePath();
        },aGrad(c,104,108,154,154,[[0,robeL],[0.55,p.robe],[1,robeD]]),'rgba(0,0,0,0.24)',acc+'30',line,1.8);
        // Ivory crossed Hanfu lapel + golden embroidery edge
        aPath(c,cc=>{cc.moveTo(116,108);cc.lineTo(128,136);cc.lineTo(140,108);cc.lineTo(134,106);cc.lineTo(128,122);cc.lineTo(122,106);cc.closePath();});
        aFillStroke(c,'#faf5eb',line,1.3);
        aPath(c,cc=>{cc.moveTo(116,109);cc.lineTo(138,148);cc.moveTo(140,109);cc.lineTo(126,135);});
        aFillStroke(c,null,gold,2.1);

        // Layered shoulder mantle / ornate trim for nobles & sages
        if(isNoble||isElder||p.isSpirit){
          for(const s of [-1,1]){
            aCelFill(c,cc=>{
              cc.moveTo(128+s*14,109); cc.quadraticCurveTo(128+s*28,102,128+s*36,114);
              cc.lineTo(128+s*32,126); cc.quadraticCurveTo(128+s*22,128,128+s*14,120); cc.closePath();
            },aGrad(c,100,104,156,126,[[0,gold],[0.6,acc],[1,robeD]]),null,null,line,1.5);
          }
        }
        // Waist sash, jade clasp gem & swaying tassel
        aCelFill(c,cc=>{
          cc.moveTo(102,146); cc.quadraticCurveTo(128,153,154,146);
          cc.lineTo(153,159); cc.quadraticCurveTo(128,165,103,159); cc.closePath();
        },aGrad(c,102,146,154,162,[[0,'#fce49b'],[0.5,gold],[1,'#8c6122']]),null,null,'#4d3210',1.6);
        aGem(c,128,154,6.0,acc,'#ffffff',robeD,gold);
        aTassel(c,128,161,28,acc,gold,-2.5);

        // 5. Wide Flowing Hanfu Sleeves & Hands
        // Left sleeve (resting / gesture)
        aCelFill(c,cc=>{
          cc.moveTo(128-shW,114); cc.bezierCurveTo(80,124,68,148,74,174);
          cc.quadraticCurveTo(92,172,102,158); cc.quadraticCurveTo(108,138,114,122); cc.closePath();
        },aGrad(c,72,114,114,174,[[0,robeL],[0.6,p.robe],[1,robeD]]),'rgba(0,0,0,0.22)',acc+'28',line,1.7,4,3);
        aPath(c,cc=>{cc.moveTo(76,166);cc.quadraticCurveTo(90,164,100,154);}); aFillStroke(c,null,gold,2.5);
        aPath(c,cc=>{cc.ellipse(84,174,6.0,5.2,0.2,0,Math.PI*2);}); aFillStroke(c,sk.mid,sk.line,1.4);

        // Right sleeve (holding signature prop!)
        aCelFill(c,cc=>{
          cc.moveTo(128+shW,114); cc.bezierCurveTo(176,124,188,148,182,174);
          cc.quadraticCurveTo(164,172,154,158); cc.quadraticCurveTo(148,138,142,122); cc.closePath();
        },aGrad(c,142,114,184,174,[[0,robeL],[0.6,p.robe],[1,robeD]]),'rgba(0,0,0,0.22)',acc+'28',line,1.7,4,3);
        aPath(c,cc=>{cc.moveTo(180,166);cc.quadraticCurveTo(166,164,156,154);}); aFillStroke(c,null,gold,2.5);
        aPath(c,cc=>{cc.ellipse(172,174,6.0,5.2,-0.2,0,Math.PI*2);}); aFillStroke(c,sk.mid,sk.line,1.4);

        // 6. Neck + Crisp Anime Face via index.html's aDrawAnimeFaceV2!
        aCelFill(c,cc=>{cc.moveTo(121,95);cc.lineTo(135,95);cc.lineTo(137,113);cc.lineTo(119,113);cc.closePath();},sk.mid,sk.shade,null,sk.line,1.4,3,2);
        const eyeStyleMap={sharp:'sharp',furrowed:'stern',elder:'wise',gentle:isFemale?'gentle':'wise'};
        const mouthMap={smile:'serene',serene:'serene',worried:'firm',stern:'firm',curious:'serene'};
        const drawBrows=aDrawAnimeFaceV2({hd:c,ey:null},{
          cx:128,cy:76,w:isFemale?23.5:24.8,h:isYoung?24.5:25.8,
          jaw:isFemale?'soft':(isNoble?'sharp':'strong'),
          skin:sk,irisTop:eyeTop,irisMid:eyeMid,irisBot:eyeBot,
          browCol:shadeHex(p.hair,-15),
          eyeStyle:eyeStyleMap[p.brow]||(isFemale?'gentle':'sharp'),
          mouth:mouthMap[p.mouth]||'serene',
          blushAlpha:isFemale?0.34:(isElder?0.10:0.16),
          eyeScale:isYoung?1.08:(isElder?0.90:1.0),
          foreheadMark:(p.isSpirit||isNoble)?(cc,fx,fy)=>{
            cc.save(); cc.translate(fx,fy);
            cc.fillStyle=acc; cc.beginPath(); cc.moveTo(0,-5); cc.lineTo(3.2,0); cc.lineTo(0,5); cc.lineTo(-3.2,0); cc.closePath(); cc.fill();
            cc.fillStyle='#fffbe8'; cc.beginPath(); cc.arc(0,0,1.4,0,Math.PI*2); cc.fill();
            cc.restore();
          }:null
        });

        // Subtle scar or elder beard
        if(p.ornament==='scar'){
          aPath(c,cc=>{cc.moveTo(141,70);cc.lineTo(147,91);}); aFillStroke(c,null,'#a45a4d',1.6);
        }else if(p.ornament==='cracked'){
          aPath(c,cc=>{cc.moveTo(114,62);cc.lineTo(121,76);cc.lineTo(116,86);cc.lineTo(122,96);}); aFillStroke(c,null,acc,1.7);
        }
        if(isElder){
          aCelFill(c,cc=>{
            cc.moveTo(114,96); cc.quadraticCurveTo(128,104,142,96);
            cc.bezierCurveTo(142,116,135,126,128,130); cc.bezierCurveTo(121,126,114,116,114,96); cc.closePath();
          },aGrad(c,128,96,128,130,[[0,p.hairHi],[0.55,p.hair],[1,shadeHex(p.hair,-22)]]),'rgba(0,0,0,0.2)',null,line,1.3);
          aPath(c,cc=>{cc.moveTo(119,93);cc.quadraticCurveTo(128,89,137,93);}); aFillStroke(c,null,p.hair,2.4);
        }

        // 7. Sculpted Front Hair, Bangs, Side Locks & Specular Cel Highlights
        const bangGrad=aGrad(c,100,40,156,118,[[0,p.hairHi],[0.38,p.hair],[1,shadeHex(p.hair,-28)]]);
        aCelFill(c,cc=>{
          cc.moveTo(100,76);
          cc.bezierCurveTo(100,42,156,42,156,76);
          cc.quadraticCurveTo(149,62,143,78);
          cc.quadraticCurveTo(138,60,130,78);
          cc.quadraticCurveTo(124,58,116,78);
          cc.quadraticCurveTo(110,62,100,76); cc.closePath();
        },bangGrad,'rgba(0,0,0,0.24)',p.hairHi+'55',line,1.7,3,2);
        // Side framing hair locks
        const lockLen=isFemale?138:(isNoble||isElder?122:108);
        for(const s of [-1,1]){
          aCelFill(c,cc=>{
            cc.moveTo(128+s*24,66);
            cc.bezierCurveTo(128+s*33,88,128+s*31,lockLen-14,128+s*22,lockLen);
            cc.bezierCurveTo(128+s*24,lockLen-18,128+s*21,88,128+s*18,74); cc.closePath();
          },bangGrad,'rgba(0,0,0,0.22)',null,line,1.5);
        }
        // Anime hair shine halo arc
        c.save(); c.globalAlpha=0.52; c.strokeStyle='#fff5da'; c.lineWidth=1.4; c.lineCap='round';
        c.beginPath(); c.moveTo(109,58); c.quadraticCurveTo(116,50,124,52); c.moveTo(134,52); c.quadraticCurveTo(142,50,147,58); c.stroke();
        c.restore();

        // Draw translucent brows OVER bangs (authentic donghua look!)
        if(typeof drawBrows==='function')drawBrows();

        // 8. Hairpin / Crown / Lotus Tiara / Comb / Headband
        if(p.ornament==='imperial'||p.ornament==='coronet'){
          aCelFill(c,cc=>{
            cc.moveTo(113,48); cc.lineTo(117,30); cc.lineTo(124,39); cc.lineTo(128,24);
            cc.lineTo(132,39); cc.lineTo(139,30); cc.lineTo(143,48); cc.closePath();
          },aGrad(c,114,24,142,48,[[0,'#fff5c4'],[0.5,gold],[1,'#8f621e']]),null,null,'#4d3210',1.5);
          aGem(c,128,41,4.2,acc,'#fff',robeD,gold);
        }else if(p.ornament==='lotus'||p.ornament==='tiara'){
          aPetal(c,128,42,7,11,0,acc,line);
          aPetal(c,118,45,6,9,-0.5,gold,line);
          aPetal(c,138,45,6,9,0.5,gold,line);
          aGem(c,128,45,3.8,'#fff8e0','#fff',acc,gold);
        }else if(p.ornament==='comb'){
          aCelFill(c,cc=>{cc.moveTo(112,44);cc.quadraticCurveTo(128,31,144,44);cc.lineTo(141,49);cc.quadraticCurveTo(128,40,115,49);cc.closePath();},
            aGrad(c,112,34,144,48,[[0,'#f5d293'],[0.5,'#b87c3e'],[1,'#69401a']]),null,null,'#3b220c',1.4);
          aPath(c,cc=>{cc.moveTo(106,38);cc.lineTo(152,33);}); aFillStroke(c,null,gold,2.2);
          aGem(c,152,33,3.6,acc,'#fff',robeD,gold);
        }else if(p.ornament==='pin'){
          aPath(c,cc=>{cc.moveTo(104,41);cc.lineTo(154,35);}); aFillStroke(c,null,gold,2.4);
          aGem(c,154,35,4.0,acc,'#fff',robeD,gold);
        }else if(p.ornament==='band'){
          aCelFill(c,cc=>{cc.moveTo(103,60);cc.quadraticCurveTo(128,53,153,60);cc.lineTo(152,66);cc.quadraticCurveTo(128,59,104,66);cc.closePath();},
            acc,null,null,line,1.3);
          aGem(c,128,60,3.4,gold,'#fff',robeD,line);
        }else if(p.ornament==='ribbon'){
          aCelFill(c,cc=>{cc.moveTo(104,68);cc.quadraticCurveTo(90,74,94,90);cc.quadraticCurveTo(102,82,108,74);cc.closePath();},gold,null,null,line,1.2);
          aCelFill(c,cc=>{cc.moveTo(152,68);cc.quadraticCurveTo(166,74,162,90);cc.quadraticCurveTo(154,82,148,74);cc.closePath();},gold,null,null,line,1.2);
        }

        // 9. Held Signature Prop (Right Hand — never blocking face!)
        if(p.prop==='lantern'){
          // Glowing Xianxia spirit lantern hung from a delicate bronze rod
          aPath(c,cc=>{cc.moveTo(172,174);cc.lineTo(192,138);cc.lineTo(208,144);}); aFillStroke(c,null,'#755228',2.2);
          c.save(); c.fillStyle=aRad(c,208,168,2,208,168,28,[[0,'#fff9d6cc'],[0.45,acc+'66'],[1,acc+'00']]);
          c.beginPath(); c.arc(208,168,28,0,Math.PI*2); c.fill(); c.restore();
          aCelFill(c,cc=>{cc.roundRect(198,154,20,28,7);},aGrad(c,198,154,218,182,[[0,'#fff9de'],[0.5,gold],[1,acc]]),null,null,'#5a3b18',1.6);
          aPath(c,cc=>{cc.moveTo(196,154);cc.lineTo(220,154);cc.moveTo(196,182);cc.lineTo(220,182);}); aFillStroke(c,null,'#4d3210',2.6);
          aTassel(c,208,184,18,acc,gold,2);
        }else if(p.prop==='scroll'){
          // Rolled glowing chronicle scroll
          c.save(); c.translate(184,166); c.rotate(-0.26);
          aCelFill(c,cc=>{cc.roundRect(-8,-30,16,60,3);},aGrad(c,-8,-30,8,30,[[0,'#fff8e6'],[0.55,'#e8d7b0'],[1,'#bfa574']]),null,null,'#5c4220',1.5);
          aCelFill(c,cc=>{cc.roundRect(-11,-34,22,6,2.5);},gold,null,null,'#4d3210',1.3);
          aCelFill(c,cc=>{cc.roundRect(-11,28,22,6,2.5);},gold,null,null,'#4d3210',1.3);
          aPath(c,cc=>{cc.moveTo(-4,-16);cc.lineTo(4,-16);cc.moveTo(-4,-6);cc.lineTo(4,-6);cc.moveTo(-4,4);cc.lineTo(4,4);}); aFillStroke(c,null,acc,1.5);
          c.restore();
        }else if(p.prop==='bell'){
          // Ornate ancient ritual staff with hanging cracked spirit bell
          aPath(c,cc=>{cc.moveTo(176,236);cc.lineTo(188,78);}); aFillStroke(c,null,'#3b2a1a',4.2);
          aPath(c,cc=>{cc.moveTo(176,236);cc.lineTo(188,78);}); aFillStroke(c,null,gold,1.6);
          aPath(c,cc=>{cc.arc(194,82,12,Math.PI,Math.PI*2.2);}); aFillStroke(c,null,gold,2.2);
          aCelFill(c,cc=>{cc.moveTo(194,92);cc.bezierCurveTo(184,96,182,114,179,120);cc.lineTo(209,120);cc.bezierCurveTo(206,114,204,96,194,92);cc.closePath();},
            aGrad(c,180,92,208,120,[[0,'#f7e2a6'],[0.5,acc],[1,robeD]]),null,null,line,1.5);
          aSparkle(c,194,106,6,'#fffbe8',gold);
        }else if(p.prop==='seal'||p.prop==='shield'){
          // Jade decree tablet / guardian buckler
          aCelFill(c,cc=>{cc.roundRect(172,138,24,42,5);},aGrad(c,172,138,196,180,[[0,'#e8fff4'],[0.45,acc],[1,robeD]]),null,null,gold,1.8);
          aGem(c,184,158,6,gold,'#fff',robeD,line);
        }else if(p.prop==='prism'){
          // Orbiting ice crystals
          for(const [px,py,sc] of [[56,112,1],[200,104,1.15],[196,162,0.85]]){
            aCelFill(c,cc=>{cc.moveTo(px,py-16*sc);cc.lineTo(px+9*sc,py);cc.lineTo(px,py+16*sc);cc.lineTo(px-9*sc,py);cc.closePath();},
              aGrad(c,px-8,py-14,px+8,py+14,[[0,'#ffffff'],[0.45,'#9be7ff'],[1,'#3a88b5']]),null,null,'#1f4d6e',1.3);
          }
        }

        // 10. Floating Xianxia Spirit Sparkles (matches hero fx layer!)
        aSparkle(c,52,96,7.5,gold,'#fff');
        aSparkle(c,206,82,6.5,acc,'#fff');
        aSparkle(c,62,196,5.0,acc,'#fff');
        aSparkle(c,196,204,6.0,gold,'#fff');

        return cv.toDataURL('image/png');
      }catch(err){
        console.warn('[HHL Dialogue] Canvas NPC portrait fallback:',err);
      }
    }
    // Minimal SVG fallback if canvas unavailable
    const sk=SKIN_TONES[p.skin]||SKIN_TONES.warm;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><circle cx="128" cy="128" r="110" fill="${p.accent}" opacity=".22"/><circle cx="128" cy="86" r="30" fill="${sk.mid}" stroke="#222" stroke-width="2"/><path d="M72 246 L90 132 Q128 118 166 132 L184 246 Z" fill="${p.robe}" stroke="${p.trim}" stroke-width="2"/></svg>`;
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }

  function inferNpcProfile(name,role){
    const s=(String(name||'')+' '+String(role||'')).toLowerCase();
    const isSpirit=/hồi âm|ảnh lưu|dấu lưu|dấu tích|vọng|linh hồn|tàn niệm/.test(s);
    if(/đứa trẻ|em bé|thiếu nữ/.test(s))return {archetype:'young_twin',skin:isSpirit?'spirit':'fair',isSpirit,accent:'#8bc4d4',trim:'#e8f8ff',robe:'#2f4954',cloak:'#19282e',hair:'#2b2624',hairHi:'#5e544e',eye:'#6b8fa3',brow:'gentle',mouth:'curious',ornament:'ribbon',prop:'lantern'};
    if(/thư lại|giữ sổ|chép trận|chép danh|sử quan/.test(s))return {archetype:'archivist_bob',skin:isSpirit?'spirit':'fair',isSpirit,accent:'#7db4c4',trim:'#f0dfba',robe:'#293d4d',cloak:'#13202b',hair:'#1e252e',hairHi:'#4e5f73',eye:'#68a6c4',brow:'gentle',mouth:'serene',ornament:'pin',prop:'scroll'};
    if(/lão|trưởng|thợ|chủ quán|người giữ|gác|lái đò|sổ|trú đông|hát rong/.test(s)){
      const elder=/lão|trưởng|giữ lò|gác bia|lái đò/.test(s);
      return {archetype:elder?'elder_sage':'veteran_short',skin:isSpirit?'spirit':'tanned',isSpirit,accent:'#d1a55e',trim:'#f5e2b8',robe:'#473828',cloak:'#241c13',hair:elder?'#9c9790':'#2f2925',hairHi:elder?'#d9d4cc':'#5c5047',eye:'#9e7a48',brow:elder?'elder':'gentle',mouth:'serene',ornament:'band',prop:'lantern'};
    }
    if(/nương|bà|cô|nữ/.test(s))return {archetype:'village_bun',skin:isSpirit?'spirit':'warm',isSpirit,accent:'#cfa46b',trim:'#f5e2bc',robe:'#3c4a5c',cloak:'#1f2733',hair:'#282322',hairHi:'#544845',eye:'#7d5b42',brow:'gentle',mouth:'serene',ornament:'comb',prop:'lantern'};
    return {archetype:'archivist_bob',skin:isSpirit?'spirit':'warm',isSpirit,accent:'#7db4c4',trim:'#e8f6fa',robe:'#24323d',cloak:'#121a20',hair:'#23262b',hairHi:'#4f5761',eye:'#73acc2',brow:'gentle',mouth:'serene',ornament:'pin',prop:'scroll'};
  }

  const npcUriCache={};
  function resolveSpeakerVisual(rawSpeaker,role){
    let name=resolveSpeakerName(rawSpeaker);
    // Completely eliminate "Người dẫn chuyện": fallback to Protagonist inner thought or Tịch Lam!
    if(!name||name==='Người dẫn chuyện'){
      const isChronicle=/biên niên|lịch sử|hồ sơ|thiên danh|biến cố/i.test(role||'');
      name=isChronicle?'Tịch Lam':resolveProtagonistName();
      role=isChronicle?'Sử quan trong chuông':'Nội tâm';
    }
    const protagonist=resolveProtagonistName();
    let heroIdx=-1,hero=null;
    try{
      if(typeof HEROES!=='undefined'&&Array.isArray(HEROES)){
        heroIdx=HEROES.findIndex(h=>h.n===name);
        if(heroIdx>=0)hero=HEROES[heroIdx];
      }
    }catch(_){}
    if(hero){
      const painted=(typeof window.HHL_HERO_PORTRAIT==='function')?window.HHL_HERO_PORTRAIT(heroIdx):null;
      const spr=painted||((typeof SPRU!=='undefined'&&SPRU['h'+heroIdx])?SPRU['h'+heroIdx]:null);
      const elCol=(typeof EL!=='undefined'&&EL[hero.el])?EL[hero.el]:(hero.robe||'#b99a62');
      return {
        name:hero.n,
        role:role||hero.r,
        isThought:/nội tâm|suy nghĩ/i.test(role||''),
        isProtagonist:hero.n===protagonist,
        img:spr,
        isPainted:!!painted,
        color:elCol,
        trim:hero.sash||'#f2d69c',
        short:hero.n.slice(0,2)
      };
    }
    const exactProfile=NPC_PROFILES[name]||Object.entries(NPC_PROFILES).find(([k])=>name.includes(k))?.[1];
    const prof=exactProfile||inferNpcProfile(name,role);
    if(!npcUriCache[name])npcUriCache[name]=makeNpcPortraitUri(name,prof);
    return {
      name,
      role:role||prof.desc||'Nhân vật',
      isThought:false,
      isProtagonist:false,
      img:npcUriCache[name],
      color:prof.accent,
      trim:prof.trim,
      short:Array.from(name)[0]||'✧'
    };
  }

  function detectMood(text,role){
    const s=String(text||'');
    if(/!|cẩn thận|nguy hiểm|không thể|phản bội|vỡ tung|xóa tên|chết|gầm|thiên lôi|đứng lại|dừng tay/i.test(s)){
      return {id:'intense',tag:'⚡ Căng thẳng'};
    }
    if(/thề|gia nhập|cùng đi|tin tưởng|chấp nhận|ánh sáng|linh hỏa|đồng hành|quyết định|khai mở|bảo vệ/i.test(s)){
      return {id:'resolve',tag:'✦ Kiên định'};
    }
    if(/…|\.\.\.|ký ức|quên|chuông vỡ|ô trống|tịch danh|năm xưa|mơ|bóng người|lãng quên|tro tàn/i.test(s)){
      return {id:'mystic',tag:'◈ Trầm ngâm'};
    }
    if(/\?/.test(s))return {id:'curious',tag:'◇ Nghi vấn'};
    if(/nội tâm|suy nghĩ/i.test(role||''))return {id:'mystic',tag:'◇ Nội tâm'};
    return {id:'calm',tag:''};
  }

  /* --------------------------------------------------------------------------
   * 3. Natural Dialogue Extraction (Zero Narrator Dumps!)
   * ------------------------------------------------------------------------*/
  function splitSentences(text){
    const s=clean(text);
    if(!s)return [];
    // Keep natural character lines intact up to 215 chars so VN dialogue flows smoothly without choppy 2-word breaks.
    if(s.length<=215)return [s];
    // Strip outer balanced quotes only when splitting a very long speech into multiple beats.
    const quoted=/^[“"](.+)[”"]$/u.exec(s);
    const inner=quoted?quoted[1].trim():s;
    // Never split on ellipsis (...) — only split on true sentence endings (!, ?, or single .).
    const matches=inner.match(/(?:[^.!?]|(?:\.{2,}))+(?:(?<!\.)\.(?!\.)|[!?]+|$)/gu)||[inner];
    const cleanParts=matches.map(x=>x.trim()).filter(Boolean);
    const out=[];
    let buf='';
    for(const part of cleanParts){
      if(!buf){buf=part;}
      else if((buf+' '+part).length<=195){buf+=' '+part;}
      else{out.push(buf);buf=part;}
    }
    if(buf)out.push(buf);
    const finalOut=[];
    for(const chunk of out){
      if(chunk.length<=215){finalOut.push(quoted?('“'+chunk+'”'):chunk);continue;}
      let rest=chunk;
      while(rest.length>200){
        let cut=rest.lastIndexOf(' ',195);
        if(cut<70)cut=195;
        finalOut.push(quoted?('“'+rest.slice(0,cut).trim()+'”'):rest.slice(0,cut).trim());
        rest=rest.slice(cut).trim();
      }
      if(rest)finalOut.push(quoted?('“'+rest+'”'):rest);
    }
    return finalOut;
  }

  function pushText(lines,speaker,role,text){
    const s=clean(text);
    if(!s)return;
    const quote=/([\p{L}][\p{L}\s·]{1,24}):\s*[“"]([^”"]+)[”"]/gu;
    const matches=[...s.matchAll(quote)];
    if(matches.length){
      let cursor=0;
      for(const m of matches){
        splitSentences(m[2]).forEach(t=>lines.push({speaker:clean(m[1]),role:'Đối thoại',text:t}));
        cursor=m.index+m[0].length;
      }
      return;
    }
    const targetSpeaker=(!speaker||speaker==='Người dẫn chuyện')?resolveProtagonistName():speaker;
    const targetRole=(!speaker||speaker==='Người dẫn chuyện')?'Nội tâm':(role||'Đối thoại');
    splitSentences(s).forEach(t=>lines.push({speaker:targetSpeaker,role:targetRole,text:t}));
  }

  function isMetaHintText(text,node){
    if(node?.dataset?.vnHint)return true;
    return /^(Hãy tìm dấu |Cuộc gặp mới chỉ mở đầu|Lời kể chưa đủ|Vật chứng đã được kiểm tra|Chỉ khi đã nghe nhân chứng|Cảnh này đã được lưu|Lựa chọn này được ghi|Kết thúc thế giới được khóa|Chọn cách xử lý mảnh|HÀNH TRÌNH KẾT GIAO|ĐỐI THOẠI · HỒI|GẶP GỠ ·|ĐIỀU TRA ·|KẾT GIAO ·|HỒI [IVX0-9]+ ·)/i.test(text);
  }

  function extractLines(nodes,title){
    const structured=[];
    const fallback=[];
    const hints=[];

    for(const node of (nodes||[])){
      if(!node||!node.textContent)continue;
      if(node.dataset?.vnHint){
        hints.push(clean(node.textContent));
        continue;
      }
      const dialogue=node.classList?.contains('v15-dialogue-line')?node:null;
      if(dialogue){
        const speaker=dialogue.querySelector('b')?.textContent||'Nhân vật';
        const role=dialogue.querySelector('small')?.textContent||'Đồng hành';
        const text=dialogue.querySelector('p')?.textContent||'';
        // Skip pseudo-narrator chronicle summaries if actual characters are speaking
        if(/^Biên Niên V16$/i.test(clean(speaker))){
          hints.push(clean(text));
          continue;
        }
        pushText(structured,speaker,role,text);
        continue;
      }
      if(node.classList?.contains('hhl-dialogue')){
        const speaker=node.querySelector('.hhl-dialogue-names strong')?.textContent||'Nhân vật';
        const role=node.querySelector('.hhl-dialogue-names small')?.textContent||'Đối thoại';
        node.querySelectorAll('.hhl-dialogue-lines p').forEach(p=>pushText(structured,speaker,role,p.textContent||''));
        continue;
      }
      const text=clean(node.textContent);
      if(!text)continue;
      if(isMetaHintText(text,node)){
        if(!/^(HÀNH TRÌNH KẾT GIAO|ĐỐI THOẠI · HỒI|GẶP GỠ ·|ĐIỀU TRA ·|KẾT GIAO ·|HỒI [IVX0-9]+ ·)/i.test(text)){
          hints.push(text);
        }
        continue;
      }
      if(node.classList?.contains('sm')&&text.length<95&&text===text.toLocaleUpperCase('vi'))continue;
      pushText(fallback,null,null,text);
    }

    // If this scene already has natural character dialogue, drop redundant narrator exposition dumps!
    const finalLines=structured.length?structured:fallback;
    finalLines._metaHint=hints.join(' · ');
    return finalLines;
  }

  function isMenuOrBoardPanel(title){
    const name=String(title||'').trim();
    return /^(BIÊN NIÊN|DI SẢN BẢY NGƯỜI SÁNG LẬP|KỶ TRẦM · CHẤP DANH SỨ|TUYẾN ẨN · NINH CHIÊU|CỔNG CHƯA CHẤP NHẬN|BẢN ĐỒ KHÁM PHÁ|ĐỘI HÌNH|QUẢN LÝ|MÊ TRẬN KÝ TỰ|ĐẠO ẤN CƠ DUYÊN|BẢNG TƯƠNG KHẮC|LỤC ĐẠO TU VI|ĐẠO NGHIỆP|HỢP LUYỆN|THƯ VIỆN 8 BỘ|TÀNG THƯ|ĐAN HỒI NGUYÊN|HỎA LÔI PHÙ|TỤ LINH TRẬN PHÙ|HOÀN HỒN ĐAN|PHẦN THƯỞNG|CỬA HÀNG|TIỆM|QUẦY|ĐẠO LỆNH|DỒN HỎA LỰC|PHÁ TRẬN|HỒ SƠ ĐẠO PHÁP|HỒ SƠ TU VI|TÚI ĐỒ|HỢP NHẤT|ĐỘT PHÁ|BỘ TRANG BỊ|CHIÊU MỘ|CHỌN )/i.test(name);
  }

  function isStoryPanel(title,nodes){
    const name=String(title||'');
    if(isMenuOrBoardPanel(name))return false;
    if((nodes||[]).some(n=>n?.classList?.contains('v15-dialogue-line')||n?.classList?.contains('hhl-dialogue')))return true;
    try{
      if(typeof V12_ENTRY_DATA!=='undefined' && V12_ENTRY_DATA.some(ch=>ch.some(e=>e.title===name)))return true;
      if(typeof V12_CHAPTERS!=='undefined' && V12_CHAPTERS.some(ch=>ch.name===name))return true;
    }catch(_){}
    return /KHẾ ƯỚC DẪN DANH|XÁC NHẬN KHẾ ƯỚC|Ô TRỐNG|MẢNH THIÊN DANH|CUỘC GẶP ĐẦU|LỜI KỂ CỦA NHÂN CHỨNG|VẬT CHỨNG ĐƯỢC XÁC MINH|LỜI MỜI ĐỒNG HÀNH|BIẾN CỐ|THỬ NGHIỆM Ô TRỐNG|TẦNG LÕI|NGHI THỨC PHẢN DANH|PHẢN DANH THÀNH CÔNG|HỒI [IVX0-9]/i.test(name);
  }

  /* --------------------------------------------------------------------------
   * 4. Visual Novel Stage Rendering, Typewriter, Backlog, Hide UI & Auto-Play
   * ------------------------------------------------------------------------*/
  function removeOverlay(){
    if(typingTimer){clearTimeout(typingTimer);typingTimer=0;}
    clearAutoTimer();
    stopVoice();
    if(active&&active.onKeyDown){
      window.removeEventListener('keydown',active.onKeyDown,true);
    }
    active=null;
    $id('hhl-talk-overlay')?.remove();
  }

  function releaseIfNoModal(){
    if(typeof S==='undefined'||!S)return;
    const panelHidden=$id('panel')?.hidden!==false;
    const noTalk=!$id('hhl-talk-overlay');
    if(panelHidden&&noTalk){
      if(S.v9?.pending&&S.v9.pending.type!=='v12-ending'){
        S.v9.pending=null;
      }
      S.open=false;
      try{if(typeof paint==='function')paint();}catch(_){}
      try{if(typeof syncBattleBag==='function')syncBattleBag();}catch(_){}
    }
  }

  function updateStageSlots(vis,mood){
    if(!active)return;
    const leftSlot=active.root.querySelector('.hhl-vn-slot-left');
    const rightSlot=active.root.querySelector('.hhl-vn-slot-right');
    const stage=active.root.querySelector('.hhl-vn-stage');
    if(!leftSlot||!rightSlot)return;

    const mountPortrait=(slot,info,isActive)=>{
      if(!info||!info.img){
        slot.classList.remove('present','speaking','dimmed','mood-intense','mood-resolve','mood-mystic');
        return;
      }
      const prevName=slot.dataset.char||'';
      slot.style.setProperty('--char-accent',info.color||'#c9a45c');
      slot.style.setProperty('--char-trim',info.trim||'#f5e2b5');
      let img=slot.querySelector('img');
      if(!img){
        img=document.createElement('img');
        img.alt=info.name;
        slot.querySelector('.hhl-vn-figure').appendChild(img);
      }
      if(img.src!==info.img)img.src=info.img;
      img.alt=info.name;
      img.classList.toggle('v21-vn-painted',!!info.isPainted);
      const tag=slot.querySelector('.hhl-vn-char-shadow-label');
      if(tag)tag.textContent=info.name;
      slot.dataset.char=info.name;
      slot.classList.add('present');
      slot.classList.toggle('speaking',!!isActive);
      slot.classList.toggle('dimmed',!isActive);
      slot.classList.remove('enter','mood-intense','mood-resolve','mood-mystic');
      if(prevName!==info.name){
        void slot.offsetWidth;
        slot.classList.add('enter');
      }
      if(isActive&&mood&&['intense','resolve','mystic'].includes(mood.id)){
        void slot.offsetWidth;
        slot.classList.add('mood-'+mood.id);
      }
    };

    if(vis.isProtagonist){
      active.leftChar=vis;
      mountPortrait(leftSlot,active.leftChar,true);
      if(active.rightChar)mountPortrait(rightSlot,active.rightChar,false);
    }else if(active.leftChar&&active.leftChar.name===vis.name){
      active.leftChar=vis;
      mountPortrait(leftSlot,active.leftChar,true);
      if(active.rightChar)mountPortrait(rightSlot,active.rightChar,false);
    }else if(active.rightChar&&active.rightChar.name===vis.name){
      active.rightChar=vis;
      mountPortrait(rightSlot,active.rightChar,true);
      if(active.leftChar)mountPortrait(leftSlot,active.leftChar,false);
    }else if(!active.leftChar){
      active.leftChar=vis;
      mountPortrait(leftSlot,active.leftChar,true);
      if(active.rightChar)mountPortrait(rightSlot,active.rightChar,false);
    }else{
      active.rightChar=vis;
      mountPortrait(rightSlot,active.rightChar,true);
      if(active.leftChar)mountPortrait(leftSlot,active.leftChar,false);
    }

    if(stage){
      stage.classList.remove('fx-intense','fx-resolve','fx-mystic');
      if(mood&&['intense','resolve','mystic'].includes(mood.id)){
        void stage.offsetWidth;
        stage.classList.add('fx-'+mood.id);
      }
    }
  }

  function scheduleAutoAdvance(line,voicePromise){
    clearAutoTimer();
    if(!autoPlay||!active)return;
    const myIdx=active.index;
    const myRun=speechRun;
    const trigger=()=>{
      if(!autoPlay||!active||active.index!==myIdx||typingTimer)return;
      if(active.root.querySelector('.hhl-vn-backlog:not([hidden])'))return;
      if(active.root.classList.contains('ui-hidden'))return;
      if(active.index>=active.lines.length-1){showChoices();return;}
      active.index++;
      renderLine();
    };
    const fallbackMs=Math.min(5200,Math.max(1700,(line?.text?.length||40)*36));
    if(voicePromise&&voiceEnabled&&!(typeof MUTE!=='undefined'&&MUTE)){
      voicePromise.then(spoke=>{
        if(!autoPlay||!active||active.index!==myIdx||myRun!==speechRun)return;
        autoTimer=setTimeout(trigger,spoke?720:fallbackMs);
      }).catch(()=>{
        if(!autoPlay||!active||active.index!==myIdx)return;
        autoTimer=setTimeout(trigger,fallbackMs);
      });
    }else{
      autoTimer=setTimeout(trigger,fallbackMs);
    }
  }

  function finishTypingImmediate(){
    if(!active)return;
    if(typingTimer){clearTimeout(typingTimer);typingTimer=0;}
    const line=active.lines[active.index];
    const textEl=active.root.querySelector('.hhl-talk-text');
    const next=active.root.querySelector('.hhl-talk-next');
    delete textEl.dataset.typing;
    textEl.textContent=line.text;
    const cur=document.createElement('span');
    cur.className='hhl-vn-caret';
    cur.setAttribute('aria-hidden','true');
    cur.textContent=' ▼';
    textEl.appendChild(cur);
    next.textContent=active.index===active.lines.length-1?(active.buttons.length?'Xem lựa chọn ✦':'Tiếp tục ▸'):'Tiếp tục ▸';
    scheduleAutoAdvance(line,active.currentVoicePromise);
  }

  function renderLine(){
    if(!active)return;
    clearAutoTimer();
    const {lines,index,root}=active;
    const line=lines[index];
    if(!line){finishDialogue();return;}

    const vis=resolveSpeakerVisual(line.speaker,line.role);
    const mood=detectMood(line.text,line.role);
    const frame=root.querySelector('.hhl-talk-frame');
    frame.style.setProperty('--talk-accent',vis.color);
    frame.style.setProperty('--talk-trim',vis.trim);
    frame.classList.toggle('is-narrator',!!vis.isThought);

    updateStageSlots(vis,mood);

    const nameplate=root.querySelector('.hhl-vn-nameplate');
    const nameEl=root.querySelector('.hhl-talk-name');
    const roleEl=root.querySelector('.hhl-talk-role');
    const moodEl=root.querySelector('.hhl-vn-mood');
    nameEl.textContent=vis.name;
    roleEl.textContent=vis.role;
    if(moodEl){
      moodEl.textContent=mood.tag||'';
      moodEl.hidden=!mood.tag;
    }
    if(nameplate)nameplate.classList.toggle('narrator',!!vis.isThought);

    root.querySelector('.hhl-talk-count').textContent=(index+1)+' / '+lines.length;
    root.querySelector('.hhl-talk-progress-fill').style.width=((index+1)/lines.length*100)+'%';

    const textEl=root.querySelector('.hhl-talk-text');
    const next=root.querySelector('.hhl-talk-next');
    const choices=root.querySelector('.hhl-talk-choices');
    const choicesWrap=root.querySelector('.hhl-vn-choices-wrap');
    if(choicesWrap)choicesWrap.hidden=true;
    choices.hidden=true;choices.replaceChildren();
    next.hidden=false;next.textContent='Hiện nhanh ▸';

    textEl.dataset.typing='1';
    textEl.textContent='';
    active.currentVoicePromise=voiceEnabled?speakLine(line):null;

    let pos=0;
    const text=line.text;
    const prefSpeed=typeof window.HHL_TEXT_SPEED_MS==='number'?window.HHL_TEXT_SPEED_MS:18;
    if(prefSpeed<=0||document.body.classList.contains('hhl-reduced-motion')){
      if(typingTimer){clearTimeout(typingTimer);typingTimer=0;}
      textEl.textContent=text;
      finishTypingImmediate();
      return;
    }
    const baseDelay=text.length>170?Math.max(4,Math.round(prefSpeed*0.6)):prefSpeed;
    if(typingTimer){clearTimeout(typingTimer);typingTimer=0;}
    const stepType=()=>{
      if(!active){typingTimer=0;return;}
      const stepSize=prefSpeed<=10?3:(text.length>200?3:(text.length>120?2:1));
      pos=Math.min(text.length,pos+stepSize);
      textEl.textContent=text.slice(0,pos);
      if(pos>=text.length){
        typingTimer=0;
        finishTypingImmediate();
        return;
      }
      const ch=text[pos-1];
      let delay=baseDelay;
      if(ch==='…'||ch==='—')delay=Math.round(baseDelay*6);
      else if(ch==='.'||ch==='!'||ch==='?')delay=Math.round(baseDelay*4.5);
      else if(ch===','||ch===';'||ch===':')delay=Math.round(baseDelay*2.5);
      typingTimer=setTimeout(stepType,delay);
    };
    typingTimer=setTimeout(stepType,Math.max(8,baseDelay));
  }

  function finishDialogue(){
    if(!active)return;
    const a=active;
    removeOverlay();
    try{
      if(a.onDone)a.onDone();
      else if(typeof closePanel==='function')closePanel();
    }catch(error){console.error('[HHL Dialogue] Lỗi khi đóng thoại:',error);}
    releaseIfNoModal();
  }

  function showChoices(){
    if(!active)return;
    clearAutoTimer();
    const a=active;
    const choices=a.root.querySelector('.hhl-talk-choices');
    const choicesWrap=a.root.querySelector('.hhl-vn-choices-wrap');
    const hintEl=a.root.querySelector('.hhl-vn-choices-hint');
    const next=a.root.querySelector('.hhl-talk-next');
    const skip=a.root.querySelector('.hhl-talk-skip');
    if(skip)skip.hidden=true;
    next.hidden=true;
    choices.hidden=false;
    if(choicesWrap)choicesWrap.hidden=false;
    if(hintEl){
      hintEl.textContent=a.metaHint||'';
      hintEl.hidden=!a.metaHint;
    }
    choices.replaceChildren();
    if(!a.buttons.length){
      const b=document.createElement('button');
      b.className='hhl-talk-choice hhl-talk-choice-primary';
      b.innerHTML='<span class="hhl-vn-choice-num">✦</span><span class="hhl-vn-choice-label">Tiếp tục hành trình</span>';
      b.onclick=()=>finishDialogue();
      choices.appendChild(b);
      return;
    }
    a.buttons.forEach((choice,i)=>{
      const b=document.createElement('button');
      b.className='hhl-talk-choice'+(i===0?' hhl-talk-choice-primary':'');
      b.style.animationDelay=(i*55)+'ms';
      b.disabled=!!choice.d;
      const num=document.createElement('span');
      num.className='hhl-vn-choice-num';
      num.textContent=String(i+1);
      const lbl=document.createElement('span');
      lbl.className='hhl-vn-choice-label';
      lbl.textContent=choice.l||('Lựa chọn '+(i+1));
      b.append(num,lbl);
      b.onclick=()=>{
        if(b.disabled)return;
        const fn=choice.f;
        removeOverlay();
        try{
          if(typeof fn==='function')fn();
        }catch(error){console.error('[HHL Dialogue] Lỗi khi xử lý lựa chọn:',error);}
        if(typeof S!=='undefined'&&S?.open&&$id('panel')?.hidden&&!$id('hhl-talk-overlay')){
          try{closePanel();}catch(_){}
          releaseIfNoModal();
        }
      };
      choices.appendChild(b);
    });
  }

  function skipToEnd(){
    if(!active)return;
    if(typingTimer){clearTimeout(typingTimer);typingTimer=0;}
    clearAutoTimer();
    stopVoice();
    const lastIdx=active.lines.length-1;
    const lastLine=active.lines[lastIdx];
    active.index=lastIdx;
    const vis=resolveSpeakerVisual(lastLine.speaker,lastLine.role);
    const mood=detectMood(lastLine.text,lastLine.role);
    const frame=active.root.querySelector('.hhl-talk-frame');
    frame.style.setProperty('--talk-accent',vis.color);
    frame.style.setProperty('--talk-trim',vis.trim);
    frame.classList.toggle('is-narrator',!!vis.isThought);
    updateStageSlots(vis,mood);
    active.root.querySelector('.hhl-talk-name').textContent=vis.name;
    active.root.querySelector('.hhl-talk-role').textContent=vis.role;
    active.root.querySelector('.hhl-talk-count').textContent=(lastIdx+1)+' / '+active.lines.length;
    active.root.querySelector('.hhl-talk-progress-fill').style.width='100%';
    const textEl=active.root.querySelector('.hhl-talk-text');
    delete textEl.dataset.typing;
    textEl.textContent=lastLine.text;
    showChoices();
  }

  function advance(){
    if(!active)return;
    if(active.root.classList.contains('ui-hidden')){
      active.root.classList.remove('ui-hidden');
      return;
    }
    if(active.root.querySelector('.hhl-vn-backlog:not([hidden])'))return;
    if(typingTimer){
      finishTypingImmediate();
      return;
    }
    if(active.index>=active.lines.length-1){showChoices();return;}
    active.index++;
    renderLine();
  }

  function openBacklog(){
    if(!active)return;
    clearAutoTimer();
    const drawer=active.root.querySelector('.hhl-vn-backlog');
    const list=active.root.querySelector('.hhl-vn-backlog-list');
    if(!drawer||!list)return;
    list.replaceChildren();
    for(let i=0;i<=active.index;i++){
      const ln=active.lines[i];
      if(!ln)continue;
      const vis=resolveSpeakerVisual(ln.speaker,ln.role);
      const item=document.createElement('div');
      item.className='hhl-vn-log-entry'+(i===active.index?' current':'');
      const head=document.createElement('div');
      head.className='hhl-vn-log-head';
      const who=document.createElement('b');
      who.textContent=vis.name;
      who.style.color=vis.trim;
      const rl=document.createElement('small');
      rl.textContent=vis.role;
      const replay=document.createElement('button');
      replay.type='button';
      replay.className='hhl-vn-log-play';
      replay.textContent='🔊 Nghe lại';
      replay.onclick=e=>{
        e.stopPropagation();
        unlockAudioChannel();
        speakLine(ln,true);
      };
      head.append(who,rl,replay);
      const p=document.createElement('p');
      p.textContent=ln.text;
      item.append(head,p);
      list.appendChild(item);
    }
    drawer.hidden=false;
    list.scrollTop=list.scrollHeight;
  }

  function closeBacklog(){
    if(!active)return;
    const drawer=active.root.querySelector('.hhl-vn-backlog');
    if(drawer)drawer.hidden=true;
  }

  function buildParticlesMarkup(color){
    let html='';
    for(let i=0;i<18;i++){
      const left=(i*19+7)%96+2;
      const delay=((i*0.7)%6).toFixed(1);
      const dur=(6+(i%5)*1.4).toFixed(1);
      const sz=3+(i%4)*2;
      html+='<i class="hhl-vn-mote" style="left:'+left+'%;width:'+sz+'px;height:'+sz+'px;animation-delay:-'+delay+'s;animation-duration:'+dur+'s;background:'+color+'"></i>';
    }
    return html;
  }

  function show(title,lines,buttons,onDone){
    const metaHint=lines?._metaHint||'';
    if(!Array.isArray(lines)||!lines.length)lines=[{speaker:resolveProtagonistName(),role:'Nội tâm',text:String(title||'Ta tiếp tục bước đi.')}];
    try{
      if(window.HHL_HOOKS&&typeof window.HHL_HOOKS.run==='function'){
        window.HHL_HOOKS.run('onDialogueShow',{title,lines});
      }
    }catch(_){}
    removeOverlay();
    if(typeof S!=='undefined'&&S)S.open=true;
    const panel=$id('panel');if(panel)panel.hidden=true;

    const biome=currentBiomeTheme();
    const root=document.createElement('div');
    root.id='hhl-talk-overlay';
    root.className='hhl-talk-overlay';
    root.style.setProperty('--vn-sky',biome.top);
    root.style.setProperty('--vn-mid',biome.mid);
    root.style.setProperty('--vn-low',biome.low);
    root.style.setProperty('--vn-glow',biome.glow);
    root.innerHTML=
      '<div class="hhl-talk-backdrop">'+
        '<div class="hhl-vn-atmosphere"></div>'+
        '<div class="hhl-vn-moon"></div>'+
        '<div class="hhl-vn-motes">'+buildParticlesMarkup(biome.particle)+'</div>'+
      '</div>'+
      '<div class="hhl-vn-header">'+
        '<div class="hhl-vn-scene-pill"><span class="hhl-vn-realm"></span><strong class="hhl-talk-scene"></strong></div>'+
        '<div class="hhl-talk-top-actions">'+
          '<button class="hhl-talk-voice" type="button" aria-pressed="true">🔊 Lồng tiếng: Bật</button>'+
          '<select class="hhl-talk-voice-select" aria-label="Chọn giọng Việt"><option value="auto">Tự chọn thông minh</option></select>'+
          '<button class="hhl-talk-test" type="button">Nghe thử</button>'+
          '<button class="hhl-vn-auto" type="button" aria-pressed="false" title="Tự động chuyển câu (A)">▶ Tự chạy</button>'+
          '<button class="hhl-vn-log-btn" type="button" title="Xem lại hội thoại (L)">📜 Nhật ký</button>'+
          '<button class="hhl-vn-hide-btn" type="button" title="Ẩn khung thoại để ngắm cảnh (H)">👁 Ẩn</button>'+
          '<button class="hhl-talk-skip" type="button" title="Tới thẳng phần lựa chọn (Esc)">⏭ Bỏ qua</button>'+
        '</div>'+
      '</div>'+
      '<div class="hhl-vn-stage">'+
        '<div class="hhl-vn-slot hhl-vn-slot-left"><div class="hhl-vn-aura"></div><div class="hhl-vn-figure"></div><span class="hhl-vn-char-shadow-label"></span></div>'+
        '<div class="hhl-vn-slot hhl-vn-slot-right"><div class="hhl-vn-aura"></div><div class="hhl-vn-figure"></div><span class="hhl-vn-char-shadow-label"></span></div>'+
        '<div class="hhl-vn-choices-wrap" hidden><div class="hhl-vn-choices-title">✦ LỰA CHỌN CỦA NGƯƠI ✦</div><div class="hhl-vn-choices-hint" hidden></div><div class="hhl-talk-choices" hidden></div></div>'+
      '</div>'+
      '<section class="hhl-talk-frame" role="dialog" aria-modal="true" aria-label="Đối thoại Visual Novel">'+
        '<div class="hhl-vn-nameplate"><span class="hhl-vn-name-orn">◆</span><b class="hhl-talk-name"></b><small class="hhl-talk-role"></small><span class="hhl-vn-mood" hidden></span></div>'+
        '<div class="hhl-talk-progress"><i class="hhl-talk-progress-fill"></i></div>'+
        '<div class="hhl-talk-voice-status" role="status" hidden></div>'+
        '<div class="hhl-talk-content">'+
          '<p class="hhl-talk-text" aria-live="polite"></p>'+
          '<div class="hhl-talk-footer">'+
            '<span class="hhl-talk-hint">Chạm / Enter / Space sang câu · A Tự chạy · L Nhật ký · H Ẩn thoại · Esc Bỏ qua</span>'+
            '<div class="hhl-vn-foot-right"><span class="hhl-talk-count"></span><button class="hhl-talk-next" type="button">Tiếp tục ▸</button></div>'+
          '</div>'+
        '</div>'+
      '</section>'+
      '<div class="hhl-vn-unhide-pill">Chạm bất kỳ đâu hoặc nhấn H để hiện lại khung thoại</div>'+
      '<div class="hhl-vn-backlog" hidden role="dialog" aria-label="Nhật ký hội thoại">'+
        '<div class="hhl-vn-backlog-card">'+
          '<div class="hhl-vn-backlog-head"><h3>📜 NHẬT KÝ HỘI THOẠI</h3><button class="hhl-vn-backlog-close" type="button">Đóng (Esc)</button></div>'+
          '<div class="hhl-vn-backlog-list"></div>'+
        '</div>'+
      '</div>';

    document.body.appendChild(root);
    root.querySelector('.hhl-vn-realm').textContent='✦ '+biome.label;
    root.querySelector('.hhl-talk-scene').textContent=String(title||'ĐỐI THOẠI');
    active={root,lines,metaHint,index:0,buttons:buttons||[],onDone,leftChar:null,rightChar:null,currentVoicePromise:null};

    // Pre-seed protagonist silhouette softly if they speak in this scene
    const hasProtag=lines.some(l=>resolveSpeakerVisual(l.speaker,l.role).isProtagonist);
    if(hasProtag){
      active.leftChar=resolveSpeakerVisual(resolveProtagonistName(),'Nhân vật chính');
    }

    const voiceButton=root.querySelector('.hhl-talk-voice');
    const voiceSelect=root.querySelector('.hhl-talk-voice-select');
    const testButton=root.querySelector('.hhl-talk-test');
    const autoButton=root.querySelector('.hhl-vn-auto');
    const logButton=root.querySelector('.hhl-vn-log-btn');
    const hideButton=root.querySelector('.hhl-vn-hide-btn');
    const skipButton=root.querySelector('.hhl-talk-skip');
    const backlogClose=root.querySelector('.hhl-vn-backlog-close');

    syncVoiceButton(root);

    voiceButton.onclick=e=>{
      e.stopPropagation();
      unlockAudioChannel();
      voiceEnabled=!voiceEnabled;
      try{localStorage.setItem('hhl-dialogue-voice',voiceEnabled?'on':'off');}catch(_){}
      if(voiceEnabled&&typeof MUTE!=='undefined'&&MUTE&&typeof setSoundMuted==='function')setSoundMuted(false);
      syncVoiceButton(root);
      if(voiceEnabled&&active)active.currentVoicePromise=speakLine(active.lines[active.index]);
      else stopVoice();
    };
    voiceSelect.onclick=e=>e.stopPropagation();
    voiceSelect.onchange=e=>{
      e.stopPropagation();
      unlockAudioChannel();
      voiceMode=voiceSelect.value||'auto';
      try{localStorage.setItem('hhl-dialogue-voice-mode',voiceMode);}catch(_){}
      syncVoiceButton(root);
      if(active&&voiceEnabled)active.currentVoicePromise=speakLine(active.lines[active.index]);
    };
    testButton.onclick=e=>{
      e.stopPropagation();
      unlockAudioChannel();
      const status=root.querySelector('.hhl-talk-voice-status');
      if(status)status.hidden=false;
      const line=active?.lines?.[active.index]||{speaker:resolveProtagonistName(),role:'Kiểm tra giọng đọc'};
      speakLine({speaker:line.speaker,role:'Kiểm tra giọng Việt',text:'Xin chào. Đây là giọng đọc tiếng Việt trong Hồng Hoang Lộ.'},true);
    };
    autoButton.onclick=e=>{
      e.stopPropagation();
      autoPlay=!autoPlay;
      try{localStorage.setItem('hhl-dialogue-autoplay',autoPlay?'on':'off');}catch(_){}
      syncVoiceButton(root);
      if(autoPlay&&active&&!typingTimer)scheduleAutoAdvance(active.lines[active.index],active.currentVoicePromise);
      else clearAutoTimer();
    };
    logButton.onclick=e=>{e.stopPropagation();openBacklog();};
    backlogClose.onclick=e=>{e.stopPropagation();closeBacklog();};
    root.querySelector('.hhl-vn-backlog').addEventListener('click',e=>{
      if(e.target===e.currentTarget)closeBacklog();
    });
    hideButton.onclick=e=>{
      e.stopPropagation();
      clearAutoTimer();
      root.classList.toggle('ui-hidden');
    };
    skipButton.onclick=e=>{e.stopPropagation();skipToEnd();};
    root.querySelector('.hhl-talk-next').onclick=e=>{e.stopPropagation();advance();};

    // Click anywhere on stage or dialogue frame advances (except buttons/links/selects/backlog)
    root.addEventListener('click',e=>{
      if(root.classList.contains('ui-hidden')){
        root.classList.remove('ui-hidden');
        return;
      }
      if(e.target.closest('button,select,option,input,a,.hhl-vn-backlog,.hhl-vn-header,.hhl-vn-choices-wrap'))return;
      if(active&&!active.root.querySelector('.hhl-talk-choices:not([hidden])'))advance();
    });

    const onKeyDown=e=>{
      if(!active||active.root!==root)return;
      if(document.getElementById('hhl-codex-modal')||document.getElementById('v22-settings-modal')||document.getElementById('v22-error-boundary'))return;
      if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
      const backlogOpen=!!root.querySelector('.hhl-vn-backlog:not([hidden])');
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();
        if(backlogOpen){closeBacklog();return;}
        if(root.classList.contains('ui-hidden')){root.classList.remove('ui-hidden');return;}
        if(active&&active.root.querySelector('.hhl-talk-choices:not([hidden])')){
          if(!active.buttons.length)finishDialogue();
        }else{
          skipToEnd();
        }
        return;
      }
      const k=e.key.toLowerCase();
      if(backlogOpen){
        if(k==='l'){e.preventDefault();e.stopPropagation();closeBacklog();}
        return;
      }
      if(k==='h'){e.preventDefault();e.stopPropagation();root.classList.toggle('ui-hidden');return;}
      if(k==='l'){e.preventDefault();e.stopPropagation();openBacklog();return;}
      if(k==='a'){e.preventDefault();e.stopPropagation();autoButton.click();return;}
      if(root.classList.contains('ui-hidden')){
        if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();root.classList.remove('ui-hidden');}
        return;
      }
      const choicesVisible=!!root.querySelector('.hhl-talk-choices:not([hidden])');
      if(choicesVisible&&/^[1-9]$/.test(k)){
        const btn=root.querySelectorAll('.hhl-talk-choice')[Number(k)-1];
        if(btn&&!btn.disabled){e.preventDefault();e.stopPropagation();btn.click();}
        return;
      }
      if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){
        if(e.target?.closest?.('button,select'))return;
        e.preventDefault();e.stopPropagation();
        if(!choicesVisible)advance();
      }
    };
    active.onKeyDown=onKeyDown;
    window.addEventListener('keydown',onKeyDown,true);

    root.tabIndex=0;
    root.focus({preventScroll:true});
    renderLine();
  }

  window.HHLTalk={
    show,
    quick:(title,speaker,role,text)=>show(title,[{speaker:speaker||resolveProtagonistName(),role:role||'Ghi nhận',text:text}],[]),
    close:finishDialogue,
    forceClear:removeOverlay,
    pruneCache:()=>{for(const k of Object.keys(npcUriCache))delete npcUriCache[k];}
  };

  const baseOpenPanel=openPanel;
  openPanel=function(title,nodes,buttons){
    let nextNodes=nodes,nextButtons=buttons;
    if(S&&typeof window.__hhlEnrichPanel==='function'){
      try{
        const enriched=window.__hhlEnrichPanel(title,nodes,buttons);
        if(enriched){nextNodes=enriched.nodes;nextButtons=enriched.buttons;}
      }catch(err){console.warn('[HHL Dialogue] Enrich failed:',err);}
    }
    if(S&&isStoryPanel(title,nextNodes)){
      const lines=extractLines(nextNodes,title);
      if(lines.length){show(title,lines,nextButtons||[]);return;}
    }
    removeOverlay();
    return baseOpenPanel(title,nextNodes,nextButtons);
  };

  /* --------------------------------------------------------------------------
   * 5. Xianxia Visual Novel Stylesheet
   * ------------------------------------------------------------------------*/
  const css=document.createElement('style');
  css.id='hhl-dialogue-ui-style';
  css.textContent=[
    '.hhl-talk-overlay{position:fixed;inset:0;z-index:2147482500;display:flex;flex-direction:column;justify-content:space-between;padding:max(10px,env(safe-area-inset-top)) 16px max(14px,env(safe-area-inset-bottom));box-sizing:border-box;color:#f8ecd1;overflow:hidden;outline:none;user-select:none}',
    '.hhl-talk-backdrop{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 50% 24%,color-mix(in srgb,var(--vn-glow,#84d498) 20%,var(--vn-mid,#173328)),var(--vn-sky,#0b1c17) 58%,rgba(5,7,11,.94) 100%);backdrop-filter:blur(5px)}',
    '.hhl-vn-atmosphere{position:absolute;inset:0;background:radial-gradient(ellipse at 20% 70%,color-mix(in srgb,var(--vn-glow,#84d498) 14%,transparent),transparent 55%),radial-gradient(ellipse at 82% 62%,color-mix(in srgb,var(--vn-glow,#84d498) 12%,transparent),transparent 52%),linear-gradient(180deg,rgba(4,6,10,.55),transparent 26%,transparent 65%,rgba(3,5,8,.88))}',
    '.hhl-vn-moon{position:absolute;top:7%;right:14%;width:clamp(84px,13vw,150px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,246,218,.26),color-mix(in srgb,var(--vn-glow,#84d498) 16%,transparent) 56%,transparent 74%);filter:blur(1px);pointer-events:none}',
    '.hhl-vn-motes{position:absolute;inset:0;pointer-events:none;overflow:hidden}',
    '.hhl-vn-mote{position:absolute;bottom:-12px;border-radius:50%;opacity:0;filter:blur(.3px);animation:hhlVnFloat 8s linear infinite}',
    '@keyframes hhlVnFloat{0%{transform:translateY(0) translateX(0) scale(.6);opacity:0}18%{opacity:.58}75%{opacity:.4}100%{transform:translateY(-88vh) translateX(26px) scale(1.1);opacity:0}}',

    /* Top VN Bar */
    '.hhl-vn-header{position:relative;z-index:6;width:min(1160px,100%);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;transition:opacity .25s,transform .25s}',
    '.hhl-vn-scene-pill{display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;border:1px solid rgba(218,184,116,.45);background:linear-gradient(90deg,rgba(14,19,22,.84),rgba(24,20,14,.74));backdrop-filter:blur(6px);box-shadow:0 6px 20px rgba(0,0,0,.4)}',
    '.hhl-vn-realm{font:700 9.5px/1 system-ui;letter-spacing:.11em;color:var(--vn-glow,#9bdcb2);text-transform:uppercase;white-space:nowrap}',
    '.hhl-talk-scene{font:800 10.5px/1.2 Georgia,serif;letter-spacing:.07em;color:#f4dfa9;text-transform:uppercase}',
    '.hhl-talk-top-actions{display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end}',
    '.hhl-talk-voice,.hhl-talk-test,.hhl-talk-skip,.hhl-vn-auto,.hhl-vn-log-btn,.hhl-vn-hide-btn{border:1px solid rgba(154,184,170,.42);border-radius:8px;background:rgba(14,24,24,.82);color:#d7f3e6;padding:6px 8px;font:700 10.5px/1.2 system-ui;cursor:pointer;backdrop-filter:blur(6px);transition:.16s}',
    '.hhl-talk-voice:hover,.hhl-talk-test:hover,.hhl-talk-skip:hover,.hhl-vn-auto:hover,.hhl-vn-log-btn:hover,.hhl-vn-hide-btn:hover{border-color:#e5c377;color:#fff4d4;background:rgba(36,30,19,.92)}',
    '.hhl-talk-voice[aria-pressed="false"]{border-color:rgba(130,120,104,.45);background:rgba(28,24,20,.78);color:#b9ae98}',
    '.hhl-vn-auto.on{border-color:#7be8b3;background:linear-gradient(180deg,#1a4d39,#0f2d21);color:#d8ffec;box-shadow:0 0 12px rgba(102,226,166,.35)}',
    '.hhl-talk-voice-select{max-width:176px;border:1px solid rgba(154,184,170,.42);border-radius:8px;background:rgba(13,21,21,.88);color:#d7f3e6;padding:5px 7px;font:600 10.5px system-ui}',
    '.hhl-talk-test{border-color:rgba(196,158,92,.55);background:rgba(44,33,19,.84);color:#f7e2b2}',
    '.hhl-talk-skip{border-color:rgba(196,158,92,.48);background:rgba(34,27,18,.84);color:#efd9aa}',

    /* Character Standee Stage */
    '.hhl-vn-stage{position:relative;z-index:3;flex:1 1 auto;width:min(1040px,100%);margin:0 auto;display:flex;align-items:flex-end;justify-content:space-between;pointer-events:none;min-height:140px;overflow:visible}',
    '.hhl-vn-slot{position:relative;width:44%;max-width:340px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;opacity:0;transform:translateY(22px) scale(.94);transition:opacity .34s ease,transform .36s cubic-bezier(.2,.85,.3,1),filter .32s ease}',
    '.hhl-vn-slot.present{opacity:1}',
    '.hhl-vn-slot.speaking{transform:translateY(10px) scale(1.04);filter:brightness(1.06) drop-shadow(0 10px 26px rgba(0,0,0,.78)) drop-shadow(0 0 22px color-mix(in srgb,var(--char-accent,#c9a45c) 45%,transparent));z-index:4}',
    '.hhl-vn-slot.dimmed{opacity:.58;transform:translateY(18px) scale(.92);filter:brightness(.55) saturate(.72) drop-shadow(0 8px 18px rgba(0,0,0,.7));z-index:2}',
    '.hhl-vn-slot.enter{animation:hhlVnEnter .42s cubic-bezier(.18,.9,.3,1) both}',
    '.hhl-vn-slot.mood-intense{animation:hhlVnJolt .38s ease both}',
    '.hhl-vn-slot.mood-resolve .hhl-vn-aura{opacity:.9;transform:scale(1.18)}',
    '.hhl-vn-slot.mood-mystic{animation:hhlVnBreath 3.6s ease-in-out infinite}',
    '.hhl-vn-aura{position:absolute;bottom:14%;width:clamp(150px,22vw,240px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--char-accent,#c9a45c) 38%,transparent),transparent 68%);opacity:.55;transition:opacity .35s,transform .35s;pointer-events:none}',
    '.hhl-vn-figure{position:relative;display:flex;align-items:flex-end;justify-content:center;animation:hhlVnBreath 4.2s ease-in-out infinite}',
    '.hhl-vn-figure img{height:clamp(195px,39vh,355px);width:auto;max-width:100%;object-fit:contain;object-position:center bottom;display:block}',
    '.hhl-vn-slot-left .hhl-vn-figure img{transform:scaleX(1)}',
    '.hhl-vn-char-shadow-label{display:none}',
    '.hhl-vn-stage.fx-intense{animation:hhlVnStageShake .34s ease}',
    '@keyframes hhlVnEnter{from{opacity:0;transform:translateY(28px) scale(.9)}to{opacity:1;transform:translateY(10px) scale(1.04)}}',
    '@keyframes hhlVnBreath{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
    '@keyframes hhlVnJolt{0%,100%{transform:translateY(10px) scale(1.04)}25%{transform:translateY(4px) translateX(-7px) scale(1.06)}55%{transform:translateY(10px) translateX(6px) scale(1.05)}80%{transform:translateY(8px) translateX(-3px) scale(1.04)}}',
    '@keyframes hhlVnStageShake{0%,100%{transform:translate(0,0)}20%{transform:translate(-5px,2px)}45%{transform:translate(5px,-2px)}70%{transform:translate(-3px,1px)}}',

    /* Floating VN Choice Banners (Center Stage) */
    '.hhl-vn-choices-wrap{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;pointer-events:auto;background:radial-gradient(ellipse at center,rgba(6,10,14,.66),transparent 78%)}',
    '.hhl-vn-choices-wrap[hidden]{display:none!important}',
    '.hhl-vn-choices-title{font:800 11px/1 Georgia,serif;letter-spacing:.22em;color:#f3d896;text-shadow:0 2px 10px #000;margin-bottom:2px}',
    '.hhl-vn-choices-hint{max-width:600px;text-align:center;padding:5px 12px;border-radius:8px;background:rgba(18,22,26,.82);border:1px solid rgba(214,178,104,.35);color:#d8c8a2;font:600 11.5px/1.45 system-ui}',
    '.hhl-vn-choices-hint[hidden]{display:none!important}',
    '.hhl-talk-choices{display:flex;flex-direction:column;gap:9px;width:min(620px,100%);max-height:54vh;overflow:auto;padding:2px}',
    '.hhl-talk-choices[hidden]{display:none!important}',
    '.hhl-talk-choice{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 16px;min-height:46px;border-radius:11px;border:1px solid rgba(154,198,184,.58);background:linear-gradient(90deg,rgba(16,32,33,.94),rgba(20,25,30,.92) 72%,rgba(34,27,18,.92));color:#edf8f2;font:700 14px/1.38 Georgia,serif;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.55),inset 0 1px rgba(255,255,255,.12);transition:transform .16s,border-color .16s,box-shadow .16s,background .16s;animation:hhlChoiceIn .26s ease both}',
    '.hhl-talk-choice-primary{border-color:rgba(229,190,111,.85);background:linear-gradient(90deg,rgba(78,56,28,.95),rgba(48,34,18,.94) 68%,rgba(26,20,14,.94));color:#fff4d4}',
    '.hhl-talk-choice:hover:not(:disabled){transform:translateX(5px) scale(1.01);border-color:#ffe08f;box-shadow:0 12px 30px rgba(0,0,0,.65),0 0 18px rgba(235,193,104,.35);filter:brightness(1.08)}',
    '.hhl-talk-choice:disabled{opacity:.42;cursor:not-allowed}',
    '.hhl-vn-choice-num{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font:800 11px system-ui;border:1px solid rgba(236,202,130,.68);background:rgba(12,15,18,.68);color:#ffe4a0}',
    '.hhl-vn-choice-label{flex:1 1 auto}',
    '@keyframes hhlChoiceIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',

    /* Classic VN Dialogue Frame + Floating Nameplate */
    '.hhl-talk-frame{position:relative;z-index:7;width:min(1040px,100%);margin:0 auto;border:1px solid color-mix(in srgb,var(--talk-accent,#d5b473) 68%,rgba(213,180,115,.55));border-radius:16px;background:linear-gradient(180deg,rgba(14,19,24,.92),rgba(11,14,19,.96) 55%,rgba(19,15,12,.97));backdrop-filter:blur(10px);box-shadow:0 22px 64px rgba(0,0,0,.78),0 0 0 1px rgba(255,243,205,.08) inset;overflow:visible;animation:hhlTalkRise .28s ease-out;transition:opacity .25s,transform .25s}',
    '.hhl-talk-frame.is-narrator{border-color:rgba(213,180,115,.52);background:linear-gradient(180deg,rgba(18,16,14,.92),rgba(12,11,10,.96))}',
    '.hhl-vn-nameplate{position:absolute;top:-20px;left:22px;display:inline-flex;align-items:baseline;gap:9px;padding:6px 18px 6px 14px;border-radius:10px 16px 10px 4px;border:1px solid color-mix(in srgb,var(--talk-accent,#d5b473) 82%,#f0d494);background:linear-gradient(135deg,color-mix(in srgb,var(--talk-accent,#b99a62) 28%,#182022),#111518 78%);box-shadow:0 8px 22px rgba(0,0,0,.62),0 0 14px color-mix(in srgb,var(--talk-accent,#b99a62) 28%,transparent);max-width:calc(100% - 44px)}',
    '.hhl-vn-nameplate.narrator{border-color:rgba(210,180,120,.55);background:linear-gradient(135deg,#241d14,#14110d)}',
    '.hhl-vn-name-orn{color:var(--talk-trim,#f2d69c);font-size:11px;text-shadow:0 0 8px var(--talk-accent,#d5b473)}',
    '.hhl-talk-name{font-family:Georgia,serif;font-size:18px;letter-spacing:.03em;color:#fff0ca;text-shadow:0 2px 8px rgba(0,0,0,.75)}',
    '.hhl-talk-role{font:600 10.5px/1.2 system-ui;color:#a8cfc2;letter-spacing:.06em}',
    '.hhl-vn-mood{font:700 10px/1.1 system-ui;padding:2px 7px;border-radius:99px;background:rgba(255,232,175,.12);border:1px solid rgba(235,199,124,.38);color:#ffe4a6;white-space:nowrap}',
    '.hhl-talk-progress{height:2px;background:rgba(255,255,255,.08);border-radius:16px 16px 0 0;overflow:hidden}',
    '.hhl-talk-progress-fill{display:block;height:100%;background:linear-gradient(90deg,var(--talk-accent,#7eb6aa),#f0cf88);transition:width .24s ease}',
    '.hhl-talk-voice-status{padding:6px 22px 0;text-align:right;color:#9fc6b8;font:600 10.5px/1.3 system-ui}',
    '.hhl-talk-voice-status[hidden]{display:none!important}',
    '.hhl-talk-content{padding:20px 24px 16px;display:flex;flex-direction:column;min-height:132px}',
    '.hhl-talk-text{margin:4px 0 14px;min-height:66px;color:#f7f0e2;font-family:Georgia,"Palatino Linotype",serif;font-size:clamp(16px,1.8vw,19px);line-height:1.78;letter-spacing:.012em;text-shadow:0 1px 4px rgba(0,0,0,.65);white-space:normal;text-wrap:pretty}',
    '.hhl-talk-frame.is-narrator .hhl-talk-text{font-style:italic;color:#eee3cc}',
    '.hhl-vn-caret{display:inline-block;color:#f2ce7e;font-size:.82em;font-style:normal;animation:hhlVnCaret .95s ease-in-out infinite}',
    '@keyframes hhlVnCaret{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:.22;transform:translateY(2px)}}',
    '.hhl-talk-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;border-top:1px solid rgba(212,183,124,.16);padding-top:10px}',
    '.hhl-talk-hint{font:500 10.5px/1.35 system-ui;color:#8fa0a2}',
    '.hhl-vn-foot-right{display:flex;align-items:center;gap:12px;flex:none}',
    '.hhl-talk-count{font:700 11px/1 system-ui;font-variant-numeric:tabular-nums;color:#a5b4b2;letter-spacing:.08em}',
    '.hhl-talk-next{border:1px solid #d4ae64;border-radius:9px;background:linear-gradient(180deg,#8a6939,#523c20);color:#fff4d6;padding:9px 20px;min-height:38px;font:800 13px/1.2 system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45),inset 0 1px rgba(255,255,255,.22);transition:.15s}',
    '.hhl-talk-next:hover{filter:brightness(1.14);transform:translateY(-1px)}',

    /* Hide UI Mode */
    '.hhl-talk-overlay.ui-hidden .hhl-vn-header,.hhl-talk-overlay.ui-hidden .hhl-talk-frame,.hhl-talk-overlay.ui-hidden .hhl-vn-choices-wrap{opacity:0;pointer-events:none;transform:translateY(14px)}',
    '.hhl-vn-unhide-pill{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:9;padding:7px 16px;border-radius:999px;background:rgba(12,16,20,.78);border:1px solid rgba(226,192,120,.45);color:#f2dfb6;font:600 11px system-ui;opacity:0;pointer-events:none;transition:opacity .25s}',
    '.hhl-talk-overlay.ui-hidden .hhl-vn-unhide-pill{opacity:1}',

    /* Backlog Drawer */
    '.hhl-vn-backlog{position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,8,12,.76);backdrop-filter:blur(6px)}',
    '.hhl-vn-backlog[hidden]{display:none!important}',
    '.hhl-vn-backlog-card{width:min(760px,100%);max-height:82vh;display:flex;flex-direction:column;border-radius:15px;border:1px solid rgba(220,185,116,.68);background:linear-gradient(180deg,#151c20,#0e1216);box-shadow:0 24px 70px #000c;overflow:hidden}',
    '.hhl-vn-backlog-head{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-bottom:1px solid rgba(220,185,116,.24);background:rgba(24,20,14,.8)}',
    '.hhl-vn-backlog-head h3{margin:0;font:800 14px Georgia,serif;letter-spacing:.1em;color:#f5dda6}',
    '.hhl-vn-backlog-close{border:1px solid #b99453;border-radius:7px;background:#3a2b18;color:#fff0cc;padding:6px 12px;font:700 11px system-ui;cursor:pointer}',
    '.hhl-vn-backlog-list{overflow:auto;padding:14px 18px;display:flex;flex-direction:column;gap:10px}',
    '.hhl-vn-log-entry{padding:10px 13px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03)}',
    '.hhl-vn-log-entry.current{border-color:rgba(229,192,115,.5);background:rgba(229,192,115,.08)}',
    '.hhl-vn-log-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px}',
    '.hhl-vn-log-head b{font:700 14px Georgia,serif}',
    '.hhl-vn-log-head small{font:600 10.5px system-ui;color:#93b6aa}',
    '.hhl-vn-log-play{margin-left:auto;border:1px solid rgba(145,186,170,.45);border-radius:6px;background:rgba(20,36,34,.85);color:#cbf0df;padding:3px 8px;font:700 10px system-ui;cursor:pointer}',
    '.hhl-vn-log-entry p{margin:0;color:#efe7d6;font:14px/1.6 Georgia,serif}',

    '@keyframes hhlTalkRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}',
    '@media(max-width:700px){.hhl-talk-overlay{padding:8px 8px max(10px,env(safe-area-inset-bottom))}.hhl-vn-scene-pill{padding:4px 10px;gap:6px}.hhl-vn-realm{display:none}.hhl-talk-scene{font-size:10px}.hhl-talk-top-actions{gap:4px}.hhl-talk-voice,.hhl-talk-test,.hhl-talk-skip,.hhl-vn-auto,.hhl-vn-log-btn,.hhl-vn-hide-btn{padding:5px 7px;font-size:9.5px}.hhl-talk-voice-select{max-width:136px;font-size:9.5px;padding:4px}.hhl-vn-figure img{height:clamp(135px,28vh,220px)}.hhl-vn-nameplate{top:-18px;left:12px;padding:4px 12px}.hhl-talk-name{font-size:15px}.hhl-talk-voice-status{padding:20px 14px 0;text-align:left;font-size:9.5px}.hhl-talk-content{padding:12px 14px 12px;min-height:106px}.hhl-talk-text{font-size:15px;line-height:1.62;min-height:54px;margin:2px 0 10px}.hhl-talk-hint{display:none}.hhl-talk-choice{padding:10px 12px;font-size:13px}}',
    '@media(prefers-reduced-motion:reduce){.hhl-talk-frame,.hhl-vn-mote,.hhl-vn-figure,.hhl-vn-slot,.hhl-talk-choice{animation:none!important}.hhl-talk-progress-fill{transition:none}}'
  ].join('\n');
  document.head.appendChild(css);
})();
;

/* === MERGED MODULE: codex.js === */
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
;

/* === MERGED MODULE: story-rules.js === */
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
