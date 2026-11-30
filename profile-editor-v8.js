// Раскладка редактора: не меняет и не публикует ранее сохранённую приватность.
(() => {
  if(typeof prEdit !== 'function') return;
  const avatarBase=prAvatar, ownBase=ownData;
  FRAMES.custom={n:'Своя рамка',bg:'transparent'};ACCS.custom={n:'Своё',e:'🖼',pos:'top'};
  const safeFrame=v=>typeof v==='string'&&v.length<=80000&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(v)?v:'';
  const safeSticker=v=>safeFrame(v)&&v.length<=15000?v:'';
  const pubBase=S33.publicData;S33.publicData=()=>{const d=pubBase();if(d.hidden?.includes('avatar')){delete d.decorations;delete d.frameImage}return d};
  let activeLayer=0,lastTap={index:-1,at:0};
  function layers(d){if(Array.isArray(d.decorations))return d.decorations.filter(x=>x&&ACCS[x.kind]?.e&&(x.kind!=='custom'||safeSticker(x.image))).slice(0,8);if(!ACCS[d.acc]?.e)return [];const a=ACCS[d.acc],def=a.pos==='top'?[0,-.52]:[.36,.36];return [{kind:d.acc,ax:d.ax??def[0],ay:d.ay??def[1],size:d.as||1}]}
  function editable(){if(!Array.isArray(PR.decorations))PR.decorations=layers(PR).map(x=>({...x}));return PR.decorations}
  function sync(){let a=editable()[0];PR.acc=a?.kind||'none';PR.ax=a?.ax??null;PR.ay=a?.ay??null;PR.as=a?.size??1}
  ownData=function(){return {...ownBase(),frameWidth:Number.isInteger(PR.frameWidth)?Math.max(0,Math.min(16,PR.frameWidth)):7,frameAnimate:PR.frameAnimate!==false,frameImage:safeFrame(PR.frameImage),decorations:layers(PR).map(x=>({...x}))}};
  prAvatar=function(size,d,frame=d.frame,shape=d.shape,acc=d.acc){
    const ring=avatarBase(size,d,frame,shape,'none');const width=Number.isInteger(d.frameWidth)?Math.max(0,Math.min(16,d.frameWidth)):7;
    ring.style.setProperty('--frame-fraction',String(width/100));if(frame==='custom'&&safeFrame(d.frameImage)){ring.classList.add('frame-image');ring.style.setProperty('--ring',`url("${safeFrame(d.frameImage)}") center / 100% 100% no-repeat`)}
    if(frame!=='none')ring.classList.add(d.frameAnimate===false?'frame-static':'frame-custom-animate');
    if(arguments.length<5||acc!=='none')layers(d).forEach((x,i)=>{const sp=el('span','pf-acc',x.kind==='custom'?'':ACCS[x.kind].e);if(x.kind==='custom'){const im=el('img');im.src=safeSticker(x.image);im.alt='';sp.append(im)}sp.dataset.layerIndex=String(i);sp.style.setProperty('--ax',x.ax??0);sp.style.setProperty('--ay',x.ay??-.52);sp.style.setProperty('--as',x.size||1);sp.style.zIndex=String(i+4);ring.append(sp)});return ring;
  };
  accDrag=function(ring){ring.querySelectorAll('.pf-acc').forEach(a=>{const i=+a.dataset.layerIndex;a.classList.add('drag');a.title='Перетащите или дважды нажмите, чтобы удалить';a.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const entry=editable()[i];if(!entry)return;activeLayer=i;try{a.setPointerCapture(e.pointerId)}catch(_){}const r=ring.getBoundingClientRect(),sz=r.width||96,cx=r.left+sz/2,cy=r.top+sz/2,sx=e.clientX,sy=e.clientY;let moved=false;
    const mv=ev=>{moved||=Math.hypot(ev.clientX-sx,ev.clientY-sy)>5;entry.ax=+Math.max(-1.5,Math.min(1.5,(ev.clientX-cx)/sz)).toFixed(3);entry.ay=+Math.max(-1.15,Math.min(1.4,(ev.clientY-cy)/sz)).toFixed(3);a.style.setProperty('--ax',entry.ax);a.style.setProperty('--ay',entry.ay)};
    const up=ev=>{a.removeEventListener('pointermove',mv);a.removeEventListener('pointerup',up);a.removeEventListener('pointercancel',up);let now=Date.now();if(ev.type==='pointerup'&&!moved&&lastTap.index===i&&now-lastTap.at<400){editable().splice(i,1);activeLayer=Math.max(0,Math.min(i,editable().length-1));lastTap={index:-1,at:0};sync();prSave();renderProfileModal()}else{lastTap=!moved?{index:i,at:now}:{index:-1,at:0};sync();prSave()}};
    a.addEventListener('pointermove',mv);a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up)}})};
  const style=document.createElement('style');style.textContent=`.pf-acc img{display:block;width:1em;height:1em;object-fit:contain}.pf-ring:not(.noframe) .pf-face{inset:calc(var(--sz,96px)*var(--frame-fraction,.07))}.pf-ring.frame-custom-animate .pf-bg::before{inset:-50%;animation:spin 5s linear infinite}.pf-ring.frame-image .pf-bg::before{inset:0}.pf-ring.frame-static .pf-bg,.pf-ring.frame-static .pf-bg::before{animation:none!important}@media(prefers-reduced-motion:reduce){.pf-ring .pf-bg,.pf-ring .pf-bg::before{animation:none!important}}`;document.head.append(style);

  const nickFonts={custom:'custom',arial:'Arial, sans-serif',georgia:'Georgia, serif',verdana:'Verdana, sans-serif',mono:'monospace'};
  const nickParts=name=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(name)].map(x=>x.segment):Array.from(name);

  const safeFont=d=>typeof d==='string'&&d.length<=136550&&/^data:application\/octet-stream;base64,(AAEAAA|T1RUTw|d09GMg|d09GRg)[A-Za-z0-9+/]+=*$/.test(d);
  const loadedFonts=new Map();
  async function loadNickFont(hash,data){if(!/^[a-f0-9]{64}$/.test(hash)||!safeFont(data))throw Error('Неверный шрифт');if(loadedFonts.has(hash))return loadedFonts.get(hash);let job=(async()=>{let bytes=Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0));let actual=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');if(actual!==hash)throw Error('Шрифт повреждён');let face=new FontFace('NickFont'+hash,bytes);await face.load();document.fonts.add(face);return 'NickFont'+hash})();loadedFonts.set(hash,job);try{return await job}catch(e){loadedFonts.delete(hash);throw e}}
  function fontFamily(d){if(!safeFont(d.nicknameFont)||!/^[a-f0-9]{64}$/.test(d.nicknameFontHash||''))return '';if(!loadedFonts.has(d.nicknameFontHash))loadNickFont(d.nicknameFontHash,d.nicknameFont).catch(()=>{});return 'NickFont'+d.nicknameFontHash}

  let selectedNick=new Set();
  const nickData=(d,name)=>d.nickname?.text===name&&Array.isArray(d.nickname.styles)?d.nickname.styles:[];
  const nickOwn=ownData;ownData=function(){let d=nickOwn();if(PR.nickname&&typeof PR.nickname==='object')d.nickname=PR.nickname;if(safeFont(PR.nicknameFont)&&/^[a-f0-9]{64}$/.test(PR.nicknameFontHash||'')){d.nicknameFont=PR.nicknameFont;d.nicknameFontHash=PR.nicknameFontHash}return d};
  const nickHero=S33.hero;S33.hero=function(d){let h=nickHero(d),name=h.querySelector('.pf-name'),data=nickData(d,d.name||'');if(name&&data.length){name.replaceChildren();nickParts(d.name||'').forEach((ch,i)=>{let span=el('span','pf-nick-letter',ch),v=data.find(x=>x.i===i);if(v&&/^#[a-f\d]{6}$/i.test(v.c||''))span.style.color=v.c;if(v&&nickFonts[v.f])span.style.fontFamily=v.f==='custom'?fontFamily(d):nickFonts[v.f];name.append(span)})}return h};
  style.textContent+=`.nick-letter-picks{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.nick-letter-picks button{min-width:42px;min-height:42px}.nick-letter-picks button[aria-pressed="true"]{outline:2px solid #70e5d2}.nick-letter-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.nick-letter-controls label{display:flex;align-items:center;gap:7px}.nick-letter-controls select,.nick-letter-controls button{min-height:42px}.nick-letter-controls input{width:44px;height:42px}.pf-nick-letter{white-space:pre}`;

  style.textContent+=`.custom-emoji-line{display:flex;align-items:end;gap:8px;flex-wrap:wrap;margin:10px 0}.custom-emoji-line label{display:grid;gap:5px;flex:1;min-width:180px}.custom-emoji-line input{width:100%;min-height:42px}.custom-emoji-line button{min-height:42px}`;
  const original=prEdit;
  prEdit=function(body,again,refreshHero){
    const refreshCard = () => {
      const side = body.closest('.s33-profile-card')?.querySelector('.s33-profile-side');
      const hero = side?.firstElementChild;
      if (hero && typeof S33 !== 'undefined' && typeof ownData === 'function') hero.replaceWith(S33.hero(ownData()));
      else refreshHero();
    };
    original(body,again,refreshCard);
    const emojiGrid=body.querySelector('.pf-emg');
    if(emojiGrid){
      if(PR.av==='emoji' && PR.emoji && ![...emojiGrid.querySelectorAll('button')].some(b=>b.textContent===PR.emoji)){
        const custom=el('button','pf-eb act',PR.emoji);custom.type='button';custom.onclick=()=>{PR.av='emoji';prSave();again()};emojiGrid.append(custom);
      }
      const line=el('div','custom-emoji-line'),label=el('label','','Свой символ или эмодзи'),input=el('input','ti'),add=el('button','kbtn','Добавить из строки');
      input.type='text';input.maxLength=64;input.placeholder='Введи символ или эмодзи';input.setAttribute('aria-label','Свой символ или эмодзи');add.type='button';
      const apply=()=>{const value=input.value.trim();if(!value){toast('Введи символ или эмодзи');return}PR.emoji=value;PR.av='emoji';prSave();again()};
      add.onclick=apply;input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();apply()}};label.append(input);line.append(label,add);emojiGrid.after(line);
    }
    const heading=text=>[...body.children].find(n=>n.classList.contains('sec')&&n.textContent.trim()===text);
    const frameHeading=heading('Рамка аватара');
    if(frameHeading){const grid=frameHeading.nextElementSibling,row=el('label','srow'),label=el('span','','Толщина рамки'),range=el('input');range.type='range';range.min='0';range.max='16';range.step='1';range.value=Number.isInteger(PR.frameWidth)?PR.frameWidth:7;range.setAttribute('aria-label','Толщина рамки');range.oninput=()=>{PR.frameWidth=+range.value;prSave();refreshCard()};row.append(label,range);grid.after(row);const line=el('label','srow'),check=el('input');check.type='checkbox';check.checked=PR.frameAnimate!==false;check.onchange=()=>{PR.frameAnimate=check.checked;prSave();refreshCard()};line.append(check,el('span','','Анимация рамки'));row.after(line)}
    if(frameHeading){const grid=frameHeading.nextElementSibling,buttons=[...grid.querySelectorAll('button')],custom=buttons[Object.keys(FRAMES).indexOf('custom')];if(custom)custom.onclick=()=>{if(!safeFrame(PR.frameImage)){toast('Сначала загрузите свою рамку');return}PR.frame='custom';prSave();again()};const label=el('label','srow'),file=el('input');file.type='file';file.accept='image/png,image/webp';file.setAttribute('aria-label','Своя рамка');file.onchange=()=>{const f=file.files?.[0];if(!f)return;if(!['image/png','image/webp'].includes(f.type)||f.size>5*1024*1024){toast('Выберите PNG или WebP до 5 МБ');return}const reader=new FileReader();reader.onload=()=>{const im=new Image();im.onload=()=>{let data='';for(const side of [180,140,100,72]){const c=document.createElement('canvas');c.width=c.height=side;c.getContext('2d').drawImage(im,0,0,side,side);data=c.toDataURL('image/png');if(data.length<=80000)break}if(!safeFrame(data)){toast('Не удалось уменьшить рамку');return}PR.frameImage=data;PR.frame='custom';prSave();again()};im.onerror=()=>toast('Не удалось открыть картинку');im.src=String(reader.result)};reader.readAsDataURL(f)};label.append(el('span','','Своя рамка: PNG или WebP с прозрачным центром'),file);grid.after(label)}
    const ornamentHeading=heading('Украшение');
    if(ornamentHeading){const grid=ornamentHeading.nextElementSibling;let n=grid.nextElementSibling;while(n&&!n.classList.contains('sec')){let next=n.nextElementSibling;n.remove();n=next}const arr=editable();activeLayer=Math.max(0,Math.min(activeLayer,arr.length-1));[...grid.querySelectorAll('button')].forEach((b,i)=>{const key=Object.keys(ACCS)[i];b.onclick=()=>{if(key==='custom'){toast('Загрузите своё украшение ниже');return}if(key==='none'){PR.decorations=[];activeLayer=0}else if(editable().length<8){const def=ACCS[key].pos==='top'?[0,-.52]:[.36,.36];editable().push({kind:key,ax:def[0],ay:def[1],size:1});activeLayer=editable().length-1}else{toast('Можно добавить до 8 украшений');return}sync();prSave();again()}});
      const customLabel=el('label','srow'),customFile=el('input');customFile.type='file';customFile.accept='image/png,image/webp';customFile.setAttribute('aria-label','Свое украшение');customFile.onchange=()=>{const f=customFile.files?.[0];if(!f)return;if(editable().length>=8||editable().filter(x=>x.kind==='custom').length>=4){toast('До 8 украшений, из них до 4 своих');return}if(!['image/png','image/webp'].includes(f.type)||f.size>5*1024*1024){toast('Выберите PNG или WebP до 5 МБ');return}const reader=new FileReader();reader.onload=()=>{const im=new Image();im.onload=()=>{let data='';for(const side of [96,72,56,40]){let c=document.createElement('canvas');c.width=c.height=side;c.getContext('2d').drawImage(im,0,0,side,side);data=c.toDataURL('image/png');if(data.length<=15000)break}if(!safeSticker(data)){toast('Не удалось уменьшить изображение');return}editable().push({kind:'custom',image:data,ax:0,ay:-.52,size:1});activeLayer=editable().length-1;sync();prSave();again()};im.onerror=()=>toast('Не удалось открыть картинку');im.src=String(reader.result)};reader.readAsDataURL(f)};customLabel.append(el('span','','Свое украшение: PNG или WebP'),customFile);grid.after(customLabel);
      const panel=el('div','orn-layers');panel.append(el('p','mut','До 8 украшений. Дважды нажмите на украшение, чтобы удалить его. Порядок слоёв можно менять стрелками.'));
      arr.forEach((x,i)=>{const row=el('div','srow'),select=el('button','kbtn'+(i===activeLayer?' act':''),`${i+1}. ${ACCS[x.kind].e} ${ACCS[x.kind].n}`),down=el('button','kbtn','↓'),up=el('button','kbtn','↑'),remove=el('button','kbtn','×');select.type=down.type=up.type=remove.type='button';select.onclick=()=>{activeLayer=i;again()};down.onclick=()=>{if(i>0){[arr[i-1],arr[i]]=[arr[i],arr[i-1]];activeLayer=i-1;sync();prSave();again()}};up.onclick=()=>{if(i<arr.length-1){[arr[i+1],arr[i]]=[arr[i],arr[i+1]];activeLayer=i+1;sync();prSave();again()}};remove.onclick=()=>{arr.splice(i,1);activeLayer=Math.max(0,Math.min(i,arr.length-1));sync();prSave();again()};row.append(select,down,up,remove);panel.append(row)});
      if(arr.length){const row=el('label','srow'),size=el('input');size.type='range';size.min='0.5';size.max='2.5';size.step='.05';size.value=arr[activeLayer].size||1;size.setAttribute('aria-label','Размер украшения');size.oninput=()=>{arr[activeLayer].size=+size.value;sync();prSave();refreshCard()};row.append(el('span','','Размер'),size);panel.append(row)}customLabel.after(panel);
    }
    for(const button of body.querySelectorAll('button'))if(button.textContent.trim()==='Сбросить оформление профиля'){const reset=button.onclick;button.onclick=e=>{delete PR.decorations;delete PR.frameWidth;delete PR.frameAnimate;delete PR.frameImage;delete PR.nickname;delete PR.nicknameFont;delete PR.nicknameFontHash;selectedNick.clear();activeLayer=0;reset.call(button,e)}}
    const privacy=heading('Приватность элементов');
    if(privacy){let p=privacy;while(p&&!(p.classList.contains('sec')&&p.textContent.trim()==='Имя и аккаунт')){let next=p.nextElementSibling;p.remove();p=next}}
    for(const row of [...body.querySelectorAll(':scope > .s33-row')]){
      const name=row.querySelector('.s33-label')?.textContent.trim();
      if(['Достижения','Игры и победы','Посетители'].includes(name))row.remove();
    }
    const group=title=>{let h=heading(title),out=[];if(!h)return out;for(let n=h;n&&!(!out.length?false:n.classList.contains('sec'));n=n.nextElementSibling)out.push(n);return out};
    const account=heading('Имя и аккаунт');
    if(!account)return;
    const title=group('Титул'),status=group('Настроение и статус'),about=group('О себе').slice(0,3);
    const accountNodes=[account];let n=account.nextElementSibling;
    while(n&&n.classList.contains('s33-row')){accountNodes.push(n);n=n.nextElementSibling}
    if(n&&n.tagName==='BUTTON'&&n.textContent.trim()==='Сохранить профиль')accountNodes.push(n);
    const frag=document.createDocumentFragment();for(const item of [...accountNodes,...title,...status,...about])frag.append(item);body.prepend(frag);
    for(const p of body.querySelectorAll(':scope > p'))if(p.textContent.includes('Видимость настраивается ниже'))p.textContent=p.textContent.replace(' Видимость настраивается ниже.','');

    const panel=el('div','nick-editor'),label=el('div','sec','Оформление ника'),hint=el('p','mut','Нажми на буквы, чтобы выбрать их. Сначала сохрани новый ник.'),letters=el('div','nick-letter-picks'),controls=el('div','nick-letter-controls'),font=el('select'),colour=el('input'),clear=el('button','kbtn','Сбросить выбранные');
    font.setAttribute('aria-label','Шрифт выбранных букв ника');for(const [v,n] of [['','По умолчанию'],['arial','Arial'],['georgia','Georgia'],['verdana','Verdana'],['mono','Monospace'],['custom','Свой шрифт']]){const o=el('option','',n);o.value=v;font.append(o)}
    colour.type='color';colour.value='#ffffff';colour.setAttribute('aria-label','Цвет выбранных букв ника');clear.type='button';
    const current=()=>prName();
    function paint(){let name=current(),parts=nickParts(name),data=nickData(PR,name);selectedNick=new Set([...selectedNick].filter(i=>i<parts.length));letters.replaceChildren();parts.forEach((ch,i)=>{let v=data.find(x=>x.i===i)||{},b=el('button','kbtn',ch);b.type='button';b.setAttribute('aria-label','Буква '+(i+1)+': '+ch);b.setAttribute('aria-pressed',String(selectedNick.has(i)));if(v.c)b.style.color=v.c;if(nickFonts[v.f])b.style.fontFamily=v.f==='custom'?fontFamily(PR):nickFonts[v.f];b.onclick=()=>{selectedNick.has(i)?selectedNick.delete(i):selectedNick.add(i);paint()};letters.append(b)});hint.textContent=selectedNick.size?'Выбрано: '+selectedNick.size:'Нажми на буквы, чтобы выбрать их. Сначала сохрани новый ник.'}
    function change(key,value){if(!selectedNick.size){toast('Сначала выбери буквы ника');return}let name=current(),data=nickData(PR,name).map(x=>({...x}));for(let i of selectedNick){let v=data.find(x=>x.i===i);if(!v){v={i};data.push(v)}if(value)v[key]=value;else delete v[key]}PR.nickname={text:name,styles:data.filter(x=>x.c||x.f).sort((a,b)=>a.i-b.i)};prSave();paint();refreshCard()}
    font.onchange=()=>{if(font.value==='custom'&&!safeFont(PR.nicknameFont)){toast('Сначала загрузи свой шрифт');font.value='';return}change('f',font.value)};colour.oninput=()=>change('c',colour.value);clear.onclick=()=>{change('f','');change('c','')};const fl=el('label','','Шрифт '),cl=el('label','','Цвет ');fl.append(font);cl.append(colour);controls.append(fl,cl,clear);const upload=el('label','srow'),file=el('input');file.type='file';file.accept='.ttf,.otf,.woff,.woff2';file.setAttribute('aria-label','Загрузить свой шрифт для ника');file.onchange=async()=>{try{let f=file.files?.[0];if(!f||f.size<12||f.size>102400)throw Error('Шрифт должен быть до 100 КБ');let bytes=new Uint8Array(await f.arrayBuffer()),raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));let data='data:application/octet-stream;base64,'+btoa(raw);if(!safeFont(data))throw Error('Выбери TTF, OTF, WOFF или WOFF2');let hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');await loadNickFont(hash,data);PR.nicknameFont=data;PR.nicknameFontHash=hash;prSave();paint();refreshCard();toast('Шрифт загружен')}catch(e){toast(e.message||'Не удалось загрузить шрифт')}finally{file.value=''}};upload.append(el('span','','Свой шрифт (до 100 КБ)'),file);panel.append(label,hint,letters,controls,upload);accountNodes[accountNodes.length-1].after(panel);paint();

  };
})();
