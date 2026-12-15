/* ---------- businesses: three zones you can drag between ---------- */
function bcard(b){const hl=health(b),wp=weekProg(b);const ot=tasksOfBiz(b.id).filter(t=>!t.done).sort(byOrd);const nx=ot.find(t=>t.day===today())||ot.find(t=>t.week===thisWeek())||ot[0];const kids=kidsOf(b.id).filter(k=>k.type!=="idea").length;
  return `<button class="bcard hue ${b.mode||""}" style="--h:${hueOf(b)}" draggable="true" data-drag="biz" data-id="${esc(b.id)}" data-a="open" data-hc="${esc(b.id)}"><span class="top"><span class="orb"></span><b>${esc(b.title)}</b>${pill(b.status)}</span>
    <span class="nx">${nx?"Ďalej: "+esc(nx.title):esc(b.summary||"Bez otvorených úloh")}</span>
    ${wp.n?`<span class="bar"><i style="width:${Math.round(100*wp.d/wp.n)}%"></i></span>`:""}
    <span class="row" style="font-size:12px"><span class="health ${hl.k}">${esc(hl.l)}</span><span class="grow"></span><span class="muted">${kids} ${plural(kids,"projekt","projekty","projektov")} · ${ot.length} ${plural(ot.length,"úloha","úlohy","úloh")}</span></span></button>`}
function renderBiz(){
  const bs=bizSorted();const g=m=>bs.filter(b=>(b.mode||null)===m);const none=g(null),f=g("focus");
  const zone=(m,title,sub,list,cls)=>`<div class="zone ${cls||""}" data-dropzone="mode:${m}"><h3>${title}<span>${list.length}${m==="focus"?" z "+MAX_FOCUS:""}</span></h3><p>${sub}</p><div class="stack">${list.map(bcard).join("")||`<p class="empty-hint" style="padding:14px 0;border-top:1px solid var(--line)">Pretiahni sem business.</p>`}</div></div>`;
  let h=`<div class="head"><div><span class="eyebrow">Businessy</span><h2>Čo beží, čo čaká<br>a čo <em class="s">spí</em></h2><p>Pretiahni business medzi zónami a zmeníš, koľko pozornosti dostane.</p></div>
    <div class="row"><button class="btn" data-a="triage">Pretriediť sprievodcom</button><button class="btn primary" data-a="newBiz">+ Business</button></div></div>`;
  if(none.length)h+=`<div class="unz reveal"><div class="sec-h"><span class="eyebrow">Nezaradené · ${none.length}</span><span class="muted" style="font-size:12.5px">Kým nemajú režim, ťahajú pozornosť všetky naraz. Pretiahni ich do zóny.</span></div><div class="grid">${none.map(bcard).join("")}</div></div>`;
  h+=`<div class="zones reveal">${zone("focus","Fokus","Sem ide tvoja energia. Najviac dva.",f,"ink")}${zone("maintain","Udržiavam","Beží v minimálnom režime.",g("maintain"))}${zone("frozen","Zmrazené","Vedome odložené, nie zlyhania.",g("frozen"))}</div>`;
  $("#v-biznisy").innerHTML=h;
}

