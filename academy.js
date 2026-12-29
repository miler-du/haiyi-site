/* HAIYI 學院＋首頁歷史快照卡（2026-12-26）
   決策依據：HAIYI 官網改版與導流決策紀錄（SSOT）決策二。
   快照資料：美國聯準會 H.10 紐約中午買入匯率（經聖路易聯準會 FRED 取得），固定的過去數值，不連線、不跳動。
   情境題內容：與 HAIYI FX 戰區情境題同一份（FX index.html 的 SCN 歷史題），只描述已發生的事，不猜漲跌。 */
const SNAP=[
 {id:'h-nfp',pair:'USD/JPY',name:['美元／日圓','US dollar / Japanese yen'],series:'DEXJPUS',
  title:['2024 年 8 月 2 日｜7 月非農就業','Aug 2, 2024 | July jobs report'],
  d:['2024-07-29','2024-07-30','2024-07-31','2024-08-01','2024-08-02','2024-08-05','2024-08-06','2024-08-07','2024-08-08','2024-08-09'],
  v:[153.96,153.72,150.38,150.06,146.98,143.95,145.11,147.42,147.08,146.49],ev:4,dp:2},
 {id:'h-fed',pair:'EUR/USD',name:['歐元／美元','Euro / US dollar'],series:'DEXUSEU',
  title:['2024 年 9 月 18 日｜聯準會降息','Sep 18, 2024 | Fed rate cut'],
  d:['2024-09-11','2024-09-12','2024-09-13','2024-09-16','2024-09-17','2024-09-18','2024-09-19','2024-09-20','2024-09-23','2024-09-24','2024-09-25'],
  v:[1.1012,1.1041,1.1085,1.1123,1.1118,1.1116,1.1147,1.1159,1.1130,1.1150,1.1143],ev:5,dp:4},
 {id:'h-snb',pair:'USD/CHF',name:['美元／瑞郎','US dollar / Swiss franc'],series:'DEXSZUS',
  title:['2015 年 1 月 15 日｜瑞士央行取消匯率下限','Jan 15, 2015 | SNB removes the franc floor'],
  d:['2015-01-08','2015-01-09','2015-01-12','2015-01-13','2015-01-14','2015-01-15','2015-01-16','2015-01-20','2015-01-21','2015-01-22','2015-01-23'],
  v:[1.0169,1.0151,1.0150,1.0195,1.0172,0.8930,0.8488,0.8751,0.8596,0.8678,0.8760],ev:5,dp:4}];

