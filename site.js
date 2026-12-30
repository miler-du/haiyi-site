
const PAGE=+(document.body.dataset.page||0);const I18N = {
  "zh": {
    "home": "首頁",
    "product": "產品",
    "academy": "HAIYI 學院",
    "market": "市場消息",
    "about": "關於我們",
    "contact": "商務合作",
    "login": "登入",
    "menu": "選單",
    "lang": "繁中 / EN",
    "close": "關閉",
    "warning": "模擬學習・非投資建議",
    "team": "© 2026 海奕智研科技團隊",
    "owner": "負責人 翁于彬（Ethen）",
    "privacy": "隱私權政策",
    "terms": "服務條款",
    "legal": "本平台所有數據與模擬操作僅供金融知識與風險管理教育使用，範例行情為教學合成資料或過去行情，不構成任何金融商品之投資建議或買賣邀約，亦無代客操作或真實資金交易功能。",
    "more": "日本語・한국어",
    "hero": "HAIYI FX　／　金融模擬學習",
    "a": "看懂市場，",
    "b": "先看懂風險。",
    "sub": "用示範行情和虛擬資金練習外匯與黃金，從第一根 K 線開始，學會衡量風險。",
    "start": "免費開始練習",
    "learn": "了解 HAIYI FX",
    "free": "免註冊",
    "globe": "全球市場",
    "drag": "左右拖曳地球，或選擇市場",
    "tw": "台灣",
    "jp": "日本",
    "us": "美國",
    "uk": "英國",
    "snap": "市場事件快照",
    "archive": "歷史資料",
    "event0": "美國公布 7 月非農就業數據",
    "event1": "聯準會調降利率",
    "event2": "瑞士央行取消匯率下限",
    "quiz": "做一題情境題",
    "past": "過去行情，僅供教育參考",
    "dates": "資料日期",
    "source": "資料來源",
    "noon": "紐約中午匯率",
    "note": "比較前一日與事件當日的紐約中午匯率。聯準會當天下午才公布決議，這兩筆匯率都早於公告。",
    "replay": "歷史行情回放",
    "soon": "即將推出",
    "replayText": "一次看一根 K 線，記下當時的想法，再揭曉後續走勢。",
    "why": "為什麼用 HAIYI",
    "why0": "用虛擬資金試錯",
    "why1": "看見模擬成本",
    "why2": "練習紀律",
    "w0": "操作只影響練習紀錄，不會損失真錢。虛擬資金僅限模擬使用。",
    "w1": "模擬計入點差、隔夜利息與 50% 強制平倉門檻。",
    "w2": "每次練習先寫下理由，再回頭檢查自己忽略了什麼。",
    "t0": "觀念",
    "t1": "情境",
    "t2": "實操",
    "d0": "認識 K 線、點差與保證金",
    "d1": "回到事件當天，查證一則消息",
    "d2": "用示範行情練習讀圖",
    "news": "最新消息",
    "demo": "歷史範例，依發布日期排序",
    "all": "看全部",
    "body0": "美國勞工統計局公布當月就業與失業統計。",
    "body1": "聯準會將聯邦基金利率目標區間調降半個百分點。",
    "body2": "瑞士央行宣布停止維持歐元兌瑞郎的匯率下限。",
    "changes": "更正紀錄",
    "empty": "尚無紀錄",
    "partner": "給合作夥伴",
    "partners": "歡迎學校、企業教育與展覽單位洽談金融知識及風險教育活動。",
    "email": "寄信洽談",
    "jobs": "人才招募",
    "who": "海奕智研科技團隊以互動模擬推廣風險教育。想參與設計、工程或內容製作，歡迎來信附上作品。",
    "tour": "產品導覽",
    "full": "HAIYI FX 完整版・邀請制",
    "basic": "基礎練習・免註冊",
    "how": "先從基礎練習熟悉圖表。完整版可用虛擬資金模擬操作，並回顧自己的紀錄。",
    "intro": "選一個起點，從讀懂價格到查證消息。",
    "c0": "一根 K 線告訴你什麼？",
    "c1": "同一時間為何有兩個價格？",
    "c2": "保證金和成本有什麼不同？",
    "p0": "實體兩端是開盤和收盤，影線兩端是最高和最低。青綠代表收高，紫色代表收低。",
    "p1": "同一時刻的兩個報價之間有差距，這段差距稱為點差，也是模擬成本之一。",
    "p2": "保證金是模擬部位占用的虛擬資金。點差和隔夜利息則會影響模擬結果。",
    "q0": "就業公布當天美元兌日圓下跌，能確定唯一原因嗎？",
    "q1": "紐約中午的歐元匯率，能代表當天下午決議公布後的反應嗎？",
    "q2": "看到美元兌瑞郎的日變動，哪個說法有依據？",
    "x0": "同一天發生就能確定原因",
    "y0": "只能確認兩件事發生在同一天",
    "x1": "不行，要先對照發布時間",
    "y1": "可以，只要日期相同",
    "x2": "單一事件足以代表每一次政策變動",
    "y2": "當天確有公告，仍須查對觀察區間",
    "r0": "公告和匯率紀錄能確認日期，無法排除同日其他因素。",
    "r1": "決議於美東下午兩點發布，中午的觀察值在公告之前。",
    "r2": "公告證實取消下限。兩天的價格無法說明日內順序，也不能推廣到其他事件。",
    "yes": "判斷有依據",
    "no": "再看一次證據",
    "next": "下一題",
    "pick": "選一根 K 線，對照開盤與收盤位置。",
    "up": "青綠・收盤高於開盤",
    "down": "紫色・收盤低於開盤",
    "sample": "示範行情",
    "google": "使用 Google 帳號登入",
    "guest": "不用登入就能瀏覽與練習。", "soonText": "登入功能準備中，開放後會在這裡公告。現在不用登入就能瀏覽與練習。",
    "access": "登入後可以儲存練習紀錄；管理員登入後可以編輯官網內容。",
    "mock": "介面預覽・不會連線或取得帳號資料",
    "role": "選擇要預覽的身分",
    "reader": "一般讀者",
    "admin": "編輯官網",
    "offline": "本機示範・不影響公開網站",
    "s0": "首頁文字",
    "s1": "市場快照卡",
    "s2": "最新消息",
    "s3": "HAIYI 學院文章",
    "s4": "公告",
    "s5": "區塊顯示設定",
    "s6": "連結設定",
    "preview": "預覽",
    "save": "存成草稿",
    "publish": "儲存並發布",
    "restore": "還原上一版",
    "log": "發布紀錄",
    "draft": "草稿",
    "pending": "待審",
    "approved": "已審",
    "status": "審核狀態",
    "title": "標題",
    "text": "內容",
    "date": "日期與時間",
    "url": "來源連結",
    "saved": "已存成本機草稿",
    "done": "已更新本機發布版本",
    "review": "只有已審消息可以發布",
    "order": "拖曳排序，或用上下鍵調整。勾選代表顯示。",
    "prev": "上移",
    "after": "下移",
    "name": "商品",
    "period": "資料期間",
    "before": "前日匯率",
    "rate": "當日匯率",
    "change": "日變動",
    "select": "選擇項目",
    "local": "僅本次檢視有效，瀏覽器未提供儲存空間。",
    "pendingText": "公告文字待編輯",
    "missing": "[時間待補]",
    "ja": "本サイトのデータとシミュレーションは金融知識とリスク管理の学習専用です。合成または過去の価格を使用し、投資助言や勧誘を行いません。代理運用や実際の資金による取引機能はありません。",
    "ko": "모든 데이터와 모의 활동은 금융 지식 및 위험 관리 교육용입니다. 합성 또는 과거 가격을 사용하며 투자 조언이나 거래 권유가 아닙니다. 대리 운용이나 실제 자금 거래 기능은 없습니다.",
    "line1": "主標語第一行",
    "line2": "主標語第二行",
    "subtitle": "副標",
    "agency": "紐約中午匯率・聯準會 H.10",
    "ready": "已上線"
  },
  "en": {
    "home": "Home",
    "product": "Products",
    "academy": "HAIYI Academy",
    "market": "Market news",
    "about": "About us",
    "contact": "Partnerships",
    "login": "Sign in",
    "menu": "Menu",
    "lang": "EN / 繁中",
    "close": "Close",
    "warning": "Simulation for learning · Not investment advice",
    "team": "© 2026 the HAIYI team",
    "owner": "Team lead · Ethen Weng",
    "privacy": "Privacy",
    "terms": "Terms",
    "legal": "All data and simulations are for financial literacy and risk education. Examples use synthetic or historical prices. Nothing here constitutes investment advice or a solicitation. No managed or real-money transactions are available.",
    "more": "日本語・한국어",
    "hero": "HAIYI FX　/　MARKET SIMULATION",
    "a": "Read the market.",
    "b": "Start with risk.",
    "sub": "Explore currencies and gold with sample prices and virtual funds. Start with a candle and learn to assess risk.",
    "start": "Practice for free",
    "learn": "Explore HAIYI FX",
    "free": "No account needed",
    "globe": "Global markets",
    "drag": "Drag the globe or choose a market",
    "tw": "Taiwan",
    "jp": "Japan",
    "us": "US",
    "uk": "UK",
    "snap": "Market snapshots",
    "archive": "Historical data",
    "event0": "US July jobs report",
    "event1": "Fed rate cut",
    "event2": "Swiss currency floor removed",
    "quiz": "Try a scenario",
    "past": "Historical rates for education only",
    "dates": "Data dates",
    "source": "Source",
    "noon": "New York noon rates",
    "note": "The rates compare noon in New York on the prior day and event day. Both EUR/USD observations preceded the Fed’s afternoon statement.",
    "replay": "Historical replay",
    "soon": "Coming soon",
    "replayText": "Reveal one candle at a time. Record your reasoning before seeing what followed.",
    "why": "Why HAIYI",
    "why0": "Practice with virtual funds",
    "why1": "See simulated costs",
    "why2": "Build discipline",
    "w0": "Only your practice record changes. No real money is at stake.",
    "w1": "Explore spreads, overnight charges and a simulated 50% close-out threshold.",
    "w2": "Write down why, then look back for missing evidence.",
    "t0": "Concepts",
    "t1": "Scenarios",
    "t2": "Practice",
    "d0": "Candles, spreads and margin",
    "d1": "Check a story against an event",
    "d2": "Read a sample chart",
    "news": "Latest news",
    "demo": "Archive examples by publication date",
    "all": "View all",
    "body0": "The US labor statistics bureau released its monthly employment and unemployment figures.",
    "body1": "The Fed lowered the federal funds target range by half a percentage point.",
    "body2": "The Swiss central bank discontinued its minimum euro exchange rate.",
    "changes": "Corrections",
    "empty": "No records yet",
    "partner": "For partners",
    "partners": "Talk to us about financial literacy and risk workshops for schools, workplaces and exhibitions.",
    "email": "Email us",
    "jobs": "Careers",
    "who": "Meet the HAIYI team. We build interactive tools for risk education. Email us your design, engineering or editorial portfolio.",
    "tour": "Product tour",
    "full": "HAIYI FX · By invitation",
    "basic": "Starter · No registration",
    "how": "Start with a sample chart. The full version lets you use virtual funds and review your practice history.",
    "intro": "Choose a starting point, from chart reading to checking news.",
    "c0": "What does a candle show?",
    "c1": "Why are there two prices?",
    "c2": "How does margin differ from cost?",
    "p0": "The body spans open and close. Wick tips mark the high and low. Teal closes higher, violet lower.",
    "p1": "The gap between the two quoted prices is the spread, one component of simulated cost.",
    "p2": "Margin is virtual funding reserved for a simulated position. Spreads and overnight charges affect its outcome.",
    "q0": "Did the jobs release alone explain the USD/JPY decline?",
    "q1": "Can a noon EUR/USD observation capture the reaction to that afternoon’s decision?",
    "q2": "Which statement about the USD/CHF move is supported?",
    "x0": "The date alone proves the cause",
    "y0": "Only their shared date is established",
    "x1": "No. Check the time of release first",
    "y1": "Yes, the dates match",
    "x2": "One event represents every policy change",
    "y2": "The release is documented. Check the observation window too",
    "r0": "The two records confirm the date but cannot rule out other factors.",
    "r1": "The release was at 2 pm Eastern, after the noon observation.",
    "r2": "The release confirms the policy change. Two daily prices cannot reveal the intraday sequence or generalize to other events.",
    "yes": "Supported by evidence",
    "no": "Recheck the evidence",
    "next": "Next question",
    "pick": "Select a candle to compare its open and close.",
    "up": "Teal · Closed higher",
    "down": "Violet · Closed lower",
    "sample": "Sample prices",
    "google": "Sign in with Google",
    "guest": "Explore and practice without signing in.", "soonText": "Sign-in is coming soon. You can browse and practice without an account.",
    "access": "Sign in to save practice records. Administrators can also edit the site.",
    "mock": "Design preview · No account data is accessed",
    "role": "Choose a preview role",
    "reader": "Reader",
    "admin": "Edit site",
    "offline": "Local demo · Public site unchanged",
    "s0": "Home copy",
    "s1": "Snapshots",
    "s2": "News",
    "s3": "Academy articles",
    "s4": "Announcements",
    "s5": "Sections",
    "s6": "Links",
    "preview": "Preview",
    "save": "Save draft",
    "publish": "Save and publish",
    "restore": "Restore prior version",
    "log": "Publication log",
    "draft": "Draft",
    "pending": "In review",
    "approved": "Approved",
    "status": "Review status",
    "title": "Title",
    "text": "Content",
    "date": "Date and time",
    "url": "Source URL",
    "saved": "Local draft saved",
    "done": "Local published copy updated",
    "review": "Only approved news can be published",
    "order": "Drag or use arrows to reorder. Check to display.",
    "prev": "Move up",
    "after": "Move down",
    "name": "Instrument",
    "period": "Date range",
    "before": "Prior day",
    "rate": "Event day",
    "change": "Daily change",
    "select": "Choose entry",
    "local": "Session only. Browser storage unavailable.",
    "pendingText": "Announcement awaiting edits",
    "missing": "[Time pending]",
    "ja": "本サイトのデータとシミュレーションは金融知識とリスク管理の学習専用です。合成または過去の価格を使用し、投資助言や勧誘を行いません。代理運用や実際の資金による取引機能はありません。",
    "ko": "모든 데이터와 모의 활동은 금융 지식 및 위험 관리 교육용입니다. 합성 또는 과거 가격을 사용하며 투자 조언이나 거래 권유가 아닙니다. 대리 운용이나 실제 자금 거래 기능은 없습니다.",
    "line1": "Headline line one",
    "line2": "Headline line two",
    "subtitle": "Subtitle",
    "agency": "New York noon rates · Fed H.10",
    "ready": "Available"
  }
},points=["6.0,6.0 35.8,7.5 65.6,28.2 95.3,30.2 125.1,49.2 154.9,68.0 184.7,60.8 214.4,46.5 244.2,48.6 274.0,52.3", "6.0,68.0 32.8,55.8 59.6,37.2 86.4,21.2 113.2,23.3 140.0,24.1 166.8,11.1 193.6,6.0 220.4,18.2 247.2,9.8 274.0,12.7", "6.0,6.9 32.8,7.6 59.6,7.6 86.4,6.0 113.2,6.8 140.0,51.9 166.8,68.0 193.6,58.4 220.4,64.1 247.2,61.1 274.0,58.1"],land=''
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),files=['/','/academy/','/admin/','/admin/'],mail='mailto:ethen@haiyi-tech.com',site='/',practice=site+'start/',series=['DEXJPUS','DEXUSEU','DEXSZUS'],symbols=['USD/JPY','EUR/USD','USD/CHF'],dates=['2024-08-02','2024-09-18','2015-01-15'],times=['08:30 ET','14:00 ET','[待補]'],urls=['https://www.bls.gov/news.release/archives/empsit_08022024.htm','https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm','https://www.snb.ch/en/publications/communication/press-releases/2015/pre_20150115'],rates=[['150.06','146.98','−2.05%','2024-07-29 – 08-09'],['1.1118','1.1116','−0.02%','2024-09-11 – 09-25'],['1.0172','0.8930','−12.21%','2015-01-08 – 01-23']]
let lang=/[?&]en(?:[=&]|$)/.test(location.search)?'en':'zh',tab=0,num=0,city=0,angle=121,selected=0,group=0,item=0,model,answer=-1
const t=k=>I18N[lang][k],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),T=(k,f='')=>'<span data-i18n="'+k+'" '+(f?'data-field="'+f+'"':'')+'>'+esc(t(k))+'</span>',F=(f,v)=>'<span data-field="'+f+'">'+esc(v)+'</span>',link=(n,hash='')=>files[n]+'?'+lang+hash
const paths=['M4 12H20M14 6L20 12L14 18','M3 6H21M3 12H15M3 18H21','M6 6L18 18M18 6L6 18','M4 4H10L12 6L14 4H20V19H14L12 21L10 19H4ZM12 6V21','M3 17L9 11L13 14L21 5M15 5H21V11','M5 3V7M5 17V21M2 7H8V17H2ZM17 2V5M14 5H20V14H14ZM17 14V21','M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 12L11 15L16 9','M3 5H21V19H3ZM3 5L12 13L21 5','M3 10A9 9 0 1 1 5 18M3 4V10H9M12 7V12L16 15','M21 12H12M21 12A9 9 0 1 1 18 5','M5 15L12 8L19 15','M5 9L12 16L19 9']
const icon=(i=0,cl='')=>'<svg aria-hidden="true" class="'+cl+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/><circle cx="'+paths[i].split(' ')[0].slice(1)+'" cy="'+parseInt(paths[i].split(' ')[1])+'" r="1.45" fill="currentColor" stroke="none"/></svg>'
const A=(k,u,c='',ic=false)=>'<a class="'+c+'" href="'+u+'">'+T(k)+(ic?icon():'')+'</a>',B=(k,fn,c='',ic='')=>'<button type="button" class="'+c+'" onclick="'+fn+'">'+ic+T(k)+'</button>',brand=()=>'<a class="brand" href="'+link(0)+'">HAIYI</a>',label=k=>'<div class="label">'+T(k)+'</div>',row=(s,c='')=>'<div class="row '+c+'">'+s+'</div>',start=()=>A('start',practice,'btn main',true),warning=()=>'<small>'+T('warning')+'</small>'
function pop(k,s){modal.innerHTML=row('<h2>'+T(k)+'</h2><button aria-label="'+t('close')+'" class="close" onclick="modal.close()">'+icon(2)+'</button>')+s+'<p>'+warning()+'</p>';modal.setAttribute('aria-label',t(k));modal.showModal();modal.scrollTop=0}
function info(k){$('nav')?.classList.remove('open');pop(k,k==='product'?'<h3>'+T('tour')+'</h3><p>'+T('how')+'</p>'+A('basic',practice,'btn main',true)+'<br>'+A('tour','/tour/','cyan',true)+'<br>'+A('full','https://miler-du.github.io/FX/?utm_source=official_site&utm_medium=menu&utm_campaign=fx_app','cyan',true):k==='about'?'<h3>'+T('jobs')+'</h3><p>'+T('who')+'</p>'+A('email',mail,'btn'):newsList()+ '<details><summary>'+T('changes')+'</summary>'+T('empty')+'</details>')}
function render(){
 document.documentElement.lang=lang==='zh'?'zh-Hant':'en';document.title=t(['home','academy','login','admin'][PAGE])+' · HAIYI'
 $('header').innerHTML='<div class="wrap row">'+brand()+(PAGE===3?'<div class="buttons">'+B('lang','language()')+'<b class="tag">E</b>'+T('admin')+'</div>': '<nav aria-label="'+t('menu')+'">'+B('product',"info('product')")+A('academy',link(1))+B('market',"info('market')")+B('about',"info('about')")+B('lang','language()','deskLang')+A('contact',link(0,'#partner'))+A('login',link(2),'btn')+'</nav><div class="buttons">'+B('lang','language()','lang')+'<button class="burger" aria-label="'+t('menu')+'" aria-expanded="false" onclick="this.setAttribute(\'aria-expanded\',document.querySelector(\'nav\').classList.toggle(\'open\'))">'+icon(1)+'</button></div>')+'</div>'
 $('footer').innerHTML=row(brand()+warning(),'stack')+'<p>'+T('legal')+'</p><details><summary>'+T('more')+'</summary><p lang="ja" data-i18n="ja">'+t('ja')+'</p><p lang="ko" data-i18n="ko">'+t('ko')+'</p></details>'+T('team','copyright')+'　'+T('owner','owner')+'<br><a href="'+mail+'">'+F('email',mail.slice(7))+'</a>'
 main.setAttribute('aria-label',document.title)
 if(PAGE===0||PAGE===2)home()
 if(PAGE===1)academy()
 if(PAGE===2)login()
 if(PAGE===3)admin()
}
function language(){lang=lang==='zh'?'en':'zh';render()}
function newsList(){return [1,0,2].map(i=>row('<div><small>'+F('news.'+i+'.date',dates[i]+(i===2?'':' '+times[i]))+'</small><h3>'+T('event'+i,'news.'+i+'.title')+'</h3>'+T('body'+i,'news.'+i+'.text')+'</div><a class="cyan" data-field="news.'+i+'.url" href="'+urls[i]+'">'+T('source')+icon()+'</a>','list')).join('')}
function snapshot(i){let [a,b,d,period]=rates[i],f='snap.'+i+'.'
 return '<article class="card">'+row('<strong style="font-size:22px">'+F(f+'symbol',symbols[i])+'</strong><b style="color:#BD89FF">'+F(f+'change',d)+'</b>')+'<small>'+F(f+'date',dates[i])+'</small><h3>'+T('event'+i,f+'title')+'</h3><svg aria-hidden="true" data-field="'+f+'series" class="chart" viewBox="0 0 280 80"><defs><linearGradient id="g'+i+'" x2="0" y2="1"><stop stop-color="#BD89FF" stop-opacity=".3"/><stop offset="1" stop-color="#BD89FF" stop-opacity="0"/></linearGradient></defs><polygon points="6,80 '+points[i]+' 274,80" fill="url(#g'+i+')"/><polyline points="'+points[i]+'" fill="none" stroke="#BD89FF" stroke-width="2.4"/></svg><div class="price">'+F(f+'before',a)+'　→　'+F(f+'rate',b)+'</div>'+(PAGE===1?'':A('quiz',link(1,'#scenario-'+i),'',true))+'<br><small>'+T('dates')+' '+F(f+'period',period)+'<br>'+T('source')+' <a data-field="'+f+'url" href="https://fred.stlouisfed.org/series/'+series[i]+'">FRED · '+series[i]+'</a><br>'+T('agency')+'<br>'+T('past')+'</small></article>'}
