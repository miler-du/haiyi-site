'use strict';
// Same controls for the release reader and the paper exercise. Labels are trusted lesson text.
function readingChoices(labels) {
  return '<div class="choices">'+labels.map((label,i)=>
    `<button type="button" data-choice="${i}"><span>${'ABCD'[i]}</span>${label}</button>`
  ).join('')+'</div>';
}

const EP01 = (() => {
  const assets = new URL('assets/ep01/',document.currentScript.src || document.baseURI);
  const data = {
    series:['櫃檯後面','Behind the Counter'],
    badge:['模擬情境','Simulation'],
    title:['美元變便宜，雞腿飯還漲五塊？','A cheaper dollar, but chicken rice costs NT$5 more?'],
    question:['換你定價，你怎麼選？','How would you set the price?'],
    choices:[['降價','Lower it'],['不變','Keep it'],['漲價','Raise it'],['先看成本','Check costs']],
    groups:[['線索一','Clue 1'],['線索二 · 看總成本','Clue 2 · Total costs']],
    clues:[
      {art:'order',group:0,label:['新採購','New orders'],title:['新進貨成本可能下降','New orders could cost less'],
       body:['美元變便宜、報價又沒變，新進貨就可能少花台幣。','If the US dollar falls and the supplier keeps the same dollar price, a new order may cost fewer Taiwan dollars.']},
      {art:'stock',group:1,label:['舊庫存','Old stock'],title:['今天賣的，可能是上次進的貨','Today’s meal may use an earlier order'],
       body:['店家可能還在用舊庫存。這批食材的成本，得看當時的進貨單。','The shop may still be using older stock. Check what it paid when it bought those ingredients.']},
      {art:'packing',group:1,label:['人工＋包裝','Labor and packaging'],title:['一盒飯，還有食材以外的成本','There’s more to a meal than ingredients'],
       body:['備料、炸雞腿要人手，外帶還要餐盒。人工、包裝，也會影響總成本。','Someone preps the food and fries the chicken. Takeout needs a box. Labor and packaging also affect total costs.']},
      {art:'review',label:['回到判斷','Reconsider'],title:['匯率只是一條線索','The exchange rate is just one clue'],
       body:['只看匯率，猜不出為什麼剛好漲五塊。','The exchange rate alone cannot explain a price increase of exactly NT$5.'],
       hint:['先想還少了什麼資料','What information is still missing?']}
    ],
    shortCosts:['但店家可能還在用舊庫存。人工、包裝，也會影響總成本。','Older stock, labor and packaging also affect costs.'],
    reflection:['你剛剛漏看了哪個線索？','Which clue did you miss?'],
    closing:['HAIYI 不給答案，給的是看懂市場的方法。','HAIYI helps you learn to read markets, not memorize answers.']
  };
  function image(file,alt='') {
    return `<img class="prop-${file}" src="${new URL(file+'.png',assets)}" alt="${alt}" draggable="false">`;
  }
  // Keep the noun after the comma intact even in a narrow column.
  const phrase=title=>title.replace('，','，<span class="ep-phrase">')+(title.includes('，')?'</span>':'');
  function teaser(t) {
    return `<a class="ep-teaser" href="#showcase/read/ep01">${image('bento')}
      <span><small>${t(data.series)}　/　EP01　·　${t(data.badge)}</small><strong>${phrase(t(data.title))}</strong></span>
      <b>${t(['試做一題','Try it'])} <i aria-hidden="true">→</i></b></a>`;
  }
  function illustration(t,art) {
    const meal=image('bento',t(['剪紙雞腿飯便當，配青菜和半顆蛋','Papercut chicken bento with greens and half an egg']));
    if(art==='order') return image('purchase-slip')+image('cyan-ring')+image('amber-token');
    if(art==='stock'||art==='packing') return ['old-carton','containers'].slice(0,art==='stock'?1:2).map((file,i)=>
      `<div class="object ${i===Number(art==='packing')?'current':''}">${image(file)}<span>${t(data.clues[i+1].label)}</span></div>`).join('');
    if(art==='review') return image('purchase-slip')+meal+image('old-carton');
    return meal+(art==='intro'?'<span class="price-tag" aria-hidden="true">+5 <small>'+t(['元','NTD'])+'</small></span>':'');
  }
  function render(t,state) {
    const step=state?.step||0, clue=data.clues[step-1], end=step>data.clues.length;
    const art=clue?.art||(end?'finish':'intro');
    const title=t(clue?.title||(end?data.reflection:data.title));
    const heading=phrase(title);
    const group=data.groups[clue?.group];
    const meter=Array.from({length:data.clues.length+2},(_,i)=>`<i class="${i===step?'now':i<step?'past':''}"></i>`).join('');
    const prev=`<button type="button" data-ep="prev">←　${t(step===1?['重新選擇','Choose again']:['上一步','Back'])}</button>`;
    const next=t(end?['再玩一次','Play again']:art==='review'?['回想剛才的選擇','Reflect on your choice']:['下一步','Continue']);
    return `<article class="episode" data-art="${art}">
      <div class="ep-meta"><b>EP01</b> ${t(data.series)} <span>${t(data.badge)}</span></div>
      <div class="ep-copy">
        ${clue?`<div class="ep-label">${group?t(group)+'　/　':''}${t(clue.label)}</div>`:''}
        <h1 tabindex="-1">${heading}</h1>
      </div>
      <div class="ep-art">${illustration(t,art)}</div>
      <div class="ep-action">
        ${!step?`<h2>${t(data.question)}</h2>${readingChoices(data.choices.map(t))}`:
        `<p class="${end?'ep-close':''}">${t(clue?.body||data.closing)}</p>
        ${clue?.hint?`<strong>${t(clue.hint)}</strong>`:''}
        <div class="ep-pick">${t(['你選了','You chose'])}　<b>${t(data.choices[state.pick])}</b></div>
        <div class="ep-steps">${prev}<button type="button" data-ep="${end?'restart':'next'}">${next}　${end?'↻':'→'}</button></div>`}
      </div>
      <div class="ep-base"><span>${t(['模擬學習・非投資建議','For learning only · No investment advice'])}</span>
      <div class="ep-meter" aria-hidden="true">${meter}</div></div>
    </article>`;
  }
  // No step can be selected by URL. Only an initial choice unlocks the clues.
  function mount(root,t,state=null,onChange=()=>{}) {
    const draw=()=>{root.innerHTML=render(t,state)};
    draw();
    root.onclick=e=>{
      const button=e.target.closest('button');
      if(!button || !root.contains(button))return;
      const {choice,ep}=button.dataset;
      if(!state && data.choices[choice])state={pick:Number(choice),step:1};
      else if(state && ep==='next' && state.step<=data.clues.length)state={...state,step:state.step+1};
      else if(state && ep==='prev')state=state.step===1?null:{...state,step:state.step-1};
      else if(ep==='restart')state=null;
      else return;
      onChange(state);
      draw();
      root.querySelector('h1').focus({preventScroll:true});
      if(root.getBoundingClientRect().top<(document.querySelector('header')?.offsetHeight||0))window.scrollTo(0,0);
    };
  }
  return {data,teaser,mount};
})();
