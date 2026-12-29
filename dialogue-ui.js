/* HHL Dialogue UI — visual-novel style story and pickup conversations. */
(()=>{
  'use strict';
  if(window.__HHL_DIALOGUE_UI__)return;
  window.__HHL_DIALOGUE_UI__=true;

  const $id=id=>document.getElementById(id);
  let active=null,typingTimer=0;
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();

  const speechSupported=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
  let voiceEnabled=true,voiceMode='auto',speechRun=0;
  let activeUtterance=null,speakDelayTimer=0,resumeKeepAlive=0,activeAudio=null,audioUnlocked=false;
  try{
    const saved=localStorage.getItem('hhl-dialogue-voice');
    if(saved!==null)voiceEnabled=saved==='on';
    voiceMode=localStorage.getItem('hhl-dialogue-voice-mode')||'auto';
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

  function chooseVietnameseVoice(line,voices){
    if(!voices.length||voiceMode==='online')return null;
    if(voiceMode==='male')return namedVoice(voices,'NamMinh|Nam')||voices[0];
    if(voiceMode==='female')return namedVoice(voices,'HoaiMy|Linh|An')||voices[0];
    if(voiceMode.startsWith('voice:')){
      const key=voiceMode.slice(6);
      return voices.find(v=>(v.voiceURI||v.name)===key)||voices[0];
    }
    const female=['Liễu Nguyệt','Diệm Linh','Tạ Vân Chi','Tịch Lam','Ninh Chiêu'].includes(clean(line?.speaker));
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

  function stopVoice(){
    speechRun++;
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
    const name=clean(speaker);
    if(name==='Thạch Cương')return .92;
    if(name==='Hàn Phong')return .96;
    if(name==='Diệm Linh')return 1.04;
    if(name==='Người dẫn chuyện'||/dẫn chuyện|nhân chứng|hồi âm|bản ghi/i.test(role||''))return .96;
    return 1.0;
  }

  function speakerPitch(speaker){
    const name=clean(speaker);
    if(name==='Thạch Cương')return .86;
    if(name==='Hàn Phong')return .95;
    if(name==='Diệm Linh')return 1.08;
    if(name==='Liễu Nguyệt'||name==='Tạ Vân Chi')return 1.04;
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
      audio.volume=.96;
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
            setVoiceStatus('Chạm vào hộp thoại hoặc bấm "Nghe thử" để trình duyệt mở tiếng lồng tiếng.');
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
      // Fast wait (450ms) so Windows Chrome switches to Online Vietnamese voice immediately without lag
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
    if(!button)return;
    const voices=vietnameseVoices();
    button.disabled=false;
    button.textContent=voiceEnabled?'🔊 Lồng tiếng: Bật':'🔇 Lồng tiếng: Tắt';
    button.setAttribute('aria-pressed',String(voiceEnabled));
    button.title='Tự ưu tiên giọng tiếng Việt vi-VN trên máy; tự chuyển sang giọng Việt trực tuyến trên Chrome.';
    if(select){
      const current=voiceMode;
      const options=[
        ['auto','Tự chọn thông minh'],
        ['online','Giọng Việt trực tuyến (Chrome)']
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
      utterance.volume=.96;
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
      // Short 55ms delay avoids Chromium's cancel()+speak() silent-drop bug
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
    if(!isTest&&(!voiceEnabled||(typeof MUTE!=='undefined'&&MUTE)))return;
    if(!line||!line.text)return;
    try{
      // Tier 1: Native vi-VN voice (Edge NamMinh/HoaiMy, Android/macOS/Windows vi-VN)
      const voice=await waitForVietnameseVoice(line,token);
      if(token!==speechRun||(!isTest&&(!active||active.lines[active.index]!==line)))return;
      if(voice){
        try{
          await speakNativeVoice(voice,line,token);
          return;
        }catch(nativeErr){
          console.warn('[HHL Dialogue] Giọng hệ thống lỗi, chuyển sang giọng Việt trực tuyến:',nativeErr);
        }
      }
      if(token!==speechRun||(!isTest&&(!active||active.lines[active.index]!==line)))return;
      // Tier 2: Real Vietnamese online MP3 TTS (works on Windows Google Chrome!)
      const okOnline=await speakOnlineVietnamese(line,token);
      if(okOnline||token!==speechRun)return;
      // Tier 3: Offline character chime fallback so it never silently breaks
      playOfflineVoiceChime(line,token);
      setVoiceStatus('Đang ngoại tuyến hoặc trình duyệt chặn phát tự động · bấm "Nghe thử" để kiểm tra.');
    }catch(error){
      console.warn('[HHL Dialogue] Lỗi phát giọng tiếng Việt:',error);
      playOfflineVoiceChime(line,token);
      setVoiceStatus('Không phát được giọng trực tuyến lúc này · bấm "Nghe thử" hoặc đổi giọng.');
    }
  }

  if(speechSupported){
    try{speechSynthesis.addEventListener('voiceschanged',()=>{
      const root=document.getElementById('hhl-talk-overlay');
      if(root)syncVoiceButton(root);
    });}catch(_){}
  }

  function splitSentences(text){
    const s=clean(text);
    if(!s)return [];
    const parts=s.split(/(?<=[.!?])\s+/u).map(x=>x.trim()).filter(Boolean);
    const out=[];
    for(const part of (parts.length?parts:[s])){
      if(part.length<=150){out.push(part);continue;}
      let rest=part;
      while(rest.length>150){
        let cut=rest.lastIndexOf(' ',150);
        if(cut<65)cut=150;
        out.push(rest.slice(0,cut).trim());
        rest=rest.slice(cut).trim();
      }
      if(rest)out.push(rest);
    }
    return out;
  }

  function pushText(lines,speaker,role,text){
    const s=clean(text);
    if(!s)return;
    const quote=/([\p{L}][\p{L}\s·]{1,24}):\s*[“"]([^”"]+)[”"]/gu;
    const matches=[...s.matchAll(quote)];
    if(matches.length){
      let cursor=0;
      for(const m of matches){
        const before=s.slice(cursor,m.index).replace(/[;,\s]+$/,'').trim();
        if(before)splitSentences(before).forEach(t=>lines.push({speaker:'Người dẫn chuyện',role:'Dẫn chuyện',text:t}));
        splitSentences(m[2]).forEach(t=>lines.push({speaker:clean(m[1]),role:'Đối thoại',text:t}));
        cursor=m.index+m[0].length;
      }
      const tail=s.slice(cursor).trim();
      if(tail)splitSentences(tail).forEach(t=>lines.push({speaker:'Người dẫn chuyện',role:'Dẫn chuyện',text:t}));
      return;
    }
    splitSentences(s).forEach(t=>lines.push({speaker:speaker||'Người dẫn chuyện',role:role||'Dẫn chuyện',text:t}));
  }

  function extractLines(nodes,title){
    const lines=[];
    for(const node of (nodes||[])){
      if(!node||!node.textContent)continue;
      const dialogue=node.classList?.contains('v15-dialogue-line')?node:null;
      if(dialogue){
        const speaker=dialogue.querySelector('b')?.textContent||'Nhân vật';
        const role=dialogue.querySelector('small')?.textContent||'Đồng hành';
        const text=dialogue.querySelector('p')?.textContent||'';
        pushText(lines,speaker,role,text);
        continue;
      }
      if(node.classList?.contains('hhl-dialogue')){
        const speaker=node.querySelector('.hhl-dialogue-names strong')?.textContent||'Nhân vật';
        const role=node.querySelector('.hhl-dialogue-names small')?.textContent||'Đối thoại';
        node.querySelectorAll('.hhl-dialogue-lines p').forEach(p=>pushText(lines,speaker,role,p.textContent||''));
        continue;
      }
      const text=clean(node.textContent);
      if(!text)continue;
      if(node.classList?.contains('sm') && text.length<90 && text===text.toLocaleUpperCase('vi'))continue;
      pushText(lines,'Người dẫn chuyện','Dẫn chuyện',text);
    }
    return lines;
  }

  function isMenuOrBoardPanel(title){
    const name=String(title||'').trim();
    return /^(BIÊN NIÊN|DI SẢN BẢY NGƯỜI SÁNG LẬP|KỶ TRẦM · CHẤP DANH SỨ|TUYẾN ẨN · NINH CHIÊU|CỔNG CHƯA CHẤP NHẬN|BẢN ĐỒ KHÁM PHÁ|ĐỘI HÌNH|QUẢN LÝ|MÊ TRẬN KÝ TỰ|ĐẠO ẤN CƠ DUYÊN|BẢNG TƯƠNG KHẮC|LỤC ĐẠO TU VI|ĐẠO NGHIỆP|HỢP LUYỆN|THƯ VIỆN 8 BỘ|TÀNG THƯ|ĐAN HỒI NGUYÊN|HỎA LÔI PHÙ|TỤ LINH TRẬN PHÙ|HOÀN HỒN ĐAN|PHẦN THƯỞNG|CỬA HÀNG|TIỆM|QUẦY|ĐẠO LỆNH|DỒN HỎA LỰC|PHÁ TRẬN|HỒ SƠ TU VI|TÚI ĐỒ|HỢP NHẤT|ĐỘT PHÁ|BỘ TRANG BỊ|CHIÊU MỘ|CHỌN )/i.test(name);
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

  function speakerStyle(speaker){
    let hero=null;
    try{hero=typeof HEROES!=='undefined'?HEROES.find(h=>h.n===speaker):null;}catch(_){}
    const color=hero?.robe||'#b99a62';
    const trim=hero?.trim||'#d9bd82';
    const short=speaker==='Người dẫn chuyện'?'✧':Array.from(speaker||'').filter(c=>/\p{L}/u.test(c)).slice(0,2).join('');
    return {color,trim,short:short||'✧'};
  }

  function removeOverlay(){
    if(typingTimer){clearInterval(typingTimer);typingTimer=0;}
    stopVoice();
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

  function renderLine(){
    if(!active)return;
    const {lines,index,root}=active;
    const line=lines[index];
    if(!line){finishDialogue();return;}
    const style=speakerStyle(line.speaker);
    const portrait=root.querySelector('.hhl-talk-portrait');
    portrait.style.setProperty('--talk-accent',style.color);
    portrait.style.setProperty('--talk-trim',style.trim);
    portrait.querySelector('.hhl-talk-glyph').textContent=style.short;
    const name=root.querySelector('.hhl-talk-name');
    const role=root.querySelector('.hhl-talk-role');
    name.textContent=line.speaker;
    role.textContent=line.role;
    root.querySelector('.hhl-talk-count').textContent=(index+1)+' / '+lines.length;
    root.querySelector('.hhl-talk-progress-fill').style.width=((index+1)/lines.length*100)+'%';
    const textEl=root.querySelector('.hhl-talk-text');
    const next=root.querySelector('.hhl-talk-next');
    const choices=root.querySelector('.hhl-talk-choices');
    choices.hidden=true;choices.replaceChildren();
    next.hidden=false;next.textContent='Đang hiện lời thoại…';
    textEl.dataset.typing='1';
    textEl.textContent='';
    if(voiceEnabled)speakLine(line);
    let pos=0;
    const text=line.text;
    const speed=text.length>180?8:13;
    if(typingTimer)clearInterval(typingTimer);
    typingTimer=setInterval(()=>{
      if(!active){clearInterval(typingTimer);typingTimer=0;return;}
      pos=Math.min(text.length,pos+Math.max(1,Math.ceil(text.length/95)));
      textEl.textContent=text.slice(0,pos);
      if(pos>=text.length){
        clearInterval(typingTimer);typingTimer=0;
        delete textEl.dataset.typing;
        next.textContent=index===lines.length-1?(active.buttons.length?'Xem lựa chọn':'Tiếp tục'):'Tiếp tục';
      }
    },speed);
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
    const a=active,choices=a.root.querySelector('.hhl-talk-choices');
    const next=a.root.querySelector('.hhl-talk-next');
    const skip=a.root.querySelector('.hhl-talk-skip');
    if(skip)skip.hidden=true;
    next.hidden=true;choices.hidden=false;choices.replaceChildren();
    if(!a.buttons.length){
      const b=document.createElement('button');b.className='hhl-talk-choice hhl-talk-choice-primary';b.textContent='Tiếp tục hành trình';
      b.onclick=()=>finishDialogue();choices.appendChild(b);return;
    }
    a.buttons.forEach((choice,i)=>{
      const b=document.createElement('button');
      b.className='hhl-talk-choice'+(i===0?' hhl-talk-choice-primary':'');
      b.textContent=choice.l||('Lựa chọn '+(i+1));
      b.disabled=!!choice.d;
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
    if(typingTimer){clearInterval(typingTimer);typingTimer=0;}
    stopVoice();
    const lastIdx=active.lines.length-1;
    const lastLine=active.lines[lastIdx];
    active.index=lastIdx;
    const style=speakerStyle(lastLine.speaker);
    const portrait=active.root.querySelector('.hhl-talk-portrait');
    portrait.style.setProperty('--talk-accent',style.color);
    portrait.style.setProperty('--talk-trim',style.trim);
    portrait.querySelector('.hhl-talk-glyph').textContent=style.short;
    active.root.querySelector('.hhl-talk-name').textContent=lastLine.speaker;
    active.root.querySelector('.hhl-talk-role').textContent=lastLine.role;
    active.root.querySelector('.hhl-talk-count').textContent=(lastIdx+1)+' / '+active.lines.length;
    active.root.querySelector('.hhl-talk-progress-fill').style.width='100%';
    const textEl=active.root.querySelector('.hhl-talk-text');
    delete textEl.dataset.typing;
    textEl.textContent=lastLine.text;
    showChoices();
  }

  function advance(){
    if(!active)return;
    if(typingTimer){
      clearInterval(typingTimer);typingTimer=0;
      const textEl=active.root.querySelector('.hhl-talk-text');
      delete textEl.dataset.typing;
      textEl.textContent=active.lines[active.index].text;
      active.root.querySelector('.hhl-talk-next').textContent=active.index===active.lines.length-1?(active.buttons.length?'Xem lựa chọn':'Tiếp tục'):'Tiếp tục';
      return;
    }
    if(active.index>=active.lines.length-1){showChoices();return;}
    active.index++;renderLine();
  }

  function show(title,lines,buttons,onDone){
    if(!Array.isArray(lines)||!lines.length)lines=[{speaker:'Người dẫn chuyện',role:'Dẫn chuyện',text:String(title||'Bạn tiếp tục hành trình.')}];
    removeOverlay();
    if(typeof S!=='undefined'&&S)S.open=true;
    const panel=$id('panel');if(panel)panel.hidden=true;

    const root=document.createElement('div');
    root.id='hhl-talk-overlay';root.className='hhl-talk-overlay';
    root.innerHTML=
      '<div class="hhl-talk-backdrop"></div>'+
      '<section class="hhl-talk-frame" role="dialog" aria-modal="true" aria-label="Đối thoại trong game">'+
        '<div class="hhl-talk-top"><span class="hhl-talk-scene"></span><div class="hhl-talk-top-actions"><button class="hhl-talk-voice" type="button" aria-pressed="false">🔇 Lồng tiếng: Tắt</button><select class="hhl-talk-voice-select" aria-label="Chọn giọng Việt"><option value="auto">Tự chọn theo nhân vật</option></select><button class="hhl-talk-test" type="button">Nghe thử</button><button class="hhl-talk-skip" type="button" title="Tới thẳng phần lựa chọn (Esc)">⏭ Bỏ qua</button><span class="hhl-talk-count"></span></div></div>'+
      '<div class="hhl-talk-voice-status" role="status" hidden>Đang tìm giọng đọc tiếng Việt…</div>'+
        '<div class="hhl-talk-progress"><i class="hhl-talk-progress-fill"></i></div>'+
        '<div class="hhl-talk-main">'+
          '<div class="hhl-talk-portrait"><div class="hhl-talk-orbit"></div><div class="hhl-talk-glyph">✧</div><div class="hhl-talk-sigil">道</div></div>'+
          '<div class="hhl-talk-content">'+
            '<div class="hhl-talk-speaker"><b class="hhl-talk-name"></b><small class="hhl-talk-role"></small></div>'+
            '<p class="hhl-talk-text" aria-live="polite"></p>'+
            '<div class="hhl-talk-footer"><span class="hhl-talk-hint">Chạm để hiện hết lời thoại / sang câu tiếp · Esc để bỏ qua</span><button class="hhl-talk-next" type="button">Tiếp tục</button></div>'+
            '<div class="hhl-talk-choices" hidden></div>'+
          '</div>'+
        '</div>'+
      '</section>';
    document.body.appendChild(root);
    root.querySelector('.hhl-talk-scene').textContent=String(title||'ĐỐI THOẠI');
    active={root,lines,index:0,buttons:buttons||[],onDone};
    const voiceButton=root.querySelector('.hhl-talk-voice');
    const voiceSelect=root.querySelector('.hhl-talk-voice-select');
    const testButton=root.querySelector('.hhl-talk-test');
    const skipButton=root.querySelector('.hhl-talk-skip');
    syncVoiceButton(root);
    voiceButton.onclick=e=>{
      e.stopPropagation();
      unlockAudioChannel();
      voiceEnabled=!voiceEnabled;
      try{localStorage.setItem('hhl-dialogue-voice',voiceEnabled?'on':'off');}catch(_){}
      if(voiceEnabled&&typeof MUTE!=='undefined'&&MUTE&&typeof setSoundMuted==='function')setSoundMuted(false);
      syncVoiceButton(root);
      if(voiceEnabled&&active)speakLine(active.lines[active.index]);
      else stopVoice();
    };
    voiceSelect.onclick=e=>e.stopPropagation();
    voiceSelect.onchange=e=>{
      e.stopPropagation();
      unlockAudioChannel();
      voiceMode=voiceSelect.value||'auto';
      try{localStorage.setItem('hhl-dialogue-voice-mode',voiceMode);}catch(_){}
      syncVoiceButton(root);
      if(active&&voiceEnabled)speakLine(active.lines[active.index]);
    };
    testButton.onclick=e=>{
      e.stopPropagation();
      unlockAudioChannel();
      const status=root.querySelector('.hhl-talk-voice-status');
      if(status)status.hidden=false;
      const line=active?.lines?.[active.index]||{speaker:'Người dẫn chuyện',role:'Kiểm tra giọng đọc'};
      speakLine({speaker:line.speaker,role:'Kiểm tra giọng Việt',text:'Xin chào. Đây là giọng đọc tiếng Việt trong Hồng Hoang Lộ.'},true);
    };
    skipButton.onclick=e=>{e.stopPropagation();skipToEnd();};
    root.querySelector('.hhl-talk-next').onclick=e=>{e.stopPropagation();advance();};
    root.querySelector('.hhl-talk-frame').addEventListener('click',e=>{
      if(e.target.closest('button,select,option,input,a'))return;
      if(active&&!active.root.querySelector('.hhl-talk-choices:not([hidden])'))advance();
    });
    root.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){
        if(e.target?.closest?.('button,select'))return;
        e.preventDefault();advance();
      }else if(e.key==='Escape'){
        if(document.getElementById('hhl-codex-modal'))return;
        e.preventDefault();e.stopPropagation();
        if(active&&active.root.querySelector('.hhl-talk-choices:not([hidden])')){
          if(!active.buttons.length)finishDialogue();
        }else{
          skipToEnd();
        }
      }
    });
    root.tabIndex=0;root.focus({preventScroll:true});
    renderLine();
  }

  window.HHLTalk={
    show,
    quick:(title,speaker,role,text)=>show(title,[{speaker:speaker||'Người dẫn chuyện',role:role||'Nhặt được vật phẩm',text:text}],[]),
    close:finishDialogue,
    forceClear:removeOverlay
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

  /* Exploration pickups stay in the map log. Only authored story/dialogue panels use HHLTalk. */

  const css=document.createElement('style');
  css.id='hhl-dialogue-ui-style';
  css.textContent=[
    '.hhl-talk-overlay{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:flex-end;justify-content:center;padding:18px 16px max(20px,env(safe-area-inset-bottom));box-sizing:border-box;color:#f8ecd1}',
    '.hhl-talk-backdrop{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,6,11,.12),rgba(4,6,11,.72) 48%,rgba(4,6,11,.91));backdrop-filter:blur(2px)}',
    '.hhl-talk-frame{position:relative;width:min(980px,100%);border:1px solid rgba(213,180,115,.72);border-radius:17px;background:linear-gradient(145deg,rgba(26,31,35,.98),rgba(12,17,22,.98) 64%,rgba(30,22,18,.99));box-shadow:0 22px 70px #000b,0 0 0 3px rgba(8,12,15,.72),inset 0 1px rgba(255,244,205,.12);overflow:hidden;animation:hhlTalkRise .25s ease-out}',
    '.hhl-talk-top{display:flex;justify-content:space-between;align-items:center;padding:11px 17px 8px;color:#c5a66d;font-size:10px;letter-spacing:.16em;font-weight:800;gap:8px;flex-wrap:wrap}',
    '.hhl-talk-top-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;justify-content:flex-end}',
    '.hhl-talk-voice,.hhl-talk-test,.hhl-talk-skip{border:1px solid #638b7d;border-radius:7px;background:#172b28;color:#c9f3df;padding:6px 9px;font:700 10px/1.2 system-ui;letter-spacing:0;cursor:pointer}',
    '.hhl-talk-voice[aria-pressed="false"]{border-color:#766d5c;background:#211f1a;color:#c6baa1}',
    '.hhl-talk-voice:disabled,.hhl-talk-voice-select:disabled{opacity:.55;cursor:not-allowed}',
    '.hhl-talk-voice-select{max-width:145px;border:1px solid #638b7d;border-radius:7px;background:#14201f;color:#d6f1e5;padding:6px;font:600 10px system-ui}',
    '.hhl-talk-test{border-color:#a88a55;background:#30271a;color:#f2dcae}',
    '.hhl-talk-skip{border-color:#8a7758;background:#24201a;color:#ebd5a7}',
    '.hhl-talk-skip:hover{border-color:#d4b375;background:#352c1e}',
    '.hhl-talk-voice-status{position:relative;padding:0 17px 8px;text-align:right;color:#9bb9ad;font:10px/1.4 system-ui}',
    '.hhl-talk-voice-status[hidden]{display:none!important}',
    '.hhl-talk-count{font-variant-numeric:tabular-nums;color:#8b9a9a;letter-spacing:.1em}',
    '.hhl-talk-progress{height:2px;background:#ffffff12}.hhl-talk-progress-fill{display:block;height:100%;background:linear-gradient(90deg,#7eb6aa,#e6c27c);transition:width .2s}',
    '.hhl-talk-main{display:grid;grid-template-columns:118px minmax(0,1fr);gap:17px;padding:18px 22px 19px}',
    '.hhl-talk-portrait{position:relative;align-self:center;justify-self:center;width:104px;height:128px;display:grid;place-items:center;border:1px solid color-mix(in srgb,var(--talk-accent,#b99a62) 65%,transparent);border-radius:52px 52px 24px 24px;background:radial-gradient(ellipse at 50% 34%,color-mix(in srgb,var(--talk-accent,#b99a62) 33%,#18211f),#101519 68%);box-shadow:0 0 25px color-mix(in srgb,var(--talk-accent,#b99a62) 24%,transparent),inset 0 0 22px #0008;overflow:hidden}',
    '.hhl-talk-orbit{position:absolute;width:86px;height:86px;border:1px solid color-mix(in srgb,var(--talk-trim,#d9bd82) 52%,transparent);border-radius:50%;transform:rotate(-24deg) scaleX(.75);box-shadow:0 0 16px color-mix(in srgb,var(--talk-accent,#b99a62) 35%,transparent)}',
    '.hhl-talk-glyph{position:relative;color:var(--talk-trim,#f1d7a1);font-family:serif;font-size:37px;font-weight:800;text-shadow:0 0 18px var(--talk-accent,#b99a62);letter-spacing:.02em}',
    '.hhl-talk-sigil{position:absolute;bottom:9px;right:10px;color:var(--talk-trim,#d9bd82);font:13px serif;opacity:.72}',
    '.hhl-talk-content{min-width:0;display:flex;flex-direction:column;min-height:145px}',
    '.hhl-talk-speaker{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;border-bottom:1px solid #d4b77c33;padding:0 0 8px}',
    '.hhl-talk-name{font-family:Georgia,serif;font-size:18px;letter-spacing:.03em;color:#f2d69c}',
    '.hhl-talk-role{font-size:10px;color:#91b9ad;letter-spacing:.09em}',
    '.hhl-talk-text{margin:15px 0 17px;min-height:58px;color:#f5eee0;font-size:clamp(15px,1.7vw,18px);line-height:1.78;letter-spacing:.01em;white-space:normal;text-wrap:pretty}',
    '.hhl-talk-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto}',
    '.hhl-talk-hint{font-size:10px;color:#829092;line-height:1.4}',
    '.hhl-talk-next,.hhl-talk-choice{border:1px solid #b99453;border-radius:8px;background:linear-gradient(180deg,#80633b,#4c3924);color:#fff1d0;padding:10px 18px;min-height:42px;font-weight:800;font-size:13px;cursor:pointer;box-shadow:inset 0 1px #ffffff20}',
    '.hhl-talk-next:hover,.hhl-talk-choice:hover{filter:brightness(1.16)}',
    '.hhl-talk-choices{display:flex;flex-wrap:wrap;gap:9px;margin-top:10px}',
    '.hhl-talk-choice{flex:1 1 220px;text-align:left;background:#202b2b;border-color:#66887e;color:#e2f0e8}',
    '.hhl-talk-choice-primary{background:linear-gradient(180deg,#80633b,#4c3924);border-color:#c8a363;color:#fff1d0}',
    '.hhl-talk-choice:disabled{opacity:.42;cursor:not-allowed}',
    '@keyframes hhlTalkRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}',
    '@media(max-width:620px){.hhl-talk-overlay{padding:10px 9px max(10px,env(safe-area-inset-bottom))}.hhl-talk-frame{border-radius:13px}.hhl-talk-main{grid-template-columns:1fr;gap:9px;padding:10px 13px 13px}.hhl-talk-portrait{width:60px;height:67px;border-radius:40px 40px 15px 15px;justify-self:start}.hhl-talk-orbit{width:48px;height:48px}.hhl-talk-glyph{font-size:24px}.hhl-talk-sigil{font-size:9px;bottom:4px;right:6px}.hhl-talk-content{min-height:0}.hhl-talk-name{font-size:16px}.hhl-talk-text{font-size:15px;line-height:1.65;min-height:48px;margin:10px 0 12px}.hhl-talk-footer{align-items:flex-end}.hhl-talk-hint{max-width:54%;font-size:9px}.hhl-talk-next,.hhl-talk-choice{min-height:40px;padding:9px 12px}.hhl-talk-choices{flex-direction:column}.hhl-talk-choice{flex:auto;width:100%}}',
    '@media(prefers-reduced-motion:reduce){.hhl-talk-frame{animation:none}.hhl-talk-progress-fill{transition:none}}'
  ].join('\n');
  document.head.appendChild(css);
})();