const SCN_H={
 'h-nfp':{bg:'台北時間晚上 8:30，美國公布 7 月就業報告。公布前，經濟學家預期新增約 17.5 萬個工作。前一次（6 月）公布的失業率是 4.1%。',q:'如果回到公布前，你會先準備什麼？',o:[
  ['比預期好、比預期差，兩種情況都先寫好應對','這次結果明顯低於預期，兩邊都想過的人不必臨時決定。'],
  ['確認停損和手數','當天波動擴大，部位大小決定了承受多少。'],
  ['只看新增就業人數','這次失業率也一起上升，只看一個數字會漏掉重點。'],
  ['先不參與，公布後再回顧','回顧也是練習，可以比較自己的想法和實際情況。']],
  rv:[['公布','新增就業 11.4 萬人，低於預期的 17.5 萬；失業率升到 4.3%。'],['市場','美元當天下跌，跌到四個月低點，市場對聯準會降息的預期升高。'],['對照','這次反應和常見說法一致：就業比預期弱，美元走弱。下一題的情況就不同。']],
  hint:'市場反應的是「和預期的差距」。同樣是 11.4 萬，如果大家原本預期 10 萬，反應可能完全不同。',
  src:[['美國勞工統計局','U.S. Bureau of Labor Statistics','https://www.bls.gov/opub/ted/2024/total-nonfarm-payroll-employment-edged-up-by-114000-in-july-2024.htm'],['美聯社／PBS（預期值）','AP/PBS (forecast)','https://www.pbs.org/newshour/economy/u-s-hiring-slows-with-just-114000-jobs-added-in-july-unemployment-rate-hits-4-3-percent'],['路透社／Kitco（美元反應）','Reuters/Kitco (dollar reaction)','https://www.kitco.com/news/off-the-wire/2024-08-02/dollar-hits-four-month-low-weak-jobs-data-boosts-rate-cut-bets']]},
 'h-fed':{bg:'聯準會準備開始四年來第一次降息。會前市場對降 1 碼或 2 碼看法分歧。常見的說法是「降息，美元就會跌」。',q:'如果回到決議前，你會怎麼準備？',o:[
  ['降 1 碼、降 2 碼、美元反而漲，都先想過','這次真的出現和常見說法相反的走勢。'],
  ['照「降息美元跌」準備一種劇本','只準備一種結果，遇到反向走勢時容易慌亂。'],
  ['先看市場已經預期多少','已經被預期的消息，公布後反應可能很小，甚至反向。'],
  ['等記者會結束再評估','聲明和記者會可能帶來不同方向的波動。']],
  rv:[['公布','聯準會降息 2 碼（0.5 個百分點），利率目標區間降到 4.75%～5.00%。'],['市場','美元先短暫下跌，隔天亞洲時段回升，把跌幅補了回來。報導指出，市場已經先預期了大部分。'],['對照','這次反應和「降息，美元就會跌」不一致。同一種消息，結果不一定相同。']],
  hint:'一個說法有成立的時候，也有不成立的時候。先查它在過去失敗過幾次，再決定要相信多少。',
  src:[['聯準會新聞稿','Federal Reserve press release','https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm'],['路透社／Kontan（美元反應）','Reuters/Kontan (dollar reaction)','https://english.kontan.co.id/news/dollar-claws-back-losses-after-fed-goes-big-on-rate-cut']]},
 'h-snb':{bg:'從 2011 年 9 月起，瑞士央行維持 1 歐元兌 1.20 瑞郎的下限。三年多來下限一直守住，很多人把它當成不會改變的前提。',q:'如果當時你手上有瑞郎相關的持倉，你會怎麼保護自己？',o:[
  ['控制部位，就算停損沒成交在設定價也撐得住','遇到跳空時，這是少數真的有用的保護。'],
  ['設好停損就放心','價格跳空時，停損可能成交在比設定更差的價格。'],
  ['央行守了三年，應該不會變','長期不變不等於永遠不變，這正是當時很多人的想法。'],
  ['不持有高度依賴單一政策的部位','減少對單一前提的依賴，也是一種風控。']],
  rv:[['公布','瑞士央行沒有預告，宣布立即取消 1.20 下限，同時把活期存款利率降到 -0.75%。'],['市場','瑞郎對歐元立刻大幅升值，瑞士股市大跌，市場事前沒有預期。'],['對照','這次沒有「公布時間」可以準備。能保護自己的只有平常的部位大小。']],
  hint:'發布日程只能提醒已知的事件。未知的事件，要靠每一筆都控制風險。',
  src:[['瑞士央行新聞稿','SNB press release','https://www.snb.ch/en/publications/communication/press-releases/2015/pre_20150115'],['Swissinfo（市場反應）','Swissinfo (market reaction)','https://www.swissinfo.ch/eng/euro-floor_swiss-national-bank-scraps-exchange-rate-ceiling/41217364']]}};

const SNAP_SRC=['資料來源：美國聯準會 H.10 紐約中午買入匯率（經 FRED 取得）','Source: Federal Reserve H.10 noon buying rates in New York (via FRED)'];
const SNAP_SRC_S=['美國聯準會 H.10 紐約中午買入匯率（經 FRED 取得）','Federal Reserve H.10 noon buying rates (via FRED)'];
const acT=a=>tr(a[0],a[1]);

