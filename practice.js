/* Fictional levels for a worked example. No exchange feed, prediction or orders. */
const lessons={
 euro:{label:'EUR/USD',unit:['歐元','EUR'],entry:1.1,step:.0001,dec:4,sizes:[5000,10000,20000]},
 gold:{label:'XAU/USD',unit:['盎司','oz'],entry:2000,step:.1,dec:2,sizes:[2,5,10]}
};
let risk={asset:'euro',qty:1,stop:5,played:false};
const fmt=(num,d=0)=>num.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
function calcRisk(){
 const a=lessons[risk.asset],size=a.sizes[risk.qty],fraction=risk.stop/1000;
 const at=a.entry*(1-fraction),end=a.entry*.988;
 return {a,size,at,end,draft:(a.entry-at)*size,loss:(a.entry-end)*size}
}
function candles(){
 const {a,at,end}=calcRisk();
 const prices=[-43,-37,-39,-30,-21,-18,-24,-15,-19,-28,-36,-28,-25,-15,-10,-14,-8,-2,5,1,8,15,4,-6,-2,8,16,12,2,-12,-4,0];
 const y=p=>83+(1-p/a.entry)*11500;
 const px=x=>a.entry*(1+x/10000);
 const grid=Array.from({length:6},(_,i)=>`<path d="M0 ${24+i*42}h600" stroke="#213148"/><text x="609" y="${28+i*42}">${(a.entry*(1+(59-i*42)/11500)).toFixed(a.dec)}</text>`).join('');
 const bars=prices.map((v,i)=>{
  let open=prices[i-1]??v-6,x=15+i*16;
  let high=Math.max(v,open)+[3,5,6,3,4][i%5],low=Math.min(v,open)-[4,7,2,6][i%4];
  let color=v>open?'#30dacc':'#bd89ff';
  return `<g fill="${color}" stroke="${color}"><path d="M${x} ${y(px(high))}V${y(px(low))}"/><rect x="${x-4}" y="${y(px(Math.max(v,open)))}" width="8" height="${Math.max(1,Math.abs(y(px(v))-y(px(open))))}"/></g>`
 }).join('');
 const line=(p,c,label)=>`<path d="M0 ${y(p)}h600" stroke="${c}" stroke-dasharray="5 4"/><rect x="598" y="${y(p)-11}" width="78" height="22" rx="2" fill="${c}"/><text x="603" y="${y(p)+4}" fill="#060913" font-weight="700">${p.toFixed(a.dec)}</text><text x="588" y="${y(p)-6}" text-anchor="end" fill="${c}" style="paint-order:stroke;stroke:#0c1627;stroke-width:3px">${label}</text>`;
 return `<svg viewBox="0 0 680 262" role="img" aria-label="${tr('虛構 K 線。進場價、停損價與練習結果列於圖表下方。','Fictional candlesticks. The entry, stop and result are listed in text.')}"><g font-size="13" font-family="Consolas, monospace" fill="#94a6be">${grid}<path fill="#b0a0ff" opacity=".065" d="M0 83h600v${y(at)-83}H0Z"/>${bars}${line(a.entry,'#6fe6f2',tr('進場','Entry'))}${line(at,'#baabff',tr('停損','Stop'))}${risk.played?`<path stroke="#ffbe89" d="M511 83 551 ${y(end)}" stroke-dasharray="3 5"/><circle cx="551" cy="${y(end)}" r="4" fill="#ffbe89"/>${line(end,'#ffbe89',tr('出場','Exit'))}`:''}</g></svg>`
}
function renderRisk(){
 const {a,size,at,end,draft,loss}=calcRisk();
 const playing=risk.played;
 const el=$('#exercise');
 if(!el)return;
 el.innerHTML=`<div class="lab">
   <div class="chart">
    <div class="lineup"><div class="tabs">${Object.keys(lessons).map(k=>`<button data-asset="${k}" aria-pressed="${risk.asset===k}">${lessons[k].label}</button>`).join('')}</div><span class="badge">${tr('虛構行情','Fictional data')}</span></div>
    <div id="plot"></div>
    <div class="levels"><div>${tr('模擬買入價','Simulated entry')}<b>${a.entry.toFixed(a.dec)}</b></div><div>${tr('預設停損價','Stop level')}<b id="stopAt"></b></div><div>${tr('模擬出場價','Simulated exit')}<b>${playing?end.toFixed(a.dec):'—'}</b></div></div>
   </div>
   <div class="params">
    <label class="lineup">${tr('虛擬數量','Virtual quantity')}<select id="quantity" ${playing?'disabled':''}>${a.sizes.map((v,i)=>`<option value="${i}" ${i===risk.qty?'selected':''}>${fmt(v)} ${tx(a.unit)}</option>`).join('')}</select></label>
    <label class="lineup" for="risk">${tr('停損距離','Stop distance')}<output for="risk" id="percent"></output></label>
    <input type="range" id="risk" min="2" max="9" value="${risk.stop}" step="1" ${playing?'disabled':''}>
    <div class="lineup micro"><span>0.2%</span><span>0.9%</span></div>
    <div class="amount" role="status"></div>
    <button class="btn fill" data-act="play">${ico(playing?'undo':'play')}${playing?tr('調整條件再練習','Adjust and retry'):tr('播放下一筆行情','Play next quote')}</button>
   </div>
  </div>
  <div class="insight ${playing?'played':''}" role="status" tabindex="-1">
    ${playing?`<h3>${tr('為什麼多損失了 ','Why was the loss ')}US$${fmt(loss-draft,2)}${tr('？',' higher?')}</h3>
     <p>${tr(`這一筆跳過停損價 ${at.toFixed(a.dec)}，在 ${end.toFixed(a.dec)} 模擬出場。原先估計損失 US$${fmt(draft,2)}，這次是 US$${fmt(loss,2)}。停損價可以用來規劃風險，成交價仍可能不同。`,`The next quote skipped the stop at ${at.toFixed(a.dec)}. The example exited at ${end.toFixed(a.dec)}. The planned loss was US$${fmt(draft,2)}. The simulated loss was US$${fmt(loss,2)}. A stop level helps plan risk but cannot guarantee an execution price.`)}</p>`:`<h3>${tr('如果下一筆價格跳過停損價呢？','What if the next quote skips the stop?')}</h3><p>${tr('改變數量或停損距離，觀察預估損失怎麼變。再播放下一筆，比較原先的估計與出場結果。','Change the quantity or stop distance and watch the estimate. Play the next quote to compare it with the simulated exit.')}</p>`}
   <small>${tr('教學原型，採單一買入情境，省略交易成本、點差與槓桿。所有數字均為虛構。','Learning prototype with a single long position. Costs, spread and leverage are excluded. All prices are invented.')}</small>
  </div>`;
 const adjust=()=>{
   const {a,at,size,draft,loss}=calcRisk();
   $('#plot').innerHTML=candles();$('#stopAt').textContent=at.toFixed(a.dec);
   $('#percent').value=(risk.stop/10).toFixed(1)+'%';$('#risk').setAttribute('aria-valuetext',$('#percent').value);
   $('.amount').innerHTML=`${playing?tr('模擬出場損失','Simulated exit loss'):tr('預估停損損失','Estimated loss at stop')}<b>US$${fmt(playing?loss:draft,2)}</b><small>${playing?tr('原先估計 ','Planned loss ')+`US$${fmt(draft,2)}`:`${a.entry.toFixed(a.dec)} × ${fmt(size)} × ${(risk.stop/10).toFixed(1)}%`}</small>`;
 };
 $('#risk').oninput=e=>{risk.stop=+e.target.value;adjust()};
 $('#quantity').onchange=e=>{risk.qty=+e.target.value;adjust()};
 el.querySelectorAll('button[data-asset]').forEach(b=>b.onclick=()=>{risk.asset=b.dataset.asset;risk.played=false;renderRisk();el.querySelector('[aria-pressed=true]').focus({preventScroll:true})});
 el.querySelector('button[data-act]').onclick=()=>{
    risk.played=!risk.played;renderRisk();let target=risk.played?$('.insight'):$('#quantity');
    target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})
 };
 adjust()
}
