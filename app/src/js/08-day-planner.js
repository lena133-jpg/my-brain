/* ---------- day planner: time blocks from the brain, her own blocks, routines ---------- */
const PL_DEF={start:480,end:1260,cap:360,gap:10},PXM=1.35,DUR=[10,15,25,45,60,90,120],WD=["Po","Ut","St","Št","Pi","So","Ne"];
const KINDS={work:"Práca",life:"Osobné",rest:"Pauza"};
function pl(){const p={...PL_DEF,...(S.planner||{})};p.start=Math.max(0,Math.min(1380,+p.start||0));p.end=Math.max(p.start+60,Math.min(1440,+p.end||PL_DEF.end));p.cap=Math.max(60,+p.cap||PL_DEF.cap);p.gap=Math.max(0,Math.min(30,+p.gap||0));return p}
const hm=m=>{m=Math.max(0,Math.round(m));return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const toMin=s=>{const m=/^(\d{1,2})[:.](\d{2})/.exec(String(s||"").trim());return m&&+m[1]<24&&+m[2]<60?+m[1]*60+ +m[2]:null};
const durT=m=>m<60?m+" min":Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"");
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const dOf=s=>{const a=String(s).split("-").map(Number);return new Date(a[0],a[1]-1,a[2])};
const addDay=(s,n)=>{const d=dOf(s);d.setDate(d.getDate()+n);return ymd(d)};
const pday=()=>S.pday||today();
const wdOf=s=>dOf(s).getDay()||7;
const areaOf=id=>id?S.areas.get(id)||null:null;
const areaList=()=>[...S.areas.values()].sort((a,b)=>(a.order??99)-(b.order??99)||String(a.title).localeCompare(String(b.title),"sk"));
const dayLabel=d=>d===today()?"Dnes":d===addDay(today(),1)?"Zajtra":d===addDay(today(),-1)?"Včera":dOf(d).toLocaleDateString("sk-SK",{weekday:"long"});

function ghosts(d){const have=new Set();for(const b of S.blocks.values())if(b.day===d&&b.src&&b.src.t==="routine")have.add(b.src.id);
  return [...S.routines.values()].filter(r=>!r.off&&typeof r.start==="number"&&(r.days||[]).includes(wdOf(d))&&!have.has(r.id))
    .map(r=>({id:"g:"+r.id,ghost:true,day:d,start:r.start,dur:+r.dur||30,title:r.title,kind:r.kind||"life",fixed:true,area:r.area||null,hue:areaOf(r.area)?.hue??null,lab:areaOf(r.area)?.title||"rutina",role:"keep",src:{t:"routine",id:r.id}}))}
function dayBlocks(d,withGhosts){const a=[...S.blocks.values()].filter(b=>b.day===d&&!b.skipped);
  return (withGhosts?a.concat(ghosts(d)):a).sort((x,y)=>x.start-y.start||String(x.id).localeCompare(String(y.id)))}
function freeAt(d,len,from,skip){const P=pl();let t=Math.max(P.start,from||0);if(d===today())t=Math.max(t,nowMin()+2);t=Math.ceil(t/5)*5;
  for(const b of dayBlocks(d,true)){if(skip&&skip.has(b.id))continue;const e=b.start+b.dur;if(e<=t)continue;if(b.start-t>=len)return t;t=Math.max(t,Math.ceil((e+P.gap)/5)*5)}
  return t+len<=P.end?t:null}
const loadMin=d=>dayBlocks(d,true).filter(b=>b.kind!=="rest").reduce((a,b)=>a+b.dur,0);

async function addBlock(b){if(!needDb())return null;const id=rid("b");
  const doc={day:pday(),start:0,dur:30,title:"",kind:"work",fixed:false,done:false,doneAt:null,src:null,hue:null,lab:"",area:null,role:null,created:now(),...b};
  S.blocks.set(id,{id,...doc});softRender();
  try{await S.db.doc("blocks/"+id).set(doc)}catch(e){S.blocks.delete(id);softRender();toast("Blok sa nepodarilo uložiť.");return null}
  return id}
