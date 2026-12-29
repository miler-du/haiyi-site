const pressKeys=Object.keys(publicationData)
const articleKey=r=>pressKeys.find(k=>{let a=publicationData[k];return r.code?a.code===r.code&&a.stamp===r.stamp&&a.title===r.title:a.url===r.url})
const pubRows=(rows)=>`<div class="wire">${rows.map((r,i)=>{
 const id=articleKey(r),name=r.org||(/cbc.gov/.test(r.url)?tr('中央銀行','CBC'):/sec.gov/.test(r.url)?'SEC':'Federal Reserve')
 const when=r.stamp?formatStamp(r.stamp).slice(0,16):r.day||''
 const label=`<span class="wiredate">${esc(when.slice(0,10))} <span>${esc(when.slice(11))}</span></span><span><b>${esc(name)} <em>${esc(r.code||'')}</em></b><strong>${esc(r.title)}</strong></span>`
 if(id)return `<a class="wireitem" href="#press/${id}">${label}<span>${publicationData[id].body?tr('閱讀','Read'):tr('索引','Index')} ↗</span></a>`
 return `<details class="wireitem"><summary>${label}</summary><p>${tr('本筆只有來源索引。','Index entry only.')} ${r.code?tr('查詢公開資訊觀測站時請輸入代號及發言日期。','Search MOPS by code and date.')+external('https://mops.twse.com.tw/mops/','MOPS ↗'):out(r.url,tr('前往發布機構 ↗','Source ↗'))}</p></details>`
}).join('')||tr('本期查無公告。','No releases.')}</div>`
let pressToken='',pressUser=null
const pressApi=(op,data)=>readerAPI(pressToken,op,data)
const linebreak=s=>esc(s).replaceAll('\n','<br>')
const loginText=()=>`<aside class="readerbar"><span>${pressUser?badge7(pressUser.name)+' · '+(pressUser.tier==='editor'?'審稿人':'讀者'):tr('受邀讀者可閱讀解讀及參與討論','Sign in for editorial notes and discussions')}</span>
 ${pressUser?`<a href="#reader">${pressUser.tier==='editor'?tr('審核中心','Review'):tr('讀者中心','Reader')}</a><button data-r="exit">${tr('登出','Sign out')}</button>`:`<a href="#reader">${tr('讀者登入','Sign in')} →</a>`}</aside>`
