// Раскладка редактора: не меняет и не публикует ранее сохранённую приватность.
(() => {
  if(typeof prEdit !== 'function') return;
  const avatarBase=prAvatar, ownBase=ownData;
  ownData=function(){return {...ownBase(),frameWidth:Number.isInteger(PR.frameWidth)?Math.max(0,Math.min(16,PR.frameWidth)):7,frameAnimate:PR.frameAnimate!==false}};
  prAvatar=function(size,d,frame=d.frame,shape=d.shape,acc=d.acc){
    const ring=avatarBase(size,d,frame,shape,acc);const width=Number.isInteger(d.frameWidth)?Math.max(0,Math.min(16,d.frameWidth)):7;
    ring.style.setProperty('--frame-fraction',String(width/100));
    if(frame!=='none')ring.classList.add(d.frameAnimate===false?'frame-static':'frame-custom-animate');return ring;
  };
  const style=document.createElement('style');style.textContent=`.pf-ring:not(.noframe) .pf-face{inset:calc(var(--sz,96px)*var(--frame-fraction,.07))}.pf-ring.frame-custom-animate .pf-bg::before{inset:-50%;animation:spin 5s linear infinite}.pf-ring.frame-static .pf-bg,.pf-ring.frame-static .pf-bg::before{animation:none!important}@media(prefers-reduced-motion:reduce){.pf-ring .pf-bg,.pf-ring .pf-bg::before{animation:none!important}}`;document.head.append(style);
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
    const frameHeading=heading('Рамка аватара');
    if(frameHeading){const grid=frameHeading.nextElementSibling,row=el('label','srow'),label=el('span','','Толщина рамки'),range=el('input');range.type='range';range.min='0';range.max='16';range.step='1';range.value=Number.isInteger(PR.frameWidth)?PR.frameWidth:7;range.setAttribute('aria-label','Толщина рамки');range.oninput=()=>{PR.frameWidth=+range.value;prSave();refreshCard()};row.append(label,range);grid.after(row);const line=el('label','srow'),check=el('input');check.type='checkbox';check.checked=PR.frameAnimate!==false;check.onchange=()=>{PR.frameAnimate=check.checked;prSave();refreshCard()};line.append(check,el('span','','Анимация рамки'));row.after(line)}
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
  };
})();
