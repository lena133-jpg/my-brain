/* ---------- projects: status board ---------- */
let projSig="";
function renderProjects(){
  const sub=S.sub==="mapa"?"mapa":"board";const el=$("#v-projekty");
  if(sub==="mapa"){const sig="m"+G.sel+JSON.stringify(items().map(i=>[i.id,i.title,i.status,i.mode,i.parent,i.type]))+tasks().filter(t=>!t.done).map(t=>t.id+t.title+t.item).join();if(sig===projSig&&el.querySelector(".graph"))return;projSig=sig}else projSig="";
  const n=items().filter(i=>i.status!=="archived").length;
  const head=`<div class="head"><div><span class="eyebrow">Projekty · ${n} ${plural(n,"položka","položky","položiek")}</span><h2>${sub==="mapa"?`Mapa tvojej <em class="s">hlavy</em>`:`Od iskry <em class="s">po spustenie</em>`}</h2><p>${sub==="mapa"?"Businessy, ich projekty a otvorené úlohy. Klikni na uzol a uvidíš, čo s čím súvisí.":"Pretiahni kartu do iného stĺpca a zmeníš jej stav."}</p></div>
    <div class="row" role="group" aria-label="Zobrazenie">${[["board","Board"],["mapa","Mapa"]].map(([k,l])=>`<button class="chip" data-a="sub" data-id="${k}" aria-pressed="${sub===k}">${l}</button>`).join("")}</div></div>`;
  const keepView=el.dataset.sub===sub;el.dataset.sub=sub;
  if(sub==="mapa"){el.innerHTML=head+`<div class="pview" ${keepView?'style="animation:none"':""}>${graphHtml()}</div>`;graphAfter()}
  else el.innerHTML=head+`<div class="pview" ${keepView?'style="animation:none"':""}>${boardHtml()}</div>`;
}
function boardHtml(){
  const f=S.filter;const bs=bizSorted();
  const vis=items().filter(i=>(f.frozen||modeOf(i)!=="frozen")&&(f.biz==="all"||bizOf(i)?.id===f.biz||(f.biz==="none"&&!bizOf(i))));
  let h=`<div class="toolbar" role="group" aria-label="Filtre"><button class="chip" data-a="fbiz" data-id="all" aria-pressed="${f.biz==="all"}">Všetko</button>
    ${bs.filter(b=>f.frozen||b.mode!=="frozen").map(b=>`<button class="chip hue" style="--h:${hueOf(b)}" data-a="fbiz" data-id="${esc(b.id)}" aria-pressed="${f.biz===b.id}"><span class="sw"></span>${esc(b.title)}</button>`).join("")}
    <button class="chip" data-a="fbiz" data-id="none" aria-pressed="${f.biz==="none"}">Mimo businessov</button><span class="sep"></span><button class="chip" data-a="ffrozen" aria-pressed="${f.frozen}">Aj zmrazené</button></div><div class="board">`;
  for(const s of STATUSES){const col=vis.filter(i=>(i.status||"spark")===s.k).sort((a,b)=>((a.type==="business"?0:1)-(b.type==="business"?0:1))||sortSt(a,b));
    h+=`<div class="col" data-st="${s.k}" data-dropzone="status:${s.k}"><div class="col-head"><span class="nm">${s.l}</span><span class="n">${col.length}</span></div>${col.map(i=>{const b=bizOf(i);const nx=openTasksFor(i.id)[0];const isB=i.type==="business";
      return `<button class="card hue k-${esc(i.type)}" style="--h:${hueOf(i)}" draggable="true" data-drag="item" data-id="${esc(i.id)}" data-a="open" data-hc="${esc(i.id)}"><span class="ct">${isB?`<span class="orb sm"></span>`:""}${esc(i.title)}</span><span class="cm">${isB?modeTag(i.mode):`<span>${esc(TYPES[i.type]||"")}</span>`}${b&&b.id!==i.id?`<span class="bizchip hue" style="--h:${hueOf(b)}">${esc(b.title)}</span>`:""}</span>${nx?`<span class="cn">Ďalej: ${esc(nx.title)}</span>`:""}</button>`}).join("")||`<span class="empty-hint">—</span>`}</div>`}
  return h+`</div>`;
}

