// Every external field is text, with outbound sources limited to official hosts.
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const network=false;
const feeds={...snapshot},seen=new Set(),bad=new Set(),busy=new Map();
const tabs={list:['公司','Companies'],news:['公告','Filings'],policy:['央行','Policy'],fx:['匯率','FX'],gold:['黃金','Gold']};
const corpAlias={AAPL:'蘋果',MSFT:'微軟',NVDA:'輝達 NVIDIA',AMZN:'亞馬遜',TSLA:'特斯拉',GOOGL:'谷歌 Google',META:'臉書 Facebook',AVGO:'博通',AMD:'超微',INTC:'英特爾',TSM:'台積電',JPM:'摩根大通',NFLX:'網飛',BRK:'波克夏','2330':'TSMC Taiwan Semiconductor','2317':'Foxconn Hon Hai','2454':'MediaTek','2308':'Delta','2303':'UMC','2881':'Fubon','2382':'Quanta','6488':'GlobalWafers','8299':'Phison','2891':'CTBC','2882':'Cathay'};
const fav={tw:['2330','2317','2454','2308','2881','6488','2382','2303','8299','2882','2891','3711'],us:['AAPL','NVDA','MSFT','GOOGL','AMZN','TSLA','AVGO','META','AMD','INTC','JPM','NFLX']};
const orgNames={tw:['證交所','TWSE'],tpex:['櫃買中心','TPEx'],ann:['上市重大訊息','TWSE filings'],br:['上櫃重大訊息','TPEx filings'],stocks:['SEC 代號索引','SEC ticker index'],latest:['SEC 最新 8-K','SEC latest 8-K'],fed:['聯準會','Federal Reserve'],cbcrss:['中央銀行','Central Bank (TW)'],usd:['臺銀即期','Bank of Taiwan'],gold:['臺銀黃金存摺','Bank of Taiwan gold'],fx:['歐洲央行','ECB']};
const formatStamp=s=>s?new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(s)):'—';
const safeUrl=s=>/^https:\/\/(?:www\.sec\.gov|data\.sec\.gov|www\.federalreserve\.gov|www\.cbc\.gov\.tw|openapi\.twse\.com\.tw|www\.tpex\.org\.tw|rate\.bot\.com\.tw|www\.ecb\.europa\.eu)\//.test(s)?esc(s):'';
const out=(url,label)=>safeUrl(url)?external(safeUrl(url),esc(label)):esc(label);
const hasHub=k=>k==='tw'||k==='us';
const num=(x,d=2)=>x==null?'—':Number(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const norm=s=>s.toLowerCase().replaceAll('臺','台').replace(/\s/g,'');
const matchCorp=(r,s)=>norm([r[0],r[1],corpAlias[r[0]]||''].join(' ')).includes(norm(s));
const allRows=country=>country==='us'?feeds.stocks.rows:[...feeds.tw.rows,...feeds.tpex.rows];
const company=(id,code)=>allRows(id).find(x=>x[0]===code);
const kindOf=r=>feeds.tpex.rows.includes(r)?'tpex':'tw';
const quote=r=>r[2]>0?num(r[2]):'—';
let term='',which='all',pageIndex=0;
function marketKeys(id,tab,symbol){
 if(tab==='news')return id==='tw'?['ann','br']:['latest'];
 if(tab==='policy')return id==='tw'?['cbcrss']:['fed'];
 if(tab==='fx')return id==='tw'?['usd']:['fx'];
 if(tab==='gold')return ['gold'];
 if(tab==='company'){let r=company(id,symbol);if(r)return id==='us'?['sec-'+r[2]]:[kindOf(r),'ann','br']}
 return id==='us'?['stocks']:['tw','tpex']
}
function activeKeys(){
 const [,id,tab,code]=route.split('/');
 if(view!=='markets'||!tab||(!hasHub(id)&&id!=='sg'))return [];
 return Object.hasOwn(tabs,tab)||tab==='company'?marketKeys(id,tab,code):[];
}
function loadOne(k,force=false){
 if(!network)return Promise.resolve();
 if(busy.has(k))return busy.get(k);
 const d=feeds[k];if(!force&&seen.has(k)&&!bad.has(k)&&Date.now()-Date.parse(d.checked)<d.ttl*1000)return Promise.resolve();
 const p=fetch('api/'+k,{cache:'no-store',signal:AbortSignal.timeout(18000)}).then(async res=>{
  if(!res.ok)throw Error('network');let data=await res.json();
  if(!Array.isArray(data.rows)||!data.checked||!Number.isFinite(Date.parse(data.checked))||!safeUrl(data.source))throw Error('schema');
  if(!feeds[k]||Date.parse(data.checked)>=Date.parse(feeds[k].checked))feeds[k]=data;
  if(data.stale)throw Error('cached');
  seen.add(k);bad.delete(k)
 }).catch(()=>bad.add(k)).finally(()=>busy.delete(k));
 busy.set(k,p);return p;
}
function updateFeeds(force=false){
 const keys=activeKeys();if(!keys.length)return;
 const previous=route; const tasks=keys.map(k=>loadOne(k,force));statusText(keys);
 Promise.all(tasks).then(()=>{if(previous===route){statusText(keys);if($('#marketBody'))showBody();}})
}
function statusText(keys){
 const dest=$('#freshness');if(!dest)return;
 const fetching=keys.some(k=>busy.has(k)),failed=keys.filter(k=>bad.has(k)),have=keys.filter(k=>seen.has(k)&&!bad.has(k)).length;
 let status=!network?tr('離線快照','Offline snapshot'):fetching?tr('資料更新中','Checking sources'):failed.length?tr(have?'部分更新失敗':'連線失敗 · 保留快照',have?'Partial update':'Offline · saved data'):tr('已連線','Connected');
 const note=network?tr('每分鐘檢查，依來源頻率更新','Checked each minute. Feed intervals vary.'):tr('快照資料 · 非即時報價','Snapshot · Not live');
 dest.innerHTML=`<b class="${!network||failed.length?'saved':''}">${status}</b><span>${note}${failed.length?' · '+failed.map(k=>orgNames[k]?tx(orgNames[k]):'SEC').join(' / '):''}</span>${network?`<button type="button" data-live="refresh" ${fetching?'disabled':''}>${ico('undo')} ${tr('更新','Refresh')}</button>`:''}`
}
setInterval(()=>{if(!document.hidden)updateFeeds()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateFeeds()});
const fresh=()=>'<div class="fresh" id="freshness" role="status"></div>';
const checked=k=>{const d=feeds[k];if(!d)return '';
 const label=orgNames[k]?tx(orgNames[k]):'SEC EDGAR';
 let note=bad.has(k)?tr('更新失敗 · 上次資料','Failed · saved'):!seen.has(k)?tr('快照','Saved'):tr('查詢','Checked');
 return `<small class="ref">${out(d.source,label)}　${note} ${formatStamp(d.checked)} UTC+8</small>`};
function mainBoard(id,tab,symbol){
 const row=tab==='company'?company(id,symbol):null,base='markets/'+id+'/';
 let title=tab==='company'?row?esc(row[1]):tr('找不到代號','Ticker unavailable'):tx(tabs[tab]);
 const tw=id==='tw';
 return `<section class="wrap fullBoard content">
 ${back(tab==='company'?base+'list':tab==='list'?'markets/stocks':tab==='fx'?'markets/fx':tab==='gold'?'markets':'updates')}
 <div class="lineup"><div class="trail"><a href="#home">${tr('首頁','Home')}</a> ${ico('arrow')} ${tab==='news'||tab==='policy'?`<a href="#updates">${tx(nav.updates)}</a>`:`<a href="#markets">${tx(nav.markets)}</a>`}</div>${fresh()}</div>
 <h1>${tab==='fx'?tr('外匯','FX')+' · '+(id==='us'?tr('歐元交叉匯率','Euro reference rates'):tx(M[id].name)):tab==='gold'?tr('黃金存摺','Gold passbook'):row?title+' · '+esc(symbol):tx(M[id].name)+' · '+title}</h1>
 <div class="deskTabs">${tab==='list'||tab==='company'?['tw','us'].map(k=>`<a href="#markets/${k}/list" class="${k===id?'on':''}">${tx(M[k].name)}</a>`).join(''):tab==='fx'?link('markets/fx',tr('切換貨幣對','Change pair')):''}</div>
 ${tab==='list'?`<label class="search">${ico('search')}<input id="issuerQuery" type="search" value="${esc(term)}" aria-label="${tr('搜尋證券','Search securities')}" placeholder="${tw?tr('搜尋台積電、鴻海、6488…','Try TSMC, Foxconn or 6488'):tr('搜尋蘋果、NVDA、Microsoft…','Try AAPL, NVDA or Microsoft')}"></label><div class="tabs views">${(tw?['all','tw','tpex']:['all']).map(k=>`<button data-board="${k}" aria-pressed="${k===(tw?which:'all')}">${k==='all'?tr('全部代號','All tickers'):tx(orgNames[k])}</button>`).join('')}</div>`:''}
 ${tw&&['news','policy'].includes(tab)?loginText()+pressList():''}<div id="marketBody"></div>
 <div class="nextStep">${link('markets',tx(nav.markets))}${link('updates',tx(nav.updates))}${link('showcase/starter',tx(nav.fx))}</div>
 </section>`
}
function directoryRows(id){
 const tw=id==='tw',list=tw&&which!=='all'?feeds[which].rows:allRows(id);
 const subset=term.trim()?list.filter(x=>matchCorp(x,term)):list;
 let items=[...subset];const pri=r=>norm(r[0])===norm(term)?-100:(fav[id].indexOf(r[0])+1||100);
 items.sort((a,b)=>pri(a)-pri(b)||a[0].localeCompare(b[0]));
 let n=Math.max(1,Math.ceil(items.length/20));pageIndex=Math.min(n-1,pageIndex);
 let show=items.slice(pageIndex*20,pageIndex*20+20);
 return `<div class="listMeta"><b>${num(items.length,0)} ${tr('個代號','tickers')}</b><small>${tw?tr('四位數公司代號 · 公開資訊連結','Four-digit equities · Official filings'):tr('SEC 申報代號，含境外發行人與不同股別','SEC directory including foreign issuers and share classes')}</small></div>
 <div class="issuers">${show.map(r=>`<a href="#markets/${id}/company/${esc(r[0])}"><strong>${esc(r[0])}</strong><span>${esc(r[1])}<small>${tw?tx(orgNames[kindOf(r)])+' · '+esc(r[8]):esc(corpAlias[r[0]]||'')+' · CIK '+r[2]}</small></span><b>${tw?'':'EDGAR'}</b>${ico('arrow')}</a>`).join('')||`<p class="empty">${tr('沒有符合的代號。請嘗試英文名稱或代號。','No results. Try the English name or symbol.')} <button data-live="clear" class="text">${tr('清除條件','Reset')}</button></p>`}</div>
 <div class="turn"><button data-page="-1" ${pageIndex===0?'disabled':''}>${ico('back')} ${tr('上一頁','Previous')}</button> ${pageIndex+1} / ${n} <button data-page="1" ${pageIndex===n-1?'disabled':''}>${tr('下一頁','Next')} ${ico('arrow')}</button></div>`
}
function newsRows(rows){return pubRows(rows)}
function issuer(id,symbol){
 let r=company(id,symbol);if(!r)return link('markets/'+id+'/list',tr('查看公司清單','Browse tickers'),'list');
 if(id==='us'){
   let key='sec-'+r[2],d=feeds[key];
   return `<div class="explain">CIK ${r[2]} · ${tr('近期企業申報，8-K 為重大事件，10-Q 為季報，10-K 為年報。','Recent filings. 8-K is a current report, 10-Q a quarterly report and 10-K an annual report.')}</div>
   ${out('https://www.sec.gov/edgar/browse/?CIK='+r[2],tr('SEC 公司完整檔案','Full EDGAR record'))}
   ${d?newsRows(d.rows):`<p class="empty">${busy.has(key)?tr('載入申報中…','Loading filings…'):tr('未收錄這家公司的申報，請查閱上方 SEC 原文。','No cached filings. Use the SEC link or the connected version.')}</p>`}`
 }
 const events=[...feeds.ann.rows,...feeds.br.rows].filter(a=>a.code===symbol);
 return `<div class="explain">${tx(orgNames[kindOf(r)])} · ${esc(r[8])} · ${tr('價格資料取得授權前暫不顯示，請以官方公告為準','Prices are not shown until licensed. See official filings.')}</div>
 ${kindOf(r)==='tw'?external('https://www.twse.com.tw/pdf/ch/'+symbol+'_ch.pdf',tr('證交所 · 個股資料 PDF','TWSE · Company PDF'))+'　':''}${external('https://mops.twse.com.tw/mops/',tr('公開資訊觀測站 · 請輸入 ','MOPS · Search for ')+esc(symbol))}
 <h3 class="subhead">${tr('本期重大訊息','Current disclosures')}</h3>${newsRows(events)}`
}
function fxTab(id){
 if(id==="tw")return `<h3>${tr('臺灣銀行 · 即期牌告','Bank of Taiwan · Spot rates')}</h3><p class="explain">${tr('每單位外幣折合新臺幣。買入、賣出以銀行為準。檔案時標','TWD per unit. Bid and ask from the bank’s perspective. File time')} ${esc(feeds.usd.rows[0][3]||'—')} UTC+8</p>
 <div class="fxgrid"><b>${tr('幣別','Pair')}</b><b>${tr('本行買入','Bank bid')}</b><b>${tr('本行賣出','Bank ask')}</b>${feeds.usd.rows.map(r=>`<span>${esc(r[0])}/TWD</span><span>${num(r[1],5)}</span><span>${num(r[2],5)}</span>`).join('')}</div>`
 return `<h3 class="subhead">${tr('歐洲央行 · 每日參考匯率','ECB · Daily reference rates')}</h3><p class="explain">${esc(feeds.fx.rows[0][2])} · ${tr('以一歐元計算','Per euro')}</p>
 <div class="summaryStats">${feeds.fx.rows.map(r=>`<div><small>EUR / ${esc(r[0])}</small><strong>${num(r[1],4)}</strong></div>`).join('')}</div>`
}
function showBody(){
 const [,id,tab,symbol]=route.split('/'),tw=id==='tw',dest=$('#marketBody');
 if(!dest)return;
 const keys=marketKeys(id,tab,symbol);let html='';
 if(tab==='list')html=directoryRows(id);
 if(tab==='company')html=issuer(id,symbol);
 if(tab==='news'||tab==='policy'){
   const rows=keys.flatMap(k=>feeds[k].rows).sort((a,b)=>b.stamp.localeCompare(a.stamp));
   html=`<p class="explain">${tab==='policy'?tx(orgNames[keys[0]])+' · '+tr('發布資料','Releases'):tw?tr('上市與上櫃重大訊息 · 點選公告在站內閱讀','Open a disclosure to read it here'):tr('SEC 最新 8-K 申報，依更新時間排列','Recent SEC Form 8-K filings, newest first')} · ${tr('台北時間','Taipei time')}</p>`+(tab==='news'?'<div class="filing8">'+newsRows(rows)+'</div>':newsRows(rows))
 }
 if(tab==='fx')html=id==='sg'?sgRates():fxTab(id);
 if(tab==='gold'){
  let [bid,ask,time]=feeds.gold.rows[0];
  html=`<h3>${tr('臺灣銀行 · 黃金存摺','Bank of Taiwan · Gold passbook')}</h3><p class="explain">${esc(time)} UTC+8 · ${tr('每公克新臺幣牌價，與國際現貨、出口價格指數分開閱讀。','TWD per gram. Separate from spot gold or export prices.')}</p><div class="summaryStats"><div><small>${tr('本行買進','Bank bid')}</small><strong>${num(bid,0)}</strong></div><div><small>${tr('本行賣出','Bank ask')}</small><strong>${num(ask,0)}</strong></div></div>${link('markets/au/event',tr('比較澳洲黃金出口指數','Read about gold exports'),'book')}`
 }
 let refs=keys.filter(k=>!['ann','br'].includes(k)).map(checked).join('');
 const body=html+'<div class="footSources">'+refs+'</div>';if(dest.previousMarkup!==body){dest.innerHTML=body;dest.previousMarkup=body}
}
document.addEventListener('input',e=>{if(e.target.id==='issuerQuery'){term=e.target.value;pageIndex=0;showBody()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.live==='refresh')updateFeeds(true);
 if(d.board||d.live==='clear'){
  which=d.board||'all';pageIndex=0;if(!d.board){term='';$('#issuerQuery').value=''}
  document.querySelectorAll('[data-board]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.board===which));showBody()
 }
 if(d.page){pageIndex+=Number(d.page);showBody();$('#issuerQuery').focus({preventScroll:true});$('.deskTabs').scrollIntoView({block:'start'})}
});

