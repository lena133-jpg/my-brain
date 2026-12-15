/* ---------- map: a two-sided mind map of businesses, projects and open tasks, with zoom, pan and selection ---------- */
const G={k:1,x:0,y:0,sel:null,fit:true,nodes:[],box:null};
const GX=[0,200,455,690,900],GROW=30;
const cut=(s,n)=>{s=String(s||"");return s.length>n?s.slice(0,n-1)+"…":s};
function graphLayout(){
  const its=items().filter(i=>i.status!=="archived"),bs=bizSorted();
  const mk=(type,id,label,hue,x)=>Object.assign({type,id,label,hue,kids:[]},x||{});
  const tasksFor=id=>{const ts=tasks().filter(t=>t.item===id&&!t.done).sort(byOrd);const out=ts.slice(0,4).map(t=>mk("task",t.id,t.title));if(ts.length>4)out.push(mk("more","more:"+id,"+ "+(ts.length-4)+" ďalších úloh"));return out};
  const sub=(k,hue,depth)=>{const c=mk(k.type==="idea"?"idea":"proj",k.id,k.title,hue,{status:k.status});
    if(depth<3)for(const g of its.filter(i=>i.parent===k.id).sort(sortSt))c.kids.push(sub(g,hue,depth+1));
    if(depth<3)c.kids.push(...tasksFor(k.id));return c};
  const tops=bs.map(b=>{const n=mk("biz",b.id,b.title,hueOf(b),{mode:b.mode});for(const k of its.filter(i=>i.parent===b.id).sort(sortSt))n.kids.push(sub(k,n.hue,2));n.kids.push(...tasksFor(b.id));return n});
  const orph=its.filter(i=>i.type!=="business"&&!bizOf(i)&&!(i.parent&&S.items.has(i.parent))).sort(sortSt);
  if(orph.length){const o=mk("group","group:orph","Mimo businessov",null);for(const k of orph)o.kids.push(sub(k,null,2));tops.push(o)}
  const leaves=n=>n.kids.length?n.kids.reduce((a,k)=>a+leaves(k),0):1;
  const side=[[],[]],cnt=[0,0];for(const t of tops){const s=cnt[0]<=cnt[1]?0:1;side[s].push(t);cnt[s]+=leaves(t)+.8}
  const nodes=[],links=[];
  const place=(n,depth,dir,y,hue)=>{n.depth=depth;n.dir=dir;n.x=dir*GX[depth];if(n.hue==null)n.hue=hue;
    if(!n.kids.length){n.y=y+GROW/2;y+=GROW}else{for(const k of n.kids){y=place(k,depth+1,dir,y,n.hue);links.push([n,k])}n.y=(n.kids[0].y+n.kids[n.kids.length-1].y)/2}
    if(depth===1)y+=22;nodes.push(n);return y};
  side.forEach((list,s)=>{const total=list.reduce((a,t)=>a+leaves(t)*GROW+22,0);let y=-total/2;for(const t of list)y=place(t,1,s?-1:1,y,t.hue)});
  const root={type:"root",id:"root",label:"Ja",x:0,y:0,depth:0,dir:1,kids:tops,hue:null};nodes.push(root);for(const t of tops)links.push([root,t]);
  return{nodes,links};
}
function nodeW(n){return n.type==="root"?34:n.type==="biz"?30+cut(n.label,22).length*8.6:n.type==="group"?20+n.label.length*7.6:18+cut(n.label,30).length*(n.type==="task"||n.type==="more"?6.4:7)}
function graphHtml(){
  const {nodes,links}=graphLayout();G.nodes=nodes;if(G.sel&&!nodes.some(n=>n.id===G.sel))G.sel=null;
  const par=new Map();links.forEach(([a,b])=>par.set(b.id,a));const on=new Set();
  if(G.sel){const n=nodes.find(x=>x.id===G.sel);const down=x=>{on.add(x.id);x.kids.forEach(down)};down(n);let p=par.get(n.id);while(p){on.add(p.id);p=par.get(p.id)}}
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const n of nodes){const w=nodeW(n);x0=Math.min(x0,n.dir<0?n.x-w:n.x-12);x1=Math.max(x1,n.dir<0?n.x+12:n.x+w);y0=Math.min(y0,n.y-18);y1=Math.max(y1,n.y+18)}
  x0=Math.min(x0,-40);x1=Math.max(x1,40);G.box={x0,x1,y0,y1};
  const col=n=>n.hue==null?"#8F8CA1":`hsl(${n.hue} 74% 68%)`;
  let s=`<svg id="graph" role="img" aria-label="Mapa businessov, projektov a úloh"><g id="gv">`;
  for(const [a,b] of links){const sx=a.x+(a.type==="root"?b.dir*30:a.dir*(nodeW(a)+4)),ex=b.x-b.dir*10,dx=Math.max(26,Math.abs(ex-sx)*.5)*b.dir;
    s+=`<path class="lk ${G.sel?(on.has(a.id)&&on.has(b.id)?"on":"dim"):""}" style="--hc:${col(b)}" stroke-width="${b.depth===1?2:b.depth===2?1.4:1}" d="M${sx.toFixed(1)} ${a.y.toFixed(1)}C${(sx+dx).toFixed(1)} ${a.y.toFixed(1)} ${(ex-dx).toFixed(1)} ${b.y.toFixed(1)} ${ex.toFixed(1)} ${b.y.toFixed(1)}"/>`}
  for(const n of nodes){const w=nodeW(n),L=n.dir<0,st=G.sel?(n.id===G.sel?"sel":on.has(n.id)?"":"dim"):"",c=col(n);
    if(n.type==="root"){s+=`<g class="gn t-root ${st}" transform="translate(0 0)"><circle r="46" fill="none" stroke="rgba(165,148,255,.35)"/><circle r="30" fill="#F4F2FB"/><text text-anchor="middle" dy="7" style="fill:#12111C;font-family:var(--f-serif);font-size:24px;font-style:italic">Ja</text></g>`;continue}
    const tx=L?-14:14,lab=esc(cut(n.label,n.type==="biz"?22:30));
    let mark="";
    if(n.type==="biz")mark=`<circle r="9" fill="${c}"/>${n.mode==="focus"?`<circle r="14" fill="none" stroke="${c}" stroke-width="1.5"/>`:""}`;
    else if(n.type==="proj")mark=`<circle r="5" fill="#12111C" stroke="${c}" stroke-width="2.2"/>`;
    else if(n.type==="idea")mark=`<circle r="4.5" fill="none" stroke="${c}" stroke-width="1.4" stroke-dasharray="2 2.5"/>`;
    else if(n.type==="task")mark=`<rect x="-3" y="-3" width="6" height="6" rx="1.5" fill="${c}" opacity=".85"/>`;
    else if(n.type==="group")mark=`<circle r="6" fill="none" stroke="#8F8CA1" stroke-width="1.5"/>`;
    const clickable=n.type!=="more"&&n.type!=="group";
    s+=`<g class="gn t-${n.type} ${st}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})" ${clickable?`data-a="gSel" data-id="${esc(n.id)}" tabindex="0" role="button" aria-label="${esc(n.label)}"`:""} ${n.type==="biz"&&n.mode==="frozen"?'opacity=".5"':""}>
      <rect class="hit" x="${L?-(w+4):-14}" y="-13" width="${w+18}" height="26" rx="13"/>${mark}<text x="${n.type==="biz"?(L?-22:22):tx}" dy="4.5" text-anchor="${L?"end":"start"}">${lab}</text></g>`}
  s+=`</g></svg>`;
  const sel=G.sel&&nodes.find(n=>n.id===G.sel);const TL={biz:"Business",proj:"Projekt",idea:"Nápad",task:"Úloha"};
  return `<div class="graph ink ${G.sel?"has-sel":""}" id="graphBox">${s}
    <div class="g-ctl"><button class="btn icon" data-a="gZoom" data-id="in" aria-label="Priblížiť" data-tip="Priblížiť">+</button><button class="btn icon" data-a="gZoom" data-id="out" aria-label="Oddialiť" data-tip="Oddialiť">−</button><button class="btn icon" data-a="gZoom" data-id="fit" aria-label="Zobraziť celé" data-tip="Zobraziť celé"><svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 7V3h4M15 7V3h-4M3 11v4h4M15 11v4h-4"/></svg></button></div>
    <div class="g-info">${sel?`<div class="g-sel"><span class="eyebrow">${TL[sel.type]||""}</span><b>${esc(sel.label)}</b><button class="btn small primary" data-a="gOpen">${sel.type==="task"?"Upraviť":"Otvoriť detail"}</button><button class="btn small ghost" data-a="gSel" data-id="">Zrušiť</button></div>`:`<span class="muted" style="font-size:12px">Potiahni a posuň · Ctrl + koliesko alebo dva prsty priblížia · klik vyberie vetvu</span>`}</div></div>`;
}
function gApply(anim){const g=$("#gv");if(!g)return;g.style.transition=anim&&!reduceMotion?"transform .6s cubic-bezier(.2,.8,.2,1)":"none";g.style.transform=`translate(${G.x.toFixed(1)}px,${G.y.toFixed(1)}px) scale(${G.k.toFixed(4)})`}
function gFit(anim){const box=$("#graphBox");if(!box||!G.box)return;const cw=box.clientWidth,ch=box.clientHeight,b=G.box,bw=b.x1-b.x0,bh=b.y1-b.y0;
  G.k=Math.max(.25,Math.min(1.2,(cw-70)/bw,(ch-110)/bh));G.x=cw/2-G.k*(b.x0+b.x1)/2;G.y=ch/2-8-G.k*(b.y0+b.y1)/2;gApply(anim)}
