/* ---------- the brain: a crystalline WebGL brain; businesses are regions, projects and tasks orbit the selected one ---------- */
const DIRS=[[.46,.36,.81],[-.46,.36,.81],[.88,.3,.3],[-.88,.3,.3],[.42,.86,.26],[-.42,.86,.26],[0,.72,.66],[0,.12,.99]].map(v=>{const l=Math.hypot(v[0],v[1],v[2]);return v.map(x=>x/l)});
const B={yaw:-.2,pitch:.14,uy:0,up:0,px:0,py:0,glow:0,pulse:0,tx:0,ty:0,z:6.0,hover:null,drag:false,sig:null,regs:[],nodes:[]};
let brain=null,brainTried=false,raf=0;const T0=performance.now();
const reduceMotion=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
function ensureBrain(){
  if(!brainTried){brainTried=true;try{brain=makeBrain($("#brainCv"))}catch(e){brain=null}if(!brain)$("#stage").classList.add("nogl");bindStage()}
  const regs=bizList().sort((a,b)=>String(a.created).localeCompare(String(b.created))||a.id.localeCompare(b.id)).slice(0,8).map((b,i)=>{const wp=weekProg(b);return{b,dir:DIRS[i],rgb:hsl2rgb(hueOf(b),.74,.62),complete:wp.n>0&&wp.d===wp.n}});
  B.regs=regs;const wide=$("#stage").clientWidth>=560;
  // nodes: every business, plus the projects and open tasks of the selected one
  const nodes=regs.map((r,i)=>({k:"biz",id:r.b.id,ri:i,hue:hueOf(r.b),label:r.b.title,sub:r.b.mode?MODES[r.b.mode].l:"Nezaradené",cls:(r.b.mode||"")+(S.sel===r.b.id?" sel":"")}));
  const si=regs.findIndex(r=>r.b.id===S.sel);
  if(si>=0&&wide&&brain){const b=regs[si].b,hue=hueOf(b),d=today();
    const pr=kidsOf(b.id).filter(k=>k.type!=="idea").slice(0,6);const direct=tasks().filter(t=>t.item===b.id&&!t.done).sort(byOrd).slice(0,5);
    pr.forEach((p,i)=>{const pi=nodes.length;nodes.push({k:"proj",id:p.id,parent:si,i,n:pr.length,hue,label:p.title,cls:"proj"+(S.selItem===p.id?" sel":"")});
      const ts=tasks().filter(t=>t.item===p.id&&!t.done).sort(byOrd).slice(0,S.selItem===p.id?5:3);
      ts.forEach((t,j)=>nodes.push({k:"task",id:t.id,parent:pi,i:j,n:ts.length,hue,label:t.title,cls:"task"+(t.day===d?" today":"")+(S.selItem===p.id?" show":"")}))});
    direct.forEach((t,j)=>nodes.push({k:"task",id:t.id,parent:si,i:j,n:direct.length,hue,label:t.title,direct:true,cls:"task"+(t.day===d?" today":"")}))}
  const sig=nodes.map(n=>n.k+n.id+n.cls+n.label+n.hue+(n.sub||"")).join("|");
  if(sig!==B.sig){B.sig=sig;B.nodes=nodes;
    $("#eco").innerHTML=brain?nodes.map(n=>`<button class="nd hue ${n.cls}" style="--h:${n.hue}" data-a="${n.k==="biz"?"sel":n.k==="proj"?"selItem":"tEdit"}" data-id="${esc(n.id)}" ${n.k==="biz"?`data-hov="${esc(n.id)}"`:""} aria-label="${esc(n.label)}"><span class="d"></span><span class="lb">${esc(n.label.length>30?n.label.slice(0,29)+"…":n.label)}</span></button>`).join(""):"";
    $("#ecoLines").innerHTML=brain?nodes.map(n=>`<path class="hue ${n.k==="biz"?(n.cls.includes("focus")||n.cls.includes("sel")?"flow":""):"child"}" style="--h:${n.hue}"/>`).join(""):""}
  kick();
}
function bindStage(){
  const st=$("#stage"),cv=$("#brainCv");let sx=0,sy=0,moved=0;
  cv.addEventListener("pointerdown",e=>{B.drag=true;moved=0;sx=e.clientX;sy=e.clientY;st.classList.add("drag");try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener("pointermove",e=>{if(!B.drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;moved+=Math.abs(dx)+Math.abs(dy);B.uy+=dx*.008;B.up=Math.max(-.5,Math.min(.75,B.up+dy*.005));sx=e.clientX;sy=e.clientY;kick()});
  const end=()=>{if(!B.drag)return;B.drag=false;st.classList.remove("drag");if(moved<5&&S.sel){if(S.selItem)S.selItem=null;else S.sel=null;B.uy=0;B.up=0;softRender()}};
  cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);
  window.addEventListener("pointermove",e=>{if(S.view!=="dnes"||e.pointerType==="touch")return;const r=st.getBoundingClientRect();B.px=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(window.innerWidth/2)));B.py=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(window.innerHeight/2)));if(!reduceMotion)kick()},{passive:true});
}
function setHover(id){
  if(B.hover===id)return;B.hover=id;const tip=$("#tip");const b=id&&S.items.get(id);
  if(b&&S.sel!==id){const hl=health(b);const ot=tasksOfBiz(b.id).filter(t=>!t.done).sort(byOrd);const nx=ot.find(t=>t.day===today())||ot.find(t=>t.week===thisWeek())||ot[0];const kn=kidsOf(b.id).filter(k=>k.type!=="idea").length;
    tip.innerHTML=`<span class="eyebrow" style="display:block;margin-bottom:2px;color:#5D5A6E">${esc(hl.l)}</span><b>${esc(b.title)}</b><span>${kn} ${plural(kn,"projekt","projekty","projektov")} · ${ot.length} ${plural(ot.length,"otvorená úloha","otvorené úlohy","otvorených úloh")}</span><span>${nx?"Ďalej: "+esc(nx.title):esc(b.summary||"")}</span>`}
  kick();
}
function tick(){
  raf=0;if(S.view!=="dnes"||document.hidden||!S.loaded||!brain)return;
  const t=reduceMotion?0:(performance.now()-T0)/1000,st=$("#stage"),W=st.clientWidth,H=st.clientHeight,wide=W>=560;
  const si=B.regs.findIndex(r=>r.b.id===S.sel),selR=B.regs[si];
  const base=selR?Math.atan2(-selR.dir[0],selR.dir[2])-(wide?.5:0):-.2+(reduceMotion?0:Math.sin(t*.22)*.26);
  const ty=base+B.uy+B.px*.16,tp=(selR?.2+selR.dir[1]*.2:.14)+B.up+B.py*.08,k=reduceMotion?1:.06;
  B.yaw+=(ty-B.yaw)*k;B.pitch+=(tp-B.pitch)*k;
  B.tx+=((selR&&wide?-.3:0)-B.tx)*k;B.ty+=((selR&&wide?-.12:0)-B.ty)*k;B.z+=((selR&&wide?6.6:6.0)-B.z)*k;
  const must=mustTasks();B.glow+=((must.length?must.filter(x=>x.done).length/MAX_MUST:0)-B.glow)*.05;B.pulse*=.955;
  const dirs=new Float32Array(24),cols=new Float32Array(24),ints=new Float32Array(8);
  B.regs.forEach((r,i)=>{dirs.set(r.dir,i*3);let c=r.rgb,v=r.b.mode==="focus"?.62+.22*Math.sin(t*1.7+i*2.1):r.b.mode==="maintain"?.26:r.b.mode==="frozen"?0:.14;
    if(r.complete){c=c.map(x=>x*.45+.55);v=Math.max(v,.5)}if(B.hover===r.b.id)v+=.5;if(S.sel===r.b.id)v+=.55;else if(S.sel)v*=.35;cols.set(c,i*3);ints[i]=Math.min(v,1.35)});
  brain.setRegions(dirs,cols,ints);
  brain.draw(t,B.yaw,B.pitch,Math.min(1.2,B.glow*.55+B.pulse*.9),{bob:reduceMotion?0:Math.sin(t*.7)*.03,tx:B.tx,ty:B.ty,z:B.z});
  // lay out the ecosystem in screen space: businesses sit on an ellipse around the brain, children fan out from the selected one
  const els=$("#eco").children,ls=$("#ecoLines").children,c=brain.projectP(0,.05,0),s=Math.max(.72,Math.min(1.15,W/820)),tip=$("#tip");let tipOn=false;const P=[];
  const rx=wide?Math.min(W*.33,W/2-150):W*.36,ry=wide?H*.27:H*.3,bz=[];
  $("#eco").classList.toggle("compact",!wide);
  for(let i=0;i<B.nodes.length;i++){const n=B.nodes[i];if(n.k!=="biz")continue;const d=B.regs[n.ri].dir,from=brain.project(d[0],d[1],d[2]);const isSel=n.id===S.sel&&wide;
    let ang=Math.atan2(from.y-c.y,(Math.abs(from.x-c.x)<6?(d[0]>=0?6:-6):from.x-c.x));if(isSel)ang=-.72;
    bz.push({i,n,from,vis:from.facing>-.05,left:Math.cos(ang)<0,x:c.x+Math.cos(ang)*rx*(isSel?.86:1),y:c.y+Math.sin(ang)*ry*(isSel?1.1:1),isSel})}
  for(const side of [true,false]){const arr=bz.filter(o=>o.left===side&&o.vis&&!o.isSel).sort((p,q)=>p.y-q.y);for(let j=1;j<arr.length;j++)if(arr[j].y-arr[j-1].y<42)arr[j].y=arr[j-1].y+42;
    const over=arr.length?arr[arr.length-1].y-(H-128):0;if(over>0)for(const o of arr)o.y-=over;for(const o of arr)o.y=Math.max(96,o.y)}
  for(const o of bz){const n=o.n;if(n.sx==null||reduceMotion){n.sx=o.x;n.sy=o.y}else{n.sx+=(o.x-n.sx)*.16;n.sy+=(o.y-n.sy)*.16}P[o.i]={x:n.sx,y:n.sy,vis:o.vis,from:o.from,left:o.left,dim:!!S.sel&&S.sel!==n.id};
    if(n.id===B.hover&&o.vis&&S.sel!==n.id){tipOn=true;tip.style.transform=`translate(${Math.max(8,Math.min(W-tip.offsetWidth-8,o.left?n.sx:n.sx-tip.offsetWidth)).toFixed(1)}px,${Math.max(8,Math.min(H-tip.offsetHeight-8,n.sy+22)).toFixed(1)}px)`}}
  for(let i=0;i<B.nodes.length;i++){const n=B.nodes[i],el=els[i],ln=ls[i];if(!el||!ln)break;let p=P[i];
    if(n.k!=="biz"){const par=P[n.parent];let x,y,a,left=false;
      if(n.k==="proj"){const dl=Math.min(.5,2.3/Math.max(1,n.n));a=-.3+(n.i-(n.n-1)/2)*dl;const R=(n.i%2?178:128)*s;x=par.x+Math.cos(a)*R;y=par.y+Math.sin(a)*R}
      else if(n.direct){const dl=Math.min(.5,2.4/Math.max(1,n.n));a=2.5+(n.i-(n.n-1)/2)*dl;const R=70*s;x=par.x+Math.cos(a)*R;y=par.y+Math.sin(a)*R;left=true}
      else{a=0;x=par.x+26+n.i*15;y=par.y+22}
      p=P[i]={x,y,a,vis:par.vis,from:par,left,dim:false}}
    el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(${p.left?"-100%":"0"},-50%)`;el.style.opacity=p.vis?(p.dim?".28":"1"):"0";el.style.pointerEvents=p.vis?"auto":"none";if(el.classList.contains("left")!==p.left)el.classList.toggle("left",p.left);if(el.classList.contains("dm")!==!!p.dim)el.classList.toggle("dm",!!p.dim);
    const f=p.from,mx=(f.x+p.x)/2,my=(f.y+p.y)/2-(n.k==="biz"?0:8);
    ln.setAttribute("d",`M${f.x.toFixed(1)} ${f.y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);ln.style.opacity=p.vis?(p.dim?".1":""):"0"}
  tip.style.opacity=tipOn?"1":"0";
  const settling=Math.abs(ty-B.yaw)>.002||Math.abs(tp-B.pitch)>.002||B.pulse>.01||Math.abs((selR&&wide?6.6:6.0)-B.z)>.01||B.nodes.some(n=>n.k==="biz"&&n.sx!=null&&Math.abs(n.sx-(n.tx||n.sx))>1);
  if(!reduceMotion||settling)raf=requestAnimationFrame(tick);
}
function celebrate(el){
  B.pulse=1;kick();if(reduceMotion||!el)return;const r=el.getBoundingClientRect(),fx=$("#fx"),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const cs=["#12111C","#5B3FE4","#D95C9C","#8FC5FF","#A594FF"];
  for(let i=0;i<14;i++){const p=document.createElement("i"),a=Math.PI*2*i/14+Math.random()*.4,d=30+Math.random()*44;p.style.left=cx-3+"px";p.style.top=cy-3+"px";p.style.background=cs[i%cs.length];p.style.setProperty("--dx",Math.cos(a)*d+"px");p.style.setProperty("--dy",Math.sin(a)*d+"px");fx.appendChild(p);setTimeout(()=>p.remove(),850)}
}
function makeBrain(canvas){
  const gl=canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return null;
  const NOISE=`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float folds(vec3 d){
  vec3 q=d*vec3(2.0,2.5,1.75)+vec3(3.1,1.7,5.3);
  vec3 w=vec3(snoise(q*0.5),snoise(q*0.5+vec3(7.1,2.3,4.4)),snoise(q*0.5+vec3(13.7,9.2,1.1)));
  float f=snoise(q+w*0.62);
  float f2=snoise(q*1.25+w*0.6+vec3(21.3,4.7,8.8));
  float m=min(abs(f),abs(f2)+0.07);
  return smoothstep(0.0,GW,m);
}
float fissure(vec3 d){return exp(-pow(d.x/0.06,2.0))*smoothstep(-0.5,0.1,d.y);}
vec3 shape(vec3 d,out float g){
  g=folds(d);float fi=fissure(d);
  float r=1.0+0.07*abs(d.x)-0.20*fi;
  r+=0.07*(g-1.0)*(1.0-0.6*fi);
  r+=0.07*exp(-pow((d.y+0.45)/0.3,2.0))*smoothstep(0.2,0.9,abs(d.x))*smoothstep(-0.6,0.4,d.z);
  vec3 p=d*r*vec3(0.88,0.80,1.14);
  if(p.y<0.0)p.y*=0.72;
  return p;
}`;
  const VS="precision highp float;\n#define GW 0.55\n"+NOISE+`
attribute vec3 aDir;uniform mat4 uMVP;uniform mat4 uMV;varying vec3 vD;varying vec3 vV;
void main(){float g;vec3 p=shape(aDir,g);vD=aDir;vec4 mv=uMV*vec4(p,1.);vV=-mv.xyz;gl_Position=uMVP*vec4(p,1.);}`;
  const FS="precision highp float;\n#define GW 0.20\n"+NOISE+`
uniform mat3 uN;uniform float uTime;uniform float uGlow;uniform vec3 uA[8];uniform vec3 uC[8];uniform float uI[8];varying vec3 vD;varying vec3 vV;
vec3 env(vec3 r){
  float y=r.y*0.5+0.5;
  vec3 c=mix(vec3(0.07,0.06,0.16),vec3(0.50,0.47,0.72),smoothstep(0.0,0.62,y));
  c=mix(c,vec3(0.86,0.84,0.96),smoothstep(0.62,1.0,y));
  c+=vec3(0.95,0.55,0.75)*smoothstep(0.3,0.0,abs(y-0.36))*0.22;
  float band=smoothstep(0.7,1.0,sin(r.x*4.0+r.y*8.0+1.2));c+=band*0.10;
  float key=smoothstep(0.55,1.0,dot(normalize(r),normalize(vec3(-0.5,0.6,0.62))));c+=key*vec3(1.0,0.98,0.96)*0.38;
  float kick=smoothstep(0.7,1.0,dot(normalize(r),normalize(vec3(0.75,0.1,0.55))));c+=kick*vec3(0.62,0.72,1.0)*0.28;
  return c;
}
void main(){vec3 d=normalize(vD);float g;vec3 p0=shape(d,g);
  vec3 up=abs(d.y)>0.97?vec3(1.,0.,0.):vec3(0.,1.,0.);vec3 t1=normalize(cross(up,d));vec3 t2=cross(d,t1);float e=0.0045;float gg;
  vec3 p1=shape(normalize(d+t1*e),gg);vec3 p2=shape(normalize(d+t2*e),gg);
  vec3 n=normalize(cross(p1-p0,p2-p0));if(dot(n,d)<0.)n=-n;
  n=normalize(uN*n);vec3 v=normalize(vV);
  float nv=max(dot(n,v),0.);float fr=pow(1.-nv,2.6);
  vec3 refl=env(reflect(-v,n));
  float ph=nv*2.0+d.y*0.9+d.z*0.5+uTime*0.05;
  vec3 iri=0.5+0.5*cos(6.2831*(ph+vec3(0.0,0.33,0.62)));
  vec3 pearl=mix(vec3(0.90,0.88,0.97),mix(vec3(0.99,0.78,0.88),vec3(0.70,0.78,1.0),iri.b),0.5);
  pearl=mix(pearl,iri*0.55+0.5,0.30);
  float dif=max(dot(n,normalize(vec3(-0.4,0.75,0.55))),0.);
  vec3 body=pearl*(0.14+0.62*dif);
  body=mix(body,vec3(0.30,0.26,0.62),smoothstep(0.25,-0.75,n.y)*0.7);
  vec3 col=mix(body,refl,0.24+0.5*fr);
  float groove=1.0-g;
  float act=0.;vec3 actc=vec3(0.);
  for(int i=0;i<8;i++){float k=smoothstep(0.76,0.985,dot(d,uA[i]))*uI[i];act+=k;actc+=uC[i]*k;}
  vec3 ac=actc/max(act,0.0001);float am=clamp(act,0.,1.);
  col=mix(col,col*0.5+ac*0.7,am*0.7);
  col=mix(col,vec3(0.10,0.07,0.24),smoothstep(0.5,1.0,groove)*0.72*(1.0-am*0.75));
  col*=mix(0.62,1.0,smoothstep(0.0,0.7,g));
  col+=ac*am*0.75*smoothstep(0.4,1.0,groove);
  vec3 L1=normalize(vec3(-0.45,0.8,0.6)),L2=normalize(vec3(0.7,0.3,0.5));
  float ridge=smoothstep(0.3,1.0,g);
  col+=pow(max(dot(n,normalize(L1+v)),0.),110.)*0.7*ridge;
  col+=pow(max(dot(n,normalize(L2+v)),0.),40.)*0.4*vec3(0.75,0.85,1.0)*ridge;
  col+=fr*mix(vec3(0.55,0.48,1.0),vec3(1.0,0.66,0.86),iri.r)*0.34;
  col+=uGlow*vec3(0.55,0.42,1.0)*(0.04+0.25*fr+0.55*smoothstep(0.5,1.0,groove));
  gl_FragColor=vec4(col,1.);}`;
  function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null}return o}
  const pr=gl.createProgram(),a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return null;gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
  const SX=150,SY=110,pos=[],idx=[];
  for(let y=0;y<=SY;y++){const th=Math.PI*y/SY;for(let x=0;x<=SX;x++){const ph=2*Math.PI*x/SX;pos.push(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph))}}
  for(let y=0;y<SY;y++)for(let x=0;x<SX;x++){const i=y*(SX+1)+x;idx.push(i,i+SX+1,i+1,i+1,i+SX+1,i+SX+2)}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pos),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,"aDir");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n);const uMVP=U("uMVP"),uMV=U("uMV"),uN=U("uN"),uTime=U("uTime"),uGlow=U("uGlow"),uA=U("uA[0]"),uC=U("uC[0]"),uI=U("uI[0]");
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
  gl.uniform3fv(uA,new Float32Array(24).map((_,i)=>i%3===1?-1:0));gl.uniform3fv(uC,new Float32Array(24));gl.uniform1fv(uI,new Float32Array(8));
  const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
  const FOV=26*Math.PI/180;let W=0,H=0,MVP=null,MVm=null;
  function setRegions(d,c,i){gl.uniform3fv(uA,d);gl.uniform3fv(uC,c);gl.uniform1fv(uI,i)}
  function draw(t,yaw,pitch,glow,o){
    const dpr=Math.min(window.devicePixelRatio||1,1.75);const cw=Math.round(canvas.clientWidth*dpr),ch=Math.round(canvas.clientHeight*dpr);
    if(cw&&ch&&(canvas.width!==cw||canvas.height!==ch)){canvas.width=cw;canvas.height=ch}
    W=canvas.clientWidth;H=canvas.clientHeight;if(!W||!H)return;gl.viewport(0,0,canvas.width,canvas.height);
    const asp=W/H,f=1/Math.tan(FOV/2),n=.1,fa=30,z=(o.z||4.6)*(asp<1.25?1.25/asp:1);
    const P=new Float32Array([f/asp,0,0,0,0,f,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]);
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
    const Ry=new Float32Array([cy,0,-sy,0,0,1,0,0,sy,0,cy,0,0,0,0,1]),Rx=new Float32Array([1,0,0,0,0,cx,sx,0,0,-sx,cx,0,0,0,0,1]);
    const Tm=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,(o.tx||0)*z/4.6,.04+(o.bob||0)+(o.ty||0)*z/4.6,-z,1]);
    const MV=mul(Tm,mul(Rx,Ry));MVP=mul(P,MV);MVm=MV;
    gl.uniformMatrix4fv(uMVP,false,MVP);gl.uniformMatrix4fv(uMV,false,MV);
    gl.uniformMatrix3fv(uN,false,new Float32Array([MV[0],MV[1],MV[2],MV[4],MV[5],MV[6],MV[8],MV[9],MV[10]]));
    gl.uniform1f(uTime,t);gl.uniform1f(uGlow,glow||0);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
  }
  function projectP(x,y,z){const m=MVP;if(!m)return{x:0,y:0};const X=m[0]*x+m[4]*y+m[8]*z+m[12],Y=m[1]*x+m[5]*y+m[9]*z+m[13],Wc=m[3]*x+m[7]*y+m[11]*z+m[15];return{x:(X/Wc*.5+.5)*W,y:(-Y/Wc*.5+.5)*H}}
  function project(dx,dy,dz){const p=projectP(dx*.90,dy*.80*(dy<0?.72:1),dz*1.14);p.facing=MVm?MVm[2]*dx+MVm[6]*dy+MVm[10]*dz:1;return p}
  return{draw,project,projectP,setRegions};
}
async function planDay(){
  if(!S.sample)return;const btn=$("#planBtn");if(btn){btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Premýšľam…'}
  const w=thisWeek(),d=today();const free=MAX_MUST-mustCount();
  if(free<=0){toast("Dnešné 3 už máš vybrané.");softRender();return}
  const open=tasks().filter(t=>!t.done&&t.day!==d&&!taskFrozen(t)).map(t=>({id:t.id,uloha:t.title,business:taskBiz(t)?.title||null,rezim:modeOf(taskItem(t)),priorita_tyzdna:t.week===w,zostala_z_minula:!!(t.day&&t.day<d),vytvorena:String(t.created).slice(0,10)}));
  const prompt=`Si môj plánovač dňa. Dnes je ${d}. Som preťažená, potrebujem jednoduchý deň. Vyber z otvorených úloh NAJVIAC ${free}, ktoré mám dnes spraviť. Uprednostni priority týždňa a businessy v režime "focus". Nevyberaj viac, radšej menej.
Úlohy (JSON): ${JSON.stringify(open)}
Odpovedz IBA JSON: {"note":"jedna povzbudivá, vecná veta po slovensky","picks":[{"id":"…","why":"krátko prečo práve dnes"}]}`;
  try{const r=await S.sample.json(prompt,{modelTier:"quick",cache:false});
    S.plan={note:String(r?.note||""),picks:(Array.isArray(r?.picks)?r.picks:[]).filter(p=>p&&S.tasks.has(p.id)).slice(0,free)};
    if(!S.plan.picks.length){S.plan=null;toast("Claude nenašiel nič vhodné. Vyber si sama.")}
  }catch(e){toast(e&&e.code==="not_granted"?"Bez povolenia ti Claude deň nenavrhne.":"Návrh sa nepodaril. Skús to znova.")}
  softRender();
}

