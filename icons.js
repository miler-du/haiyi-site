const glyphs={
 world:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.3" ry="9.4"/><path d="M3 9h18M3 15h18"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m14 5-7 7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 reset:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M2 12h3m14 0h3M12 2v3m0 14v3"/>',
 hand:'<path d="M7 14V5a1.6 1.6 0 0 1 3.2 0v6-2a1.6 1.6 0 1 1 3.2 0v2-1a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v3q0 3-2.8 6H9l-6-8q-.4-3 2-1Z"/>',
 shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z"/><path d="m8.5 11.5 2.5 2.4 4.7-5"/>',
 candles:'<path d="M5 5v3m0 8v4m7-18v3m0 8v5m7-12v4m0 7v5"/><rect x="3" y="8" width="4" height="8"/><rect x="10" y="5" width="4" height="8"/><rect x="17" y="10" width="4" height="7"/>',
 pulse:'<path d="M1 13h5l3-9 5 16 3-10 2 3h4"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-2.8 6.2-6.2 2.8 2.8-6.2Z"/>',
 mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6.5 9 7 9-7"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="1"/><path d="M16 5V3H4v13h1"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',
 external:'<path d="M13 4h7v7M20 4 10 14m-1-9H4v15h15v-5"/>',
 undo:'<path d="M4 10a8.5 8.5 0 1 1 .5 6M4 4v6h6"/>',
 play:'<path d="M6 4v16l13-8Z"/>', check:'<path d="m4 12 5 5L20 6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 book:'<path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2ZM12 6v15"/>'
};
function ico(k){return `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${glyphs[k]}</svg>`}
function word(){return `<a class="word" href="#home" aria-label="HAIYI ${tr("首頁","home")}"><svg viewBox="0 0 161 27" fill="currentColor" aria-hidden="true"><path d="M0 0h6.4v10h18V0h6.4v27h-6.4V16h-18v11H0ZM39 27 54.9 0h7.3l16 27h-7.4l-3-5.3H49.3L46.4 27Zm13.4-10.9h12.2L58.5 5.5ZM87 0h6.6v27H87ZM102 0h8l10.8 11.3L131.6 0h8.1l-15.6 16.7V27h-6.6V16.7ZM150 0h6.6v27H150Z" fill-rule="evenodd"/></svg></a>`}
// Small vector illustrations paired with the source of each exercise.
function art(k){
 const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const chip=`<path fill="#0b314a" d="m8 34 28-15 28 15v10L36 60 8 44Z"/><path d="m8 34 28 16 28-16M36 50v10M8 39l28 16 28-16" opacity=".8"/>
 <path d="M9 30 36 15 63 30 36 45Z" fill="#155676"/><path d="m18 30 18-10 18 10-18 10Z" fill="#103554"/>
 <path d="m18 25 18-10 18 10v5L36 40 18 30Z" fill="#0e496f"/><path d="m18 25 18-10 18 10-18 10Z" fill="#167197"/>
 <path d="m25 25 11-6 11 6-11 6Z" fill="#6adfff"/>
 ${range(7,i=>`<path d="m${11+i*3.6} ${40+i*2} -6 4v4 M${61-i*3.6} ${40+i*2} l6 4v4" opacity=".87"/>`)}`;
 const bank=`<path fill="#24345e" d="M8 58v-4h56v4ZM12 54v-4h48v4ZM11 27v-4h50v4ZM6 22 36 7l30 15Z"/><path d="M17 20 36 11l19 9Z" fill="#334c7e"/><circle cx="36" cy="16.5" r="2"/>
 ${range(5,i=>`<path transform="translate(${13+10.2*i} 27)" d="M0 0h5v3H4v17h1v3H0v-3h1V3H0Z" fill="#52669a"/>`)}<path d="M5 61h62"/>`;
 const bar=(x,y)=>`<g transform="translate(${x} ${y})"><path d="m0 13 3-9L21-4l11 4 3 10-19 9Z" fill="#624327"/><path d="M3 4 21-4l11 4-18 9Z" fill="#d1984f"/><path d="m14 9 2 10m-13-15 11 5"/><path d="m16 19 19-9-3-10-18 9Z" fill="#936332"/><path d="m13 4 8-4" stroke-width="2"/></g>`;
 const gold=bar(1,31)+bar(28,36)+bar(14,21);
 const fx=`<circle cx="25" cy="28" r="18" fill="#162644"/><circle cx="46" cy="40" r="18" fill="#11384e"/><path d="M45 27v26m6-20c-11-5-16 5-4 7s5 13-8 7M16 22h17M16 28h10m-1-12v19"/>`;
 const trend=`<path d="M9 50V34h9v16Zm15 0V23h9v27Zm15 0V31h9v19Zm15 0V13h9v37Z" fill="#214464"/><path d="M5 56h62"/>`;
 return `<svg class="art ${k}" viewBox="0 0 72 68" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-width="1.2" aria-hidden="true">${({chip,bank,gold,fx,trend})[k]}</svg>`
}
