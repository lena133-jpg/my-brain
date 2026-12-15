/* ---------- interaction layer: actions, add inputs, drag and drop, tooltips ---------- */
Object.assign(A,{
  zen:d=>zenOpen(d.id),zenClose,zenStart,zenPause:()=>{Z.run=false;clearInterval(Z.int);zenRender()},
  zenLen:d=>{Z.total=Z.left=+d.id*60;zenRender()},zenMore:d=>{Z.total=Z.left=+d.id*60;zenStart()},
  zenDone:()=>{const t=S.tasks.get(Z.id);if(t&&!t.done)toggleDone(Z.id);celebrate(null);zenClose();toast("Hotovo. Jedna vec menej v hlave.")},
  overwhelmed:()=>{const t=zenTask();if(t)zenOpen(t.id,true);else{toast("Najprv to vysyp z hlavy. Roztriedime to spolu.");location.hash="#inbox"}},
  dMode:d=>{const id=S.openId;if(setMode(id,d.id,d.id==="frozen"?addMonths(3):null))openDrawer(id)},
  palRun:d=>palRun(d.id),
  sub:d=>{S.sub=d.id;renderProjects()},fbiz:d=>{S.filter.biz=d.id;renderProjects()},ffrozen:()=>{S.filter.frozen=!S.filter.frozen;renderProjects()},
  tf:d=>{S.tf=d.id;renderTasks()},
  sel:d=>{S.sel=S.sel===d.id&&!S.selItem?null:d.id;S.selItem=null;B.uy=0;B.up=0;B.hover=null;if(S.view!=="dnes")location.hash="#dnes";softRender()},selNone:()=>{S.sel=null;S.selItem=null;B.uy=0;B.up=0;softRender()},
  selItem:d=>{S.selItem=S.selItem===d.id?null:d.id;softRender()},selItemNone:()=>{S.selItem=null;softRender()},
  gSel:d=>{G.sel=d.id&&G.sel!==d.id?d.id:null;projSig="";renderProjects()},gOpen:()=>{const n=G.nodes.find(x=>x.id===G.sel);if(!n)return;if(n.type==="task")taskSheet(n.id);else openDrawer(n.id)},
  gZoom:d=>{const b=$("#graphBox");if(!b)return;if(d.id==="fit")gFit(true);else gZoomAt(d.id==="in"?1.35:1/1.35,b.clientWidth/2,b.clientHeight/2,true)},
  pMode:d=>{if(S.sel)setMode(S.sel,d.id,d.id==="frozen"?addMonths(3):null)},
  tDone:(d,el)=>{const t=S.tasks.get(d.id);const was=t&&t.done;toggleDone(d.id);if(t&&!was)celebrate(el);refreshDrawer()},
  focusAdd:()=>{if(S.view!=="dnes")location.hash="#dnes";setTimeout(()=>{const i=$("#addToday");if(i){i.scrollIntoView({block:"center",behavior:reduceMotion?"auto":"smooth"});i.focus()}},S.view!=="dnes"?350:0)},
  keys:()=>{S.sheet={k:"keys"};openSheet(`<span class="eyebrow">Ovládanie</span><h2>Klávesové <em class="s">skratky</em></h2><div class="keys">
    <kbd>⌘K</kbd><span>Príkazy, hľadanie, odloženie myšlienky</span><kbd>1 – 7</kbd><span>Mozog, Týždeň, Businessy, Projekty, Úlohy, Inbox, Spýtaj sa</span>
    <kbd>N</kbd><span>Nová úloha na dnes</span><kbd>/</kbd><span>Otvoriť príkazy</span><kbd>Esc</kbd><span>Zavrieť panel alebo zrušiť výber na mozgu</span><kbd>?</kbd><span>Tento prehľad</span></div>
    <p class="muted">Na mozgu: potiahnutím ho otočíš, klik na bod vyberie business, klik mimo výber zruší.</p><div class="row end"><button class="btn primary" data-a="closeSheet">Rozumiem</button></div>`)},
});
async function addFrom(inp){if(!inp)return;const v=inp.value.trim();if(!v)return;const k=inp.dataset.add;inp.value="";
  if(k==="today")await createTask(v,{item:$("#addTodayBiz")?.value||null,toToday:true});
  else if(k==="inbox")await addInbox(v);
  else if(k==="week")await createTask(v,{item:inp.dataset.item||$("#addWoBiz")?.value||null,toWeek:true});
  else if(k==="task"){if(await createTask(v,{item:$("#addTaskBiz")?.value||null}))toast("Pridané do zásobníka")}
  else if(k==="item"){await createTask(v,{item:inp.dataset.item});refreshDrawer();if(S.openId)$("#dTaskIn")?.focus()}}