function snapSpark(c){
 const W=280,H=74,p=6,lo=Math.min(...c.v),hi=Math.max(...c.v),n=c.v.length;
 const X=i=>p+i*(W-2*p)/(n-1),Y=v=>p+(hi-v)/(hi-lo||1)*(H-2*p);
 const pts=c.v.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
 const ex=X(c.ev).toFixed(1),ey=Y(c.v[c.ev]).toFixed(1);
 return `<svg class="snapSpark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
  <line x1="${ex}" y1="0" x2="${ex}" y2="${H}" class="snapEvLine"/>
  <polyline points="${pts}" class="snapLine"/>
  <circle cx="${ex}" cy="${ey}" r="3.6" class="snapDot"/></svg>`
}
function snapCard(c){
 const a=c.v[c.ev-1],b=c.v[c.ev],pct=((b-a)/a*100);
 const f=x=>x.toFixed(c.dp),sign=pct>0?'+':'';
 return `<a class="snapCard" href="#academy/scenario/${c.id}">
  <div class="snapHead"><b>${c.pair}</b><small>${acT(c.name)}</small></div>
  <div class="snapEvent">${acT(c.title)}</div>
  ${snapSpark(c)}
  <div class="snapNums"><span><small>${c.d[c.ev-1]}</small>${f(a)}</span><i>→</i><span><small>${c.d[c.ev]}</small>${f(b)}</span><em>${sign}${pct.toFixed(2)}%</em></div>
  <div class="snapGo">${tr('看這一天發生什麼，做一題情境題','See what happened and try the scenario')} ${ico('arrow')}</div>
  <p class="snapFoot">${tr('資料日期：','Data dates: ')}${c.d[0]}${tr('～',' to ')}${c.d[c.d.length-1]}${tr('｜',' | ')}${acT(SNAP_SRC)}${tr('（',' (')}${c.series}${tr('）',')')}${tr('｜',' | ')}${tr('過去行情，僅供教育參考，非即時報價','Past prices for education only. Not live quotes.')}</p>
 </a>`
}
function snapSection(){
 return `<section class="wrap snapWrap" aria-labelledby="snapTitle">
  <div class="snapIntro"><small class="snapTag">${tr('市場事件快照','MARKET EVENT SNAPSHOTS')}</small>
   <h2 id="snapTitle">${tr('看懂一天，比追一秒更重要','One day explained beats one second chased')}</h2>
   <p>${tr('三個真實發生過的市場事件。點開卡片，先想想如果回到當天你會怎麼準備，再看實際經過。','Three real market events. Open a card, decide how you would have prepared, then see what happened.')}</p></div>
  <div class="snapGrid">${SNAP.map(snapCard).join('')}
   <div class="snapCard snapSoon" aria-disabled="true"><div class="snapHead"><b>${tr('歷史行情回放','Historical replay')}</b><small>${tr('即將推出','Coming soon')}</small></div>
    <div class="snapEvent">${tr('重播一個事件當天的走勢，一根一根看清楚','Replay an event day candle by candle')}</div>
    <p class="snapFoot">${tr('會清楚標示為過去行情，不是即時報價。','Will be clearly marked as past prices, not live quotes.')}</p></div></div>
 </section>`
}

const AC_TABS=[['concept',['觀念','Concepts'],['外匯筆記：保證金、點差、停損，一篇一個觀念','Forex notes, one idea per lesson']],
 ['scenario',['情境','Scenarios'],['回到真實事件的前一刻，練習事前準備','Go back to the moment before a real event']],
 ['practice',['實操','Practice'],['免註冊，用示範行情和虛擬資金實際下一筆單','No sign-up. Place a practice trade with demo prices']]];

