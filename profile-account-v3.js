(() => {
  if (typeof renderProfileModal !== 'function' || typeof renderAccount !== 'function' || typeof S33 === 'undefined') return;
  const oldHero = S33.hero;
  S33.hero = d => {
    const hero = oldHero(d);
    const dateValue = d.own ? (ACC.user?.createdAt || ACC.user?.created_at || d.since) : (d.createdAt || d.created_at || d.since);
    const date = dateValue ? new Date(dateValue) : null;
    if (date && Number.isFinite(date.getTime()) && date.getFullYear() > 2000 && !d.hidden?.includes('since')) {
      const note = el('p', 'mut zomb-joined', 'На zomb с ' + date.toLocaleDateString('ru-RU'));
      const top = hero.querySelector('.pf-top'), bio = top?.querySelector('.pf-bio');
      if (bio) bio.after(note); else if (top) { const auth = top.querySelector('.s33-auth'); if (auth) auth.before(note); else top.append(note); }
    }
    return hero;
  };
  S33.openAccountProfile = async (value, onError) => {
    try {
      const pid = String(value || '').trim().replace(/^#/, '');
      if (!/^[A-Za-z0-9_-]{1,80}$/.test(pid)) throw Error('Проверьте ID игрока.');
      if (!CLOUD33.ready && !await CLOUD33.probe()) throw Error('Не удалось подключиться к профилям. Проверьте интернет и попробуйте снова.');
      const result = await CLOUD33.api('/profiles/' + encodeURIComponent(pid));
      if (!result?.profile || typeof result.profile !== 'object') throw Error('Профиль не найден или недоступен.');
      if ($('#profile-modal').hidden) openProfileModal();
      if (result.profile.face?.k === 'icon') result.profile.face = {k:'img', src:S33.profileIcon(result.profile.face.i)};
      VIEW = {...result.profile, own:0, accountId:pid, hidden:result.hidden || [], token:'ac1.' + pid};
      renderProfileModal();
      return true;
    } catch (error) {
      const text = error?.message || 'Не удалось открыть профиль.';
      if (onError) onError(text); else toast(text);
      return false;
    }
  };
  const oldAccount = renderAccount;
  renderAccount = function(host, profileMode=false) {
    if (profileMode && ACC.user && (ACC.panel === 'home' || ACC.panel === 'invites')) ACC.panel = 'security';
    oldAccount(host, profileMode);
    if (!profileMode || !ACC.user) return;
    const sec = host.querySelector('.accbox'); if (!sec) return;
    const nav = [...sec.querySelectorAll(':scope > .mrow')].find(row => [...row.querySelectorAll('button')].some(b => b.textContent.trim() === 'Вход и безопасность'));
    if (nav) for (const button of [...nav.querySelectorAll('button')]) if (button.textContent.trim() === 'Аккаунт') button.remove();
    if (ACC.user.locked) return;
    if (ACC.panel === 'security') { sec.append(el('div','sec','Синхронизация')); CLOUD33.panel(sec); }
    if (ACC.panel === 'friends') {
      const box = el('div','zomb-profile-lookup'), title = el('div','sec','Открыть профиль');
      const input = el('input','ti'); input.placeholder = 'ID или ссылка на профиль'; input.setAttribute('aria-label','ID или ссылка на профиль'); input.maxLength=10000;
      const message = el('p','mut'); message.setAttribute('role','status');
      const button = S33.btn('Открыть профиль', async () => {
        const value=input.value.trim(); message.textContent=''; if (!value) {message.textContent='Введите ID или ссылку на профиль.';return;}
        const link = /[#&?]profile=([^&\s]+)/.exec(value); let token=value;
        if (link) { try { token=decodeURIComponent(link[1]); } catch (_) { message.textContent='Неверная ссылка на профиль.';return; } }
        if (token.startsWith('pf1.')) { try { const d=prParse(token); openView(d); } catch (_) {message.textContent='Ссылка на профиль повреждена.'} return; }
        if (token.startsWith('ac1.')) token=token.slice(4);
        button.disabled=true; try {await S33.openAccountProfile(token, text => {message.textContent=text})} finally {button.disabled=false}
      });
      input.onkeydown = ev => { if (ev.key === 'Enter') {ev.preventDefault(); button.click();} };
      box.append(title,input,button,message,S33.btn('Скопировать ссылку на свой профиль',()=>copyText(prLink(),'Ссылка скопирована'))); const query=sec.querySelector('input[placeholder="Найти по нику или ID"]');
      if (query) query.before(box); else sec.append(box);
    }
  };
  const oldRender = renderProfileModal;
  renderProfileModal = function() {
    if (!VIEW && PTAB === 'view') PTAB = 'edit';
    oldRender();
    const root = $('#profile-modal'); if (!root || root.hidden) return;
    const tabs = root.querySelector('.pf-tabs');
    if (!VIEW && tabs) for (const button of [...tabs.querySelectorAll('button')]) {
      const text = button.textContent.trim();
      if (text === 'Профиль') button.remove();
      else if (text === 'Вход и безопасность') button.textContent='Аккаунт';
    }
    if (VIEW && tabs) {const back=tabs.querySelector('button'); if (back) back.onclick=()=>{VIEW=null;PTAB='acc';ACC.panel='friends';renderProfileModal()};}
    const body = root.querySelector('.pf-body');
    if (body) for (const p of [...body.children]) if (p.tagName==='P' && p.textContent.trim().startsWith('На zomb с ')) p.remove();
  };
})();