document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openPalette();return}
  if(e.key==="Escape"){if(!$("#palette").hidden)closePalette();else if(!$("#sheet").hidden)A.closeSheet();else if(!$("#zen").hidden)zenClose();else if(S.openId)closeDrawer();else if(S.selItem)A.selItemNone();else if(S.sel)A.selNone();else if(G.sel)A.gSel({id:""});return}
  const tag=document.activeElement?.tagName||"";const typing=/INPUT|TEXTAREA|SELECT/.test(tag);
  if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.add){e.preventDefault();addFrom(e.target);return}
  if(e.key==="Enter"&&e.target.id==="tsTitle"){e.preventDefault();A.tsSave();return}
  if(e.key==="Enter"&&e.target.id==="plOwn"){e.preventDefault();plOwn();return}
  if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.lf){e.preventDefault();const i=e.target,v=i.value.trim();if(v){i.value="";createTask(v,{area:i.dataset.lf})}return}
  if(e.key==="Enter"&&/^(bsTitle|arTitle|rtTitle)$/.test(e.target.id||"")){e.preventDefault();A[e.target.id.slice(0,2)+"Save"]();return}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("g.gn")){e.preventDefault();A.gSel(e.target.dataset);return}
  if(typing||e.metaKey||e.ctrlKey||e.altKey||!$("#palette").hidden||!$("#sheet").hidden||!$("#zen").hidden||S.openId)return;
  if(e.key==="/"){e.preventDefault();openPalette()}
  else if(e.key>="1"&&e.key<="9"){location.hash="#"+VIEWS[+e.key-1]}
  else if(e.key.toLowerCase()==="n"){e.preventDefault();A.focusAdd()}
  else if(e.key==="?"){A.keys()}
});
function moveTask(id,k,el){const t=S.tasks.get(id);if(!t)return;
  if(k==="backlog")patchTask(id,{day:null,slot:null,week:null,done:false,doneAt:null});
  else if(k==="week")patchTask(id,{week:thisWeek(),day:null,slot:null,done:false,doneAt:null});
  else if(k==="today"){if(t.done)patchTask(id,{done:false,doneAt:null});if(t.day!==today())toToday(id)}
  else if(k==="done"&&!t.done){toggleDone(id);celebrate(el)}}
function dropOnSlot(id,i){const t=S.tasks.get(id);if(!t)return;const must=mustTasks(),cur=must.filter(x=>x.id!==id);
  if(!must.some(x=>x.id===id)&&cur.length>=MAX_MUST){const out=cur[Math.min(i,cur.length-1)];patchTask(out.id,{slot:"bonus"});cur.splice(cur.indexOf(out),1);toast("Vymenené. Pôvodná úloha je medzi „ak zvýši čas“.")}
  cur.splice(Math.min(i,cur.length),0,t);
  cur.forEach((x,k)=>{const p={};if(x.order!==k+1)p.order=k+1;if(x.id===id&&(x.day!==today()||x.slot!=="must")){p.day=today();p.slot="must"}if(x.id===id&&x.done&&x.day!==today()){p.done=false;p.doneAt=null}if(Object.keys(p).length)patchTask(x.id,p)})}
let DRAG=null;
function toDay(id,date){const t=S.tasks.get(id);if(!t)return;if(date===today()){if(t.day!==date)toToday(id);return}const n=tasks().filter(x=>x.day===date&&x.slot==="must"&&x.id!==id).length;patchTask(id,{day:date,slot:n<MAX_MUST?"must":"bonus"})}
const accepts=(z,k)=>({task:["slot","tcol","day"],biz:["mode"],item:["status"],tray:["pl"]}[k]||[]).includes(z);
document.addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest("[data-drag]");if(!c)return;DRAG={kind:c.dataset.drag,id:c.dataset.id};try{e.dataTransfer.setData("text/plain",c.dataset.id);e.dataTransfer.effectAllowed="move"}catch(x){}requestAnimationFrame(()=>c.classList.add("dragging"))});
document.addEventListener("dragend",()=>{DRAG=null;document.querySelectorAll(".dragging").forEach(c=>c.classList.remove("dragging"));document.querySelectorAll(".over").forEach(c=>c.classList.remove("over"))});
document.addEventListener("dragover",e=>{if(!DRAG)return;const z=e.target.closest&&e.target.closest("[data-dropzone]");document.querySelectorAll(".over").forEach(x=>x!==z&&x.classList.remove("over"));if(!z||!accepts(z.dataset.dropzone.split(":")[0],DRAG.kind))return;e.preventDefault();z.classList.add("over")});
document.addEventListener("drop",e=>{if(!DRAG)return;const z=e.target.closest&&e.target.closest("[data-dropzone]");if(!z)return;const [zk,zv]=z.dataset.dropzone.split(":");if(!accepts(zk,DRAG.kind))return;e.preventDefault();const id=DRAG.id;
  if(zk==="pl"){const r=z.getBoundingClientRect();plAdd(id,Math.max(0,Math.min(1410,Math.round((+z.dataset.lo+(e.clientY-r.top)/PXM)/15)*15)))}
  else if(zk==="slot")dropOnSlot(id,+zv);else if(zk==="tcol")moveTask(id,zv,z);else if(zk==="day")toDay(id,z.dataset.dropzone.slice(4));
  else if(zk==="mode"){const b=S.items.get(id);if(b&&b.mode!==zv)setMode(id,zv,zv==="frozen"?addMonths(3):null)}
  else if(zk==="status"){const it=S.items.get(id);if(it&&it.status!==zv)patch(id,{status:zv},{log:`Stav: ${ST[it.status]?.l||it.status} → ${ST[zv].l}`})}
  document.querySelectorAll(".over").forEach(c=>c.classList.remove("over"))});
