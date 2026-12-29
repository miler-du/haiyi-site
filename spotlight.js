// 首頁探照燈：指標移動時照亮官方 Logo。光圈限制在自己的區塊內；減少動態效果時直接顯示完整 Logo。
(()=>{
 const box=document.getElementById('torch'),still=matchMedia('(prefers-reduced-motion: reduce)')
 if(!box)return
 let tx=.5,ty=.46,x=tx,y=ty,frame=0
 const paint=()=>{box.style.setProperty('--x',(x*100).toFixed(2)+'%');box.style.setProperty('--y',(y*100).toFixed(2)+'%')}
 function step(){
  x+=(tx-x)*.17;y+=(ty-y)*.17;paint()
  frame=Math.hypot(tx-x,ty-y)>.002?requestAnimationFrame(step):0
 }
 function aim(e){
  if(still.matches||document.body.dataset.view!=='home')return
  const r=box.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return
  if(e.pointerType==='touch'&&!box.contains(e.target))return
  tx=Math.min(.82,Math.max(.18,(e.clientX-r.left)/r.width));ty=Math.min(.82,Math.max(.18,(e.clientY-r.top)/r.height))
  if(!frame)frame=requestAnimationFrame(step)
 }
 const size=()=>box.style.setProperty('--beam',Math.round((box.clientWidth||600)*.36)+'px')
 new ResizeObserver(size).observe(box);size();paint()
 addEventListener('pointermove',aim,{passive:true});addEventListener('pointerdown',aim,{passive:true})
 still.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;tx=x=.5;ty=y=.46;paint()})
})()

;// 背景 Logo 手電筒：跟著滑鼠；手機只在手指按著、滑動時亮，放開後慢慢暗掉。減少動態效果時不做緩動，直接跟著指標。
(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 const box=document.createElement('div');box.id='bgLogo';box.setAttribute('aria-hidden','true');box.innerHTML='<i></i>'
 document.body.prepend(box);const logo=box.firstChild
 let tx=-999,ty=-999,x=tx,y=ty,frame=0,hide=0
 const paint=()=>{const r=logo.getBoundingClientRect();logo.style.setProperty('--mx',(x-r.left).toFixed(1)+'px');logo.style.setProperty('--my',(y-r.top).toFixed(1)+'px')}
 function step(){x+=(tx-x)*.14;y+=(ty-y)*.14;paint();frame=Math.hypot(tx-x,ty-y)>.4?requestAnimationFrame(step):0}
 function aim(e){
  clearTimeout(hide);tx=e.clientX;ty=e.clientY
  if(!box.classList.contains('on')||still.matches){x=tx;y=ty;paint()}
  box.classList.add('on')
  if(still.matches)return
  if(!frame)frame=requestAnimationFrame(step)
 }
 function off(e){if(e&&e.pointerType==='mouse'&&e.type!=='pointerleave')return;hide=setTimeout(()=>box.classList.remove('on'),e&&e.pointerType==='touch'?700:0)}
 addEventListener('pointermove',aim,{passive:true});addEventListener('pointerdown',aim,{passive:true})
 addEventListener('pointerup',off,{passive:true});addEventListener('pointercancel',off,{passive:true})
 document.addEventListener('mouseout',e=>{if(!e.relatedTarget)off({pointerType:'mouse',type:'pointerleave'})})
 addEventListener('resize',paint,{passive:true})
})()