function patchBlock(id,p){const b=S.blocks.get(id);if(!b)return;Object.assign(b,p);queue("blocks/"+id,p);softRender()}
async function delBlock(id){const b=S.blocks.get(id);if(!b||!needDb())return;
  if(b.src&&b.src.t==="routine"){patchBlock(id,{skipped:true});return} // a routine skipped for this one day
  S.blocks.delete(id);pend.delete("blocks/"+id);softRender();try{await S.db.doc("blocks/"+id).delete()}catch(e){toast("Nepodarilo sa zmazať.")}}
async function realBlock(id){if(!String(id).startsWith("g:"))return id;const g=ghosts(pday()).find(x=>x.id===id);if(!g)return null;
  return addBlock({day:g.day,start:g.start,dur:g.dur,title:g.title,kind:g.kind,fixed:true,area:g.area,hue:g.hue,lab:g.lab,role:"keep",src:g.src})}
async function plDone(id){id=await realBlock(id);const b=id&&S.blocks.get(id);if(!b)return;const done=!b.done;patchBlock(id,{done,doneAt:done?now():null});
  if(b.src&&b.src.t==="task"){const t=S.tasks.get(b.src.id),all=[...S.blocks.values()].filter(o=>o.day===b.day&&!o.skipped&&o.src&&o.src.t==="task"&&o.src.id===b.src.id).every(o=>o.done);
    if(t&&((done&&all&&!t.done)||(!done&&t.done)))toggleDone(t.id)}}

/* what is not in the day yet: today's tasks, what waits in the dashboards, flexible routines */
function srcOn(d){const s=new Set();for(const b of S.blocks.values()){if(b.day!==d||!b.src)continue;if(b.src.t==="batch")(b.src.ids||[]).forEach(i=>s.add("wait:"+i));else s.add(b.src.t+":"+b.src.id)}return s}
function estWait(r){const m=+r.minutes;if(m>0)return Math.max(5,Math.min(120,Math.ceil(m/5)*5));const k=String(r.kind||"");
  return /schv|rozhod|návrh/.test(k)?10:/zverej/.test(k)?15:/natoč/.test(k)?60:/zostrih/.test(k)?45:20}
function tray(d){const on=srcOn(d),out=[],isT=d===today();
  const ts=tasks().filter(t=>!t.done&&(t.day===d||(isT&&t.day&&t.day<d&&!taskFrozen(t)))).sort((a,b)=>((a.slot==="must"?0:1)-(b.slot==="must"?0:1))||byOrd(a,b));
  for(const t of ts){if(on.has("task:"+t.id))continue;const b=taskBiz(t),ar=areaOf(t.area);
    out.push({key:"task:"+t.id,t:"task",id:t.id,title:t.title,est:+t.est||30,hue:b?hueOf(b):ar?(ar.hue??null):null,lab:b?b.title:ar?ar.title:"",g:t.day<d?"old":"task",must:t.slot==="must"&&t.day===d,kind:ar&&!b?"life":"work",area:t.area||null})}
  for(const r of waitRows()){if(on.has("wait:"+r.id))continue;const rp=replyOf(r);if(rp&&rp.status!=="failed")continue;const b=S.items.get(r.biz),rk=typeof r.rank==="number"?r.rank:3;
    out.push({key:"wait:"+r.id,t:"wait",id:r.id,title:r.title,est:estWait(r),hue:b?hueOf(b):null,lab:[b?b.title:"",r.kind||""].filter(Boolean).join(" · "),g:rk<=1?"hot":"wait",soon:rk<=1,kind:"work"})}
  for(const r of S.routines.values()){if(r.off||typeof r.start==="number"||!(r.days||[]).includes(wdOf(d))||on.has("routine:"+r.id))continue;const ar=areaOf(r.area);
    out.push({key:"routine:"+r.id,t:"routine",id:r.id,title:r.title,est:+r.dur||30,hue:ar?(ar.hue??null):null,lab:ar?ar.title:"rutina",g:"rout",kind:r.kind||"life",area:r.area||null})}
  return out}
