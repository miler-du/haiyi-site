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
    this.img.src='assets/earth.webp';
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


