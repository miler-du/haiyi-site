'use strict';
// HAIYI 官網控制台：Google 登入（Supabase Auth）→ 管理員才能審稿、管理情境故事題、看操作紀錄。
// 權限在資料庫檢查（fx.admins）；這個頁面只是介面，沒有任何金鑰以外的機密。
(() => {
  const SUPA = HAIYI_SUPA, KEY = HAIYI_KEY, KEYNAME = 'haiyi.admin.session';
  const esc = HaiyiStory.esc, main = document.querySelector('main');
  let session = null, me = null, view = 'review', stage = 'pending', queue = null, quizzes = null, editing = null, picked = new Set();
  const say = (msg, bad) => { const el = document.querySelector('.adm-msg'); if (el) { el.textContent = msg; el.className = 'adm-msg ' + (bad ? 'bad' : 'ok'); } };
  const save = s => { session = s; try { s ? localStorage.setItem(KEYNAME, JSON.stringify(s)) : localStorage.removeItem(KEYNAME); } catch (e) {} };
  function readHash() {
    if (!location.hash.includes('access_token=') && !location.hash.includes('error')) return;
    const h = new URLSearchParams(location.hash.slice(1));
    history.replaceState(null, '', location.pathname + location.search);
    if (h.get('error')) { main.dataset.err = h.get('error_description') || h.get('error'); return; }
    save({access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_at: Number(h.get('expires_at')) || (Date.now() / 1000 + Number(h.get('expires_in') || 3600))});
  }
  async function refresh() {
    if (!session?.refresh_token) throw Error('login');
    const r = await fetch(SUPA + '/auth/v1/token?grant_type=refresh_token', {method: 'POST', headers: {apikey: KEY, 'Content-Type': 'application/json'}, body: JSON.stringify({refresh_token: session.refresh_token})});
    if (!r.ok) { save(null); throw Error('login'); }
    const d = await r.json();
    save({access_token: d.access_token, refresh_token: d.refresh_token, expires_at: d.expires_at || (Date.now() / 1000 + d.expires_in)});
  }
  async function token() {
    if (!session) throw Error('login');
    if (session.expires_at - Date.now() / 1000 < 60) await refresh();
    return session.access_token;
  }
  async function rpc(name, args = {}) {
    const go = async () => fetch(SUPA + '/rest/v1/rpc/' + name, {method: 'POST', headers: {apikey: KEY, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json'}, body: JSON.stringify(args)});
    let r = await go();
    if (r.status === 401) { await refresh(); r = await go(); }
    const d = await r.json().catch(() => null);
    if (!r.ok) throw Error(d?.message || ('HTTP ' + r.status));
    return d;
  }
  function login() {
    const back = location.origin + '/admin/';
    location.href = SUPA + '/auth/v1/authorize?provider=google&redirect_to=' + encodeURIComponent(back);
  }
  async function logout() {
    try { await fetch(SUPA + '/auth/v1/logout', {method: 'POST', headers: {apikey: KEY, Authorization: 'Bearer ' + session.access_token}}); } catch (e) {}
    save(null); me = null; draw();
  }
  // ---------- 畫面 ----------
  function shell(inner) {
    main.innerHTML = `<section class="adm"><div class="adm-head"><div><small class="cyan">HAIYI ${'控制台'}</small><h1>官網控制台</h1></div>
      ${me ? `<div class="adm-user"><span>${esc(me.email || '')}</span><button class="btn" data-a="logout">登出</button></div>` : ''}</div>
      <p class="adm-msg" role="status" aria-live="polite"></p>${inner}</section>`;
  }
  function gate(msg = '') {
    shell(`<div class="adm-card"><h2>管理員登入</h2><p>用你的 Google 帳號登入。只有管理員名單裡的帳號能進入控制台；登入後會一直保持，不用每次收信。</p>
      ${msg ? `<p class="bad">${esc(msg)}</p>` : ''}<button class="btn main" data-a="login">使用 Google 帳號登入</button>
      <p class="dim">一般讀者不用登入，就能瀏覽官網與練習。</p></div>`);
  }
  function tabs() {
    const c = queue?.counts || {};
    return `<nav class="adm-tabs" aria-label="控制台">${[['review', `審稿（待審 ${c.pending || 0}）`], ['quiz', `情境題（${quizzes?.length ?? '…'}）`], ['log', '操作紀錄']].map(([k, n]) => `<button data-v="${k}" class="${view === k ? 'on' : ''}">${n}</button>`).join('')}</nav>`;
  }
  function reviewView() {
    const c = queue?.counts || {}, items = queue?.items || [];
    const st = [['pending', '待審'], ['approved', '已發布'], ['rejected', '已退回']];
    return `<div class="adm-sub">${st.map(([k, n]) => `<button data-s="${k}" class="${stage === k ? 'on' : ''}">${n} ${c[k] || 0}</button>`).join('')}</div>
      ${stage === 'pending' && items.length ? `<div class="adm-bulk"><label><input type="checkbox" data-a="all" ${picked.size && picked.size === items.length ? 'checked' : ''}> 全選</label>
        <button class="btn main" data-a="bulk-approve" ${picked.size ? '' : 'disabled'}>通過並發布選取的 ${picked.size} 篇</button>
        <button class="btn" data-a="bulk-reject" ${picked.size ? '' : 'disabled'}>退回選取的 ${picked.size} 篇</button></div>` : ''}
      ${items.length ? items.map(card).join('') : `<p class="dim">${queue ? '這裡沒有文章。' : '載入中…'}</p>`}`;
  }
  function card(a) {
    const ed = editing === a.slug, src = /^https:\/\//.test(a.source || '') ? a.source : '';
    return `<article class="adm-card" data-slug="${esc(a.slug)}">
      <div class="adm-meta">${stage === 'pending' ? `<input type="checkbox" data-pick="${esc(a.slug)}" ${picked.has(a.slug) ? 'checked' : ''} aria-label="選取">` : ''}
        <small>${esc(a.category)}　·　${esc(a.published_date || '')}　·　送審 ${esc(String(a.submitted || '').slice(0, 16).replace('T', ' '))}</small></div>
      ${ed ? `<label>標題<input class="in" name="title" value="${esc(a.title)}" maxlength="200"></label><label>內文<textarea class="in" name="article" rows="9">${esc(a.article)}</textarea></label>`
        : `<h3>${esc(a.title)}</h3><p class="adm-body">${esc(a.article)}</p>`}
      <p class="dim">來源：${src ? `<a class="cyan" href="${esc(src)}" target="_blank" rel="noopener">${esc(a.origin || src)}</a>` : esc(a.origin || '')}</p>
      <div class="buttons">${stage !== 'approved' ? `<button class="btn main" data-d="approved">${ed ? '存修改並發布' : '通過並發布'}</button>` : ''}
        ${stage !== 'rejected' ? `<button class="btn" data-d="rejected">${stage === 'approved' ? '撤下' : '退回'}</button>` : ''}
        ${stage !== 'pending' ? `<button class="btn" data-d="pending">改回待審</button>` : ''}
        ${ed ? `<button class="btn" data-a="cancel">取消編輯</button>` : `<button class="btn" data-a="edit">編輯文字</button>`}</div></article>`;
  }
  // 情境題：一欄同時寫中英文，用「｜」分開，例如「新採購｜New orders」
  const pair = p => !p ? '' : typeof p === 'string' ? p : (p.en && p.en !== p.zh ? `${p.zh || ''}｜${p.en}` : (p.zh || ''));
  const unpair = s => { const [zh, en] = String(s || '').split(/[｜|]/).map(x => x.trim()); return zh ? {zh, en: en || zh} : null; };
  function quizList() {
    const label = {draft: '草稿', published: '已發布', archived: '已封存'};
    return `<div class="buttons"><button class="btn main" data-a="new">新增題目</button><button class="btn" data-a="import">貼上 JSON 匯入</button></div>
      ${(quizzes || []).map(q => `<article class="adm-card row"><div><small>${esc(q.slug)}　·　${label[q.status] || q.status}　·　排序 ${q.sort}</small><h3>${esc(q.data?.title?.zh || '')}</h3></div>
        <div class="buttons"><button class="btn" data-q="${esc(q.slug)}">編輯</button>${q.status === 'published' ? `<a class="btn" href="/story/?s=${encodeURIComponent(q.slug)}" target="_blank" rel="noopener">在官網打開</a>` : ''}</div></article>`).join('') || '<p class="dim">還沒有題目。</p>'}`;
  }
  function quizForm(q) {
    const d = q.data || {}, clues = d.clues?.length ? d.clues : [{}, {}, {}];
    const F = (name, label, val, hint = '') => `<label>${label}${hint ? `<small class="dim">　${hint}</small>` : ''}<input class="in" name="${name}" value="${esc(val ?? '')}"></label>`;
    return `<form class="adm-form" data-form="quiz">
      <div class="grid2">${F('slug', '網址代號', q.slug || '', '英文小寫、數字、- ，例如 ep02-milk-tea')}${F('sort', '排序', q.sort ?? 100, '數字小的排前面')}</div>
      <p class="dim">每一欄可以同時寫中文和英文，用「｜」分開，例如：新採購｜New orders。只寫中文也可以。</p>
      <div class="grid2">${F('series', '系列', pair(d.series), '例如 櫃檯後面｜Behind the Counter')}${F('episode', '集數', d.episode || '', '例如 EP02')}</div>
      ${F('title', '題目標題', pair(d.title))}${F('question', '提問', pair(d.question), '例如 換你定價，你怎麼選？')}
      <label>選項<small class="dim">　一行一個，2～6 個</small><textarea class="in" name="choices" rows="4">${esc((d.choices || []).map(pair).join('\n'))}</textarea></label>
      <fieldset><legend>線索（依序顯示）</legend>${clues.map((c, i) => `<div class="adm-clue" data-clue="${i}"><b>線索 ${i + 1}</b>
        ${F('c_label', '小標', pair(c.label))}${F('c_title', '標題', pair(c.title))}
        <label>說明<textarea class="in" name="c_body" rows="2">${esc(pair(c.body))}</textarea></label>
        <div class="grid2">${F('c_hint', '提示（可空白）', pair(c.hint))}${F('c_image', '圖片路徑（可空白）', c.image || '', '例如 /assets/stories/ep02-1.png')}</div>
        <input type="hidden" name="c_art" value="${esc(c.art || '')}"><input type="hidden" name="c_group" value="${c.group ?? ''}"></div>`).join('')}
        <button type="button" class="btn" data-a="add-clue">再加一條線索</button></fieldset>
      ${F('reflection', '反思問題', pair(d.reflection), '例如 你剛剛漏看了哪個線索？')}${F('closing', '結語', pair(d.closing))}
      <div class="grid2">${F('cover', '封面圖路徑', d.cover || '')}<label>插圖風格<select class="in" name="art"><option value="">一般（用圖片路徑）</option><option value="ep01" ${d.art === 'ep01' ? 'selected' : ''}>EP01 剪紙道具</option></select></label></div>
      <label>資料來源<small class="dim">　一行一個：名稱｜https://網址</small><textarea class="in" name="sources" rows="2">${esc((d.sources || []).map(s => `${s.name || ''}｜${s.url || ''}`).join('\n'))}</textarea></label>
      <div class="buttons"><button type="button" class="btn" data-a="preview">預覽</button><button type="button" class="btn" data-st="draft">存成草稿</button>
        <button type="button" class="btn main" data-st="published">儲存並發布</button>${q.slug ? `<button type="button" class="btn" data-st="archived">封存（從官網撤下）</button>` : ''}
        <button type="button" class="btn" data-a="export">複製 JSON</button><button type="button" class="btn" data-a="back">回到列表</button></div>
      <div class="adm-preview"></div></form>`;
  }
  function readForm(form) {
    const v = n => form.querySelector(`[name="${n}"]`)?.value.trim() || '';
    const old = editing?.data || {};
    const clues = [...form.querySelectorAll('.adm-clue')].map(b => {
      const g = n => b.querySelector(`[name="${n}"]`)?.value.trim() || '';
      const c = {label: unpair(g('c_label')), title: unpair(g('c_title')), body: unpair(g('c_body'))};
      if (!c.title && !c.body) return null;
      if (g('c_hint')) c.hint = unpair(g('c_hint'));
      if (g('c_image')) c.image = g('c_image');
      if (g('c_art')) c.art = g('c_art');
      if (g('c_group') !== '') c.group = Number(g('c_group'));
      return c;
    }).filter(Boolean);
    const data = {...old, series: unpair(v('series')), episode: v('episode'), title: unpair(v('title')), question: unpair(v('question')),
      choices: v('choices').split('\n').map(unpair).filter(Boolean), clues, reflection: unpair(v('reflection')), closing: unpair(v('closing')),
      cover: v('cover'), art: v('art'), sources: v('sources').split('\n').map(l => { const [name, url] = l.split(/[｜|]/).map(x => x.trim()); return url ? {name, url} : null; }).filter(Boolean)};
    if (!data.art) delete data.art;
    return {slug: v('slug').toLowerCase(), sort: Number(v('sort')) || 100, data};
  }
  function check(q) {
    if (!/^[a-z0-9][a-z0-9-]{1,60}$/.test(q.slug)) return '網址代號只能用英文小寫、數字和 -，至少 2 個字。';
    if (!q.data.title?.zh) return '請填題目標題。';
    if ((q.data.choices || []).length < 2 || q.data.choices.length > 6) return '選項要 2～6 個。';
    if (!q.data.clues.length) return '至少要一條線索。';
    const bad = [q.data.cover, ...q.data.clues.map(c => c.image)].filter(x => x && !/^\/[A-Za-z0-9_./-]+\.(png|jpe?g|webp|svg)$/.test(x));
    if (bad.length) return '圖片路徑要放在官網裡，用 / 開頭，例如 /assets/stories/ep02.png。';
    if (q.data.sources.some(s => !/^https:\/\//.test(s.url))) return '資料來源網址要用 https:// 開頭。';
    const words = ['保證獲利', '穩賺', '零風險', '勝率', '報酬率', '帶單', '跟單', '明牌', '目標價', '建議買進', '建議賣出', '即時報價', '真實行情', '推薦碼', '返佣', '假錢'];
    const text = JSON.stringify(q.data), hit = words.filter(w => text.includes(w));
    if (hit.length) return '內容有合規禁用詞：' + hit.join('、') + '。如果是否定句（例如「不保證獲利」）請改寫成不含這個詞的說法。';
    return '';
  }
  function logView(items) {
    const name = {'article.approved': '通過文章', 'article.rejected': '退回／撤下文章', 'article.pending': '文章改回待審', 'quiz.published': '發布題目', 'quiz.draft': '題目存草稿', 'quiz.archived': '封存題目'};
    return items.length ? `<table class="adm-log"><thead><tr><th>時間</th><th>動作</th><th>對象</th><th>備註</th></tr></thead><tbody>${items.map(l => `<tr><td>${esc(new Date(l.at).toLocaleString('zh-TW', {hour12: false}))}</td><td>${esc(name[l.action] || l.action)}</td><td>${esc(l.target || '')}</td><td>${l.detail?.title_changed || l.detail?.article_changed ? '有修改文字' : l.detail?.from ? '原本：' + esc(l.detail.from) : ''}</td></tr>`).join('')}</tbody></table>` : '<p class="dim">還沒有紀錄。</p>';
  }
  async function draw() {
    if (!session) return gate(main.dataset.err ? '登入失敗：' + main.dataset.err : '');
    if (!me) {
      try {
        const u = await fetch(SUPA + '/auth/v1/user', {headers: {apikey: KEY, Authorization: 'Bearer ' + await token()}}).then(r => r.ok ? r.json() : null);
        const a = await rpc('site_admin_me');
        if (!a?.admin) { const email = u?.email || ''; save(null); return gate(`這個帳號（${email}）沒有管理權限。請換管理員帳號登入。`); }
        me = {email: u?.email};
      } catch (e) { return gate(e.message === 'login' ? '' : '連線失敗，請重新整理再試一次。'); }
    }
    if (view === 'review') {
      shell(tabs() + `<div class="adm-pane">${reviewView()}</div>`);
      if (!queue || queue.stage !== stage) { try { queue = await rpc('site_admin_queue', {p_stage: stage}); queue.stage = stage; picked.clear(); if (!quizzes) quizzes = await rpc('site_admin_quizzes'); shell(tabs() + `<div class="adm-pane">${reviewView()}</div>`); } catch (e) { say('讀取失敗：' + e.message, true); } }
    } else if (view === 'quiz') {
      if (!quizzes) { try { quizzes = await rpc('site_admin_quizzes'); } catch (e) { say('讀取失敗：' + e.message, true); } }
      shell(tabs() + `<div class="adm-pane">${editing ? quizForm(editing) : quizList()}</div>`);
    } else {
      shell(tabs() + '<div class="adm-pane"><p class="dim">載入中…</p></div>');
      try { const l = await rpc('site_admin_log', {p_limit: 100}); main.querySelector('.adm-pane').innerHTML = logView(l); } catch (e) { say('讀取失敗：' + e.message, true); }
    }
  }
  async function decide(slugs, st, edits = {}) {
    const n = slugs.length;
    for (const s of slugs) await rpc('site_admin_decide', {p_slug: s, p_stage: st, p_title: edits.title ?? null, p_article: edits.article ?? null});
    try { sessionStorage.removeItem('haiyi.feed'); } catch (e) {}
    queue = null; editing = null; await draw();
    say({approved: `已通過並發布 ${n} 篇，官網 5 分鐘內會更新。`, rejected: `已處理 ${n} 篇（退回／撤下）。`, pending: `已改回待審 ${n} 篇。`}[st]);
  }
  async function saveQuiz(form, st) {
    const q = readForm(form), err = check(q);
    if (err) return say(err, true);
    if (st === 'published' && !confirm('發布後官網會顯示這一題，確定嗎？')) return;
    try {
      await rpc('site_admin_quiz_save', {p_slug: q.slug, p_status: st, p_sort: q.sort, p_data: q.data});
      try { sessionStorage.removeItem('haiyi.feed'); } catch (e) {}
      quizzes = null; editing = null; view = 'quiz'; await draw();
      say({published: '已發布，官網 5 分鐘內會顯示。', draft: '已存成草稿，官網不會顯示。', archived: '已封存，官網不再顯示。'}[st]);
    } catch (e) { say('儲存失敗：' + e.message, true); }
  }
  main.addEventListener('click', async e => {
    const b = e.target.closest('button,input[type=checkbox]'); if (!b) return;
    const a = b.dataset.a, art = b.closest('[data-slug]'), slug = art?.dataset.slug;
    try {
      if (a === 'login') return login();
      if (a === 'logout') return logout();
      if (b.dataset.v) { view = b.dataset.v; editing = null; return draw(); }
      if (b.dataset.s) { stage = b.dataset.s; queue = null; editing = null; return draw(); }
      if (b.dataset.pick) { b.checked ? picked.add(b.dataset.pick) : picked.delete(b.dataset.pick); return draw(); }
      if (a === 'all') { picked = b.checked ? new Set((queue?.items || []).map(x => x.slug)) : new Set(); return draw(); }
      if (a === 'bulk-approve') { if (confirm(`確定通過並發布 ${picked.size} 篇？`)) await decide([...picked], 'approved'); return; }
      if (a === 'bulk-reject') { if (confirm(`確定退回 ${picked.size} 篇？`)) await decide([...picked], 'rejected'); return; }
      if (a === 'edit') { editing = slug; return draw(); }
      if (a === 'cancel') { editing = null; return draw(); }
      if (b.dataset.d && slug) {
        const edits = {};
        if (editing === slug) { const t = art.querySelector('[name=title]').value.trim(), x = art.querySelector('[name=article]').value.trim(), o = queue.items.find(i => i.slug === slug); if (t !== o.title) edits.title = t; if (x !== o.article) edits.article = x; }
        return decide([slug], b.dataset.d, edits);
      }
      if (a === 'new') { editing = {slug: '', sort: 100, data: {series: {zh: '櫃檯後面', en: 'Behind the Counter'}, choices: [], clues: [{}, {}, {}]}}; return draw(); }
      if (b.dataset.q) { editing = JSON.parse(JSON.stringify(quizzes.find(q => q.slug === b.dataset.q))); return draw(); }
      if (a === 'back') { editing = null; return draw(); }
      if (a === 'add-clue') { const f = b.closest('form'); const q = readForm(f); editing = {...editing, slug: q.slug, sort: q.sort, data: {...q.data, clues: [...q.data.clues, {}]}}; return draw(); }
      if (a === 'preview') { const f = b.closest('form'), q = readForm(f), box = f.querySelector('.adm-preview'); box.innerHTML = '<div class="story-stage"></div>'; HaiyiStory.mount(box.firstChild, q.data, 'zh'); box.scrollIntoView({behavior: 'smooth'}); return; }
      if (a === 'export') { const q = readForm(b.closest('form')); await navigator.clipboard.writeText(JSON.stringify({slug: q.slug, sort: q.sort, data: q.data}, null, 2)); return say('已複製 JSON。'); }
      if (a === 'import') {
        const raw = prompt('貼上題目 JSON（格式和「複製 JSON」相同）：'); if (!raw) return;
        const j = JSON.parse(raw); editing = {slug: j.slug || '', sort: j.sort ?? 100, data: j.data || j}; view = 'quiz'; await draw(); return say('已匯入，請檢查後再存檔。');
      }
      if (b.dataset.st) return saveQuiz(b.closest('form'), b.dataset.st);
    } catch (err) { say('發生錯誤：' + err.message, true); }
  });
  try { session = JSON.parse(localStorage.getItem(KEYNAME) || 'null'); } catch (e) {}
  readHash();
  draw();
})();
