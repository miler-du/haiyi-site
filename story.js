'use strict';
// HAIYI 情境故事題播放器。資料來自資料庫 site.quizzes（data 欄位），格式見 /admin/ 的說明。
// 沿用《櫃檯後面》EP01 的版面與插圖：art 為 'ep01' 時使用原本的剪紙道具，其他題目用 clue.image 或 cover。
const HaiyiStory = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeSrc = s => (typeof s === 'string' && /^\/[A-Za-z0-9_./-]+\.(png|jpe?g|webp|svg)$/.test(s)) ? s : '';
  const tr = (p, lang) => !p ? '' : typeof p === 'string' ? p : (p[lang] || p.zh || '');
  const img = (src, cls = '', alt = '') => safeSrc(src) ? `<img class="${cls}" src="${safeSrc(src)}" alt="${esc(alt)}" draggable="false">` : '';
  const ep = f => `/assets/ep01/${f}.png`;
  function phrase(title) {
    const t = esc(title);
    return t.includes('，') ? t.replace('，', '，<span class="ep-phrase">') + '</span>' : t;
  }
  function art(d, step, key, lang) {
    const clue = d.clues?.[step - 1];
    if (d.art === 'ep01') {
      const meal = img(ep('bento'), 'prop-bento', lang === 'en' ? 'Papercut chicken bento' : '剪紙雞腿飯便當');
      if (key === 'order') return img(ep('purchase-slip'), 'prop-purchase-slip') + img(ep('cyan-ring'), 'prop-cyan-ring') + img(ep('amber-token'), 'prop-amber-token');
      if (key === 'stock' || key === 'packing') return ['old-carton', 'containers'].slice(0, key === 'stock' ? 1 : 2).map((f, i) =>
        `<div class="object ${i === Number(key === 'packing') ? 'current' : ''}">${img(ep(f), 'prop-' + f)}<span>${esc(tr(d.clues[i + 1]?.label, lang))}</span></div>`).join('');
      if (key === 'review') return img(ep('purchase-slip'), 'prop-purchase-slip') + meal + img(ep('old-carton'), 'prop-old-carton');
      return meal + (key === 'intro' ? `<span class="price-tag" aria-hidden="true">+5 <small>${lang === 'en' ? 'NTD' : '元'}</small></span>` : '');
    }
    return img(clue?.image || d.cover, 'story-img', tr(d.title, lang));
  }
  function render(d, state, lang) {
    const L = p => tr(p, lang), clues = d.clues || [], choices = d.choices || [];
    const step = state?.step || 0, clue = clues[step - 1], end = step > clues.length;
    const key = clue?.art || (end ? 'finish' : 'intro');
    const title = clue ? L(clue.title) : end ? L(d.reflection) : L(d.title);
    const group = d.groups?.[clue?.group];
    const meter = Array.from({length: clues.length + 2}, (_, i) => `<i class="${i === step ? 'now' : i < step ? 'past' : ''}"></i>`).join('');
    const back = lang === 'en' ? (step === 1 ? 'Choose again' : 'Back') : (step === 1 ? '重新選擇' : '上一步');
    const next = end ? (lang === 'en' ? 'Play again' : '再玩一次') : key === 'review' || step === clues.length ? (lang === 'en' ? 'Reflect on your choice' : '回想剛才的選擇') : (lang === 'en' ? 'Continue' : '下一步');
    const sources = (d.sources || []).filter(s => /^https:\/\//.test(s?.url || ''));
    return `<article class="episode" data-art="${esc(key)}">
      <div class="ep-meta"><b>${esc(d.episode || '')}</b> ${esc(L(d.series))} <span>${esc(L(d.badge) || (lang === 'en' ? 'Simulation' : '模擬情境'))}</span></div>
      <div class="ep-copy">${clue ? `<div class="ep-label">${group ? esc(L(group)) + '　/　' : ''}${esc(L(clue.label))}</div>` : ''}<h1 tabindex="-1">${phrase(title)}</h1></div>
      <div class="ep-art">${art(d, step, key, lang)}</div>
      <div class="ep-action">
        ${!step ? `<h2>${esc(L(d.question))}</h2><div class="choices">${choices.map((c, i) => `<button type="button" data-choice="${i}"><span>${'ABCDEF'[i]}</span>${esc(L(c))}</button>`).join('')}</div>` :
        `<p class="${end ? 'ep-close' : ''}">${esc(clue ? L(clue.body) : L(d.closing))}</p>
        ${clue?.hint ? `<strong>${esc(L(clue.hint))}</strong>` : ''}
        <div class="ep-pick">${lang === 'en' ? 'You chose' : '你選了'}　<b>${esc(L(choices[state.pick]))}</b></div>
        ${end && sources.length ? `<p class="story-src">${lang === 'en' ? 'Sources' : '資料來源'}：${sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name || s.url)}</a>`).join('、')}</p>` : ''}
        <div class="ep-steps"><button type="button" data-ep="prev">←　${back}</button><button type="button" data-ep="${end ? 'restart' : 'next'}">${next}　${end ? '↻' : '→'}</button></div>`}
      </div>
      <div class="ep-base"><span>${lang === 'en' ? 'For learning only · No investment advice' : '模擬學習・非投資建議'}</span><div class="ep-meter" aria-hidden="true">${meter}</div></div>
    </article>`;
  }
  function mount(root, d, lang) {
    let state = null;
    const draw = () => { root.innerHTML = render(d, state, lang); };
    draw();
    root.onclick = e => {
      const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      const n = (d.clues || []).length, {choice, ep: act} = b.dataset;
      if (!state && choice !== undefined && d.choices?.[choice]) state = {pick: +choice, step: 1};
      else if (state && act === 'next' && state.step <= n) state = {...state, step: state.step + 1};
      else if (state && act === 'prev') state = state.step === 1 ? null : {...state, step: state.step - 1};
      else if (act === 'restart') state = null;
      else return;
      draw();
      root.querySelector('h1')?.focus({preventScroll: true});
      const top = root.getBoundingClientRect().top;
      if (top < 0) window.scrollBy(0, top - 90);
    };
  }
  function teaser(q, lang) {
    const d = q.data || {};
    return `<a class="ep-teaser story-teaser" href="/story/?s=${encodeURIComponent(q.slug)}${lang === 'en' ? '&en' : ''}">${img(d.cover, 'prop-bento', '')}
      <span><small>${esc(tr(d.series, lang))}${d.episode ? '　/　' + esc(d.episode) : ''}　·　${esc(tr(d.badge, lang) || (lang === 'en' ? 'Simulation' : '模擬情境'))}</small><strong>${phrase(tr(d.title, lang))}</strong></span>
      <b>${lang === 'en' ? 'Try it' : '試做一題'} <i aria-hidden="true">→</i></b></a>`;
  }
  return {mount, teaser, render, esc, tr};
})();
