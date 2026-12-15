/* ---------- life: areas, things to handle, routines ---------- */
async function saveDoc(coll,map,id,data,isNew){if(!needDb())return false;const prev=map.get(id);map.set(id,{...(prev||{}),id,...data});softRender();
  try{if(isNew)await S.db.doc(coll+"/"+id).set(data);else await S.db.doc(coll+"/"+id).update(data);return true}
  catch(e){if(prev)map.set(id,prev);else map.delete(id);softRender();toast("Nepodarilo sa uložiť. Skús to znova.");return false}}
async function dropDoc(coll,map,id){if(!needDb())return;map.delete(id);softRender();try{await S.db.doc(coll+"/"+id).delete()}catch(e){toast("Nepodarilo sa zmazať.")}}
const rtWhen=r=>{const ds=(r.days||[]).slice().sort();const dd=ds.length===7?"každý deň":ds.join()==="1,2,3,4,5"?"pracovné dni":ds.map(i=>WD[i-1]).join(" ");
  return `${dd||"bez dní"} · ${typeof r.start==="number"?hm(r.start):"kedykoľvek"} · ${durT(+r.dur||30)}`};
function renderLife(){const el=$("#v-zivot");if(!el)return;const d=today(),as=areaList();
  let H=`<div class="lf"><div class="lf-head"><span class="eyebrow">Život</span><h2>Všetko, čo nie je<br><em class="s">práca.</em></h2><p class="muted">Oblasti tvojho života, v každej veci na vybavenie a rutiny. Rutina s časom sa sama ukáže v dni, rutina bez času počká v zásobníku, kým si ju zaradíš.</p></div><div class="lf-grid">`;
  for(const a of as){const ts=tasks().filter(t=>t.area===a.id&&!t.done).sort(byOrd),rs=[...S.routines.values()].filter(r=>r.area===a.id).sort((x,y)=>String(x.title).localeCompare(String(y.title),"sk"));
    H+=`<div class="lf-card hue" style="--h:${+(a.hue??250)}"><div class="lf-top"><button class="lf-ttl" data-a="arEdit" data-id="${esc(a.id)}">${esc(a.title)}</button><span class="mono muted">${ts.length||""}</span></div>
      ${a.note?`<p class="lf-note">${esc(a.note)}</p>`:""}
      <ul class="lf-tasks">${ts.map(t=>`<li>${chk(t)}<button class="ttl" data-a="tEdit" data-id="${esc(t.id)}">${esc(t.title)}</button>${t.day===d?`<span class="tag">dnes</span>`:`<button class="btn small" data-a="lfToday" data-id="${esc(t.id)}">+ Dnes</button>`}</li>`).join("")}</ul>
      <div class="line-in">${IC.plus}<input type="text" id="lfAdd-${esc(a.id)}" data-keep data-lf="${esc(a.id)}" placeholder="Pridať vec na vybavenie…" aria-label="Pridať vec do oblasti ${esc(a.title)}"></div>
      <div class="lf-rout">${rs.map(r=>`<button class="rt ${r.off?"off":""}" data-a="rtEdit" data-id="${esc(r.id)}">${esc(r.title)}<span>${esc(rtWhen(r))}${r.off?" · vypnutá":""}</span></button>`).join("")}<button class="btn link" data-a="rtNew" data-id="${esc(a.id)}">+ rutina</button></div></div>`}
  H+=`<button class="lf-card lf-new" data-a="arNew">+ Nová oblasť</button></div></div>`;
  keep(el,H)}
function renderAll(){const el=$("#v-vsetko");if(!el)return;const wn=id=>(S.waiting||[]).filter(r=>r.biz===id).length;
  let H=`<div class="lf"><div class="lf-head"><span class="eyebrow">Všetko</span><h2>Čo všetko<br><em class="s">držíš.</em></h2></div><div class="sec-h"><span class="eyebrow">Práca</span></div><ul class="all-list">`;
  for(const b of bizSorted()){const n=wn(b.id);H+=`<li class="hue" style="--h:${hueOf(b)}"><button class="all-t" data-a="open" data-id="${esc(b.id)}">${esc(b.title)}</button>${modeTag(b.mode)}<span class="grow all-n">${esc(b.next||"")}</span>${n?`<span class="tag">čaká ${n}</span>`:""}${dashBtn(b,"small")}</li>`}
  H+=`</ul><div class="sec-h" style="margin-top:36px"><span class="eyebrow grow">Život</span><a class="btn small" href="#zivot">Otvoriť Život</a></div><ul class="all-list">`;
  for(const a of areaList()){const n=tasks().filter(t=>t.area===a.id&&!t.done).length;H+=`<li class="hue" style="--h:${+(a.hue??250)}"><a class="all-t" href="#zivot">${esc(a.title)}</a><span class="grow all-n">${esc(a.note||"")}</span>${n?`<span class="tag">${n} ${plural(n,"vec","veci","vecí")}</span>`:""}</li>`}
  H+=`</ul><div class="sec-h" style="margin-top:36px"><span class="eyebrow">Ďalšie pohľady</span></div><div class="row">${[["tyzden","Týždeň"],["ulohy","Všetky úlohy"],["projekty","Projekty"],["biznisy","Businessy ako karty"],["dnes","Mozog"],["spytaj","Spýtaj sa"]].map(([k,l])=>`<a class="btn" href="#${k}">${l}</a>`).join("")}</div></div>`;
  keep(el,H)}