// tooltips and brain-region hover
const TT=$("#tt");let ttEl=null;
function ttHide(){ttEl=null;TT.style.opacity="0"}
document.addEventListener("pointerover",e=>{
  const hv=e.target.closest&&e.target.closest("[data-hov]");if(hv)setHover(hv.dataset.hov);
  if(e.pointerType==="touch")return;const el=e.target.closest&&e.target.closest("[data-tip]");if(!el||el===ttEl)return;ttEl=el;TT.textContent=el.dataset.tip;
  const r=el.getBoundingClientRect();const w=TT.offsetWidth,h=TT.offsetHeight;let x=r.left+r.width/2-w/2,y=r.top-h-8;if(y<6)y=r.bottom+8;x=Math.max(6,Math.min(window.innerWidth-w-6,x));
  TT.style.transform=`translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`;TT.style.opacity="1"});
document.addEventListener("pointerout",e=>{const hv=e.target.closest&&e.target.closest("[data-hov]");if(hv&&!(e.relatedTarget&&hv.contains(e.relatedTarget)))setHover(null);
  const el=e.target.closest&&e.target.closest("[data-tip]");if(el&&el===ttEl&&!(e.relatedTarget&&el.contains(e.relatedTarget)))ttHide()});
// hover preview for businesses and projects
const HC=$("#hc");let hcT=0,hcEl=null;
function hcHide(){clearTimeout(hcT);hcEl=null;HC.classList.remove("on")}
document.addEventListener("pointerover",e=>{if(e.pointerType==="touch"||DRAG)return;const el=e.target.closest&&e.target.closest("[data-hc]");if(!el||el===hcEl)return;hcHide();hcEl=el;hcT=setTimeout(()=>{const it=S.items.get(el.dataset.hc);if(!it||hcEl!==el)return;
  const b=bizOf(it),ot=(it.type==="business"?tasksOfBiz(it.id):tasks().filter(t=>t.item===it.id)).filter(t=>!t.done).sort(byOrd),kn=kidsOf(it.id).length;
  HC.innerHTML=`<span class="eyebrow">${esc(TYPES[it.type]||"")}${b&&b.id!==it.id?" · "+esc(b.title):""}</span><h4>${esc(it.title)}</h4>${it.summary?`<p>${esc(it.summary)}</p>`:""}<p style="margin-top:8px">${kn?kn+" "+plural(kn,"položka","položky","položiek")+" pod tým · ":""}${ot.length} ${plural(ot.length,"otvorená úloha","otvorené úlohy","otvorených úloh")}</p>${ot[0]?`<p style="margin-top:8px;color:#F4F2FB">Ďalej: ${esc(ot[0].title)}</p>`:""}`;
  const r=el.getBoundingClientRect();let x=r.right+12,y=r.top;if(x+282>window.innerWidth)x=r.left-282;if(x<8)x=8;y=Math.max(8,Math.min(window.innerHeight-HC.offsetHeight-8,y));HC.style.left=x+"px";HC.style.top=y+"px";HC.classList.add("on")},420)});
document.addEventListener("pointerout",e=>{const el=e.target.closest&&e.target.closest("[data-hc]");if(el&&el===hcEl&&!(e.relatedTarget&&el.contains(e.relatedTarget)))hcHide()});
document.addEventListener("dragstart",hcHide);document.addEventListener("pointerdown",hcHide,true);
document.addEventListener("pointerdown",ttHide,true);window.addEventListener("scroll",ttHide,{passive:true});
window.addEventListener("resize",()=>{dockMark();kick()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(dockMark);
window.addEventListener("hashchange",route);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&S.loaded)softRender()});

