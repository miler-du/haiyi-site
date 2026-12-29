async function review7(root,rpc,limited=false){
const E=v=>String(v??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
const button=(act,label,id='',primary=false)=>`<button type="button" data-command="${act}" data-key="${E(id)}" class="${primary?'hot7':''}">${label}</button>`
const stamp=t=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(t))
const link=u=>/^https:\/\/(www\.cbc\.gov\.tw\/tw\/cp-302-[a-zA-Z0-9-]+\.html|data\.gov\.tw\/dataset\/1841[58])$/.test(u)?`<a href="${E(u)}" target="_blank" rel="noopener noreferrer">核對原始資料 ↗</a>`:'請確認資料來源'
const art=a=>`<article class="rvItem">
 <small>${E(a.published_date)}　·　${a.stage==='pending'?'待審核':a.stage==='approved'?'已核准':'已退回'}</small>
 <h2>${E(a.title)}</h2><p>${E(a.origin)}　${link(a.source)}</p><div class="rvBody">${E(a.article)}</div>
 <div class="rvRow">${a.stage==='pending'?button('approve','核准並置頂',a.slug,true)+button('reject','退回',a.slug)+(limited?'':`<label><input type="checkbox" value="${E(a.slug)}"> 加入這批</label>`):button('reset',a.stage==='approved'?'撤下並重審':'重新審核',a.slug)}</div></article>`
const comment=c=>`<article class="rvItem"><small>${E(c.nickname)}　·　${stamp(c.created)}　·　${c.visible?'可見':'未公開'}</small>
 <h3>${E(c.title)}</h3>${c.risk?'<strong class="risk7">疑似招攬或交易指令</strong>':''}
 ${c.flags.length?`<strong class="risk7">檢舉 ${c.flags.length}　${E(c.flags.join('、'))}</strong>`:''}
 <p class="rvBody">${E(c.body)}</p><div class="rvRow">${!c.visible||c.flags.length?button('pass',c.flags.length?'保留並結案':'核准留言',c.id,true):''}${button('remove','移除留言',c.id)}</div></article>`
const editor=(e={})=>`<form class="edit7"><h2>${e.id?'修改草稿':'新增活動'}</h2>
 <input type="hidden" name="id" value="${E(e.id)}"><input type="hidden" name="changed" value="${E(e.changed)}">
 <label>類型<select name="kind">${[['event','活動／比賽'],['talk','講座'],['expo','展覽']].map(([k,n])=>`<option value="${k}" ${e.kind===k?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>活動名稱<input name="title" required minlength="2" maxlength="80" value="${E(e.title)}"></label>
 <label>開始時間（台北）<input type="datetime-local" required name="starts" value="${e.starts?stamp(e.starts).replace(' ','T'):''}"></label>
 <label>地點或參加方式<input name="venue" required maxlength="90" value="${E(e.venue)}"></label>
 <label>活動說明<textarea name="body" required minlength="5" maxlength="1200">${E(e.body)}</textarea></label>
 <div class="rvRow"><button class="hot7" type="submit">保存草稿</button>${e.id?button('cancel','取消'):''}</div></form>`
let d,tab='稿件',busy=false
root.classList.add('review7')
const say=s=>{let note=root.querySelector('[role=status]');if(note)note.textContent=s}
function render(msg=''){
 let pending=d.items.filter(a=>a.stage==='pending'),comments=d.comments||[],flags=comments.filter(c=>c.flags.length),todo=comments.filter(c=>!c.visible&&!c.flags.length).sort((a,b)=>Number(b.risk)-Number(a.risk))
 const events=d.events||[]
 const tabs=[['稿件',pending.length],['留言',todo.length],['檢舉',flags.length],['活動',events.filter(e=>!e.live).length],['紀錄'],['讀者']]
 const blocks={'稿件':()=>pending.map(art).join('')||'<p>目前沒有待審稿件。</p>','留言':()=>todo.map(comment).join('')||'<p>所有留言都已處理。</p>','檢舉':()=>flags.sort((a,b)=>b.flags.length-a.flags.length).map(comment).join('')||'<p>沒有未結案的檢舉。</p>',
 '紀錄':()=>d.items.filter(a=>a.stage!=='pending').map(art).join('')+comments.filter(c=>c.visible&&!c.flags.length).map(comment).join('')||'<p>目前沒有紀錄。</p>',
 '活動':()=>`<p>草稿只在這裡顯示。確認發布後，官網與 FX 戰區會共用這則公告。修改前請先下架。</p>
 <div id="evEdit7">${editor()}</div>${events.map(e=>`<article class="rvItem"><small>${e.live?'已發布':'待確認'}　·　${stamp(e.starts)} 台北</small><h3>${E(e.title)}</h3><p>${E(e.venue)}</p><div class="rvBody">${E(e.body)}</div><div class="rvRow">${e.live?button('unpublish','兩處同步下架',e.id):button('edit','修改',e.id)+button('publish','兩處同步發布',e.id,true)}</div></article>`).join('')}`,
 '讀者':()=>button('invite','建立 30 天讀者登入碼','',true)+'<div id="newCode7"></div>'+d.members.map(m=>`<div class="rvItem rvRow">${E(m.nickname)}　${stamp(m.expires)} 到期 ${m.active?button('disable','停用',m.id):'已停用'}</div>`).join('')}
 root.innerHTML=`${limited?'<p>此信只授權審核一篇文章。請檢查來源、日期、數字及金融用語，再確認決定。</p>':`<div class="rvRow rvHead"><b>待處理　${pending.length+todo.length+flags.length}</b>${button('refresh','更新')}</div>
 <div class="rvRow rvTabs">${tabs.map(([k,n])=>`<button data-command="tab" data-key="${k}" aria-pressed="${tab===k}">${k}${n===undefined?'':' '+n}</button>`).join('')}</div>`}
 <p role="status">${E(msg)}</p>
 ${!limited&&tab==='稿件'&&pending.length?`<div class="rvRow group7"><span id="picked7">已選 0 篇</span>${button('batchYes','核准所選')+button('batchNo','退回所選')}</div>`:''}
 ${!limited&&tab==='稿件'?`<details class="import8"><summary>貼上雲端草稿</summary><form class="edit7 mobile8"><label>從 ChatGPT 排程結果複製整段 JSON，儲存後仍須人工核准。<textarea name="draft" rows="7" autocomplete="off" spellcheck="false" required maxlength="18000"></textarea></label><button type="submit">存入待審區</button></form></details>`:''}
 ${blocks[tab]()}`
 if(!limited)root.dispatchEvent(new CustomEvent('haiyi-count',{bubbles:true,detail:pending.length+todo.length+flags.length}))
}
async function refresh(msg){
 d=await rpc('desk')
 if(!!d.limited!==limited)throw Error('scope')
 render(msg)
}
root.onchange=()=>{const label=root.querySelector('#picked7');if(label)label.textContent='已選 '+root.querySelectorAll('input:checked').length+' 篇'}
root.onsubmit=async e=>{
 e.preventDefault();if(busy)return
 if(!limited&&e.target.matches('.mobile8')){
  let data
  try{
   const obj=JSON.parse(new FormData(e.target).get('draft').trim().replace(/^\x60{3}(?:json)?\s*|\s*\x60{3}$/gi,''))
   const keys=['slug','category','date','title','body','origin','source']
   if(!keys.every(k=>typeof obj[k]==='string'&&obj[k].trim()))throw Error()
   data=Object.fromEntries(keys.map(k=>[k,obj[k].trim()]))
  }catch{say('請貼上完整的七欄 JSON 草稿，保留大括號。');return}
  try{busy=true; const result=await rpc('mobile_submit',data)
   if(!['duplicate','pending'].includes(result.status))throw Error()
   await refresh(result.status==='duplicate'?'此稿已收錄，未重複新增。':'草稿已存入待審區，尚未發布。')
  }catch{say('未確認存稿。請先重新整理核對，再檢查日期、來源、內容與登入狀態。')}finally{busy=false}
  return
 }
 const v=Object.fromEntries(new FormData(e.target));v.starts+=':00+08:00'
 try{busy=true;await rpc('event_save',v);await refresh('草稿已儲存，請核對後再發布。')}catch{say('儲存失敗，請確認欄位、權限及版本。')}finally{busy=false}
}
root.onclick=async e=>{
 const b=e.target.closest('button[data-command]');if(!b||busy)return
 const {command:a,key:k}=b.dataset
 if(a==='tab'){tab=k;render();return}
 if(a==='cancel'){render();return}
 const ev=d.events?.find(x=>x.id===k),item=d.items.find(x=>x.slug===k)
 if(a==='edit'){const f=root.querySelector('#evEdit7');f.innerHTML=editor(ev);f.querySelector('[name=title]').focus();return}
 const chosen=Array.from(root.querySelectorAll('input:checked'),i=>i.value)
 const batch=a==='batchYes'||a==='batchNo'
 if(batch&&(!chosen.length||chosen.length>30)){say('每批請選 1 至 30 篇。');return}
 if(a!=='refresh'&&!confirm('確認「'+b.textContent+'」？\n'+(batch?d.items.filter(x=>chosen.includes(x.slug)).map(x=>x.title).join('\n'):ev?.title||item?.title||'')))return
 busy=true;b.disabled=true
 try{
 if(a==='refresh')return await refresh('已更新')
 if(a==='invite'){
 const {ticket}=await rpc('newmember');await refresh('新登入碼僅顯示一次，請私下交付。')
 root.querySelector('#newCode7').innerHTML=`<input readonly aria-label="新讀者登入碼" value="${E(ticket)}">`;return
 }
 if(batch)await rpc('batch',{slugs:chosen,stage:a==='batchYes'?'approved':'rejected'})
 else if(a==='disable')await rpc('disable',{id:k})
 else if(['publish','unpublish'].includes(a))await rpc('event_state',{id:k,changed:ev.changed,live:a==='publish'})
 else if(['pass','remove'].includes(a))await rpc('moderate',{id:k,action:a==='pass'?'approve':'remove'})
 else if(['approve','reject','reset'].includes(a))await rpc('decide',{slug:k,previous:item.stage,stage:{approve:'approved',reject:'rejected',reset:'pending'}[a]})
 else return
 if(limited){root.innerHTML='<h2>'+(a==='approve'?'已核准並置頂':'已退回')+'</h2><p>本次審核已完成，連結已失效。</p>';return}
 await refresh('已完成「'+b.textContent+'」')
 }catch{say('操作未確認，請更新清單檢查狀態。若權限已過期，請從官網登入。')}finally{busy=false;b.disabled=false}
}
await refresh()
}