/* 3-3-3: three hours on one big thing, three short things, three maintenance things */
const R3={deep:"veľká vec",short:"krátka",keep:"údržba"};
const roleOf=x=>x.kind==="life"||x.t==="routine"?"keep":x.est>=45?"deep":"short";
function r3(d){const bs=dayBlocks(d,true),grp=k=>{const m=new Map();for(const b of bs){if(b.role!==k)continue;const key=b.src?b.src.t+":"+(b.src.id||(b.src.ids||[]).join()):b.id;if(!m.has(key))m.set(key,[]);m.get(key).push(b)}return [...m.values()]};
  const deep=bs.filter(b=>b.role==="deep");return{deep,deepMin:deep.reduce((a,b)=>a+b.dur,0),deepDone:deep.filter(b=>b.done).reduce((a,b)=>a+b.dur,0),short:grp("short"),keep:grp("keep")}}
const blockFrom=(x,start,d)=>({day:d,start,dur:x.est,title:x.title,kind:x.kind||"work",hue:x.hue??null,lab:x.lab||"",area:x.area||null,role:roleOf(x),src:{t:x.t,id:x.id}});
async function placeDeep(x,d){const made=[],mk=async(s,dur)=>{const id=await addBlock({...blockFrom(x,s,d),dur,role:"deep"});if(id)made.push(id)};
  const s1=freeAt(d,90);if(s1==null){const s=freeAt(d,45);if(s!=null)await mk(s,45);return made}
  await mk(s1,90);const ps=freeAt(d,15,s1+90);
  if(ps!=null){const id=await addBlock({day:d,start:ps,dur:15,title:"Pauza",kind:"rest"});if(id)made.push(id)}
  const s2=freeAt(d,90,s1+90);if(s2!=null)await mk(s2,90);return made}
function r3Full(x,d){const R=r3(d),k=roleOf(x);
  if(k==="deep"&&R.deep.length)return `Veľkú vec na tento deň už máš: „${R.deep[0].title}“. Ďalšia veľká počká na zajtra.`;
  if(k==="short"&&R.short.length>=3)return "Tri krátke veci sú plné. Vymeň niektorú, alebo to nechaj na zajtra.";
  if(k==="keep"&&R.keep.length>=3)return "Tri veci na údržbu sú plné. Zvyšok počká.";
  return ""}
async function plAdd(key,at){const d=pday(),x=tray(d).find(e=>e.key===key);if(!x)return;const full=r3Full(x,d);if(full){toast(full);return}
  if(roleOf(x)==="deep"&&typeof at!=="number"){const m=await placeDeep(x,d);if(!m.length)toast("Do tohto dňa sa to už nezmestí. Skús zajtra.");return}
  const len=roleOf(x)==="deep"?90:x.est,s=typeof at==="number"?at:freeAt(d,len);
  if(s==null){toast("Do tohto dňa sa to už nezmestí. Skús zajtra alebo niečo pusť.");return}
  await addBlock({...blockFrom(x,s,d),dur:len})}
function plEst(key){const [k,id]=[key.slice(0,key.indexOf(":")),key.slice(key.indexOf(":")+1)];if(k!=="task")return;const t=S.tasks.get(id);if(!t)return;
  const cur=+t.est||30,i=DUR.indexOf(cur);patchTask(id,{est:DUR[(i+1)%DUR.length]})}

