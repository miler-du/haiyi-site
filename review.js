function menuPage(title,rows,parent='home'){
 return `<section class="wrap content narrow">${back(parent,tr(parent==='home'?'回首頁':'回全球市場',parent==='home'?'Home':'Markets'))}${tag('海奕智研','HAIYI')}<h1>${title}</h1>${rows.map(r=>steps(...r)).join('')}</section>`
}
function deskMenu(id){
 if(id==='stocks')return menuPage(tr('股票','Stocks'),[['markets/tw/list',tx(M.tw.name),tr('上市與上櫃 · 盤後資料','TWSE and TPEx · End of day')],['markets/us/list',tx(M.us.name),tr('SEC 代號與申報 · 無股價','SEC tickers and filings · No quotes')]],'markets')
 if(id==='fx')return menuPage(tr('外匯','Currencies'),[['markets/tw/fx',tx(M.tw.name),'USD/TWD · '+tr('臺銀即期牌告','Bank of Taiwan')],['markets/sg/fx',tx(M.sg.name),'EUR/SGD · '+tr('每日參考匯率','Daily reference')],['markets/us/fx',tr('美國與其他地區','United States & more'),'EUR/USD · EUR/JPY · EUR/GBP']],'markets')
 return menuPage(tx(nav.markets),[['markets/stocks',tr('股票','Stocks'),tr('台灣與美國公司','Taiwan and US companies'),'chip'],['markets/fx',tr('外匯','Currencies'),'USD/TWD · EUR/USD · EUR/SGD','fx'],['markets/tw/gold',tr('原物料','Commodities'),tr('目前提供臺銀黃金存摺牌價','Currently available · Bank of Taiwan gold passbook'),'gold']])
}
function updates(){
 return menuPage(tx(nav.updates),[['markets/tw/news',tr('台灣企業','Taiwan issuers'),tr('上市櫃重大訊息','Disclosures')],['markets/us/news',tr('美國市場','US filings'),'SEC · 8-K'],['markets/tw/policy',tr('台灣中央銀行','Taiwan central bank'),tr('新聞稿','Press releases')],['markets/us/policy',tr('美國聯準會','Federal Reserve'),tr('新聞稿','Press releases')],['markets/archive',tr('歷史事件地球','Historical atlas'),tr('七個市場的公告判讀練習','Reading practice across seven markets'),'trend']])
}
function archiveMenu(){
 return `<div class="directory">${back('updates',tx(nav.updates))}<h1>${tr('歷史事件地球','Historical atlas')}</h1><div id="entries">${codes.map(k=>steps('markets/'+k+'/event',tx(M[k].name),M[k].date+' · '+tx(M[k].event))).join('')}</div></div>`
}
function sgRates(){
 const r=feeds.fx.rows.find(x=>x[0]==='SGD')
 return `<p class="explain">${tr('目前未提供 USD/SGD 報價。','USD/SGD is unavailable.')}</p>${r?`<h3>EUR/SGD　${num(r[1],4)}</h3><p>${tr('歐洲央行每日參考匯率 · 每歐元折合新加坡元','ECB daily reference · SGD per euro')} · ${esc(r[2])}</p>`:tr('目前未提供 EUR/SGD。','EUR/SGD unavailable.')}${link('markets/fx',tr('其他貨幣對','Other pairs'))}`
}

