'use strict';
let lang='zh',route='',view='',carousel=0,filter='all',searchTerm='',topic='partner',answer=null;
const tr=(zh,en)=>lang==='en'?en:zh,tx=pair=>pair[lang==='en'?1:0],$=s=>document.querySelector(s);
const nav={fx:['基礎練習','Core practice'],showcase:['產品與學習','Products'],academy:['HAIYI 學院','Academy'],markets:['全球市場','Markets'],updates:['市場消息','News'],careers:['人才招募','Careers'],about:['關於海奕','About']};
const email=site.email;
const memory=new Map();
const isId=k=>codes.includes(k);
const link=(url,label,icon='',type='')=>`<a href="#${url}" class="btn ${type}">${icon?ico(icon):''}${label}</a>`;
const external=(url,txt)=>`<a class="source" rel="noopener noreferrer" target="_blank" href="${url}">${txt} ${ico('external')}</a>`;
const tag=(zh,en)=>`<div class="eyebrow">${tr(zh,en)}</div>`;
const warning=()=>`<div class="disclaim">${ico('shield')}${tr('模擬學習・非投資建議','Simulated learning · No investment advice')}</div>`;
const back=(url='home',name=tr('返回','Back'))=>`<a class="back" data-up href="#${url}">${ico('back')}${name}</a>`;
const steps=(href,title,meta='',icon='')=>`<a class="row" href="#${href}">${icon?art(icon):''}<span>${title}<small>${meta}</small></span>${ico('arrow')}</a>`;
const goFx=()=>link('showcase/starter',tx(nav.fx),'candles','fill');
const goMap=()=>link('markets',tr('探索全球市場','Explore markets'),'compass');
const goBiz=()=>link('contact',tr('商務合作','Partnerships'),'mail','compact');
const atlas=new Atlas($('#sphere'),id=>{focusIndex=controls().indexOf(document.querySelector('.pin.'+id));selectMarket(id)});
function chrome(){
 document.documentElement.lang=lang==='zh'?'zh-Hant-TW':'en';
 $('.skip').textContent=tr('跳到主要內容','Skip to content');
 $('header').innerHTML=`<div class="wrap bar">${word()}
   <nav id="nav" aria-label="${tr('主選單','Main menu')}">${Object.keys(nav).filter(x=>x!=='fx').map(k=>`<a href="#${k}" ${(['reader','press','events'].includes(view)||view==='markets'&&/\/(news|policy|archive|event|read)$/.test(route)?'updates':view)===k?'aria-current="page"':''}>${tx(nav[k])}</a>`).join('')}${goBiz()}</nav>
   <div class="actions"><a href="#reader" class="acct7">${pressUser?.tier==="editor"?tr("審核","Review")+`<b data-count7>${pending7==="0"?"":pending7}</b>`:pressUser?tr("帳號","Account"):tr("登入","Sign in")}</a><div class="langs"><button class="language" aria-expanded="false" aria-controls="languages">${ico('world')}${tr('繁中','EN')} ${ico('down')}</button>
    <div id="languages" hidden><button data-l="zh" lang="zh-Hant" aria-pressed="${lang==='zh'}">繁體中文 ${lang==='zh'?ico('check'):''}</button><button data-l="en" lang="en" aria-pressed="${lang==='en'}">English ${lang==='en'?ico('check'):''}</button></div></div>
    ${goBiz()}<button class="hamburger" aria-expanded="false" aria-controls="nav" aria-label="${tr('選單','Menu')}">${ico('menu')}</button>
    </div></div>`;
 $('.hint').innerHTML=ico('hand')+(route==='markets/fx'?tr('外匯 · 點選台灣、美國或新加坡','FX · Taiwan, US or Singapore'):route==='markets/stocks'?tr('股票 · 點選台灣或美國','Stocks · Taiwan or US'):tr('拖曳旋轉地球，點選市場','Drag to rotate · Select a market'));
 $('.loading').textContent=tr('正在載入地球影像…','Loading Earth…');
 $('.atlas-error').innerHTML=`<p>${tr('地球影像暫時無法顯示。','Earth texture unavailable.')}</p>${link('markets',tr('市場清單','Market list'),'list')} <button class="btn" data-act="retry">${tr('再試一次','Retry')}</button>`;
 [...document.querySelectorAll('[data-zoom]')].forEach((b,i)=>b.innerHTML=ico(['plus','minus','reset'][i]));
 atlas.updateLabels();
 $('footer').innerHTML=`<div class="wrap"><div class="lineup">${word()}${warning()}</div>
   <div class="extras"><a href="#events">${tr("活動公告","Events")} →</a><a href="#reader">${tr("讀者中心","Reader access")} →</a><a href="#support">${tr("支持 HAIYI","Support HAIYI")} →</a>${site.pages.filter(x=>x.footer).map(x=>`<a href="#page/${x.slug}">${words(x.title)} →</a>`).join("")}</div><div class="lineup credits"><span>${words(site.company)}</span>
   <a href="#about">${tr('關於海奕與影像來源','About & image credits')}</a>
   <a href="#contact">${email}</a></div></div>`
}
function lab(homepage=false){
 return `<section class="wrap content" id="fx">
 ${homepage?'':back()}${tag('HAIYI FX　／　風險練習','HAIYI FX　/　RISK LAB')}
 <${homepage?'h2':'h1'}>${tr('停損設好了，會虧多少？','How much could a stop cost?')}</${homepage?'h2':'h1'}>
 <p class="intro">${tr('用虛擬資金練習一筆交易。先估計可能損失多少，再看出場結果。','Practice with virtual funds. Estimate the loss on a single position, then compare it with the outcome.')}</p>
 <div id="exercise"></div>
 ${homepage?'':`<div class="buttons">${productLink('starter','quick')+link('showcase',tx(nav.showcase),'book')+goBiz()}${goMap()}</div>`}
 </section>`
}
function country(id,phase){
 const m=M[id],cat=tx(categories[m.category]),name=tx(m.name),org=tx(m.org),evt=tx(m.event),base='markets/'+id;
 const rank=['country','category','org','event'].indexOf(phase);
 const path=[['markets/archive',tr('歷史事件','Archive')],[base,name],[base+'/category',cat],[base+'/org',org]];
 const trail=`<div class="trail">${path.slice(0,1).map(([href,s])=>`<a href="#${href}">${s}</a>`).join(ico('arrow'))}</div>`;
 const data=[
  [name,tr('選擇市場分類','Select a category'),steps(base+'/category',cat,tx(m.name)+' · '+tr('1 則歷史教材','1 historical reading'),m.icon)],
  [cat,tr('選擇發布機構','Select the source'),steps(base+'/org',org,name,m.icon)],
  [org,tr('選擇一則歷史公告','Choose a publication'),steps(base+'/event',evt,m.date,m.icon)]
 ];
 return `<article class="country">${back('markets/archive',tr('回歷史事件地球','Historical atlas'))}${trail}${rank<3?`<h1>${data[rank][0]}</h1><p>${data[rank][1]}</p>${data[rank][2]}<small>${tr('歷史教材，未提供即時報價。','Historical readings. No live quotes.')}</small>`:`<h1>${evt}</h1>
 <p class="when">${tr('歷史公告','Archive')}　${m.date} ${m.time||tr('（發布時刻未核實）','(time unverified)')}</p>
 <div class="keynum"><b>${tx(m.metric)}</b><span>${tx(m.unit)}</span></div>
 <h3>${tr('公告已證實','Established in the release')}</h3><p id="fact" tabindex="-1">${tx(m.fact)}</p>
 <details><summary>${tr('還要查證什麼？','What still needs checking?')}</summary><p>${tx(m.limit)}</p></details>
 <div class="citation">${external(m.url,tx(m.source))}<small>${tx(m.where)} · ${tr('教材更新','Edited')} ${edited}</small></div>
 <div class="buttons">${link(base+'/read',tr('試做一題','Test your reading'),'book','fill')}${goFx().replace('btn fill','btn')}</div>`}</article>`
}
function read(id){
 if(route==='showcase/read/ep01')return `<section class="wrap reader ep-reader">
  ${back('showcase',tx(nav.showcase))}<div id="episode"></div></section>`;
 const m=M[id],fiction=!m;
 const source=fiction?tr('央行本次會議決定維持政策利率不變。','The central bank left the policy rate unchanged at this meeting.'):tx(m.fact);
 const origin=fiction?'showcase':'markets/'+id+'/event';
 return `<section class="wrap content reader">${back(origin,fiction?tr('展示中心','Showcase'):tx(m.event))}
  ${tag('查證練習','CHECK THE SOURCE')}
  <h1>${tr('哪一句超出了公告的範圍？','Which claim goes beyond the release?')}</h1>
  <div class="statement"><img class="ep-slip" src="assets/ep01/purchase-slip.png" alt=""><small>${fiction?tr('虛構教學情境　／　公告','Fictional exercise　/　Statement'):tx(m.org)+' · '+m.date+' · '+tr('歷史公告摘要','Historical summary')}</small>
  <p id="excerpt" tabindex="-1">${source}</p>${fiction?'':external(m.url,tx(m.source))}</div>
  ${readingChoices((fiction?[[ '央行本次維持利率。','The rate stayed the same this time.'],['下次也將維持不變。','It will also stay the same next time.']]:m.choices).map(tx))}
  <div id="verdict" role="status"></div>
  <div class="buttons">${goFx()}${goMap()}</div>${fiction?EP01.teaser(tx):''}</section>`
}
function judge(id){
 const m=M[id],correct=answer===(m?m.answer:1);
 document.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.choice===answer)));
 $('.statement').classList.toggle('marked',answer!==null);
 $('#verdict').innerHTML=answer===null?'':`<div class="feedback"><h3>${correct?tr('答對了，這句還缺依據。','Correct. This claim needs more evidence.'):tr('原文能支持這一句。','The statement supports this claim.')}</h3><p>${correct?(m?tx(m.limit):tr('公告只交代本次決議，下次仍待查證。','Only this meeting is covered. A future decision needs its own source.')):tr('回頭比對公告中的時間、指標和單位，再看看另一句。','Compare the date, measure and units with the original. Check the other claim.')}</p>
 ${correct?`<p class="bridge">${tr('做風險練習時也問同一個問題。設定了停損價，就能確定出場價嗎？','Carry that question into the risk lab. Does setting a stop guarantee the exit price?')}</p>`:''}
 <button data-act="review" class="text">${tr('對照公告','Check statement')}</button><button data-act="again" class="text">${tr('再試一次','Retry')}</button></div>`
}

