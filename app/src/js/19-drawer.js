/* ---------- drawer ---------- */
/* ---------- detail: one next step first, everything else folded away ---------- */
const MODE_SAY={focus:"Sem teraz ide moja energia.",maintain:"Beží to samo. Nič nové nezačínam.",frozen:"Vedome to spí. Vrátim sa k tomu neskôr."};
function openDrawer(id){
  const it=S.items.get(id);if(!it)return;const d=$("#drawer");const same=S.openId===id&&!d.hidden;const wasOpen=same&&$("#dMore")?.open,wasAll=same&&$("#dAll")?.open;S.openId=id;
  const isA=it.type==="business",b=bizOf(it),td=today(),w=thisWeek();
  const all=(isA?tasksOfBiz(id):tasks().filter(t=>t.item===id||taskItem(t)?.parent===id));
  const open=all.filter(t=>!t.done).sort((x,y)=>((x.day===td?0:1)-(y.day===td?0:1))||((x.week===w?0:1)-(y.week===w?0:1))||byOrd(x,y));
  const done=all.filter(t=>t.done).sort((x,y)=>String(y.doneAt).localeCompare(String(x.doneAt)));
  const next=open[0],rest=open.slice(1),kids=kidsOf(id);
  const parents=items().filter(i=>i.id!==id&&i.type!=="idea"&&i.parent!==id).sort((x,y)=>(x.type!=="business")-(y.type!=="business")||String(x.title).localeCompare(String(y.title),"sk"));
  // one human sentence about where this stands
  const nToday=open.filter(t=>t.day===td).length;let say;
  if(isA&&it.mode==="frozen")say=`Toto teraz spí${it.wake?" do "+fmtDate(it.wake):""}. Nemusíš na to myslieť.`;
  else if(!open.length)say=done.length?"Všetko je hotové. Môžeš to nechať tak, alebo pridať ďalší krok.":"Zatiaľ tu nie je žiadny krok. Stačí napísať jeden.";
  else say=`${open.length} ${plural(open.length,"otvorený krok","otvorené kroky","otvorených krokov")}${nToday?`, z toho ${nToday} dnes`:""}. Stačí sa pozrieť na ten prvý.`;
  const nextIt=next&&taskItem(next);
  d.innerHTML=`<div class="dr-head"><span class="crumb">${b&&b.id!==id?esc(b.title)+" / ":""}${it.life?"Oblasť života":esc(TYPES[it.type]||"")}</span><button class="btn small ghost" data-a="closeDrawer" type="button" aria-label="Zavrieť">Zavrieť</button></div>
  <div class="dr-body hue" style="--h:${hueOf(it)}">
    <div class="d-hero"><span class="orb lg"></span><div class="grow"><textarea class="dr-title" id="dTitle" rows="1" aria-label="Názov">${esc(it.title)}</textarea><p class="d-say">${esc(say)}</p></div></div>
    <section class="d-now ink"><span class="eyebrow">${next?"Čo teraz":"Najbližší malý krok"}</span>
      ${next?`<button class="d-next" data-a="tEdit" data-id="${esc(next.id)}">${esc(next.title)}</button>${nextIt&&nextIt.id!==id?`<span class="d-in">${esc(nextIt.title)}</span>`:""}
        <div class="row" style="margin-top:16px"><button class="btn primary big" data-a="tDone" data-id="${esc(next.id)}">${CHECK}Hotovo</button><button class="btn big" data-a="zen" data-id="${esc(next.id)}">Začať 15 minút</button></div>
        <div class="row" style="margin-top:10px">${next.day!==td?`<button class="btn link" data-a="tToday" data-id="${esc(next.id)}">Dať na dnes</button>`:`<span class="tag">je na dnes</span>`}${S.sample?`<button class="btn link" data-a="stuck" data-id="${esc(next.id)}">Zasekla som sa</button>`:""}</div>`
      :`<p class="d-q">Čo je tá najmenšia vec, ktorou sa to pohne?</p>`}
      <div class="line-in" style="margin-top:${next?18:6}px">${IC.plus}<input type="text" id="dTaskIn" data-add="item" data-item="${esc(id)}" placeholder="${next?"Pridať ďalší krok…":"Napíš jeden krok a stlač Enter"}" aria-label="Nový krok"></div>
    </section>
    ${rest.length?`<section><span class="eyebrow">Potom</span><ul class="tasks" style="margin-top:4px">${rest.slice(0,4).map(t=>taskRow(t,"add")).join("")}</ul>
      ${rest.length>4?`<details id="dAll" ${wasAll?"open":""}><summary>Ešte ${rest.length-4} ${plural(rest.length-4,"krok","kroky","krokov")}</summary><ul class="tasks">${rest.slice(4,40).map(t=>taskRow(t,"add")).join("")}</ul></details>`:""}</section>`:""}
    ${kids.length||isA?`<section><span class="eyebrow">${isA?"Z čoho sa to skladá":"Pod tým"}</span><div class="d-kids">${kids.map(k=>{const n=tasks().filter(t=>t.item===k.id&&!t.done).length;return `<button data-a="open" data-id="${esc(k.id)}">${dot(k.status)}<b>${esc(k.title)}</b><span>${n?n+" "+plural(n,"krok","kroky","krokov"):esc(TYPES[k.type])}</span></button>`}).join("")}<button class="add" data-a="newChild" data-id="${esc(id)}" type="button">${IC.plus}Projekt</button></div></section>`:""}
    ${isA?`<section><span class="eyebrow">Koľko pozornosti tomu teraz dávaš</span><div class="seg" role="group" aria-label="Režim" style="margin-top:8px">${Object.entries(MODES).map(([k,m])=>`<button data-a="dMode" data-id="${k}" aria-pressed="${it.mode===k}">${m.l}</button>`).join("")}</div>
      <p class="d-say" style="margin-top:8px">${it.mode?MODE_SAY[it.mode]:"Zatiaľ nezaradené. Vyber jedno a hlava bude vedieť, na čom je."}</p>
      ${it.mode==="frozen"?`<div class="field" style="margin-top:10px;max-width:220px"><label for="dWake">Vrátim sa k tomu</label><input type="date" id="dWake" value="${esc(it.wake||"")}"></div>`:""}</section>`:""}
    <section><span class="eyebrow">Poznámky pre seba</span><textarea id="dNotes" class="d-notes" placeholder="Čokoľvek, čo nechceš nosiť v hlave.">${esc(it.notes||"")}</textarea></section>
    <details class="fold" id="dMore" ${wasOpen?"open":""}><summary>Podrobnosti a nastavenia</summary><div class="d-more">
      <div class="fields">
        <div class="field full"><label for="dSummary">O čom to je</label><textarea id="dSummary" placeholder="Jedna-dve vety">${esc(it.summary||"")}</textarea></div>
        <div class="field"><label for="dStatus">Stav</label><select id="dStatus">${STATUSES.map(s=>`<option value="${s.k}" ${it.status===s.k?"selected":""}>${s.l} – ${s.d}</option>`).join("")}</select></div>
        ${it.life?"":`<div class="field"><label for="dType">Typ</label><select id="dType">${Object.entries(TYPES).map(([k,l])=>`<option value="${k}" ${it.type===k?"selected":""}>${l}</option>`).join("")}</select></div>`}
        ${isA?"":`<div class="field full"><label for="dParent">Patrí k</label><select id="dParent"><option value="">— nič —</option>${parents.map(p=>`<option value="${esc(p.id)}" ${it.parent===p.id?"selected":""}>${esc(p.title)}</option>`).join("")}</select></div>`}
        <div class="field full"><label for="dLinks">Odkazy (jeden na riadok: názov | url)</label><textarea id="dLinks" placeholder="Web | https://…">${esc((it.links||[]).map(l=>(l.label?l.label+" | ":"")+l.url).join("\n"))}</textarea></div>
      </div>
      ${(it.links||[]).length?`<div class="links">${it.links.filter(l=>/^https?:\/\//.test(l.url)).map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener"><span>↗</span><span>${esc(l.label||l.url)}</span></a>`).join("")}</div>`:""}
      ${done.length?`<div><div class="lbl2" style="margin-bottom:6px">Hotové (${done.length})</div><ul class="tasks">${done.slice(0,8).map(t=>taskRow(t,"none")).join("")}</ul></div>`:""}
      <div><div class="lbl2" style="margin-bottom:8px">História</div><ul class="log">${(it.log||[]).slice(0,12).map(l=>`<li><time>${esc(fmtDate(l.at))}</time>${esc(l.text)}</li>`).join("")}</ul></div>
      <div id="dDelWrap"><button class="btn small ghost danger" data-a="dDel" type="button">Zmazať</button></div>
    </div></details>
  </div>`;
  d.hidden=false;$("#scrim").hidden=false;
  const ta=$("#dTitle");const fit=()=>{ta.style.height="auto";ta.style.height=ta.scrollHeight+"px"};fit();ta.addEventListener("input",fit);
  const bind=(sel,fn,ev="input")=>{const el=$(sel);if(el)el.addEventListener(ev,e=>fn(e.target.value))};
  bind("#dTitle",v=>patch(id,{title:v.replace(/\n/g," ").trim()||"Bez názvu"}));
  bind("#dType",v=>{patch(id,{type:v},{log:"Typ: "+TYPES[v]});openDrawer(id)},"change");
  bind("#dStatus",v=>{const o=S.items.get(id).status;patch(id,{status:v},{log:`Stav: ${ST[o]?.l||o} → ${ST[v].l}`})},"change");
  bind("#dParent",v=>{patch(id,{parent:v||null},{log:v?"Priradené k: "+S.items.get(v)?.title:"Odpojené"});openDrawer(id)},"change");
  bind("#dWake",v=>patch(id,{wake:v||null}),"change");
  bind("#dSummary",v=>patch(id,{summary:v}));bind("#dNotes",v=>patch(id,{notes:v}));
  bind("#dLinks",v=>patch(id,{links:v.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const i=l.lastIndexOf("|");return i>-1?{label:l.slice(0,i).trim(),url:l.slice(i+1).trim()}:{label:"",url:l}})}),"change");
}