function gZoomAt(f,cx,cy,anim){const k=Math.max(.2,Math.min(2.6,G.k*f));G.x=cx-(cx-G.x)*k/G.k;G.y=cy-(cy-G.y)*k/G.k;G.k=k;gApply(anim)}
function graphAfter(){
  const box=$("#graphBox");if(!box)return;if(G.fit){G.fit=false;gFit(false)}else gApply(false);
  const pts=new Map();let last=null,pd=0,moved=0;
  box.addEventListener("pointerdown",e=>{if(e.target.closest(".g-ctl,.g-info"))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;if(pts.size===1)last={x:e.clientX,y:e.clientY};if(pts.size===2){const [a,b]=[...pts.values()];pd=Math.hypot(a.x-b.x,a.y-b.y)}});
  box.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),r=box.getBoundingClientRect();if(pd)gZoomAt(d/pd,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);pd=d;moved=9;return}
    if(last){const dx=e.clientX-last.x,dy=e.clientY-last.y;moved+=Math.abs(dx)+Math.abs(dy);if(moved>4){box.classList.add("pan");try{box.setPointerCapture(e.pointerId)}catch(x){}G.x+=dx;G.y+=dy;gApply(false)}last={x:e.clientX,y:e.clientY}}});
  const end=e=>{pts.delete(e.pointerId);if(!pts.size){last=null;box.classList.remove("pan")}pd=0};
  box.addEventListener("pointerup",end);box.addEventListener("pointercancel",end);
  box.addEventListener("click",e=>{if(moved>4){e.stopPropagation();e.preventDefault()}},true);
  box.addEventListener("wheel",e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const r=box.getBoundingClientRect();gZoomAt(Math.exp(-e.deltaY*.0022),e.clientX-r.left,e.clientY-r.top)},{passive:false});
}
