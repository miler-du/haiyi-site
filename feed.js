'use strict';
// 官網內容：從資料庫讀「已審」文章與「已發布」情境題（public.site_feed），放進首頁、學院、文章頁、題目頁。
// 讀不到資料時，頁面維持原本的靜態內容。
const HAIYI_SUPA = 'https://ageqvibgssqrrjstagik.supabase.co';
const HAIYI_KEY = 'sb_publishable_n3_zp9pdNlda0b41yLPvWw_4PERQ6vc';
(() => {
  const S = HaiyiStory, esc = S.esc, L = () => (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'zh';
  const zh = () => L() === 'zh';
  let FEED = null, failed = false;
  const CAT = {news: ['市場消息', 'Market news'], policy: ['政策與數據', 'Policy & data'], column: ['專欄', 'Column']};
  const cat = c => (CAT[c] || CAT.news)[zh() ? 0 : 1];
  const summary = a => { const s = String(a || '').split(/(?<=[。！？])/).slice(0, 2).join(''); return s.length > 150 ? s.slice(0, 148) + '…' : s; };
  const safeUrl = u => /^https:\/\/[^\s"'<>]+$/.test(u || '') ? u : '';
  async function load() {
    try { const c = JSON.parse(sessionStorage.getItem('haiyi.feed') || 'null'); if (c && Date.now() - c.at < 300000) return c.d; } catch (e) {}
    const r = await fetch(HAIYI_SUPA + '/rest/v1/rpc/site_feed', {method: 'POST', headers: {apikey: HAIYI_KEY, 'Content-Type': 'application/json'}, body: '{}'});
    if (!r.ok) throw Error('feed ' + r.status);
    const d = await r.json();
    try { sessionStorage.setItem('haiyi.feed', JSON.stringify({at: Date.now(), d})); } catch (e) {}
    return d;
  }
  function item(a) {
    return `<div class="row list"><div><small>${esc(a.published_date)}　·　${esc(cat(a.category))}</small><h3><a href="/news/?a=${encodeURIComponent(a.slug)}${zh() ? '' : '&en'}">${esc(a.title)}</a></h3><p>${esc(summary(a.article))}</p></div><a class="cyan" href="/news/?a=${encodeURIComponent(a.slug)}${zh() ? '' : '&en'}">${zh() ? '閱讀' : 'Read'} →</a></div>`;
  }
  // 讓原本的「最新消息」改用已審文章
  const staticNews = typeof newsList === 'function' ? newsList : null;
  newsList = function () {
    if (!FEED || !FEED.articles?.length) return staticNews ? staticNews() : '';
    return FEED.articles.slice(0, 3).map(item).join('') + `<p><a class="cyan" href="/news/${zh() ? '' : '?en'}">${zh() ? '看全部已審文章' : 'All reviewed articles'} →</a></p>`;
  };
  if (typeof I18N !== 'undefined') { I18N.zh.demo = '經人工審稿後發布，依日期排序'; I18N.en.demo = 'Published after editorial review, newest first'; }
  function stories(title = true) {
    const qs = FEED?.quizzes || [];
    if (!qs.length) return '';
    return `<section id="stories" class="stories">${title ? `<h2>${zh() ? '情境故事題' : 'Story scenarios'}</h2><p class="dim">${zh() ? '從生活裡的價格出發，先選再看線索。沒有標準答案、不計分。' : 'Start from everyday prices. Choose first, then check the clues. No score.'}</p>` : ''}<div class="story-grid">${qs.map(q => S.teaser(q, L())).join('')}</div></section>`;
  }
  function newsPage() {
    const p = new URLSearchParams(location.search), slug = p.get('a'), main = document.querySelector('main');
    const list = FEED?.articles || [];
    const back = `<p><a class="cyan" href="/news/${zh() ? '' : '?en'}">← ${zh() ? '全部文章' : 'All articles'}</a></p>`;
    if (slug) {
      const a = list.find(x => x.slug === slug);
      if (!a) { main.innerHTML = `<section>${back}<h1>${zh() ? '找不到這篇文章' : 'Article not found'}</h1><p>${zh() ? '可能已撤下或尚未審核。' : 'It may have been withdrawn or not yet reviewed.'}</p></section>`; return; }
      document.title = a.title + ' · HAIYI';
      const src = safeUrl(a.source);
      main.innerHTML = `<article class="news-article">${back}<small>${esc(a.published_date)}　·　${esc(cat(a.category))}</small><h1>${esc(a.title)}</h1>${String(a.article).split(/\n+/).map(x => `<p>${esc(x)}</p>`).join('')}
        <p class="dim">${zh() ? '資料來源' : 'Source'}：${src ? `<a class="cyan" href="${esc(src)}" target="_blank" rel="noopener">${esc(a.origin || src)}</a>` : esc(a.origin || '')}</p>
        <p class="dim">${zh() ? '本文為事實整理與閱讀方法，不構成任何投資建議或買賣邀約。' : 'This is a factual summary and reading guide, not investment advice.'}</p></article>`;
      return;
    }
    document.title = (zh() ? '市場消息' : 'Market news') + ' · HAIYI';
    main.innerHTML = `<section><h1>${zh() ? '市場消息' : 'Market news'}</h1><p class="dim">${esc(t('demo'))}</p>${list.length ? list.map(item).join('') : `<p>${failed ? (zh() ? '暫時讀不到文章，請稍後再試。' : 'Articles are unavailable right now.') : (zh() ? '載入中…' : 'Loading…')}</p>`}</section>`;
  }
  function storyPage() {
    const p = new URLSearchParams(location.search), slug = p.get('s'), main = document.querySelector('main');
    const qs = FEED?.quizzes || [], q = qs.find(x => x.slug === slug) || (!slug && qs[0]);
    if (!q) { main.innerHTML = `<section><h1>${zh() ? '情境故事題' : 'Story scenarios'}</h1>${FEED ? `<p>${zh() ? '找不到這一題。' : 'Scenario not found.'}</p>` + stories(false) : `<p>${failed ? (zh() ? '暫時讀不到題目。' : 'Unavailable right now.') : (zh() ? '載入中…' : 'Loading…')}</p>`}</section>`; return; }
    document.title = S.tr(q.data.title, L()) + ' · HAIYI';
    main.innerHTML = `<div class="story-stage"></div>${qs.length > 1 ? `<section><h2>${zh() ? '更多情境故事題' : 'More scenarios'}</h2><div class="story-grid">${qs.filter(x => x !== q).map(x => S.teaser(x, L())).join('')}</div></section>` : ''}<p><a class="cyan" href="/academy/${zh() ? '?zh' : '?en'}#concept">← HAIYI ${zh() ? '學院' : 'Academy'}</a></p>`;
    S.mount(main.querySelector('.story-stage'), q.data, L());
  }
  function augment() {
    const main = document.querySelector('main'); if (!main) return;
    if (PAGE >= 4) document.title = ({4: zh() ? '市場消息' : 'Market news', 5: zh() ? '情境故事題' : 'Story scenarios', 6: zh() ? '官網控制台' : 'Site console'})[PAGE] + ' · HAIYI';
    if (PAGE === 0 && FEED?.quizzes?.length && !document.getElementById('stories')) {
      const snap = main.querySelector('.grid.four')?.closest('section');
      if (snap) snap.insertAdjacentHTML('afterend', stories());
    }
    if (PAGE === 1 && typeof tab !== 'undefined' && tab === 0 && FEED?.quizzes?.length && !document.getElementById('stories')) {
      const tabs = main.querySelector('.tabs');
      if (tabs) tabs.insertAdjacentHTML('afterend', stories());
    }
    if (PAGE === 4) newsPage();
    if (PAGE === 5) storyPage();
  }
  const baseRender = render;
  render = function () { baseRender(); augment(); };
  if (typeof academy === 'function') { const baseAcademy = academy; academy = function () { baseAcademy(); augment(); }; }
  augment();
  load().then(d => { FEED = d; render(); }).catch(() => { failed = true; if (PAGE >= 4) augment(); });
})();