/* "Rozhoď mi deň" by 3-3-3: timed routines, then the one big thing (2 x 90 min with a pause), three short things, three maintenance things */
async function plAuto(){if(!needDb()||S.autoBusy)return;S.autoBusy=true;const d=pday(),made=[],used=new Set();
  try{
    for(const g of ghosts(d)){const id=await realBlock(g.id);if(id)made.push(id)}
    const pr={task:1,hot:2,rout:3,old:4,wait:5},T=tray(d).filter(x=>x.g!=="old"&&x.g!=="wait").sort((a,b)=>(a.must?0:pr[a.g])-(b.must?0:pr[b.g]));
    if(!r3(d).deep.length){const c=T.filter(x=>roleOf(x)!=="keep"),x=c.find(x=>x.must&&x.est>=45)||c.find(x=>x.est>=45)||c.find(x=>x.must);
      if(x){used.add(x.key);made.push(...await placeDeep(x,d))}}
    const quick=T.filter(x=>x.t==="wait"&&x.est<=10&&!used.has(x.key));let ns=r3(d).short.length;
    if(quick.length>=2&&ns<3){const len=Math.min(60,Math.max(15,quick.length*5)),s=freeAt(d,len);quick.forEach(x=>used.add(x.key));
      if(s!=null){const id=await addBlock({day:d,start:s,dur:len,title:`Rozhodnutia a schválenia · ${quick.length}`,kind:"work",role:"short",lab:"z dashboardov",src:{t:"batch",ids:quick.map(x=>x.id)}});if(id){made.push(id);ns++}}}
    for(const x of T){if(ns>=3)break;if(used.has(x.key)||roleOf(x)!=="short")continue;const s=freeAt(d,x.est);if(s==null)break;used.add(x.key);const id=await addBlock(blockFrom(x,s,d));if(id){made.push(id);ns++}}
    let nk=r3(d).keep.length;
    for(const x of T){if(nk>=3)break;if(used.has(x.key)||roleOf(x)!=="keep")continue;const s=freeAt(d,x.est);if(s==null)break;used.add(x.key);const id=await addBlock(blockFrom(x,s,d));if(id){made.push(id);nk++}}
  }finally{S.autoBusy=false}
  S.lastAuto=made.length?{d,ids:made}:null;const R=r3(d);
  toast(made.length?`Deň je rozhodený: ${R.deep.length?"veľká vec":"bez veľkej veci"}, ${R.short.length} z 3 krátkych, ${Math.min(3,R.keep.length)} z 3 na údržbu.`:"Nie je čo rozhodiť. Pridaj si úlohy na dnes alebo vlastný blok.");
  softRender()}
async function plUndo(){const L=S.lastAuto;S.lastAuto=null;if(!L)return;for(const id of L.ids){const b=S.blocks.get(id);if(b&&!b.done)await delBlock(id)}softRender()}
/* blocks that slipped behind move after "now"; what no longer fits goes to tomorrow, nothing is lost */
function plShift(){const d=today(),n=nowMin(),P=pl(),t2=addDay(d,1);const mv=dayBlocks(d).filter(b=>!b.done&&!b.fixed&&b.start+b.dur<=n);if(!mv.length)return;
  const skip=new Set(mv.map(b=>b.id));let tm=0;
  for(const b of mv){if(b.kind==="rest"){skip.delete(b.id);delBlock(b.id);continue}
    const s=freeAt(d,b.dur,0,skip);skip.delete(b.id);
    if(s!=null)patchBlock(b.id,{start:s});else{patchBlock(b.id,{day:t2,start:freeAt(t2,b.dur)??P.start});tm++}}
  toast(tm?`Plán posunutý. ${tm} ${plural(tm,"blok išiel","bloky išli","blokov išlo")} na zajtra.`:"Plán posunutý od teraz.")}
function parseBlock(v){let title=" "+v+" ",start=null,dur=null;
  const tm=/\s(\d{1,2})[:.](\d{2})(?=\s)/.exec(title);if(tm&&+tm[1]<24&&+tm[2]<60){start=+tm[1]*60+ +tm[2];title=title.replace(tm[0]," ")}
  const dm=/\s(\d{1,3})\s*(minút|min|m|hodiny|hodín|hod|h)\.?(?=\s)/i.exec(title);if(dm){dur=/^h/i.test(dm[2])?+dm[1]*60:+dm[1];title=title.replace(dm[0]," ")}
  return{title:title.replace(/\s+/g," ").trim()||v.trim(),start,dur:dur?Math.max(5,Math.min(480,dur)):null}}
