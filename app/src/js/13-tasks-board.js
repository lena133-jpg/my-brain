/* ---------- tasks: one board, drag between columns ---------- */
const TCOLS=[["backlog","Zásobník","niekedy"],["week","Tento týždeň","priority"],["today","Dnes","najviac tri hlavné"],["done","Hotovo","7 dní"]];
function renderTasks(){
  const d=today(),w=thisWeek(),f=S.tf||"all";
  const all=tasks().filter(t=>f==="all"?!taskFrozen(t):f==="none"?!taskBiz(t):taskBiz(t)?.id===f);
  const cols={backlog:all.filter(t=>!t.done&&t.day!==d&&t.week!==w).sort(byOrd),week:all.filter(t=>!t.done&&t.week===w&&t.day!==d).sort(byOrd),
    today:all.filter(t=>!t.done&&t.day===d).sort((a,b)=>((a.slot==="must"?0:1)-(b.slot==="must"?0:1))||byOrd(a,b)),
    done:all.filter(t=>t.done&&t.doneAt&&Date.now()-Date.parse(t.doneAt)<7*864e5).sort((a,b)=>String(b.doneAt).localeCompare(String(a.doneAt))).slice(0,14)};
  const bs=bizSorted();
  let h=`<div class="head"><div><span class="eyebrow">Úlohy</span><h2>Všetko na <em class="s">jednej ploche</em></h2><p>Pretiahni úlohu medzi stĺpcami. Klik na názov otvorí úpravu.</p></div>
    <div class="line-in" style="flex:1 1 320px;max-width:460px">${IC.plus}<input type="text" id="addTask" data-keep data-add="task" placeholder="Nová úloha do zásobníka…" aria-label="Nová úloha"><select id="addTaskBiz" data-keep aria-label="Business">${bizOptions(f!=="all"&&f!=="none"?f:"")}</select></div></div>
    <div class="toolbar reveal" role="group" aria-label="Filter podľa businessu"><button class="chip" data-a="tf" data-id="all" aria-pressed="${f==="all"}">Všetko</button>${bs.map(b=>`<button class="chip hue" style="--h:${hueOf(b)}" data-a="tf" data-id="${esc(b.id)}" aria-pressed="${f===b.id}"><span class="sw"></span>${esc(b.title)}</button>`).join("")}<button class="chip" data-a="tf" data-id="none" aria-pressed="${f==="none"}">Bez businessu</button></div><div class="tboard reveal">`;
  for(const [k,l,s] of TCOLS){const ts=cols[k];
    h+=`<div class="tcol ${k==="today"?"hot ink":""}" data-dropzone="tcol:${k}"><div class="col-head"><span class="nm" style="--c:var(--ink)">${l}<span class="muted" style="font-weight:400;letter-spacing:0;text-transform:none">${s}</span></span><span class="n">${ts.length}</span></div>${ts.map(t=>{const b=taskBiz(t);
      return `<div class="tcard hue ${t.done?"done":""}" style="--h:${hueOf(taskItem(t))}" draggable="true" data-drag="task" data-id="${esc(t.id)}">${chk(t)}<div class="body"><button class="ttl" data-a="tEdit" data-id="${esc(t.id)}">${esc(t.title)}</button><div class="tmeta" style="display:flex;gap:8px;flex-wrap:wrap;font-size:12px">${b?`<span class="bizchip hue" style="--h:${hueOf(b)}">${esc(b.title)}</span>`:""}${k==="today"&&t.slot==="must"?`<span class="tag">hlavná</span>`:""}</div></div></div>`}).join("")||`<p class="empty-hint">${k==="done"?"Prvá hotová úloha pristane tu.":"Pretiahni sem úlohu."}</p>`}</div>`}
  keep($("#v-ulohy"),h+`</div>`);
}
