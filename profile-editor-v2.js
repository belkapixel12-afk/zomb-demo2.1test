// Раскладка редактора: не меняет и не публикует ранее сохранённую приватность.
(() => {
  if(typeof prEdit !== 'function') return;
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
