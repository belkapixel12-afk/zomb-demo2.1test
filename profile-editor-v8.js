// Раскладка редактора: не меняет и не публикует ранее сохранённую приватность.
(() => {
  if(typeof prEdit !== 'function') return;
  const avatarBase=prAvatar, ownBase=ownData;
  const helmetImage='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NiA5NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzaGVsbCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM3NzhiMzIiLz48c3RvcCBvZmZzZXQ9Ii41NiIgc3RvcC1jb2xvcj0iIzU2NmIyNCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM0NDgxOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjNTY2NjI3Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjkzNzE4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTQxIDY1YzQgMTMgMTAgMjMgMjAgMjQgOSAxIDE0LTcgMTYtMTlsLTctM2MtMiAxMC01IDE0LTkgMTQtNS0xLTktOS0xMS0xOHoiIGZpbGw9IiM0OTNiMjgiIHN0cm9rZT0iIzI0MmIxOSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTExIDU4QzcgNTEgOSAzNSAxNSAyNSAyMiAxMyAzNCA4IDQ3IDljMTYgMSAyNSA5IDMxIDIxIDQgOCA2IDE2IDkgMjAgMSAyIDQgMyA1IDYtMiA1LTEwIDYtMTggOGwtNDcgOWMtOSAxLTE4LTEtMjAtNS0xLTMgMS02IDQtMTB6IiBmaWxsPSJ1cmwoI3NoZWxsKSIgc3Ryb2tlPSIjMjczOTFhIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMTAgNjBjMTEgNCAyNSAzIDM5IDAgMTctNCAyOC03IDM3LTggNCAwIDYgMiA2IDQtMyA2LTE0IDgtMjMgMTBsLTQwIDhjLTExIDItMTkgMC0yMi00LTItMyAwLTcgMy0xMHoiIGZpbGw9InVybCgjcmltKSIgc3Ryb2tlPSIjMjkzOTFiIiBzdHJva2Utd2lkdGg9IjIuNSIvPjxwYXRoIGQ9Ik0xOCAzM2M1LTEzIDE3LTE5IDI4LTE4IiBmaWxsPSJub25lIiBzdHJva2U9IiNhNGI0NWEiIHN0cm9rZS13aWR0aD0iMyIgb3BhY2l0eT0iLjM4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNNTAgNjZsNiAxMyIgc3Ryb2tlPSIjOGU3NzUwIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9Ii43Ii8+PC9zdmc+Cg==';
  FRAMES.custom={n:'Своя рамка',bg:'transparent'};ACCS.custom={n:'Своё',e:'🖼',pos:'top'};
  const safeFrame=v=>typeof v==='string'&&v.length<=80000&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(v)?v:'';
  const safeSticker=v=>safeFrame(v)&&v.length<=15000?v:'';
  function symbolSticker(value){for(const side of [96,72,56,40]){const c=document.createElement('canvas');c.width=c.height=side;const ctx=c.getContext('2d');ctx.font=`${side*.68}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(value,side/2,side/2,side*.9);const data=c.toDataURL('image/png');if(data.length<=15000)return data}return ''}
  const pubBase=S33.publicData;S33.publicData=()=>{const d=pubBase();if(d.hidden?.includes('avatar')){delete d.decorations;delete d.frameImage}return d};
  const moodValues=['😎','😡','😴','🤔','🥳','😈','🧟','💀','🔥','❤️','🎮','🍄'],moodNames=['Круто','Злость','Сонливость','Задумчивость','Праздник','Озорство','Зомби','Череп','Огонь','Любовь','Игра','Гриб'];
  function moodIcon(value){const i=moodValues.indexOf(value);if(i<0)return null;const span=el('span','mood-icon');span.setAttribute('role','img');span.setAttribute('aria-label',moodNames[i]);span.style.cssText='display:inline-block;flex:none;width:1em;height:1em;vertical-align:-.12em;background-image:url(data:image/png;base64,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);background-size:400% 300%;background-repeat:no-repeat;'+'background-position:'+(i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';return span}
  let activeLayer=0,lastTap={index:-1,at:0};
  function layers(d){if(Array.isArray(d.decorations))return d.decorations.filter(x=>x&&ACCS[x.kind]?.e&&(x.kind!=='custom'||safeSticker(x.image))).slice(0,8);if(!ACCS[d.acc]?.e)return [];const a=ACCS[d.acc],def=a.pos==='top'?[0,-.52]:[.36,.36];return [{kind:d.acc,ax:d.ax??def[0],ay:d.ay??def[1],size:d.as||1}]}
  function editable(){if(!Array.isArray(PR.decorations))PR.decorations=layers(PR).map(x=>({...x}));return PR.decorations}
  function sync(){let a=editable()[0];PR.acc=a?.kind||'none';PR.ax=a?.ax??null;PR.ay=a?.ay??null;PR.as=a?.size??1}
  ownData=function(){return {...ownBase(),frameWidth:Number.isInteger(PR.frameWidth)?Math.max(0,Math.min(16,PR.frameWidth)):7,frameAnimate:PR.frameAnimate!==false,frameImage:safeFrame(PR.frameImage),decorations:layers(PR).map(x=>({...x}))}};
  prAvatar=function(size,d,frame=d.frame,shape=d.shape,acc=d.acc){
    const ring=avatarBase(size,d,frame,shape,'none');const width=Number.isInteger(d.frameWidth)?Math.max(0,Math.min(16,d.frameWidth)):7;
    ring.style.setProperty('--frame-fraction',String(width/100));if(frame==='custom'&&safeFrame(d.frameImage)){ring.classList.add('frame-image');ring.style.setProperty('--ring',`url("${safeFrame(d.frameImage)}") center / 100% 100% no-repeat`)}
    if(frame!=='none')ring.classList.add(d.frameAnimate===false?'frame-static':'frame-custom-animate');
    if(arguments.length<5||acc!=='none')layers(d).forEach((x,i)=>{const sp=el('span','pf-acc',x.kind==='custom'||x.kind==='helm'?'':ACCS[x.kind].e);if(x.kind==='custom'||x.kind==='helm'){const im=el('img');im.src=x.kind==='helm'?helmetImage:safeSticker(x.image);im.alt='';sp.append(im)}sp.dataset.layerIndex=String(i);sp.style.setProperty('--ax',x.ax??0);sp.style.setProperty('--ay',x.ay??-.52);sp.style.setProperty('--as',x.size||1);sp.style.zIndex=String(i+4);ring.append(sp)});return ring;
  };
  accDrag=function(ring){ring.querySelectorAll('.pf-acc').forEach(a=>{const i=+a.dataset.layerIndex;a.classList.add('drag');a.title='Перетащите или дважды нажмите, чтобы удалить';a.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const entry=editable()[i];if(!entry)return;activeLayer=i;try{a.setPointerCapture(e.pointerId)}catch(_){}const r=ring.getBoundingClientRect(),sz=r.width||96,cx=r.left+sz/2,cy=r.top+sz/2,sx=e.clientX,sy=e.clientY;let moved=false;
    const mv=ev=>{moved||=Math.hypot(ev.clientX-sx,ev.clientY-sy)>5;entry.ax=+Math.max(-1.5,Math.min(1.5,(ev.clientX-cx)/sz)).toFixed(3);entry.ay=+Math.max(-1.15,Math.min(1.4,(ev.clientY-cy)/sz)).toFixed(3);a.style.setProperty('--ax',entry.ax);a.style.setProperty('--ay',entry.ay)};
    const up=ev=>{a.removeEventListener('pointermove',mv);a.removeEventListener('pointerup',up);a.removeEventListener('pointercancel',up);let now=Date.now();if(ev.type==='pointerup'&&!moved&&lastTap.index===i&&now-lastTap.at<400){editable().splice(i,1);activeLayer=Math.max(0,Math.min(i,editable().length-1));lastTap={index:-1,at:0};sync();prSave();renderProfileModal()}else{lastTap=!moved?{index:i,at:now}:{index:-1,at:0};sync();prSave()}};
    a.addEventListener('pointermove',mv);a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up)}})};
  const style=document.createElement('style');style.textContent=`.pf-acc img,.pf-tile .em img{display:block;width:1em;height:1em;object-fit:contain}.pf-ring:not(.noframe) .pf-face{inset:calc(var(--sz,96px)*var(--frame-fraction,.07))}.pf-ring.frame-custom-animate .pf-bg::before{inset:-50%;animation:spin 5s linear infinite}.pf-ring.frame-image .pf-bg::before{inset:0}.pf-ring.frame-static .pf-bg,.pf-ring.frame-static .pf-bg::before{animation:none!important}@media(prefers-reduced-motion:reduce){.pf-ring .pf-bg,.pf-ring .pf-bg::before{animation:none!important}}`;document.head.append(style);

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

  style.textContent+=`.custom-ornament-line{display:flex;align-items:end;gap:8px;flex-wrap:wrap;margin:10px 0}.custom-ornament-line label{display:grid;gap:5px;flex:1;min-width:180px}.custom-ornament-line input{width:100%;min-height:42px}.custom-ornament-line button{min-height:42px}`;
  const moodHero=S33.hero;S33.hero=function(d){const h=moodHero(d),status=h.querySelector('.pf-status'),icon=moodIcon(d.mood);if(status&&icon){status.replaceChildren(icon);if(d.status)status.append(document.createTextNode(' '+d.status))}return h};
  const original=prEdit;
  prEdit=function(body,again,refreshHero){
    const refreshCard = () => {
      const side = body.closest('.s33-profile-card')?.querySelector('.s33-profile-side');
      const hero = side?.firstElementChild;
      if (hero && typeof S33 !== 'undefined' && typeof ownData === 'function') hero.replaceWith(S33.hero(ownData()));
      else refreshHero();
    };
    original(body,again,refreshCard);
    const heading=text=>[...body.children].find(n=>n.classList.contains('sec')&&n.textContent.trim()===text);
    const avatarHeading=heading('Аватар');
    if(avatarHeading){const row=avatarHeading.nextElementSibling,photo=[...row.querySelectorAll('button')].find(b=>b.textContent.trim()==='Своё фото');if(photo){const accountPhoto=!!ACC.user?.avatar,localPhoto=!!PR.avatarImg,current=avSel();photo.disabled=false;photo.style.opacity='';photo.classList.toggle('act',current==='account'||(!accountPhoto&&current==='local'));photo.title=accountPhoto?'Выбрать фото аккаунта':localPhoto?'Выбрать загруженное фото':'Загрузить фото';photo.onclick=()=>{if(ACC.user?.avatar)PR.av='account';else if(PR.avatarImg)PR.av='local';else{const upload=[...body.querySelectorAll('label.fbtn')].find(x=>x.querySelector('.ftx')?.textContent.trim()==='Загрузить фото');if(upload)upload.querySelector('input[type=file]')?.click();else toast('Загрузи фото в разделе аватара');return}prSave();again()};if(accountPhoto&&localPhoto){const local=el('button','kbtn'+(current==='local'?' act':''),'Загруженное фото');local.type='button';local.onclick=()=>{PR.av='local';prSave();again()};row.append(local)}}}
    const moodHeading=heading('Настроение и статус');if(moodHeading){const grid=moodHeading.nextElementSibling;for(const button of grid?.querySelectorAll('button')||[]){const value=button.textContent.trim(),icon=moodIcon(value),i=moodValues.indexOf(value);if(icon){button.setAttribute('aria-label',moodNames[i]);button.replaceChildren(icon)}}}
    const frameHeading=heading('Рамка аватара');
    if(frameHeading){const grid=frameHeading.nextElementSibling,row=el('label','srow'),label=el('span','','Толщина рамки'),range=el('input');range.type='range';range.min='0';range.max='16';range.step='1';range.value=Number.isInteger(PR.frameWidth)?PR.frameWidth:7;range.setAttribute('aria-label','Толщина рамки');range.oninput=()=>{PR.frameWidth=+range.value;prSave();refreshCard()};row.append(label,range);grid.after(row);const line=el('label','srow'),check=el('input');check.type='checkbox';check.checked=PR.frameAnimate!==false;check.onchange=()=>{PR.frameAnimate=check.checked;prSave();refreshCard()};line.append(check,el('span','','Анимация рамки'));row.after(line)}
    if(frameHeading){const grid=frameHeading.nextElementSibling,buttons=[...grid.querySelectorAll('button')],custom=buttons[Object.keys(FRAMES).indexOf('custom')];if(custom)custom.onclick=()=>{if(!safeFrame(PR.frameImage)){toast('Сначала загрузите свою рамку');return}PR.frame='custom';prSave();again()};const label=el('label','srow'),file=el('input');file.type='file';file.accept='image/png,image/webp';file.setAttribute('aria-label','Своя рамка');file.onchange=()=>{const f=file.files?.[0];if(!f)return;if(!['image/png','image/webp'].includes(f.type)||f.size>5*1024*1024){toast('Выберите PNG или WebP до 5 МБ');return}const reader=new FileReader();reader.onload=()=>{const im=new Image();im.onload=()=>{let data='';for(const side of [180,140,100,72]){const c=document.createElement('canvas');c.width=c.height=side;c.getContext('2d').drawImage(im,0,0,side,side);data=c.toDataURL('image/png');if(data.length<=80000)break}if(!safeFrame(data)){toast('Не удалось уменьшить рамку');return}PR.frameImage=data;PR.frame='custom';prSave();again()};im.onerror=()=>toast('Не удалось открыть картинку');im.src=String(reader.result)};reader.readAsDataURL(f)};label.append(el('span','','Своя рамка: PNG или WebP с прозрачным центром'),file);grid.after(label)}
    const ornamentHeading=heading('Украшение');
    if(ornamentHeading){const grid=ornamentHeading.nextElementSibling;let n=grid.nextElementSibling;while(n&&!n.classList.contains('sec')){let next=n.nextElementSibling;n.remove();n=next}const arr=editable();activeLayer=Math.max(0,Math.min(activeLayer,arr.length-1));[...grid.querySelectorAll('button')].forEach((b,i)=>{const key=Object.keys(ACCS)[i];if(key==='helm'){const visual=b.querySelector('.em');if(visual){const img=el('img');img.src=helmetImage;img.alt='';visual.replaceChildren(img)}}b.onclick=()=>{if(key==='custom'){toast('Загрузите своё украшение ниже');return}if(key==='none'){PR.decorations=[];activeLayer=0}else if(editable().length<8){const def=ACCS[key].pos==='top'?[0,-.52]:[.36,.36];editable().push({kind:key,ax:def[0],ay:def[1],size:1});activeLayer=editable().length-1}else{toast('Можно добавить до 8 украшений');return}sync();prSave();again()}});
      const customLabel=el('label','srow'),customFile=el('input');customFile.type='file';customFile.accept='image/png,image/webp';customFile.setAttribute('aria-label','Свое украшение');customFile.onchange=()=>{const f=customFile.files?.[0];if(!f)return;if(editable().length>=8||editable().filter(x=>x.kind==='custom').length>=4){toast('До 8 украшений, из них до 4 своих');return}if(!['image/png','image/webp'].includes(f.type)||f.size>5*1024*1024){toast('Выберите PNG или WebP до 5 МБ');return}const reader=new FileReader();reader.onload=()=>{const im=new Image();im.onload=()=>{let data='';for(const side of [96,72,56,40]){let c=document.createElement('canvas');c.width=c.height=side;c.getContext('2d').drawImage(im,0,0,side,side);data=c.toDataURL('image/png');if(data.length<=15000)break}if(!safeSticker(data)){toast('Не удалось уменьшить изображение');return}editable().push({kind:'custom',image:data,ax:0,ay:-.52,size:1});activeLayer=editable().length-1;sync();prSave();again()};im.onerror=()=>toast('Не удалось открыть картинку');im.src=String(reader.result)};reader.readAsDataURL(f)};customLabel.append(el('span','','Свое украшение: PNG или WebP'),customFile);grid.after(customLabel);
      const line=el('div','custom-ornament-line'),label=el('label','','Свой символ или эмодзи'),input=el('input','ti'),add=el('button','kbtn','Добавить из строки');input.type='text';input.maxLength=64;input.placeholder='Введите символ или эмодзи';add.type='button';label.append(input);line.append(label,add);customLabel.before(line);
      add.onclick=()=>{const value=input.value.trim();if(!value){toast('Введи символ или эмодзи');return}if(editable().length>=8||editable().filter(x=>x.kind==='custom').length>=4){toast('До 8 украшений, из них до 4 своих');return}const image=symbolSticker(value);if(!safeSticker(image)){toast('Не удалось создать украшение');return}editable().push({kind:'custom',image,ax:0,ay:-.52,size:1});activeLayer=editable().length-1;sync();prSave();again()};input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();add.click()}};
      const panel=el('div','orn-layers');panel.append(el('p','mut','До 8 украшений. Дважды нажмите на украшение, чтобы удалить его. Порядок слоёв можно менять стрелками.'));
      arr.forEach((x,i)=>{const row=el('div','srow'),select=el('button','kbtn'+(i===activeLayer?' act':''),`${i+1}. ${x.kind==='helm'?'':ACCS[x.kind].e} ${ACCS[x.kind].n}`),down=el('button','kbtn','↓'),up=el('button','kbtn','↑'),remove=el('button','kbtn','×');select.type=down.type=up.type=remove.type='button';select.onclick=()=>{activeLayer=i;again()};down.onclick=()=>{if(i>0){[arr[i-1],arr[i]]=[arr[i],arr[i-1]];activeLayer=i-1;sync();prSave();again()}};up.onclick=()=>{if(i<arr.length-1){[arr[i+1],arr[i]]=[arr[i],arr[i+1]];activeLayer=i+1;sync();prSave();again()}};remove.onclick=()=>{arr.splice(i,1);activeLayer=Math.max(0,Math.min(i,arr.length-1));sync();prSave();again()};row.append(select,down,up,remove);panel.append(row)});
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

/* Mood images adapted from Noto Emoji, Copyright Google LLC and contributors.
Licensed under Apache License 2.0; https://github.com/googlefonts/noto-emoji
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

*/