async function plOwn(){const inp=$("#plOwn"),v=inp?inp.value.trim():"";if(!v)return;const p=parseBlock(v),d=pday(),dur=p.dur||30,s=p.start??freeAt(d,dur);
  if(s==null){toast("Do tohto dňa sa to už nezmestí. Napíš aj čas, napr. „18:00“, alebo to daj na zajtra.");return}
  inp.value="";await addBlock({day:d,start:s,dur,title:p.title.slice(0,160),kind:"work",fixed:p.start!=null})}

function pbHtml(b,lo,ov){const h=Math.max(28,b.dur*PXM-3),sm=h<40;
  return `<div class="pb ${esc(b.kind||"work")} ${b.done?"done":""} ${b.ghost?"ghost":""} ${sm?"sm":""} ${b.hue!=null?"hue":""} ${ov?"ov":""}" style="top:${((b.start-lo)*PXM).toFixed(1)}px;height:${h.toFixed(1)}px;${b.hue!=null?`--h:${+b.hue}`:""}" data-a="plEdit" data-id="${esc(b.id)}" ${b.ghost?"":`data-pb="${esc(b.id)}"`}>
    ${b.kind==="rest"?"":`<button class="chk" data-a="plDone" data-id="${esc(b.id)}" aria-pressed="${!!b.done}" aria-label="${b.done?"Označiť ako nehotové":"Hotovo"}: ${esc(b.title)}">${CHECK}</button>`}
    <div class="pb-b"><span class="pb-t">${esc(b.title||"Bez názvu")}</span><span class="pb-m">${hm(b.start)}–${hm(b.start+b.dur)}${sm?"":" · "+durT(b.dur)}${b.fixed&&!b.ghost?" · pevný čas":""}${b.ghost?" · rutina":""}${b.lab&&!sm?" · "+esc(b.lab):""}</span></div>
    ${b.ghost?"":`<span class="pb-grip" aria-hidden="true">⋮⋮</span>`}</div>`}
function trayRow(x){return `<li class="tr ${x.hue!=null?"hue":""}" ${x.hue!=null?`style="--h:${+x.hue}"`:""} draggable="true" data-drag="tray" data-id="${esc(x.key)}">
    <div class="body">${x.t==="routine"?`<span class="ttl">${esc(x.title)}</span>`:`<button class="ttl" data-a="${x.t==="wait"?"plOpenWait":"tEdit"}" data-id="${esc(x.id)}">${esc(x.title)}</button>`}<span class="tmeta"><i></i>${esc([x.lab,R3[roleOf(x)]].filter(Boolean).join(" · "))}</span></div>
    ${x.t==="task"?`<button class="est" data-a="plEst" data-id="${esc(x.key)}" aria-label="Zmeniť odhad, teraz ${durT(x.est)}">${durT(x.est)}</button>`:`<span class="est">${durT(x.est)}</span>`}
    <button class="btn small" data-a="plAdd" data-id="${esc(x.key)}">+ do dňa</button></li>`}