function areaSheet(id){const a=id?S.areas.get(id):null;S.sheet={k:"area",id:id||null,d:{title:a?a.title:"",note:a?a.note||"":"",hue:a?(a.hue??250):HUES[S.areas.size%HUES.length]}};areaSheetDraw()}
function arRead(){const T=S.sheet;if(!T||T.k!=="area")return;const ti=$("#arTitle"),no=$("#arNote");if(ti)T.d.title=ti.value.trim().slice(0,60);if(no)T.d.note=no.value.trim().slice(0,300)}
function areaSheetDraw(){const T=S.sheet,x=T.d;
  openSheet(`<span class="eyebrow">${T.id?"Oblasť života":"Nová oblasť"}</span>
    <input class="inp" id="arTitle" type="text" style="font-size:18px;font-weight:600;flex:none" value="${esc(x.title)}" placeholder="Napr. Zdravie" aria-label="Názov oblasti">
    <div class="field"><label for="arNote">Poznámka</label><input class="inp" id="arNote" type="text" value="${esc(x.note)}" placeholder="Čo sem patrí"></div>
    <div class="field"><label>Farba</label><div class="sw-row">${HUES.map(h=>`<button type="button" style="--h:${h}" data-a="arHue" data-id="${h}" aria-pressed="${+x.hue===h}" aria-label="Farba ${h}"></button>`).join("")}</div></div>
    <div class="row end">${T.id?`<button class="btn small ghost danger" data-a="arDel">Zmazať oblasť</button><span class="grow"></span>`:""}<button class="btn primary" data-a="arSave">${T.id?"Hotovo":"Pridať oblasť"}</button></div>`)}
async function arSave(){const T=S.sheet;if(!T||T.k!=="area")return;arRead();const x=T.d;if(!x.title)return;
  if(T.id)await saveDoc("areas",S.areas,T.id,{title:x.title,note:x.note,hue:+x.hue});
  else await saveDoc("areas",S.areas,slug(x.title)+"-"+Date.now().toString(36).slice(-3),{title:x.title,note:x.note,hue:+x.hue,order:S.areas.size+1,created:now()},true)}
function routSheet(id,area){const r=id?S.routines.get(id):null;
  S.sheet={k:"rout",id:id||null,d:{title:r?r.title:"",area:r?r.area||null:area||null,days:r?(r.days||[]).slice():[1,2,3,4,5,6,7],start:r&&typeof r.start==="number"?r.start:null,dur:r?+r.dur||30:30,kind:r?r.kind||"life":"life",off:!!(r&&r.off)}};routSheetDraw()}
function rtRead(){const T=S.sheet;if(!T||T.k!=="rout")return;const ti=$("#rtTitle"),st=$("#rtStart"),ar=$("#rtArea");if(ti)T.d.title=ti.value.trim().slice(0,100);if(st)T.d.start=toMin(st.value);if(ar)T.d.area=ar.value||null}
function routSheetDraw(){const T=S.sheet,x=T.d;const durs=DUR.includes(x.dur)?DUR:[...DUR,x.dur].sort((a,c)=>a-c);
  openSheet(`<span class="eyebrow">${T.id?"Rutina":"Nová rutina"}</span>
    <input class="inp" id="rtTitle" type="text" style="font-size:18px;font-weight:600;flex:none" value="${esc(x.title)}" placeholder="Napr. Tréning" aria-label="Názov rutiny">
    <div class="field"><label>V ktoré dni</label><div class="row">${WD.map((l,i)=>`<button class="chip" type="button" data-a="rtDay" data-id="${i+1}" aria-pressed="${x.days.includes(i+1)}">${l}</button>`).join("")}</div></div>
    <div class="fields"><div class="field"><label for="rtStart">Čas (prázdne = kedykoľvek)</label><input class="inp" id="rtStart" type="time" step="300" value="${x.start!=null?hm(x.start):""}"></div>
      <div class="field"><label for="rtArea">Oblasť</label><select id="rtArea">${areaList().map(a=>`<option value="${esc(a.id)}" ${x.area===a.id?"selected":""}>${esc(a.title)}</option>`).join("")}</select></div></div>
    <div class="field"><label>Ako dlho</label><div class="row">${durs.map(m=>`<button class="chip" type="button" data-a="rtDur" data-id="${m}" aria-pressed="${x.dur===m}">${durT(m)}</button>`).join("")}</div></div>
    <div class="field"><label>Druh</label><div class="row">${Object.entries(KINDS).map(([k,l])=>`<button class="chip" type="button" data-a="rtKind" data-id="${k}" aria-pressed="${x.kind===k}">${l}</button>`).join("")}${T.id?`<button class="chip" type="button" data-a="rtOff" aria-pressed="${x.off}">Vypnutá</button>`:""}</div></div>
    <div class="row end">${T.id?`<button class="btn small ghost danger" data-a="rtDel">Zmazať rutinu</button><span class="grow"></span>`:""}<button class="btn primary" data-a="rtSave">${T.id?"Hotovo":"Pridať rutinu"}</button></div>`)}
