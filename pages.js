function about(){
 return `<section class="wrap content narrow">${back()}${tag('關於海奕','ABOUT HAIYI')}
   <h1>${words(site.mission)}</h1>
   <p class="intro">${tr('讀到一個百分比，先問它和哪段時間相比。設下一個停損價，先算如果成交價不同，自己會承擔多少損失。這是我們設計 HAIYI FX 練習的起點。','What period does a percentage compare? If a trade exits beyond a stop, how much could it cost? We build HAIYI FX exercises around questions like these.')}</p>
   <div class="story"><h3>${tr('現在能體驗','Available here')}</h3><p>${tr('核對公告與解讀，接著在基礎練習中練習讀圖、點差與風險管理。','Check the original release and practise chart reading, spreads and risk management in the beginner module.')}</p>${goFx()}</div>
   <div class="story"><h3>${tr('全球市場與學習','Markets & learning')}</h3><p>${tr('七個市場的歷史教材之外，台美市場提供企業與央行資料。可回到機構原文查證，也能開啟學院與新手練習。','Explore seven historical lessons, Taiwan and US issuer directories, central bank releases and practice in the Academy.')}</p>${goMap()}</div>
   <div class="story"><h3>${tr('海奕智研科技團隊','The HAIYI team')}</h3><p>${tr('HAIYI 由海奕智研科技團隊開發與維護，負責人為創辦人翁于彬（Ethen）。','HAIYI is built and maintained by the HAIYI team, led by founder Ethen Weng (翁于彬).')}</p>${goBiz()}</div>
   <div class="story credits"><h3>${tr('地球影像','Earth imagery')}</h3>
   <p>${tr('採用 NASA Earth Observatory 地形與夜間燈光資料，經重新著色及投影。影像為歷史合成，與即時市場無關。','The atlas reprojects and recolours historical terrain and night lights from NASA Earth Observatory. The imagery is independent of market activity.')}</p>
   ${external('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/','Blue Marble')}　${external('https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/','Black Marble 2016')}</div>
 </section>`
}
const topics={
 partner:[['品牌合作','Brand partnerships'],['以市場事件為起點，和品牌、媒體與社群共同策劃互動專題。讀者可以查閱原始公告、理解金融概念，再透過模擬情境驗證自己的判斷。','We collaborate with brands, media and communities on interactive stories that connect original sources, financial concepts and simulated decisions.']],
 edu:[['校園金融教育','Financial education'],['從央行公告到匯率變動，把真實事件轉化為課堂案例。學生能在模擬環境比較不同決策的風險，教師可引導全班回到資料來源，討論判斷依據。','Turn central bank releases and currency movements into classroom cases. Students compare risks in a simulation and discuss the evidence behind their decisions.']],
 demo:[['企業展示','Enterprise demos'],['為展會與企業交流設計可親手操作的展示。訪客從地球選擇市場，閱讀一則公告，再進入 HAIYI FX 練習，體驗如何把市場資料轉化成學習任務。','At events and partner briefings, visitors select a market on the globe, examine a release and explore a related HAIYI FX exercise.']],
 tech:[['技術交流','Technology'],['交流重點涵蓋金融資料授權、跨裝置圖表與互動模擬。雙方可先界定驗證範圍與資料需求，再依保密協議及存取權限，安排技術文件與測試資料的交換。','We welcome technical discussions on data licensing, cross-device charting and interactive simulation. We can define a pilot together and arrange document exchange under agreed confidentiality and access controls.']]
};
function contact(){
 return `<section class="wrap content narrow">${back()}${tag('商務合作','PARTNERSHIPS')}
 <h1>${tr('與海奕合作','Partner with HAIYI')}</h1>
 <p class="intro">${words(site.partnership)}</p>
 <div class="tabs topics">${Object.entries(topics).map(([k,v])=>`<button data-topic="${k}" aria-pressed="${k===topic}">${tx(v[0])}</button>`).join('')}</div>
 <div class="brief" role="status">${tx(topics[topic][1])}</div><div class="email">${email}</div>
 <button class="btn fill" data-act="copy">${ico('copy')}${tr('複製聯絡信箱','Copy email')}</button>
 <p><small>${tr('僅複製信箱，不會自動寄信。','Copies the address only. No message will be sent.')}</small></p>
 </section>`
}
function closeDropdowns(){
 $('#languages').hidden=true;$('.language').setAttribute('aria-expanded',false);
 $('header').classList.remove('open');$('.hamburger').setAttribute('aria-expanded',false);if(!$('.hamburger').querySelector('svg')||$('.hamburger').dataset.open){$('.hamburger').innerHTML=ico('menu');delete $('.hamburger').dataset.open}
}
function resolve(){
 const path=location.hash.substring(1).split('/');
 if(path[0]==='events')return 'events';
 if(path[0]==='fx')return 'showcase/starter';
 if(path[0]==='reader')return 'home';
 if(path[0]==='press'&&/^(cbc|tw|otc)-[a-z0-9-]{4,80}$/.test(path[1]))return 'press/'+path[1];
 if(path[0]==='page'&&site.pages.some(x=>x.slug===path[1]))return path.slice(0,2).join('/');
 if(path[0]==='showcase'&&path[1]==='invite')return 'showcase';
 if(path[0]==='showcase'&&Object.hasOwn(modules,path[1]))return path.slice(0,3).join('/');
 if(path[0]==='markets'){
  if(path[1]==='region'&&isId(path[2]))return path.slice(0,3).join('/');
  if(['stocks','fx','archive'].includes(path[1]))return 'markets/'+path[1];
  if(path[1]==='sg'&&path[2]==='fx')return 'markets/sg/fx';
  if(isId(path[1])&&!path[2])return 'markets/'+path[1]+(hasHub(path[1])?'/list':'/event')
 }
 if(path[0]==='markets'&&hasHub(path[1])){
 if(Object.hasOwn(tabs,path[2]))return path.slice(0,3).join('/');
 if(path[2]==='company'&&/^[A-Z0-9.-]{1,14}$/.test(path[3]||''))return path.slice(0,4).join('/');
 }
 if(path[0]==='markets'&&isId(path[1]))return 'markets/'+path[1]+(path[2]==='read'?'/read':'/event');
 if(path[0]==='academy')return 'academy/'+(['concept','scenario','practice'].includes(path[1])?path[1]:'scenario')+(path[1]==='scenario'&&/^h-[a-z]+$/.test(path[2]||'')?'/'+path[2]:'');
 if(path[0]==='showcase'&&path[1]==='read')return path[2]==='ep01'?'showcase/read/ep01':'showcase/read';
 return [...Object.keys(nav),'contact','support','home'].includes(path[0])?path[0]:'home'
}
let point=0,focusIndex=-1;
function remember(){
 if(!route)return;
 memory.set(point,{y:scrollY,camera:atlas.pose(),answer,focus:focusIndex,route,details:!!$('.country details[open]'),filter,searchTerm,carousel,which,term,pageIndex});
}
function paint(saved,keep=false){
 const oldView=view,oldId=route.split('/')[1],newPath=resolve();
 if(newPath==='reader'&&route!=='reader')afterLogin=route==='events'||route.startsWith('press/')||route.startsWith('markets/tw/')?route:'updates';
 route=newPath;
 const [name,id,phase]=route.split('/');
 view=name;document.body.dataset.view=view;
 let reading=name!=='page'&&(id==='read'||phase==='read'),data=name==='markets'&&isId(id)?M[id]:null;
 const isDesk=name==='markets'&&(hasHub(id)||id==='sg')&&(Object.hasOwn(tabs,phase)||phase==='company');
 const hasEarth=name==='home'||(name==='markets'&&!reading&&!isDesk);
 document.body.classList.toggle('module',name==='showcase'&&Object.hasOwn(modules,id));
 const prevScroll=window.scrollY,pose=atlas.pose();
 $('#stage').hidden=!hasEarth;
 document.body.classList.toggle('long',phase==='event');
 document.title=(name==='events'?tr('活動公告','Events'):name==='reader'?tr('讀者中心','Reader'):name==='press'?tr('市場閱讀','Reading'):name==='page'?tx(site.pages.find(x=>x.slug===id).title):isDesk?(phase==='company'?esc(route.split('/')[3]):phase==='fx'?tr('外匯','FX'):tx(tabs[phase])):data?tx(data.event):name==='home'?tr('金融模擬學習','Financial simulation'):name==='contact'?tr('商務合作','Partnerships'):name==='support'?tr('支持 HAIYI','Support HAIYI'):tx(nav[name]))+' ｜ HAIYI';
 chrome();
 if(!keep)answer=saved?.answer??null;
 if(saved){term=saved.term;which=saved.which;pageIndex=saved.pageIndex;filter=saved.filter;searchTerm=saved.searchTerm;carousel=saved.carousel}
 if(!saved&&!keep&&phase==='list'){term='';which='all';pageIndex=0}
 $('#primary').innerHTML=!hasEarth?'':name==='home'?hero():data?country(id,phase||'country'):atlasMenu(id,phase);
 if(saved?.details&&$('.country details'))$('.country details').open=true;
 const rest=$('#rest');
 if(isDesk){rest.innerHTML=mainBoard(id,phase,route.split('/')[3]);showBody()}
 else if(reading)rest.innerHTML=read(id);
 else if(view==='events')rest.innerHTML=eventPage7()
 else if(view==='reader')rest.innerHTML=readerPage()
 else if(view==='press')rest.innerHTML=sourcePage(id)
 else if(view==='updates')rest.innerHTML=pressHub()
 else if(view==='page')rest.innerHTML=customPage(id);
 else if(view==='home')rest.innerHTML=homeRail();
 else if(view==='academy')rest.innerHTML=academyPage(id,phase);
 else if(view==='markets')rest.innerHTML=hasEarth?'':deskMenu(id);
 
 else if(view==='showcase')rest.innerHTML=id?modulePage(id,phase):deck();
 else rest.innerHTML=({about,contact,support,updates,careers})[name]();
 if(hasEarth){
   let same=oldView===view&&oldId===id;
   atlas.select(id==='region'?phase:data?id:'',saved?.camera||(keep||same?pose:null));
 }
 if($('#exercise'))renderRisk();
 updateFeeds();pressMount();
 if(route==='showcase/read/ep01'){
   document.title=tx(EP01.data.title)+' ｜ HAIYI FX';
   EP01.mount($('#episode'),tx,answer,value=>{answer=value});
 }else if(reading)judge(id);
 const head=$('h1');
 if(head)head.tabIndex=-1;
 if(keep){window.scrollTo(0,prevScroll);$('.language').focus({preventScroll:true});return}
 let focus=saved?.focus>=0?controls()[saved.focus]:null;
 if(oldView)(focus&&!focus.hidden&&focus.getClientRects().length?focus:head)?.focus({preventScroll:true});
 window.scrollTo(0,saved?.y||0);
 focusIndex=-1
}
const controls=()=>[...document.querySelectorAll('a,button,select,input,summary')];
function go(url){
 if(route===url){closeDropdowns();if(route==='home')atlas.change('reset');window.scrollTo(0,0);return}
 remember();
 const parent=point;point++;
 history.pushState({point,parent},'','#'+url);
 paint(null);
}
function ascend(){
 if(history.state?.parent!==undefined){history.back();return}
 let a=$('[data-up]');
 if(a)go(a.hash.substring(1))
}
if(location.hash==='#fx')history.replaceState(null,'','#showcase/starter');
history.scrollRestoration='manual';
history.replaceState({point:0},'');
window.addEventListener('popstate',e=>{
 const next=e.state?.point;
 if(next!==undefined){
  remember();point=next;
  const stored=memory.get(point);
  paint(stored?.route===resolve()?stored:null)
 }else{point++;history.replaceState({point},'');paint(null)}
});
let toastId;
function notice(message){
 $('#notice').textContent=message;clearTimeout(toastId);toastId=setTimeout(()=>$('#notice').textContent='',3500)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(!$('#languages').hidden){closeDropdowns();$('.language').focus()}
  else if($('header').classList.contains('open')){closeDropdowns();$('.hamburger').focus()}
  else if(view!=='home')ascend()
 }
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('a,button');
 if(!e.target.closest('.langs')&&!e.target.closest('.hamburger'))closeDropdowns();
 if(!b||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(b.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
 if(b.matches('a[href^="#"]')){
   e.preventDefault();focusIndex=controls().indexOf(b);
   if(b.hasAttribute('data-up')&&(!b.classList.contains('back')||b.textContent.trim()===tr('返回','Back')||route.endsWith('/read')))ascend();else go(b.hash.slice(1));return
 }
 const d=b.dataset;
 if(b.matches('.language')){
  const open=$('#languages').hidden;closeDropdowns();$('#languages').hidden=!open;b.setAttribute('aria-expanded',open);return
 }
 if(b.matches('.hamburger')){
  const open=!$('header').classList.contains('open');closeDropdowns();$('header').classList.toggle('open',open);b.setAttribute('aria-expanded',open);b.innerHTML=ico(open?'close':'menu');
  if(open){b.dataset.open='true';$('#nav a').focus()}return
 }
 if(d.l){lang=d.l;try{localStorage.setItem('haiyi_learn_lang',lang==='en'?'en':'zh-TW')}catch{}paint(null,true)}
 if(route!=='showcase/read/ep01'&&(d.choice!==undefined||d.act==='again')){
   answer=d.act==='again'?null:+d.choice;
   judge(route.split('/')[1]);if(answer===null)$('[data-choice]').focus();
 }
 if(d.act==='review'){$('#excerpt').focus();$('#excerpt').scrollIntoView({block:'center'})}
 if(d.act==='retry')location.reload();
 if(d.topic){
   topic=d.topic;document.querySelectorAll('[data-topic]').forEach(item=>item.setAttribute('aria-pressed',item.dataset.topic===topic));$('.brief').textContent=tx(topics[topic][1])
 }
 if(d.act==='copy'){
   try{await navigator.clipboard.writeText(email);notice(tr('聯絡信箱已複製','Email copied'))}
   catch{let r=document.createRange();r.selectNodeContents($('.email'));let s=window.getSelection();s.removeAllRanges();s.addRange(r);notice(tr('已選取信箱，請使用裝置的複製功能。','Address selected. Use Copy on your device.'))}
 }
});
paint(null);


refresh7();