function renderDay(){const el=$("#v-den");if(!el)return;const d=pday(),P=pl(),isT=d===today(),n=nowMin(),bs=dayBlocks(d,true),T=tray(d);
  const lo=Math.floor(Math.min(P.start,...bs.map(b=>b.start))/60)*60,hi=Math.ceil(Math.max(P.end,...bs.map(b=>b.start+b.dur))/60)*60;
  const load=loadMin(d),over=load>P.cap,open=bs.filter(b=>!b.done&&b.kind!=="rest");
  const cur=isT?open.find(b=>b.start<=n&&n<b.start+b.dur):null,next=isT?open.find(b=>b.start>n):null;
  const behind=isT?bs.filter(b=>!b.ghost&&!b.done&&!b.fixed&&b.kind!=="rest"&&b.start+b.dur<=n):[];
  const dt=dOf(d);
  let H=`<div class="pl"><div class="pl-head"><div><span class="eyebrow">Deň</span><h2>${esc(dayLabel(d).replace(/^./,c=>c.toUpperCase()))}<br><em class="s">${esc(dt.toLocaleDateString("sk-SK",{day:"numeric",month:"long"}))}.</em></h2></div>
    <div class="pl-nav"><button class="btn small icon" data-a="plDay" data-id="-1" aria-label="Predchádzajúci deň">‹</button><button class="chip" data-a="plDay" data-id="0" aria-pressed="${isT}">Dnes</button><button class="chip" data-a="plDay" data-id="t" aria-pressed="${d===addDay(today(),1)}">Zajtra</button><button class="btn small icon" data-a="plDay" data-id="1" aria-label="Ďalší deň">›</button><button class="btn small ghost" data-a="plSet">Rámec dňa</button></div></div>`;
  if(isT){H+=`<div class="pl-now">`;
    if(cur){const left=cur.start+cur.dur-n;H+=`<span class="eyebrow">Teraz · do ${hm(cur.start+cur.dur)} · ešte ${durT(left)}</span><div class="t">${esc(cur.title)}</div>${next?`<p>Potom o ${hm(next.start)}: ${esc(next.title)}</p>`:`<p>Potom už nič naplánované.</p>`}
      <div class="row" style="margin-top:14px"><button class="btn primary" data-a="plDone" data-id="${esc(cur.id)}">Hotovo</button><button class="btn" data-a="plMore" data-id="${esc(cur.id)}">+15 min</button>${cur.src&&cur.src.t==="wait"?`<button class="btn" data-a="plOpenWait" data-id="${esc(cur.src.id)}">Otvoriť detail</button>`:""}</div>`}
    else if(next)H+=`<span class="eyebrow">Teraz voľno · do ${hm(next.start)}</span><div class="t">Najbližšie: ${esc(next.title)}</div><p>Začína o ${hm(next.start)} a trvá ${durT(next.dur)}.</p><div class="row" style="margin-top:14px"><button class="btn primary" data-a="plStart" data-id="${esc(next.id)}">Začať už teraz</button></div>`;
    else if(bs.length)H+=`<span class="eyebrow">Teraz</span><div class="t">${open.length?"Nič ďalšie nemá čas.":"Na dnes máš všetko hotové."}</div><p>${open.length?"Posuň plán, alebo to nechaj tak.":"Môžeš skončiť. Naozaj."}</p>`;
    else H+=`<span class="eyebrow">Teraz</span><div class="t">Deň ešte nemá bloky.</div><p>Rozhoď si doň to, čo máš na dnes, alebo si pridaj vlastné veci. Nemusíš zaplniť všetko.</p><div class="row" style="margin-top:14px"><button class="btn primary" data-a="plAuto">Rozhoď mi deň</button></div>`;
    H+=`</div>`}
  if(behind.length)H+=`<div class="pl-note"><span class="grow">${behind.length} ${plural(behind.length,"blok ostal","bloky ostali","blokov ostalo")} za tebou. Nič sa nedeje, plán sa dá posunúť.</span><button class="btn small" data-a="plShift">Posunúť od teraz</button></div>`;
  if(S.lastAuto&&S.lastAuto.d===d)H+=`<div class="pl-note"><span class="grow">Deň je rozhodený. Bloky si potiahni alebo uprav, ako ti sedí.</span><button class="btn small ghost" data-a="plUndo">Vrátiť späť</button><button class="btn small" data-a="plKeep">Nechať tak</button></div>`;
  {const R=r3(d),li=(g)=>g?`<li class="${g.every(b=>b.done)?"done":""}">${esc(g[0].title)}</li>`:`<li class="free">voľné</li>`;
    H+=`<div class="r3"><div class="r3c"><span class="eyebrow">3 hodiny · jedna veľká vec</span><b class="${R.deep.length?"":"free"}">${R.deep.length?esc(R.deep[0].title):"Zatiaľ nevybraná"}</b><span class="r3m">${R.deep.length?`${durT(R.deepDone)} z ${durT(R.deepMin)} hotové`:"Vyber ju zo zoznamu nižšie."}</span></div>
      <div class="r3c"><span class="eyebrow">3 krátke veci</span><ol>${[0,1,2].map(i=>li(R.short[i])).join("")}</ol></div>
      <div class="r3c"><span class="eyebrow">3 veci na údržbu${R.keep.length>3?` · +${R.keep.length-3}`:""}</span><ol>${[0,1,2].map(i=>li(R.keep[i])).join("")}</ol></div></div>`}
  H+=`<div class="pl-grid"><div><div class="line-in">${IC.plus}<input type="text" id="plOwn" data-keep placeholder="Vlastný blok, napr. „gym 18:00 60 min“" aria-label="Pridať vlastný blok"></div>
    <div class="pl-tl" id="plTl" data-a="plNew" data-lo="${lo}" data-dropzone="pl:${d}" style="height:${Math.round((hi-lo)*PXM)}px" aria-label="Časová os dňa. Ťuknutím na voľné miesto pridáš blok.">`;
  for(let h=lo;h<=hi;h+=60)H+=`<div class="pl-h" style="top:${Math.round((h-lo)*PXM)}px"><span>${hm(h)}</span></div>`;
  if(isT&&n>=lo&&n<=hi)H+=`<div class="pl-nowl" style="top:${Math.round((n-lo)*PXM)}px"></div>`;
  let pe=-1;for(const b of bs){H+=pbHtml(b,lo,b.start<pe);pe=Math.max(pe,b.start+b.dur)}
  H+=`</div></div><div class="pl-tray">`;
  const pr={task:1,hot:2,rout:3,old:4,wait:5},L=T.slice().sort((a,b)=>(a.must?0:pr[a.g])-(b.must?0:pr[b.g])),top=L.slice(0,5),more=L.slice(5);
  H+=`<div class="sec-h"><span class="eyebrow grow">Ešte nie je v dni${L.length?" · "+L.length:""}</span>${L.length?`<button class="btn small" data-a="plAuto">Rozhoď mi deň</button>`:""}</div>`;
  if(!L.length)H+=`<p class="empty-hint">Nič ďalšie nečaká. Vlastnú vec si pridáš nad časovou osou.</p>`;
  else H+=`<ul class="tr-list">${top.map(trayRow).join("")}</ul>${more.length?`<details id="plRest"><summary>Ďalších ${more.length}</summary><ul class="tr-list">${more.map(trayRow).join("")}</ul></details>`:""}`;
  H+=`</div></div></div>`;
  keep(el,H)}

