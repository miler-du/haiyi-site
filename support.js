'use strict';
// 「支持 HAIYI」：群募內容只放在這一頁。全站只從頁尾連進來，學院與新手版不放連結。
const SUPPORT={
 status:['規劃中・尚未開放付款','Planned · Not open for payment yet'],
 notice:[['這不是投資，不是入金，也沒有代操或獲利分配','Not an investment, not a deposit, no managed trading or profit share'],['支持 HAIYI，等於預先支持一套練習軟體的開發。你不會成為股東，也不會收到利息。','Supporting HAIYI helps fund practice software. You do not become a shareholder or receive interest.']],
 get:[['你會得到','What you get'],[['軟體的使用期間','A period of access to the software'],['支持者徽章或感謝名單','A supporter badge or a place on the thank-you list'],['參與功能投票','A vote on what we build next']]],
 not:[['不包含','What it is not'],[['交易本金或入金','Trading capital or a deposit'],['代操、帶單或買賣建議','Managed trading, copy trading or trade advice'],['獲利、還本或收益的承諾','Any promise of profit, repayment or returns']]],
 use:[[['行情資料與伺服器','Market data and servers'],['評估並申請可公開顯示的行情授權，以及伺服器費用。目前使用示範行情。','Reviewing and applying for licences to show market data publicly, plus server costs. The app currently uses demo prices.']],
  [['開發與測試','Development and testing'],['復盤報告、紀律報告卡，以及手機與電腦版的穩定度。','Review reports, discipline report cards, and stability on phones and computers.']],
  [['教學內容','Learning content'],['《櫃檯後面》這類從日常出發的情境題與學院筆記。','Everyday scenarios such as Behind the Counter, and Academy notes.']]],
 plans:[[['單次支持','One-time'],['請喝咖啡','Buy us a coffee'],[['名字放進感謝名單，可匿名','Your name on the thank-you list, or stay anonymous']]],
  [['6 個月','6 months'],['半年支持者','6-month supporter'],[['進階復盤使用期間 6 個月','6 months of Advanced review'],['支持者徽章與功能投票','Supporter badge and feature votes'],['另規劃 3 個月、12 個月','3-month and 12-month options are also planned']]],
  [['12 個月・規劃限量 100 位','12 months · Planned limit of 100'],['創始支持者','Founding supporter'],[['進階復盤使用期間 12 個月','12 months of Advanced review'],['創始支持者徽章','Founding supporter badge'],['名字列入 App 創始名單','Your name in the app’s founders list']]]],
 road:[[['現在可用','Available now'],['基礎練習、學院筆記、《櫃檯後面》第一集，免費開放。HAIYI FX 1.0 預覽採邀請制。','Core practice, Academy notes and Behind the Counter EP01 are free. The HAIYI FX 1.0 preview is invitation only.']],
  [['開發中','In development'],['進階復盤：復盤報告、只看紀律的報告卡，以及官方資訊與事件提醒。','Advanced review: review reports, discipline-only report cards, official releases and event alerts.']],
  [['長期願景','Long-term vision'],['讓更多人在用真錢之前，先學會看懂市場和自己的風險。之後想把同樣的練習帶進校園與展場。','Help more people understand markets and their own risk before using real money, then bring the same practice to campuses and events.']]],
 faq:[[['你們會幫我交易嗎？','Will you trade for me?'],['不會。HAIYI 不代客操作，也不經手你的券商帳號、密碼或交易資金。','No. HAIYI does not manage trades and never handles your brokerage login, password or trading funds.']],
  [['支持之後可以賺錢嗎？','Can I make money by supporting?'],['不能。支持取得的是軟體使用權和紀念性回饋。App 裡的資金都是虛擬的，不能兌換或轉讓。','No. You receive software access and keepsakes. All funds in the app are virtual and cannot be redeemed or transferred.']],
  [['要在哪裡付款？','Where do I pay?'],['預計只在群眾募資平台「嘖嘖」的專案頁進行。這個網站不收款，也不會請你匯款到個人帳戶。','Only on our planned project page on zeczec, a Taiwanese crowdfunding platform. This site takes no payments and will never ask for a transfer to a personal account.']],
  [['開發延後怎麼辦？','What if development is delayed?'],['軟體開發有延後或調整的可能，我們會在這一頁說明進度與原因。付款與退款方式會在開放前寫清楚。','Software can be delayed or changed. We will explain progress and reasons on this page. Payment and refund terms will be published before launch.']],
  [['有人用 HAIYI 的名義私訊我？','Someone messaged me as HAIYI?'],['HAIYI 不會私訊邀你加入投資群組或匯款。遇到這種訊息請不要付款，並來信告訴我們。','HAIYI will never message you to join an investment group or send money. Please do not pay, and email us about it.']]]
};
function support(){
 const S=SUPPORT,li=a=>a.map(x=>`<li>${tx(x)}</li>`).join('');
 return `<section class="wrap content narrow supportPage">${back('home',tr('首頁','Home'))}${tag('支持 HAIYI','SUPPORT HAIYI')}
 <h1>${tr('讓更多人，<br>在用真錢之前先練習。','Help more people practice<br>before using real money.')}</h1>
 <p class="intro">${tr('HAIYI 是金融教育與模擬練習軟體。這一頁說明支持的錢會用在哪裡、你會得到什麼，以及它不是什麼。','HAIYI is financial education and simulation software. This page explains where support goes, what you receive, and what it is not.')}</p>
 <div class="supNotice" role="note"><b>${tx(S.notice[0])}</b><p>${tx(S.notice[1])}</p></div>
 <div class="supPair">${[S.get,S.not].map((g,i)=>`<div class="${i?'no':'yes'}"><h2>${tx(g[0])}</h2><ul>${li(g[1])}</ul></div>`).join('')}</div>
 <h2>${tr('錢會用在哪裡','Where the money goes')}</h2><dl class="supRows">${S.use.map(x=>`<div><dt>${tx(x[0])}</dt><dd>${tx(x[1])}</dd></div>`).join('')}</dl>
 <p class="supNote">${tr('各項金額與比例會在開放前列在這裡。','Amounts and shares for each item will be listed here before launch.')}</p>
 <h2>${tr('支持方案','Ways to support')} <span class="supTag">${tx(S.status)}</span></h2>
 <div class="supPlans">${S.plans.map(p=>`<div><small>${tx(p[0])}</small><h3>${tx(p[1])}</h3><ul>${li(p[2])}</ul></div>`).join('')}</div>
 <p class="supNote">${tr('基礎練習免費開放，不必支持也能使用。進階復盤仍在開發，金額尚未公布。目前行情為示範資料，或由使用者自備行情金鑰。使用期間從服務正式開通當天起算。','Core practice is free whether or not you support us. Advanced review is still in development and prices are not published yet. The app currently uses demo prices or your own data key. Access periods start on the day the service opens.')}</p>
 <h2>${tr('現在、接下來、以後','Now, next and later')}</h2><dl class="supRows">${S.road.map(x=>`<div><dt>${tx(x[0])}</dt><dd>${tx(x[1])}</dd></div>`).join('')}</dl>
 <h2>${tr('常見問題','Questions')}</h2>${S.faq.map(x=>`<details class="supFaq"><summary>${tx(x[0])}</summary><p>${tx(x[1])}</p></details>`).join('')}
 <div class="buttons">${goFx()}${link('contact',tr('來信詢問','Contact us'),'mail')}</div>
 <p class="supNote legal">${tr('本平台所有數據與模擬操作僅供金融知識與風險管理教育使用，範例行情為教學合成資料或過去行情，不構成任何金融商品之投資建議或買賣邀約，亦無代客操作或真實資金交易功能。','All data and simulations are for financial literacy and risk education only. Sample prices are synthetic or historical. Nothing here is investment advice or an offer to trade, and there is no managed trading or real-money function.')}</p>
 </section>`
}
