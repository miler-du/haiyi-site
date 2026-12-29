const words=a=>esc(tx(a)).replaceAll('\n','<br>')
const modules={tour:'/tour/index.html',learn:'/learn/learn.html',starter:'/learn/index.html',english:'/tour/en.html'}
function productLink(id,kind=''){
 const item={
 tour:['compass','看功能、操作影片與開發進度','Features, videos and development'],
 learn:['book','讀懂報價、圖表和交易風險','Understand quotes, charts and risk'],
 starter:['candles','逐步練習點差、停損與復盤','Practice spreads, stops and reviews'],
 invite:['shield','需邀請碼，僅供受邀夥伴','Invitation required']
 }[id]
 return `<a class="door ${kind}" href="#showcase/${id}">${ico(item[0])}<span><b>${words(site.modules[id])}</b>${kind?'':'<small>'+tr(item[1],item[2])+'</small>'}</span>${ico('arrow')}</a>`
}
function deck(){
 return `<section class="wrap productDeck"><div class="deckCopy">${back('home',tr('首頁','Home'))}${tag('產品與學習','PRODUCTS & LEARNING')}
 <h1>${tr('HAIYI FX<br>從第一筆模擬開始。','HAIYI FX<br>Start with a simulation.')}</h1>
 <p>${tr('第一次接觸外匯？可以先讀一篇筆記，接著用相同的情境練習。','New to FX? Read a short lesson, then practice the same scenario.')}</p>
 <p><a class="readLink" href="#reader">${tr("受邀讀者登入","Reader sign in")} →</a></p>${EP01.teaser(tx)}<div class="doors">${Object.keys(site.modules).map(id=>productLink(id)).join('')}</div>
 </div><div class="phoneArt"><figure><img src="assets/phone.jpg" width="780" height="1688" alt="HAIYI FX · USD/JPY"></figure>
 <span>${tr('新手版實機畫面 · 示範行情','Beginner view · Demo quotes')}</span></div></section>`
}
function moduleUrl(id,suffix){
 if(id==='tour'&&lang==='en')id='english'
 let url=modules[id]
 if(suffix&&['learn','starter'].includes(id)){
 try{let q=decodeURIComponent(suffix)
 if(/^[?#]/.test(q)&&q.length<=3500&&!/[\r\n]/.test(q))url+=q}catch{}
 }
 return url
}
function modulePage(id,suffix){
 let current=id==='english'?'tour':id
 const title=words(site.modules[current])
 document.title=tx(site.modules[current])+' ｜ HAIYI'
 return `<div class="localView"><div class="dock"><a href="#home">${ico('back')}${tr('官網首頁','Home')}</a>
 <a href="#showcase">${tr('產品總覽','Products')}</a>
 <h1>${title}</h1><div class="paths5">${Object.keys(site.modules).map((k,i)=>'<a href="#showcase/'+k+'" '+(current===k?'aria-current="page"':'')+'><small>0'+(i+1)+'</small> '+words(site.modules[k])+'</a>').join('')}</div>
 <select id="switcher" aria-label="${tr('切換功能','Switch product')}">${Object.keys(site.modules).map(k=>`<option value="${k}" ${current===k?'selected':''}>${words(site.modules[k])}</option>`).join('')}</select>
 ${current==='invite'?`<button id="signout">${tr('結束體驗','End session')}</button>`:''}</div>
 <iframe id="product" src="${esc(moduleUrl(id,suffix))}" title="${title}" referrerpolicy="no-referrer" allow="fullscreen"></iframe></div>`
}
window.addEventListener('message',e=>{
 const r=e.data?.moduleRoute
 if(e.origin!==location.origin||e.source!==$('#product')?.contentWindow||typeof r!=='string'||r.length>6000||!/^(contact|showcase\/(english|tour|invite|learn|starter)(\/[^/]+)?)$/.test(r))return
 if(route!==r)go(r)
})
document.addEventListener('change',e=>{if(e.target.id==='switcher')go('showcase/'+e.target.value)})
document.addEventListener('click',async e=>{
 if(e.target.id==='signout'){
 try{const r=await fetch('/members/logout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})
 if(!r.ok)throw Error()
 go('showcase');notice(tr('已結束受邀體驗','Session ended'))}catch{notice(tr('無法登出，請關閉本機服務。','Unable to sign out. Stop the local server.'))}
 }
})
function hero(){
 let lines=tx(site.headline).split('\n')
 return `<div class="hero-copy"><div class="overline"><svg width="35" height="20" viewBox="0 0 35 20" aria-hidden="true"><path d="M1 10h5m1 0 3-6 4 13 5-16 4 14 3-7 2 2h6" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>HAIYI FX <i></i> ${tr('金融模擬學習','FINANCIAL SIMULATION')}</div>
 <h1>${esc(lines.shift())}${lines.length?'<br><span>'+esc(lines.join(' '))+'</span>':''}</h1>
 <p>${words(site.description)}</p>
 <div class="buttons">${link('showcase',tr('探索 HAIYI FX','Explore HAIYI FX'),'arrow','fill')}${goMap()}</div>${warning()}</div>`
}
function homeRail(){
 return snapSection()+`<div class="wrap ep-home">${EP01.teaser(tx)}</div><div class="wrap runways">${[
 ['academy',tr('HAIYI 學院','HAIYI Academy'),tr('觀念、情境、實操','Concepts, scenarios, practice')],
 ['showcase/starter',tr('基礎練習','Core practice'),tr('從讀懂第一根 K 線開始','Learn to read a candle')],
 ['https://miler-du.github.io/FX/?utm_source=official_site&utm_medium=home&utm_campaign=fx_app',tr('HAIYI FX 完整版','HAIYI FX full app'),tr('邀請制・虛擬資金模擬交易','Invitation only · virtual-funds practice')],
 ['careers',words(site.careers),tr('人才與團隊','Talent and team')]
 ].map(([r,n,d],i)=>`<a href="${/^https:/.test(r)?r:'#'+r}"${/^https:/.test(r)?' target="_blank" rel="noopener"':''}><small>0${i+1}</small><span>${n}<small>${d}</small></span>${ico(/^https:/.test(r)?'external':'arrow')}</a>`).join('')}</div>`
}
function careers(){
 return `<section class="wrap narrow content">${back('home',tr('首頁','Home'))}${tag('人才招募','CAREERS')}<h1>${words(site.careers)}</h1>
 <p class="intro">${words(site.hiring)}</p>
 ${site.jobs.length?site.jobs.map(j=>`<div class="story"><h3>${words(j.title)}</h3><p>${words(j.body)}</p></div>`).join(''):`<div class="story">${tr('目前沒有公開職缺。歡迎主動來信，主旨請註明「人才自薦」及專長。','There are no public vacancies at the moment. Send an introduction with your specialty in the subject line.')}</div>`}
 <div class="email">${esc(email)}</div><button data-act="copy" class="btn fill">${ico('copy')}${tr('複製聯絡信箱','Copy email')}</button></section>`
}
function selectMarket(id){
 if(route==='markets/archive'||route.endsWith('/event'))return go('markets/'+id+'/event')
 if(route==='markets/stocks')return hasHub(id)?go('markets/'+id+'/list'):notice(tr('股票目前提供台灣與美國。','Stocks cover Taiwan and the US.'))
 if(route==='markets/fx')return ['sg','tw','us'].includes(id)?go('markets/'+id+'/fx'):notice(tr('目前可查看臺銀牌告與歐元參考匯率。','See Taiwan bank rates and euro reference rates.'))
 go('markets/region/'+id)
}
function atlasMenu(id,phase){
 if(id==='region'){
 let k=phase,name=tx(M[k].name),path='markets/'+k+'/'
 return `<div class="directory">${back('markets',tx(nav.markets))}${tag('市場探索','MARKET ATLAS')}<h1>${name}</h1>
 ${hasHub(k)?steps(path+'list',tr('股票','Stocks'),k==='tw'?tr('上市與上櫃','TWSE & TPEx'):'SEC · EDGAR','chip'):''}
 ${['sg','tw','us'].includes(k)?steps(path+'fx',tr('外匯','Currencies'),k==='tw'?'USD/TWD':k==='sg'?'EUR/SGD':'EUR/USD','fx'):''}
 <h3 class="kicker">${tx(nav.updates)}</h3>
 ${hasHub(k)?steps(path+'news',tr('企業公告','Filings'))+steps(path+'policy',k==='tw'?tr('中央銀行','Central bank'):tr('聯準會','Federal Reserve')):''}
 ${steps(path+'event',tr('歷史教材','Historical reading'),tx(M[k].event),'bank')}</div>`
 }
 if(id==='archive')return archiveMenu()
 const menu=deskMenu(id)
 return menu.replace('section class="wrap content narrow"','div class="directory"').replace('</section>','</div>')
}

function customPage(id){
 const info=site.pages.find(p=>p.slug===id)
 return '<section class="wrap content narrow extraPage">'+back('home',tr('首頁','Home'))+tag('海奕智研','HAIYI')+'<h1>'+words(info.title)+'</h1><div class="intro">'+words(info.body)+'</div><div class="buttons">'+goBiz()+link('showcase',tx(nav.showcase))+'</div></section>'
}