function waitSheetHtml(r){return `<span class="eyebrow">Čaká na teba</span><ul class="wait-list" style="margin:0;padding:0">${waitRow(r,true)}</ul><div class="row end"><button class="btn primary" data-a="closeSheet">Zavrieť</button></div>`}
function waitSheet(id){const r=(S.waiting||[]).find(x=>x.id===id);if(!r){toast("Táto vec je už vybavená.");return}S.waitOpen=id;S.sheet={k:"wait",id};openSheet(waitSheetHtml(r))}
function waitSheetSync(){if(!S.sheet||S.sheet.k!=="wait")return;const r=(S.waiting||[]).find(x=>x.id===S.sheet.id);if(!r){closeSheet();return}S.waitOpen=r.id;keep($("#sheet"),waitSheetHtml(r))}
/* block sheet */
function blockSheet(id,init){const b=id?S.blocks.get(id):init;if(!b)return;
  S.sheet={k:"block",id:id||null,d:{title:b.title||"",day:b.day,start:b.start,dur:b.dur,kind:b.kind||"work",fixed:!!b.fixed,role:b.kind==="rest"?"rest":(b.role||"none")}};blockSheetDraw()}
function bsRead(){const T=S.sheet;if(!T||T.k!=="block")return;const x=T.d,ti=$("#bsTitle"),st=$("#bsStart"),dy=$("#bsDay");
  if(ti)x.title=ti.value.trim().slice(0,160);if(st){const m=toMin(st.value);if(m!=null)x.start=m}if(dy&&/^\d{4}-\d\d-\d\d$/.test(dy.value))x.day=dy.value}
