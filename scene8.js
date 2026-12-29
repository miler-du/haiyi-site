function tape8(r){
 const [,name,c,d,o,h,l,v]=r
 const numeric=[c,o,h,l].every(n=>Number.isFinite(n)&&n>0)&&l<=Math.min(c,o)&&h>=Math.max(c,o)
 const pct=n=>h>l?Math.max(0,Math.min(100,(n-l)/(h-l)*100)):50
 const change=Number.isFinite(d)&&c>0&&c-d>0?(d>0?'+':'')+num(d)+'　'+(d>0?'+':'')+num(100*d/(c-d))+'%':'—'
 return `<article class="tape8">
 <div class="close8"><small>${tr('收盤價','Close')}　/　TWD</small><strong>${quote(r)}</strong><span class="${d<0?'minus8':''}">${tr('較前收','vs. previous close')}　${change}</span></div>
 <div class="range8"><small>${tr('當日價格區間','Session range')}　/　${esc(r[8])}</small>
 ${numeric?`<div role="img" aria-label="${tr('開盤','Open')} ${num(o)}　${tr('收盤','Close')} ${num(c)}"><div class="track8" style="--o:${pct(o)}%;--c:${pct(c)}%"><span></span><i></i><b></b></div>
 <div class="ends8"><div>${tr('最低','Low')} <b>${num(l)}</b></div><div>${tr('最高','High')} <b>${num(h)}</b></div></div></div>`:`<p>${tr('本日缺少完整交易區間','Range unavailable')}</p>`}
 <div class="key8">${tr('開盤','Open')}　<b>${o>0?num(o):'—'}</b><span>${tr('收盤','Close')}　<b>${quote(r)}</b></span></div></div>
 <div class="vol8"><small>${tr('成交股數','Volume · shares')}</small><strong>${num(v,0)}</strong><small>${tr('高低價差','High − low')}　${numeric?num(h-l):'—'} TWD</small></div></article>`
}