function home(){
 main.innerHTML='<section class="hero"><div>'+label('hero')+'<h1>'+T('a','hero.a')+'<span class="cyan">'+T('b','hero.b')+'</span></h1><p>'+T('sub','hero.sub')+'</p><div class="buttons">'+start()+A('learn','#fx','btn')+'</div>'+warning()+' · '+T('free')+' · '+T('ready')+'</div><div class="earth">'+'<div class="earth3d"><div id="earth"><div id="sphere"><canvas aria-hidden="true"></canvas><canvas class="lines" aria-hidden="true"></canvas><button class="drag" aria-label="'+t('drag')+'"></button><div class="pins"></div><span class="loading">'+(lang==='en'?'Loading globe…':'正在載入地球影像…')+'</span><div class="atlas-error" hidden><p>'+(lang==='en'?'The globe image is unavailable right now.':'地球影像暫時無法顯示。')+'</p><button class="btn" data-act="retry">'+(lang==='en'?'Try again':'再試一次')+'</button></div></div><div class="tools"><button data-zoom="in" aria-label="+">+</button><button data-zoom="out" aria-label="−">−</button><button data-zoom="reset" aria-label="reset">◎</button></div></div></div>'+'<div class="buttons"><small>'+T('globe')+'</small>'+['tw','jp','us','uk'].map((k,i)=>B(k,'focusCity('+i+')')).join('')+'</div><small>'+T('drag')+'</small></div></section>'+
 '<section>'+label('archive')+'<h2>'+T('snap')+'</h2><div class="grid four">'+[0,1,2].map(snapshot).join('')+'<article class="card violet">'+icon(8,'art')+'<h3>'+T('replay')+'</h3><p>'+T('replayText')+'</p><span class="tag">'+T('soon')+'</span></article></div><p class="dim">'+T('note')+'</p></section><section id="fx">'+label('tour')+'<h2>'+T('why')+'</h2><div class="grid">'+[0,1,2].map(i=>'<article>'+icon(6-i,'cyan')+'<h3>'+T('why'+i)+'</h3>'+T('w'+i,'why.'+i)+'</article>').join('')+'</div><p>'+A('full','https://miler-du.github.io/FX/?utm_source=official_site&utm_medium=home&utm_campaign=fx_app','cyan',true)+'</p></section><section><h2>'+T('academy')+'</h2><div class="grid">'+['concept','scenario','practice'].map((k,i)=>'<a class="card row" href="'+link(1,'#'+k)+'">'+icon(i+3,'cyan')+'<div><h3>'+T('t'+i)+'</h3>'+T('d'+i)+'</div>'+icon()+'</a>').join('')+'</div></section><section>'+row('<h2>'+T('news')+'</h2>', '') .replace('</div>',B('all',"info('market')",'cyan',icon())+'</div>')+T('demo')+newsList()+'</section><section id="partner" class="row stack"><div><h2>'+T('partner')+'</h2>'+T('partners','partner.copy')+'</div>'+A('email',mail,'btn main')+'</section>'
 if(typeof Atlas!=='undefined'&&$('#sphere')){window.atlas3d=new Atlas($('#sphere'),id=>{let i=['tw','jp','us','gb'].indexOf(id);document.querySelectorAll('.earth > .buttons button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))});document.querySelectorAll('.earth3d [data-zoom]').forEach(b=>b.onclick=()=>atlas3d.change(b.dataset.zoom));focusCity(city)}
}
function focusCity(i){city=i;document.querySelectorAll('.earth > .buttons button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));if(window.atlas3d)atlas3d.select(['tw','jp','us','gb'][i])}
function globe(){
 let c=$('canvas').getContext('2d'),pi=Math.PI,r=349,cos=Math.cos,sin=Math.sin
 c.save();c.clearRect(0,0,1140,900);c.translate(570,455)
 function circle(x,y,s,col,b){c.beginPath();c.arc(x,y,s,0,2*pi);if(b){c.strokeStyle=col;c.lineWidth=b;c.stroke()}else{c.fillStyle=col;c.fill()}}
 function pt(l,a){let x=(l-angle)*pi/180,y=a*pi/180,z=cos(y)*cos(x);return [r*cos(y)*sin(x),r*(sin(.38)*z-cos(.38)*sin(y)),cos(.38)*z+sin(.38)*sin(y)]}
 function path(arr,col,w){c.beginPath();let last=false;arr.forEach(([x,y,z])=>{if(z>0){if(last)c.lineTo(x,y);else c.moveTo(x,y)}last=z>0});c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 for(let j=0;j<170;j++)circle(sin(j*23)*520,cos(j*61)*422,j%3*.7,'#6694bd88')
 c.shadowColor='#007dff';c.shadowBlur=65;let g=c.createRadialGradient(-139,-205,10,0,0,357);['#144279','#0a2653','#06112b','#0a3066'].forEach((k,i)=>g.addColorStop([0,.46,.9,1][i],k));circle(0,0,r,g);c.shadowBlur=0
 for(let j=-75;j<90;j+=15)path(Array.from({length:121},(_,m)=>pt(m*3,j)),'#28599488',1.3)
 for(let j=0;j<360;j+=15)path(Array.from({length:61},(_,m)=>pt(j,m*3-90)),'#28599488',1.3)
 for(let i=0;i<land.length;i++){if(land[i]!=='1')continue;let [x,y,z]=pt(i%360-179.5,89.5-Math.floor(i/360));if(z>0)circle(x,y,1+z*1.13,z>.6?'#43cdee':z>.3?'#239cda':'#2365b5')}
 circle(0,0,r,'#44bcfc',2);circle(0,0,r+18,'#3881b244',2)
 let [x,y,z]=pt([121,139,-74,0][city],[25,36,41,51][city])
 if(z>0){for(let [l,a] of [[104,1],[77,28],[151,-34],[-118,34],[2,49],[55,25],[134,34]]){
 let [X,Y,Z]=pt(l,a);if(Z<0)continue;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+X)/2,(y+Y)/2-120,X,Y);c.strokeStyle='#96dbffad';c.lineWidth=1.8;c.stroke();circle(X,Y,5,'#c28eff')}
 circle(x,y,23,'#52e5fd77',3);circle(x,y,10,'white');path([[x,y,1],[x+62,y-62,1],[x+186,y-62,1]],'#52e5fd',2);c.fillStyle='white';c.font='bold 32px system-ui';c.fillText(['TPE','TYO','NYC','LON'][city],x+80,y-78)}
 c.restore()
}
function login(){pop('login',B('lang','language()','cyan')+'<p>'+T('access')+'</p>'+B('google','chooseRole()','btn google',icon(9))+'<p class="dim">'+T('soonText')+'</p><hr><p>'+T('guest')+'</p>'+start());modal.onclose=()=>{if(PAGE===2)location.href=link(0)}}
function chooseRole(){pop('login','<p>'+T('soonText')+'</p><div class="buttons">'+start()+'</div>')}
function academy(){
 let cases=tab===1,good=+(num!==1)
 main.innerHTML='<section>'+label('warning')+'<h1 style="margin-top:20px">'+T('academy')+'</h1><p>'+T('intro')+'</p><div class="tabs">'+[0,1,2].map(i=>B('t'+i,'switchTab('+i+')',i===tab?'on':'')).join('')+'</div>'+
 (tab===0?'<div class="grid">'+[0,1,2].map(i=>'<article class="card lesson">'+icon(5-i,'art')+'<h3>'+T('c'+i,'article.'+i+'.title')+'</h3><p>'+T('p'+i,'article.'+i+'.body')+'</p>'+B(i===0?'t2':'quiz','switchTab('+(i===0?2:1)+')','cyan',icon())+'</article>').join('')+'</div>':cases?
 '<div class="pair"><div>'+snapshot(num)+(num===1?'<p class="dim">'+T('note')+'</p>':'')+'</div><article class="card">'+label('t1')+'<h2>'+T('q'+num,'quiz.'+num)+'</h2>'+['x','y'].map((k,i)=>B(k+num,'answer='+i+';academy()', 'btn choice '+(i===answer?'on':''))).join('')+'<div aria-live="polite">'+(answer<0?'':'<p class="cyan">'+T(answer===good?'yes':'no')+'</p>'+T('r'+num)+'<br>'+A('source',urls[num],'cyan',true))+'</div><br>'+B('next','num=(num+1)%3;answer=-1;academy()','btn',icon())+'</article></div>':
 '<div class="pair"><article class="card">'+label('sample')+'<div class="buttons" style="justify-content:center;margin-top:20px">'+[1,0,1,1,0].map((v,i)=>'<button class="square '+(selected===i?'on':'')+'" aria-label="'+t('sample')+' '+(i+1)+'" onclick="selected='+i+';academy()"><svg style="width:39px;height:165px" viewBox="0 0 40 170"><g fill="'+(v?'#30DACC':'#BD89FF')+'" transform="translate(0 '+[42,28,34,3,20][i]+')"><rect x="19" width="2" height="110"/><rect x="8" y="20" width="24" height="'+(40+i*8)+'"/></g></svg></button>').join('')+'</div></article><div><h2>'+T('pick')+'</h2><h3 class="cyan">'+T([1,0,1,1,0][selected]?'up':'down')+'</h3><p>'+T('p0')+'</p>'+start()+'</div></div>')+'</section>'
}
function switchTab(i){tab=i;answer=-1;academy()}
function initTab(){tab=location.hash.startsWith('#scenario')?1:location.hash==='#practice'?2:0;num=Number(location.hash.match(/-([012])$/)?.[1]||0);answer=-1}
const sections=['hero','snap','why','academy','news','partner'],keys=['a b sub','name title date before rate change period url','title text date url status','title text','title text','','start email privacy terms'].map(s=>s.split(' '))
function defaults(g,i){
 let arr=[[t('a'),t('b'),t('sub')],[symbols[i],t('event'+i),dates[i],...rates[i],'https://fred.stlouisfed.org/series/'+series[i]],[t('event'+i),t('body'+i),dates[i]+' '+(i===2?'':times[i]),urls[i],['approved','pending','draft'][i]],[t('c'+i),t('p'+i)],[t('s4'),t('pendingText')],sections.map(k=>[k,true]),[practice,mail,site+'privacy/',site+'terms/']]
 return g===5?arr[g]:Object.fromEntries(keys[g].map((k,n)=>[k,arr[g][n]]))
}
const copy=v=>JSON.parse(JSON.stringify(v)),key=()=>lang+'-'+group+'-'+item
let store={pub:{},draft:{},log:[]}
try{store=JSON.parse(localStorage.getItem('haiyi.design.v1'))||store}catch{}
function admin(){
 let k=key(),multi=[1,2,3].includes(group)
 model=copy(store.draft[k]??store.pub[k]??defaults(group,item))
 main.innerHTML='<section>'+label('offline')+'<h2>'+T('admin')+'</h2><div class="edit"><aside class="side">'+keys.map((_,i)=>B('s'+i,'group='+i+';item=0;admin()',i===group?'on':'',icon([3,4,7,3,8,5,0][i]))).join('')+'</aside><form class="card" onsubmit="commit(true);return false"><h3>'+T('s'+group)+'</h3>'+
 (multi?'<select aria-label="'+t('select')+'" onchange="item=+this.value;admin()">'+symbols.map((s,i)=>'<option value="'+i+'" '+(i===item?'selected':'')+'>' +esc(group===3?t('c'+i):s)+'</option>').join('')+'</select>':'')+
 (group===5?'<p>'+T('order')+'</p><div id="sort"></div>':keys[group].map(n=>{let attrs=' data-field="'+group+'.'+item+'.'+n+'" id="f'+n+'" oninput="model.'+n+'=this.value;preview()" required',v=esc(model[n]);return '<label for="f'+n+'">'+T(({a:'line1',b:'line2',sub:'subtitle'})[n]||n)+'</label>'+(n==='status'?'<select'+attrs+'>'+['draft','pending','approved'].map(st=>'<option value="'+st+'" data-i18n="'+st+'" '+(model.status===st?'selected':'')+'>'+t(st)+'</option>').join('')+'</select>':['text','sub'].includes(n)?'<textarea'+attrs+'>'+v+'</textarea>':'<input'+attrs+' value="'+v+'" '+(group===6||n==='url'?'type="url"':'')+'>')}).join(''))+
 '<p class="dim">'+T('offline')+'</p><div class="buttons">'+B('save','commit(false)','btn')+'<button class="btn main" id="pub">'+T('publish')+'</button></div><div class="feedback" role="status"></div></form><aside><article class="card">'+label('preview')+'<div class="preview"></div></article><h3>'+T('log')+'</h3><div id="history"></div></aside></div></section>'
 if(group===5)sortRows()
 preview();historyView()
}
let from
function sortRows(){
 $('#sort').innerHTML=model.map(([k,on],i)=>'<div class="block" draggable="true" ondragstart="from='+i+'" ondragover="event.preventDefault()" ondrop="event.preventDefault();reorder(from,'+i+')"><input class="switch" aria-label="'+t(k)+'" data-field="sections.'+k+'" type="checkbox" '+(on?'checked':'')+' onchange="model['+i+'][1]=this.checked;preview()">'+T(k)+[0,1].map(j=>'<button type="button" class="square" aria-label="'+t(j?'after':'prev')+'" onclick="reorder('+i+','+(i+(j?1:-1))+')">'+icon(10+j)+'</button>').join('')+'</div>').join('')
}
function reorder(a,b){if(!Number.isInteger(a)||b<0||b>=model.length)return;model.splice(b,0,model.splice(a,1)[0]);sortRows();preview()}
function preview(){
 let m=model,locked=group===2&&m.status!=='approved'
 $('#pub').disabled=locked
 $('.preview').innerHTML=group===0?'<h2>'+esc(m.a)+'<br><span class="cyan">'+esc(m.b)+'</span></h2><p>'+esc(m.sub)+'</p>'+start():group===1?'<h3>'+esc(m.name)+'</h3>'+esc(m.title)+'<p>'+esc(m.date)+'</p><strong>'+esc(m.before)+' → '+esc(m.rate)+'</strong><p>'+esc(m.change)+'</p><small>'+esc(m.period)+'<br>'+esc(m.url)+'</small>':group===5?m.filter(a=>a[1]).map(a=>'<p>'+T(a[0])+'</p>').join(''):'<h3>'+esc(m.a||m.title||m.start||'')+'</h3>'+Object.entries(m).filter(([n])=>!['a','title','start'].includes(n)).map(([n,v])=>'<p>'+ (n==='status'?T(v):F('preview.'+n,v))+'</p>').join('')+(locked?T('review'):'')
}
function persist(msg){try{localStorage.setItem('haiyi.design.v1',JSON.stringify(store))}catch{msg='local'}$('.feedback').textContent=t(msg);historyView()}
function commit(publication){
 let k=key()
 if(!publication){store.draft[k]=copy(model);persist('saved');return}
 if(group===2&&model.status!=='approved')return
 let old=store.pub[k]??defaults(group,item)
 store.log.unshift({k,group,item,old,now:copy(model),date:new Date().toLocaleString(),restore:false})
 delete store.draft[k];store.pub[k]=copy(model);persist('done')
}
function restore(){
 let k=key(),r=store.log.find(x=>x.k===k);if(!r)return
 let old=store.pub[k];if(group===2&&r.old.status!=='approved')delete store.pub[k];else store.pub[k]=copy(r.old)
 delete store.draft[k];store.log.unshift({...r,old,now:r.old,date:new Date().toLocaleString(),restore:true});admin();persist('done')
}
function historyView(){
 $('#history').innerHTML=(store.log.some(x=>x.k===key())?B('restore','restore()','btn',icon(8)):'')+store.log.map(r=>'<details><summary>'+T('s'+r.group)+' · '+F('log.time',r.date)+'</summary><b>Ethen · '+r.k.slice(0,2).toUpperCase()+' · '+(r.item+1)+'</b><p>'+(r.restore?T('restore'):T('publish'))+'</p>'+Object.keys(r.now).filter(k=>JSON.stringify(r.now[k])!==JSON.stringify(r.old[k])).map(k=>'<p>'+(r.group===5?'':T(k)+' · ')+esc(r.old[k])+' → '+esc(r.now[k])+'</p>').join('')+'</details>').join('')||T('empty')
}
if(PAGE===1){initTab();onhashchange=()=>{initTab();academy()}}
render()
if(location.hash==='#partner')$('#partner')?.scrollIntoView()
document.addEventListener('input',ev=>{if(ev.target.closest('form'))$('.feedback').textContent=''})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('nav')?.classList.remove('open')})