function blockSheetDraw(){const T=S.sheet,b=T.id?S.blocks.get(T.id):null,x=T.d;const durs=DUR.includes(x.dur)?DUR:[...DUR,x.dur].sort((a,c)=>a-c);
  let src="";
  if(b&&b.src&&b.src.t==="batch"){const rs=(b.src.ids||[]).map(i=>(S.waiting||[]).find(r=>r.id===i)).filter(Boolean);
    src=`<div class="field"><label>Čo je v tomto bloku</label>${rs.length?`<ul class="bs-list">${rs.map(r=>`<li><span>${esc(r.title)}</span><button class="btn small" data-a="plOpenWait" data-id="${esc(r.id)}">Otvoriť</button></li>`).join("")}</ul>`:`<p class="empty-hint">Všetko z tohto bloku je už vybavené.</p>`}</div>`}
  else if(b&&b.src&&b.src.t==="wait")src=`<div class="row"><button class="btn small" data-a="plOpenWait" data-id="${esc(b.src.id)}">Otvoriť detail a odpoveď</button></div>`;
  openSheet(`<span class="eyebrow">${T.id?"Blok":"Nový blok"}</span>
    <input class="inp" id="bsTitle" type="text" style="font-size:18px;font-weight:600;flex:none" value="${esc(x.title)}" placeholder="Čo to je?" aria-label="Názov bloku">
    <div class="fields"><div class="field"><label for="bsStart">Začiatok</label><input class="inp" id="bsStart" type="time" step="300" value="${hm(x.start)}"></div>
      <div class="field"><label for="bsDay">Deň</label><input id="bsDay" type="date" value="${esc(x.day)}"></div></div>
    <div class="field"><label>Ako dlho</label><div class="row">${durs.map(m=>`<button class="chip" type="button" data-a="bsDur" data-id="${m}" aria-pressed="${x.dur===m}">${durT(m)}</button>`).join("")}</div></div>
    <div class="field"><label>Miesto v dni (3-3-3)</label><div class="row">${[["deep","Veľká vec"],["short","Krátka"],["keep","Údržba"],["rest","Pauza"],["none","Mimo"]].map(([k,l])=>`<button class="chip" type="button" data-a="bsKind" data-id="${k}" aria-pressed="${x.role===k}">${l}</button>`).join("")}<button class="chip" type="button" data-a="bsFixed" aria-pressed="${x.fixed}">Pevný čas, nehýbať</button></div></div>
    ${src}
    <div class="row">${b?`<button class="btn small" data-a="bsDone">${b.done?"Vrátiť medzi nehotové":"Hotovo ✓"}</button>${x.day===today()?`<button class="btn small" data-a="bsTomorrow">Na zajtra</button>`:""}<span class="grow"></span><button class="btn small ghost danger" data-a="bsDel">${b.src?(b.src.t==="routine"?"Dnes nie":"Vrátiť do zásobníka"):"Zmazať"}</button>`:""}</div>
    <div class="row end"><button class="btn primary" data-a="bsSave">${T.id?"Hotovo":"Pridať blok"}</button></div>`)}
async function bsSave(){const T=S.sheet;if(!T||T.k!=="block")return;bsRead();const x=T.d;
  const v={title:x.title,day:x.day,start:x.start,dur:x.dur,kind:x.role==="rest"?"rest":(x.kind==="rest"?"work":x.kind),fixed:x.fixed,role:x.role==="rest"||x.role==="none"?null:x.role};
  if(T.id){const b=S.blocks.get(T.id);if(b){const p={};for(const k in v)if(v[k]!==(b[k]??null)&&!(k==="title"&&!v.title))p[k]=v[k];if(Object.keys(p).length)patchBlock(T.id,p)}}
  else if(v.title)await addBlock(v)}