async function rtSave(){const T=S.sheet;if(!T||T.k!=="rout")return;rtRead();const x=T.d;if(!x.title)return;
  const data={title:x.title,area:x.area,days:x.days.slice().sort(),start:x.start,dur:x.dur,kind:x.kind,off:x.off};
  if(T.id)await saveDoc("routines",S.routines,T.id,data);else await saveDoc("routines",S.routines,rid("r"),{...data,created:now()},true)}
function plSetSheet(){const P=pl();S.sheet={k:"plset"};
  openSheet(`<span class="eyebrow">Rámec dňa</span><p class="muted">Kedy sa ti deň začína a končí. Deň sa skladá metódou 3-3-3: tri hodiny na jednu veľkú vec, tri krátke veci, tri veci na údržbu.</p>
    <div class="fields"><div class="field"><label for="psStart">Začiatok dňa</label><input class="inp" id="psStart" type="time" step="900" value="${hm(P.start)}"></div>
      <div class="field"><label for="psEnd">Koniec dňa</label><input class="inp" id="psEnd" type="time" step="900" value="${hm(P.end)}"></div>
      <div class="field"><label for="psGap">Medzera medzi blokmi</label><select id="psGap">${[0,5,10,15,20].map(m=>`<option value="${m}" ${P.gap===m?"selected":""}>${m} min</option>`).join("")}</select></div></div>
    <p class="empty-hint">Rutiny (tréning, jedlo, ranný štart) si nastavíš v Živote. Tie s časom sa do dňa vkladajú samy.</p>
    <div class="row end"><button class="btn primary" data-a="psSave">Hotovo</button></div>`)}
async function psSave(){if(!needDb())return;const s=toMin($("#psStart")?.value),e=toMin($("#psEnd")?.value);const p={...pl()};if(s!=null)p.start=s;if(e!=null&&e>p.start+60)p.end=e;p.gap=+$("#psGap").value||0;
  const had=S.plannerX;S.planner={...(S.planner||{}),...p};softRender();try{const d=S.db.doc("meta/planner");if(had)await d.update(p);else await d.set(p)}catch(x){toast("Rámec sa nepodarilo uložiť.")}}
async function sheetAutoSave(){const k=S.sheet&&S.sheet.k;if(k==="task")taskSheetSave();else if(k==="block"&&S.sheet.id)await bsSave();else if(k==="area"&&S.sheet.id)await arSave();else if(k==="rout"&&S.sheet.id)await rtSave()}

/* dragging a block up and down the day (mouse anywhere on it, finger on the grip) */
let PD=null,PD_AT=0;
document.addEventListener("pointerdown",e=>{const el=e.target.closest&&e.target.closest("[data-pb]");if(!el||e.button>0||e.target.closest("button"))return;
  if(e.pointerType==="touch"&&!e.target.closest(".pb-grip"))return;const b=S.blocks.get(el.dataset.pb);if(!b)return;
  PD={id:b.id,el,y:e.clientY,s:b.start,ns:b.start,on:false,pid:e.pointerId}});
document.addEventListener("pointermove",e=>{if(!PD||e.pointerId!==PD.pid)return;const dy=e.clientY-PD.y;
  if(!PD.on){if(Math.abs(dy)<6)return;PD.on=true;PD.el.classList.add("drag");try{PD.el.setPointerCapture(PD.pid)}catch(x){}}
  e.preventDefault();PD.ns=Math.max(0,Math.min(1425,Math.round((PD.s+dy/PXM)/15)*15));PD.el.style.transform=`translateY(${((PD.ns-PD.s)*PXM).toFixed(1)}px)`;
  const m=PD.el.querySelector(".pb-m"),b=S.blocks.get(PD.id);if(m&&b)m.textContent=hm(PD.ns)+"–"+hm(PD.ns+b.dur)});
const pdEnd=e=>{if(!PD||e.pointerId!==PD.pid)return;const p=PD;PD=null;if(!p.on)return;p.el.classList.remove("drag");p.el.style.transform="";PD_AT=Date.now();
  if(p.ns!==p.s)patchBlock(p.id,{start:p.ns});else softRender()};
document.addEventListener("pointerup",pdEnd);document.addEventListener("pointercancel",pdEnd);
setInterval(()=>{if(S.loaded&&!PD&&!document.hidden&&S.view==="den"&&$("#sheet").hidden)softRender()},60000);

