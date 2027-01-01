/* Publication dates belong to the cited historical documents. Data is bundled
   with this version. Each pair is Traditional Chinese, then English. */
const edited='2026-12-21';
const M={
 tw:{coord:[121.56,25.04],label:[1,.35],category:'stock',name:['台灣','Taiwan'],org:['台積電','TSMC'],date:'2025-02-10',time:'',event:['台積電月營收','TSMC monthly revenue'],metric:['35.9%','35.9%'],unit:['2025 年 1 月合併營收年增率','January 2025 revenue growth, year over year'],fact:['台積電公布 2025 年 1 月合併營收。與上月相比增加 5.4%，與去年同月相比增加 35.9%。','TSMC reported that January 2025 consolidated revenue grew 5.4% from December and 35.9% from January 2024.'],limit:['月增與年增用了不同的比較基準。營收也無法單獨回答獲利是否同步增加。','Monthly and annual growth use different starting points. Revenue alone cannot establish whether profit grew at the same rate.'],source:['台積公司 2025 年 1 月營收報告與地震影響說明','TSMC January 2025 revenue report (Chinese)'],where:['首段及月營收表','Opening paragraph and monthly revenue table'],url:'https://pr.tsmc.com/chinese/news/3204',choices:[['1 月營收比去年同月增加 35.9%。','January revenue rose 35.9% year over year.'],['1 月獲利也比去年同月增加 35.9%。','January profit also grew 35.9% year over year.']],answer:1,icon:'chip'},
 us:{coord:[-77.04,38.9],label:[1,-1],category:'fx',name:['美國','United States'],org:['聯準會','Federal Reserve'],date:'2025-01-29',time:'14:00 EST',event:['聯準會利率決議','Fed rate decision'],metric:['4.25–4.50%','4.25–4.50%'],unit:['當次聯邦基金利率目標區間','Target range for the federal funds rate'],fact:['聯邦公開市場委員會當次維持利率目標區間。後續調整的時機與幅度，仍要評估新資料、經濟前景和風險。','The FOMC held its target range steady. It said future changes would depend on incoming data, the outlook and the balance of risks.'],limit:['這次決議只確定當次的利率區間。下一次的決策，以及匯率如何反應，都要另外查證。','The decision covers this meeting. A future decision or a currency response requires separate evidence.'],source:['聯邦公開市場委員會聲明','FOMC statement'],where:['聲明第三段','Third paragraph of the statement'],url:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20250129a.htm',choices:[['下一次會議也已決定維持利率。','The next meeting will also hold rates steady.'],['這次會議維持原有目標區間。','This meeting kept the existing target range.']],answer:0,icon:'bank'},
 au:{coord:[149.13,-35.28],label:[1,.4],category:'goods',name:['澳洲','Australia'],org:['澳洲統計局','Australian Bureau of Statistics'],date:'2026-01-29',time:'11:30 AEDT',event:['黃金出口價格指數','Gold export price index'],metric:['+19.5%','+19.5%'],unit:['2025 年第四季非貨幣用黃金出口價格季變動','Q4 2025 quarterly change in export prices for non-monetary gold'],fact:['澳洲統計局公布，非貨幣用黃金出口價格指數在 2025 年第四季上升 19.5%。同季整體出口價格指數上升 3.2%。','Australia’s non-monetary gold export prices rose 19.5% in the December quarter of 2025. The overall export price index rose 3.2%.'],limit:['出口價格指數有特定地域與統計期間。要了解同一期間的國際現貨價，還需要另一組資料。','This index covers a specific trade flow and period. Global spot prices require a different series.'],source:['澳洲國際貿易價格指數，2025 年第四季','International Trade Price Indexes, Australia, December 2025'],where:['Export price index 段落，Gold, non-monetary','Export price index, Gold, non-monetary'],url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/international-trade-price-indexes-australia/dec-2025',choices:[['同期全球黃金現貨價也上升了 19.5%。','Global gold spot prices rose by exactly 19.5% too.'],['澳洲該項出口價格指數季增 19.5%。','The Australian export component rose 19.5% this quarter.']],answer:0,icon:'gold'},
 jp:{coord:[139.7,35.68],label:[1,-1],category:'fx',name:['日本','Japan'],org:['日本銀行','Bank of Japan'],date:'2025-01-24',time:'12:23 JST',event:['日本銀行政策會議','Bank of Japan meeting'],metric:['約 0.5%','About 0.5%'],unit:['無擔保隔夜拆款利率引導目標','Target for the uncollateralized overnight call rate'],fact:['日本銀行以 8 比 1 通過貨幣市場操作方針，在下一次會議前引導無擔保隔夜拆款利率維持在約 0.5%。','The Bank of Japan voted 8–1 to guide the uncollateralized overnight call rate to around 0.5% until the next meeting.'],limit:['公告針對特定市場利率。要判讀一家銀行給存戶的利率，還要查它的存款條款。','The decision applies to one market rate. To establish any retail deposit rate, inspect the bank’s own terms.'],source:['日本銀行貨幣市場操作方針變更','Change in the Guideline for Money Market Operations'],where:['PDF 第 1 頁第 1 點，發布時間見附錄','PDF page 1, point 1. Publication time in the appendix'],url:'https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2025/k250124a.pdf',choices:[['操作方針的目標約為 0.5%。','The guidance target was around 0.5%.'],['全日本的存款利率統一成 0.5%。','All bank deposits in Japan now pay 0.5%.']],answer:1,icon:'bank'},
 sg:{coord:[103.82,1.35],label:[-1,1],category:'fx',name:['新加坡','Singapore'],org:['新加坡金融管理局','Monetary Authority of Singapore'],date:'2025-01-24',time:'',event:['新加坡匯率政策','Singapore currency policy'],metric:['S$NEER','S$NEER'],unit:['新加坡元名目有效匯率政策區間','Singapore dollar nominal effective exchange rate policy band'],fact:['新加坡金融管理局宣布略微調低政策區間的斜率，區間寬度與中心水準維持不變。','MAS lowered the slope of the policy band slightly, keeping its width and the level at which it was centred unchanged.'],limit:['斜率、寬度與中心是三件事。判讀政策時，要確認這次調整的是哪一個。','Slope, width and the central level are different parameters. Check which one actually changed.'],source:['新加坡金融管理局 2025 年 1 月貨幣政策聲明','MAS Monetary Policy Statement, January 2025'],where:['聲明第 11 段','Paragraph 11'],url:'https://www.mas.gov.sg/news/monetary-policy-statements/2025/mas-monetary-policy-statement-24jan25',choices:[['政策區間的寬度也縮小了。','The policy band also became narrower.'],['政策區間的斜率略微調低。','The slope of the band was reduced slightly.']],answer:0,icon:'fx'},
 gb:{coord:[-.128,51.51],label:[1,-1],category:'fx',name:['英國','United Kingdom'],org:['英格蘭銀行','Bank of England'],date:'2025-02-06',time:'',event:['英國基準利率決議','Bank Rate decision'],metric:['4.5%','4.5%'],unit:['2025 年 2 月會議後的基準利率','Bank Rate after the February 2025 meeting'],fact:['英格蘭銀行貨幣政策委員會以 7 比 2 通過降息 0.25 個百分點至 4.5%。另外兩名委員偏好降息 0.5 個百分點。','The Bank of England’s committee voted 7–2 to cut Bank Rate by 0.25 percentage points to 4.5%. Two members preferred a larger cut.'],limit:['少數票可能支持同方向、不同幅度的調整。只看表決比數會漏掉這個差別。','A minority can favour the same direction but a different size of change. The vote count alone misses this distinction.'],source:['英格蘭銀行 2025 年 2 月政策摘要與紀錄','Monetary Policy Summary and Minutes, February 2025'],where:['政策摘要第一段','First paragraph of the summary'],url:'https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2025/february-2025',choices:[['兩位委員希望調降更多。','Two members preferred a larger cut.'],['兩名少數票委員希望升息。','The two dissenters wanted to raise rates.']],answer:1,icon:'bank'},
 in:{coord:[77.21,28.61],label:[-1,-1],category:'eco',name:['印度','India'],org:['世界銀行','World Bank'],date:'2025-02-28',time:'',event:['印度長期成長情境','India’s growth scenario'],metric:['7.8%','7.8%'],unit:['世界銀行報告推估的年平均成長條件','Average annual growth required in a World Bank scenario'],fact:['世界銀行報告評估，印度若要在 2047 年達到高所得經濟體的目標，接下來 22 年需要平均每年成長 7.8%。','The World Bank estimated that achieving high-income status by 2047 would require average annual growth of 7.8% over 22 years.'],limit:['這是為達成目標推算的條件。要知道實際成長多少，必須查已發布的經濟統計。','This is a condition for reaching a goal. Actual growth has to be checked against published statistics.'],source:['世界銀行印度經濟報告新聞稿','World Bank release on India’s 2047 aspiration'],where:['新聞稿首段','Opening paragraph'],url:'https://www.worldbank.org/en/news/press-release/2025/02/28/india-accelerated-reforms-needed-to-speed-up-growth-and-achieve-high-income-status-by-2047',choices:[['未來每年都已確定會成長 7.8%。','Growth is guaranteed to be 7.8% every year.'],['7.8% 是達成目標需要的平均成長率。','7.8% is the average growth needed to meet the stated goal.']],answer:0,icon:'trend'}
};
const codes=Object.keys(M);
const hasHub=k=>k==='tw'||k==='us';let route='home';const tr=(zh,en)=>lang==='en'?en:zh,tx=pair=>pair[lang==='en'?1:0];

/* The marker layer and the globe use the same orthographic transform.
   All angles are in degrees except the projection calculations. */
class Atlas {
  constructor(root,pick){
    this.root=root; this.pick=pick;this.canvas=root.querySelector('canvas');this.over=root.querySelector('.lines');
    this.motion=matchMedia('(prefers-reduced-motion: reduce)');
    this.lon=120;this.lat=18;this.zoom=1;this.current='';this.cache=null;
    this.gl=this.initGL();
    if(!this.gl)this.ctx=this.canvas.getContext('2d',{alpha:true});
    this.img=new Image();this.img.onload=()=>this.prepare();this.img.onerror=()=>this.fail();
    this.img.src='/assets/earth.webp';
    this.ro=new ResizeObserver(()=>{if(this.root.clientWidth)this.draw()});this.ro.observe(root);
    const g=root.querySelector('.drag');
    const fingers=new Map();let gap=0,startZ=1,multi=false;
    g.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='touch')return
      fingers.set(e.pointerId,[e.clientX,e.clientY])
      if(fingers.size===2){
        g.setPointerCapture(e.pointerId);const [a,b]=[...fingers.values()]
        gap=Math.hypot(a[0]-b[0],a[1]-b[1]);startZ=this.zoom;multi=true;suppress=true;p=null;cancelAnimationFrame(this.anim)
      }
    })
    g.addEventListener('pointermove',e=>{
      if(!fingers.has(e.pointerId))return
      fingers.set(e.pointerId,[e.clientX,e.clientY])
      if(fingers.size===2&&gap>0){const [a,b]=[...fingers.values()];this.zoom=this.range(startZ*Math.hypot(a[0]-b[0],a[1]-b[1])/gap,.78,2.8);this.queue()}
    })
    for(const type of ['pointerup','pointercancel','lostpointercapture'])g.addEventListener(type,e=>{fingers.delete(e.pointerId);if(multi&&!fingers.size){multi=false;this.draw()}})
    let p=null,suppress=false;
    g.addEventListener('pointerdown',e=>{
      if(e.button||!e.isPrimary)return;
      cancelAnimationFrame(this.anim);
      p=[e.clientX,e.clientY,this.lon,this.lat];suppress=false;
      g.setPointerCapture(e.pointerId);
    });
    g.addEventListener('pointermove',e=>{
      if(!p||!e.isPrimary)return;
      const x=e.clientX-p[0],y=e.clientY-p[1];
      if(!suppress&&Math.abs(x)+Math.abs(y)<5)return;
      suppress=true;const speed=135/(this.root.clientWidth*this.zoom);
      this.lon=p[2]-x*speed;this.lat=this.range(p[3]+y*speed,-62,68);this.queue();
    });
    g.onpointerup=g.onpointercancel=g.onlostpointercapture=()=>{if(p&&suppress){cancelAnimationFrame(this.frame);this.frame=0;this.draw()}p=null};
    g.onclick=e=>{if(suppress&&e.detail)return;this.change(this.zoom>=2.799?'reset':'in')};
    g.onkeydown=e=>{
      const key={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,12],ArrowDown:[0,-12]}[e.key];
      if(key){e.preventDefault();this.go(this.lon+key[0],this.range(this.lat+key[1],-62,68),this.zoom,180)}
      if(['+','=','-','Home'].includes(e.key)){e.preventDefault();this.change(e.key==='Home'?'reset':e.key==='-'?'out':'in')}
    };
    root.parentElement.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>this.change(b.dataset.zoom));
    this.pins=codes.map(id=>{let p=document.createElement('button');p.className='pin '+id;p.onclick=()=>pick(id);p.dataset.code=id;
      p.innerHTML='<i></i><span></span>';root.querySelector('.pins').append(p);return p;});
    this.updateLabels();this.draw();
  }
  range(x,a,b){return Math.min(Math.max(x,a),b)}
  updateLabels(){
    this.pins.forEach((p,i)=>{let id=codes[i];p.setAttribute('aria-label',tr('探索','Explore ')+tx(M[id].name));p.querySelector('span').textContent=tx(M[id].name)});
    this.root.querySelector('.drag').setAttribute('aria-label',tr('旋轉地球可用方向鍵。按空白鍵縮放，Home 復位。','Rotate with arrow keys, toggle zoom with Space, reset with Home.'));
    this.root.parentElement.querySelectorAll('[data-zoom]').forEach((p,i)=>p.title=p.ariaLabel=[tr('放大','Zoom in'),tr('縮小','Zoom out'),tr('重設視角','Reset view')][i])
  }
  initGL(){
    const c=this.canvas,gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true});
    if(!gl)return;
    try{
      const program=gl.createProgram();
      const compile=(kind,body)=>{let sh=gl.createShader(kind);gl.shaderSource(sh,body);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)};
      compile(gl.VERTEX_SHADER,'attribute vec2 xy;varying vec2 position;void main(){position=xy;gl_Position=vec4(xy,0.,1.);}');
      compile(gl.FRAGMENT_SHADER,`precision highp float;
      varying vec2 position; uniform sampler2D surface; uniform vec4 cam;
      void main(){
        vec2 p=position/cam.w;
        float d=length(p);
        if(d>1.){gl_FragColor=vec4(0.0);return;}
        float z=sqrt(max(0.,1.-d*d));
        vec2 uv=vec2((atan(p.x,z*cam.z-p.y*cam.y)+cam.x)*0.159154943+0.5,0.5-asin(clamp(z*cam.y+p.y*cam.z,-1.,1.))*0.318309886);
        vec3 geo=texture2D(surface,uv).rgb;
        float light=clamp(0.58-0.45*p.x+0.64*p.y,0.0,1.25);
        float relief=geo.g*geo.g;
        vec3 sea=vec3(0.012,0.036,0.084)+light*vec3(.013,.045,.09);
        vec3 earth=sea+relief*vec3(.075,.285,.52)*(.37+light)+geo.b*vec3(.105,.38,.55)*(.5+light);
        float city=max(0.,geo.r-.035);
        earth+=city*vec3(.76,1.18,1.48)+smoothstep(.35,.87,city)*vec3(.5,.22,.08);
        float f=1.-z;
        float tint=clamp(.36+.66*p.x-.7*p.y,0.,1.);
        vec3 air=mix(vec3(.06,.55,1.),vec3(.24,.11,.86),tint);
        earth*=1.-.52*f;
        earth+=air*(.18*f+.7*pow(f,4.)+1.5*pow(f,12.))*(.25+light);
        earth+=vec3(.67,.85,1.)*pow(f,22.)*(.08+light);
        gl_FragColor=vec4(earth,1.);
      }`);
      gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('program');
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      let loc=gl.getAttribLocation(program,'xy');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      this.camLoc=gl.getUniformLocation(program,'cam');gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      c.addEventListener('webglcontextlost',()=>this.fail());return gl;
    }catch{this.canvas=c.cloneNode();c.replaceWith(this.canvas);return null}
  }
  prepare(){
    const gl=this.gl;
    try{
      if(gl){
        gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,this.img);
        gl.generateMipmap(gl.TEXTURE_2D);
        if(gl.getError()!==gl.NO_ERROR)throw Error();
      }else{
        let temp=document.createElement('canvas');temp.width=4096;temp.height=2048;
        let ctx=temp.getContext('2d');ctx.drawImage(this.img,0,0);
        this.cache=ctx.getImageData(0,0,4096,2048).data;temp.width=temp.height=1;
      }
      this.ready=true;this.draw();this.root.classList.add('ready')
    }catch{this.fail()}
  }
  fail(){this.ready=false;this.root.classList.remove('ready');this.root.classList.add('offline');this.root.querySelector('.atlas-error').hidden=false}
  queue(){if(!this.frame)this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw(true)})}
  change(action){
    if(action==='reset'){this.go(120,18,1);return}
    this.go(this.lon,this.lat,this.range(this.zoom*(action==='in'?1.30:1/1.30),.78,2.8),270);
  }
  go(lon,lat,zoom,duration=560){
    cancelAnimationFrame(this.anim);
    let a=this.lon,b=this.lat,c=this.zoom,x=((lon-a)%360+540)%360-180,begin=performance.now();
    if(this.motion.matches||!this.gl)duration=0;
    const step=ts=>{
      let t=duration?this.range((ts-begin)/duration,0,1):1,k=t*t*(3-2*t);
      this.lon=a+k*x;this.lat=b+k*(lat-b);this.zoom=c+k*(zoom-c);this.draw(t!==1);
      if(t<1)this.anim=requestAnimationFrame(step);
    };step(begin)
  }
  select(id,restore){
    this.current=id;this.root.classList.toggle('focusing',!!id);
    if(restore){this.go(...restore,280);return}
    if(id)this.go(...M[id].coord,1.18);
    else this.go(120,18,1);
  }
  pose(){return [this.lon,this.lat,this.zoom]}
  cpu(n,angle,sl,cl,r){
    const ctx=this.ctx,buf=ctx.createImageData(n,n),out=buf.data,geo=this.cache;
    for(let j=0;j<n;j++){
      let y=(.5-(j+.5)/n)/r;
      for(let i=0;i<n;i++){
        let x=((i+.5)/n-.5)/r,zz=1-x*x-y*y;if(zz<0)continue;
        let z=Math.sqrt(zz),u=Math.floor((Math.atan2(x,z*cl-y*sl)+angle)*651.898647+2048)&4095,v=this.range(Math.floor(1024-Math.asin(z*sl+y*cl)*651.898647),0,2047);
        let k=(v*4096+u)*4,l=this.range(.58-.45*x+.64*y,0,1.25),q=(geo[k+1]/255)**2*(.37+l),w=geo[k+2]/255*(.5+l),h=Math.max(0,geo[k]-9);
        let f=1-z,t=this.range(.36+.66*x-.7*y,0,1),s=1-.52*f,air=(.18*f+.7*f**4+1.5*f**12)*(.25+l)*255,edge=f**22*(.08+l)*255,o=4*(j*n+i);
        out[o]=(3+3*l+19*q+27*w+.76*h+Math.max(0,h-90)*.89)*s+(.06+.18*t)*air+.67*edge;
        out[o+1]=(9+11*l+73*q+97*w+1.18*h)*s+(.55-.44*t)*air+.85*edge;
        out[o+2]=(21+23*l+133*q+140*w+1.48*h)*s+(1-.14*t)*air+edge;out[o+3]=255;
      }
    }
    ctx.putImageData(buf,0,0)
  }
  draw(moving=false){
    const s=this.root.clientWidth;if(!s)return;
    const rad=Math.PI/180,a=this.lon*rad,b=this.lat*rad,sl=Math.sin(b),cl=Math.cos(b),r=.412*this.zoom;
    if(this.ready){
      let n=Math.floor(Math.min(this.gl?2100:moving?320:1200,s*Math.min(2,Math.max(1.4,devicePixelRatio))));
      if(this.canvas.width!==n)this.canvas.width=this.canvas.height=n;
      const gl=this.gl;
      if(gl){gl.viewport(0,0,n,n);gl.uniform4f(this.camLoc,a,sl,cl,r*2);gl.drawArrays(gl.TRIANGLES,0,3)}
      else this.cpu(n,a,sl,cl,r);
    }
    this.root.style.setProperty('--size',Math.min(99,r*200)+'%');
    this.root.classList.toggle('magnified',r>.463);
    const point=(lon,lat,alt=1)=>{
      let d=lon*rad-a,v=lat*rad,cos=Math.cos(v),u=alt*r*1000;
      return [500+u*cos*Math.sin(d),500-u*(Math.sin(v)*cl-cos*Math.cos(d)*sl),Math.sin(v)*sl+cos*Math.cos(d)*cl]
    };
    let ctx=this.over.getContext('2d'),n=Math.round(Math.min(1900,s*(moving?1:2)));
    if(n!==this.over.width)this.over.width=this.over.height=n;
    ctx.setTransform(n/1000,0,0,n/1000,0,0);ctx.clearRect(0,0,1000,1000);
    const circle=(radius,col,line=1)=>{ctx.beginPath();ctx.arc(500,500,radius,0,Math.PI*2);ctx.strokeStyle=col;ctx.lineWidth=line;ctx.stroke()};
    const R=r*1000;
    circle(R,'rgba(104,197,255,.53)',1.25);
    circle(R+30,'rgba(114,167,225,.16)',.85);
    ctx.beginPath();
    for(let ang=0;ang<360;ang+=1.5){
      let x=Math.cos(ang*rad),y=Math.sin(ang*rad);let length=ang%15?3:10;
      ctx.moveTo(500+x*(R+28),500+y*(R+28));ctx.lineTo(500+x*(R+28-length),500+y*(R+28-length));
    }
    ctx.strokeStyle='rgba(122,185,235,.27)';ctx.lineWidth=1.2;ctx.stroke();
    ctx.beginPath();
    const trace=(n,fn)=>{let last=false;for(let i=0;i<=n;i++){let [x,y,z]=fn(i);if(z>=0){if(last)ctx.lineTo(x,y);else ctx.moveTo(x,y)}last=z>=0}};
    for(let v=-75;v<=75;v+=15)trace(125,j=>point(j*2.88,v));
    for(let u=0;u<360;u+=15)trace(65,j=>point(u,j*180/65-90));
    ctx.strokeStyle='rgba(117,194,251,.175)';ctx.lineWidth=1;ctx.setLineDash([2,4]);ctx.stroke();ctx.setLineDash([]);
    // Curves connect example topics in the archive, independent of asset prices.
    const arc=(f,t,h,col)=>{
      let [x,y,z]=point(...M[f].coord),[X,Y,Z]=point(...M[t].coord);
      if(z<0&&Z<0)return;
      let start=z>0?[x,y]:[X,Y],end=z>0?[X,Y]:[x,y];
      let far=z<0||Z<0;
      if(far){
        let q=z>0?M[t].coord:M[f].coord,dir=Math.sin(q[0]*rad-a)>0?1:-1;
        let ang=(dir>0?-.5:-2.62)+(h===140?.33:.03);end=[500+Math.cos(ang)*(R+3),500+Math.sin(ang)*(R+3)]
      }
      let path=new Path2D();path.moveTo(...start);path.quadraticCurveTo((start[0]+end[0])/2+((end[1]-start[1])*.18),(start[1]+end[1])/2-h,...end);
      let grad=ctx.createLinearGradient(...start,...end);
      grad.addColorStop(0,col+'aa');grad.addColorStop(.55,col+'c9');grad.addColorStop(1,col+(far?'22':'88'));
      ctx.strokeStyle=grad;ctx.lineWidth=1.4;ctx.shadowBlur=moving?0:6;ctx.shadowColor=col+'80';ctx.stroke(path);ctx.shadowBlur=0;
    };
    arc('tw','jp',75,'#72eaff');arc('tw','sg',94,'#23daff');arc('tw','us',175,'#6ecbff');arc('tw','in',150,'#35deff');arc('sg','au',186,'#8f8fff');arc('jp','us',120,'#a58fff');arc('in','gb',140,'#9a90ff');arc('us','gb',124,'#67d6ff');
    let used=[];
    this.pins.forEach((p,i)=>{
      const id=codes[i],[x,y,z]=point(...M[id].coord),active=id===(this.current||'tw');
      let ok=z>.14&&x>(s<460?90:45)&&x<(s<460?910:955)&&y>60&&y<918;
      let right=x>690?false:x<310?true:M[id].label[0]>0,above=y<155?false:y>800?true:M[id].label[1]<0;
      let tx=x*s/1000+(right?1:-1)*(s<500?32:51),ty=y*s/1000+(above?-1:1)*(s<500?22:31);
      if(ok&&used.some(([u,v])=>Math.abs(u-tx)<(lang==='en'?82:56)&&Math.abs(v-ty)<27)&&!active)ok=false;
      p.hidden=!ok||(route==='markets/stocks'&&!hasHub(id))||(route==='markets/fx'&&!['tw','sg','us'].includes(id));if(p.hidden)return;used.push([tx,ty]);
      p.style.left=x/10+'%';p.style.top=y/10+'%';
      p.classList.toggle('focus-pin',active);p.classList.toggle('to-left',!right);p.classList.toggle('above',above);
    });
    this.root.parentElement.querySelector('[data-zoom="in"]').disabled=this.zoom>=2.799;
    this.root.parentElement.querySelector('[data-zoom="out"]').disabled=this.zoom<=.781;
  }
}