function academyPage(tab,qid){
 tab=AC_TABS.some(t=>t[0]===tab)?tab:'scenario';
 const tabs=`<div role="navigation" class="acTabs" aria-label="${tr('HAIYI 學院分頁','Academy sections')}">${AC_TABS.map(([k,n,d])=>`<a href="#academy/${k}" ${k===tab?'aria-current="page"':''}><b>${acT(n)}</b><small>${acT(d)}</small></a>`).join('')}</div>`;
 let body='';
 if(tab==='concept')body=`<div class="acPanel"><p>${tr('先從觀念開始：每篇筆記只講一件事，讀完可以直接到實操練一次。','Start with the ideas. Each note covers one thing, then try it in Practice.')}</p>
  <div class="buttons">${link('showcase/learn',tr('打開外匯筆記','Open forex notes'),'book','fill')}${link('academy/practice',tr('讀完去實操','Then practice'))}</div></div>`;
 else if(tab==='practice')body=`<div class="acPanel"><p>${tr('不用註冊、不用下載。新手版只有 3 個商品和最基本的功能，用虛擬資金下第一筆單、設停損、平倉。','No sign-up, no download. Beginner mode has 3 instruments and the basics: place a first trade, set a stop-loss, close it.')}</p>
  <div class="buttons">${link('showcase/starter',tr('開始基礎練習','Start core practice'),'candles','fill')}<a class="btn" href="https://miler-du.github.io/FX/?utm_source=official_site&utm_medium=academy&utm_campaign=fx_app" target="_blank" rel="noopener">${tr('HAIYI FX 完整版（邀請制）','HAIYI FX full version (invite only)')} ${ico('external')}</a></div></div>`;
 else body=`<div class="acPanel"><p>${tr('每一題都是真實發生過的事件。先選你會怎麼準備，再看實際經過與資料來源。沒有標準答案、不計分，也不預測未來。','Every scenario really happened. Choose how you would prepare, then see what happened and the sources. No right answer, no score, no predictions.')}</p>
  ${link('showcase/read/ep01',tr('另有圖文情境：美元變便宜，雞腿飯還漲五塊？','Illustrated scenario: EP01'))}
  <div class="scnList">${SNAP.map(c=>scnItem(c,qid===c.id)).join('')}</div>
  <p class="acNote">${tr('HAIYI FX 戰區裡還有「數據公布前的準備」等更多情境題。','More scenarios, such as preparing before a data release, are in the HAIYI FX arena.')}</p></div>`;
 if(qid)setTimeout(()=>{const el=document.getElementById('scn-'+qid);if(el)el.scrollIntoView({block:'start'})},80);
 return `<section class="wrap content academy">${back('home',tr('首頁','Home'))}<small class="snapTag">HAIYI ACADEMY</small><h1>${tr('HAIYI 學院','HAIYI Academy')}</h1>
  <p class="intro">${tr('觀念、情境、實操三個分頁，從看懂一個觀念，到練習在事件前做準備，再到實際下一筆模擬單。','Three sections: understand an idea, prepare for an event, then place a practice trade.')}</p>${tabs}${body}
  <p class="snapFoot">${tr('模擬學習・非投資建議。所有練習使用虛擬資金。','Simulation learning, not investment advice. All practice uses virtual funds.')}</p></section>`
}
function scnItem(c,open){
 const s=SCN_H[c.id];
 return `<article class="scn" id="scn-${c.id}" data-scn="${c.id}">
  <div class="scnHead"><small>${c.pair}</small><h2>${acT(c.title)}</h2></div>
  ${snapSpark(c)}
  <p class="scnBg">${s.bg}</p><p class="scnQ"><b>${s.q}</b></p>
  <div class="scnOpts">${s.o.map((o,i)=>`<button type="button" data-scn-opt="${i}">${o[0]}</button>`).join('')}</div>
  <div class="scnReveal" hidden><p class="scnFb"></p>
   <dl>${s.rv.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>
   <p class="scnHint">${s.hint}</p>
   <p class="scnSrc">${tr('來源：','Sources: ')}${s.src.map(x=>`<a href="${x[2]}" target="_blank" rel="noopener">${tr(x[0],x[1])}</a>`).join(tr('、',', '))}${tr('｜',' | ')}${tr('匯率：','Rates: ')}${acT(SNAP_SRC_S)}${tr('（',' (')}${c.series}${tr('）',')')}</p></div>
 </article>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-scn-opt]');if(!b)return;
 const card=b.closest('[data-scn]'),s=SCN_H[card.dataset.scn],i=+b.dataset.scnOpt;
 card.querySelectorAll('[data-scn-opt]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const r=card.querySelector('.scnReveal');r.hidden=false;r.querySelector('.scnFb').textContent=s.o[i][1];
});