function pressList(){return `<div id="editorialList"></div>`}
function pressHub(){
 return `<section class="wrap newsroom">${back('home',tr('首頁','Home'))}<div class="newstitle"><div>${tag('海奕智研　／　資料與解讀','HAIYI　/　SOURCES & NOTES')}<h1>${tx(nav.updates)}</h1></div><a class="readLink" href="#showcase/learn">${tr('前往海奕學院','Academy')} →</a></div>
 <nav class="newsNav7"><a aria-current="page" href="#updates">${tr("市場消息","Market news")}</a><a href="#events">${tr("活動公告","Events")} ↗</a></nav>${loginText()}${pressList()}
 <div class="wiregrid">${[['tw','policy','中央銀行','Central bank','cbcrss'],['tw','news','台灣企業','Taiwan issuers','ann'],['us','policy','美國聯準會','Federal Reserve','fed'],['us','news','美國企業','US filings','latest']].map(([id,tab,title,en,key],i)=>{
 const rows=(key==='ann'?[...feeds.ann.rows,...feeds.br.rows]:[...feeds[key].rows]).sort((a,b)=>b.stamp.localeCompare(a.stamp))
 return `<section><a class="wirehead" href="#markets/${id}/${tab}"><span><small>0${i+1}</small> ${tr(title,en)}</span>${ico('arrow')}</a>${pubRows(rows.slice(0,2))}<a class="morewire" href="#markets/${id}/${tab}">${tr('查看全部','View all')} · ${rows.length} →</a></section>`
 }).join('')}</div>${steps('markets/archive',tr('歷史事件地球','Historical atlas'),tr('七個市場的公告判讀練習','Seven historical lessons'),'trend')}</section>`
}
function sourcePage(id){
 const d=publicationData[id],bank=d?.kind==='cbcrss',from=d?'markets/tw/'+(bank?'policy':'news'):'updates'
 const org=bank?'中央銀行':d?.kind==='ann'?'證交所 · 上市重大訊息':'櫃買中心 · 上櫃重大訊息'
 return `<section class="wrap newsroom storypage">${back(from,d?(bank?tr('央行新聞稿','Central bank'):tr('企業公告','Company disclosures')):tx(nav.updates))}
 ${loginText()}
 ${d?`<div class="dateline">${org}　/　${formatStamp(d.stamp).slice(0,16)} UTC+8</div><h1>${d.org?esc(d.org)+'　':''}${esc(d.title)}</h1>
 ${id==='cbc-197379'?`<div class="numstrip"><div>投標總額<b>885 <small>億元</small></b></div><div>得標總額<b>250 <small>億元</small></b></div><div>投標倍數<b>3.54 <small>倍</small></b></div></div>`:''}
 `:``}
 <div id="thread" aria-live="polite"></div>
 ${d?`<section class="sourceRead"><h2>${tr('公告資料','Source record')} <small>${d.code?esc(d.code):'CBC'} · ${tr('資料節錄','Excerpt')}</small></h2>
 <div class="copy">${d.body?linebreak(d.body):tr('來源清單未附可讀內文，請查核原始附件。','Attachment only. See original.')}</div>
 <p class="attrib">${org} · ${external('https://data.gov.tw/license','政府資料開放授權條款第 1 版')} · ${external(d.url,bank?'核對原稿 ↗':'資料集說明 ↗')}
 ${bank?'':' · '+external('https://mops.twse.com.tw/mops/','公開資訊觀測站 ↗')+'（依代號、發言日期查詢）'}<br>來源資料依發布時點摘錄，可能另有更正。海奕與發布機構無隸屬或背書關係。</p></section>`:''}
 <a class="morewire" href="#showcase/learn">${tr('到海奕學院繼續學習','Continue in the Academy')} →</a></section>`
}
const policyText='私人測試由海奕智研科技團隊管理，負責人為翁于彬（Ethen）。為帳號驗證與留言審核，使用 Supabase（東京）保存共用匿名代號、互動、檢舉、時間與留言，限本次測試期間使用。核准留言會顯示代號與內容，讚數僅顯示合計。整合版 FX 戰區共用此代號與系統徽章，不公開個人照片。請勿提供個資、聯絡方式、交易指令、招攬或買賣建議。可撤回按讚或刪除自己的留言。查詢、更正、停止使用及刪除請洽 '+site.email+'。未登入仍可閱讀來源及使用學院。'
let afterLogin='updates'
function readerPage(){
 return `<section class="wrap newsroom storypage">${back('updates',tx(nav.updates))}${tag('海奕　／　私人測試','HAIYI　/　PRIVATE REVIEW')}
 <h1>${pressUser?.tier==='editor'?tr('審核中心','Review desk'):tr('讀者中心','Reader access')}</h1>
 ${pressUser?loginText()+`<a class="morewire" href="#updates">${tr('閱讀市場消息','Market news')} →</a> <a class="morewire" href="#showcase/learn">${tr('海奕學院','Academy')} →</a><div id="moderate"></div>`:`<form class="signin6"><label>${tr('個人登入碼或審稿人登入碼','Member or editor code')}<input type="password" required maxlength="90" autocomplete="off" id="readerpass"></label>
 <p>${tr('與網站預覽存取碼不同。此裝置保留讀者登入最多 7 天，審稿人 8 小時。共用裝置請登出。','This is separate from the site access code. Sign out on shared devices.')}</p><button class="btn fill">${tr('登入','Sign in')}</button><div role="status" id="signMsg"></div></form>`}
 <p class="attrib">${esc(policyText)}</p></section>`
}
function published(d){
 const a=d.item
 return `<article class="feature6"><div class="dateline">置頂　／　海奕解讀 · AI 協作，經人工核准</div><h2>${esc(a.title)}</h2><small>${esc(a.origin)}　${external(esc(a.source),'核對來源 ↗')}</small>
 <div class="copy">${linebreak(a.article)}</div>
 <p class="attrib">本篇供金融教育與資料判讀。海奕不代客操作、不接受委託交易，也不提供個別買賣建議。</p>
 <button data-r="like" aria-pressed="${d.liked}" class="btn">${d.liked?'♥ 已按讚':'♡ 按讚'} · ${d.likes}</button></article>
 <h2>讀者討論</h2><form class="comment6"><textarea aria-label="留言" placeholder="你想進一步了解哪個數字？" minlength="2" maxlength="400" required></textarea><p class="attrib">以 ${esc(pressUser.name)} 匿名留言，經審核後顯示。請勿張貼網址、電話、個資或招攬交易。</p><div role="status" class="hint7"></div><button class="btn fill">送出留言待審</button></form>
 ${d.comments.map(x=>`<div class="discussion"><small>${badge7(x.nickname)} · ${formatStamp(x.created)} ${x.visible?'':' · 僅你與審稿人可見'}</small><p>${linebreak(x.body)}</p>${x.mine?`<button data-r="delete" data-id="${x.id}">刪除留言</button>`:x.reported?"已收到檢舉":`<details><summary>檢舉</summary><label>原因 <select><option>招攬帶單</option><option>連結或個資</option><option>騷擾或垃圾訊息</option><option>其他違規</option></select></label> <button data-r="report" data-id="${x.id}">送出檢舉</button></details>`}</div>`).join('')}`
}
async function pressMount(){
 const list=$('#editorialList'),thread=$('#thread'),desk=$('#moderate'),id=route.split('/')[1]
 if($('#events7')&&pressUser)return events7($('#events7'))
 const target=list||thread||desk
 if(!target)return
 if(pressUser)target.textContent=tr("讀取中…","Loading…")
 if(!pressUser){if(thread)thread.innerHTML='<p class="attrib">登入後可閱讀已核准的解讀並參與討論。</p>';return}
 if(desk&&pressUser.tier!=='editor'){desk.textContent='';return}
 try{
 if(desk){desk.innerHTML='';await review7(desk,pressApi);return}
 const {items}=await pressApi('list');if(!target.isConnected)return
 if(list)list.innerHTML=items.filter(x=>!route.startsWith('markets/')||route.endsWith(x.category)).map(x=>`<a class="leadnote" href="#press/${x.slug}"><small>海奕解讀　/　${esc(x.date)}</small><strong>${esc(x.title)} →</strong></a>`).join('')
 if(thread){
 if(items.some(x=>x.slug===id)||!publicationData[id])thread.innerHTML=published(await pressApi('view',{slug:id}))
 else thread.innerHTML='<p class="attrib">尚無已核准的海奕解讀。</p>'
 }
 }catch{target.textContent='目前無法載入。請確認網路、登入權限或文章狀態。'}
}
document.addEventListener('submit',async e=>{
 if(!e.target.matches('.signin6,.comment6'))return
 e.preventDefault()
 const form=e.target,b=form.querySelector('button');b.disabled=true
 try{
 if(form.matches('.signin6')){
 const pass=$('#readerpass').value.trim()
 const me=await readerAPI(pass,'login')
 if(!form.isConnected)return
 if(!['editor','member'].includes(me.tier))throw Error()
 pressUser=me;pressToken=''
 if(me.tier==='editor')paint(null);else go(afterLogin)
 }else{
 if(contact7(form.querySelector('textarea').value)){form.querySelector('.hint7').textContent='請先移除網址、電話或聯絡資訊。';return}
 const d=await pressApi('comment',{slug:route.split('/')[1],body:form.querySelector('textarea').value.trim()})
 if(form.isConnected)$('#thread').innerHTML=published(d)
 notice('留言已送審')
 }
 }catch(err){if(!form.isConnected)return;if(form.matches('.signin6'))$('#signMsg').textContent='登入失敗，請核對個人登入碼、有效期與連線。';else form.querySelector('.hint7').textContent=err.message==='contact'?'請移除網址或電話。':err.message==='slow'?'請間隔 20 秒再送出。':'送出失敗，請核對登入狀態。'}finally{b.disabled=false}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-r]');if(!b)return
 const {r,id,stage}=b.dataset
 if(r==='exit'){try{await pressApi('logout')}catch{notice('登出未完成，請重試');return}pending7='';pressToken='';pressUser=null;afterLogin='updates';paint(null);return}
 b.disabled=true
 try{
 if(r==='like'){
 const d=await pressApi(b.getAttribute('aria-pressed')==='true'?'unlike':'like',{slug:route.split('/')[1]})
 if(b.isConnected){b.textContent=(d.liked?'♥ 已按讚':'♡ 按讚')+' · '+d.likes;b.setAttribute('aria-pressed',String(d.liked))}return
 }
 if(!confirm('確認執行「'+b.textContent+'」？'))return
 if(r==='report'){
 await pressApi('report',{id,reason:b.closest('details').querySelector('select').value})
 notice('已送交審核，感謝你的回報。')
 }
 if(r==='delete')await pressApi('remove',{id})
 if(b.isConnected)await pressMount()
 }catch{notice('未變更，請重新登入或檢查狀態。')}finally{b.disabled=false}
})
const badge7=name=>`<span class="badge7">${tierAv(name,'free')}</span>${esc(name)}`
function contact7(input){
 const s=input.normalize('NFKC').toLowerCase().replace(/[\s\p{Cf}]/gu,'').replace(/[。｡·•]/g,'.').replace(/\[\.?\]|\(\.\)|\[dot\]|\(dot\)|[點点](?=com|tw)/g,'.')
 return /https?[:/]|hxxps?[:/]|[a-z]+:\/\/|www\.|@|[a-z0-9一-龥-]+\.(?:[a-z]{2,}|公司|台灣|台湾|中國|中国|網路|网络|香港|网址)|(?:\d{1,3}\.){3}\d{1,3}|加賴|lineid|telegram[:：]|tg[:：]/i.test(s)||/[0-9零〇一二三四五六七八九洞幺]{7,}/.test(s.replace(/[-+‐–—.()_/、，,]/g,''))
}
function eventPage7(){
 return `<section class="wrap newsroom storypage">${back('updates',tr('市場消息','News'))}${tag('HAIYI FX　／　戰區公告欄','HAIYI FX　/　ARENA')}<h1>${tr('活動公告','Events')}</h1>${loginText()}<div id="events7">${pressUser?'讀取中…':'請使用受邀帳號登入查看官網與 FX 戰區的活動。'}</div>
 <a class="morewire" href="#showcase">${tr('查看產品與學習','Explore products')} →</a></section>`
}
async function events7(host){
 try{
 const {events}=await pressApi('events')
 const labels={event:'活動／比賽',talk:'講座',expo:'展覽'}
 host.innerHTML=`<p class="attrib">與 HAIYI FX 戰區共用公告，時間以台北為準。</p>
 <div class="filters7">${Object.entries({all:'全部',...labels}).map(([k,n])=>`<button data-kind7="${k}" aria-pressed="${k==='all'}">${n}</button>`).join('')}</div><div id="feed7"></div>`
 function show(k){
 const items=events.filter(a=>k==='all'||a.kind===k)
 const future=items.filter(a=>Date.parse(a.starts)>Date.now()).reverse(),past=items.filter(a=>!future.includes(a))
 const cards=arr=>arr.map(a=>`<article class="event7"><small>${esc(labels[a.kind])}　／　${esc(formatStamp(a.starts))}</small><h2>${esc(a.title)}</h2><strong>${esc(a.venue)}</strong><p>${linebreak(a.body)}</p></article>`).join('')
 host.querySelector('#feed7').innerHTML=(cards(future)||'<p>目前沒有即將開始的活動。</p>')+(past.length?`<details><summary>已開始或歷史活動 · ${past.length}</summary>${cards(past)}</details>`:'')
 }
 host.onclick=e=>{const btn=e.target.closest('[data-kind7]');if(!btn)return;host.querySelectorAll('[data-kind7]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));show(btn.dataset.kind7)}
 show('all')
 }catch{host.textContent='無法讀取活動。請檢查登入狀態及網路。'}
}
let pending7=''
function showCount7(n){pending7=String(n);document.querySelectorAll('[data-count7]').forEach(x=>x.textContent=n?' '+n:'')}
document.addEventListener('haiyi-count',e=>showCount7(e.detail))
async function refresh7(){
 try{
 const me=await readerAPI('','me')
 if(pressUser?.name!==me.name){pressUser=me;paint(null)}
 if(me.tier==='editor'&&view!=='reader'){
 const d=await pressApi('desk')
 showCount7(d.items.filter(a=>a.stage==='pending').length+d.comments.filter(c=>c.flags.length||!c.visible).length)
 }
 }catch(e){if(pressUser&&['login','unavailable'].includes(e.message)){pressUser=null;pending7='';paint(null)}}
}
window.addEventListener('pageshow',e=>{if(e.persisted)refresh7()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh7()})
setInterval(()=>{if(document.hidden)return;if(view==='events'&&pressUser&&$('#events7')&&!$('#events7').matches(':focus-within')&&!$('#events7 details[open]')&&$('#events7 [data-kind7="all"][aria-pressed=true]'))events7($('#events7'));if(view!=='reader'&&pressUser?.tier==='editor')refresh7()},90000)


