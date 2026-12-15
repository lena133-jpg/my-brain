/* ---------- week: a planning timeline, focus priorities, quiet maintenance ---------- */
function weekKeys(n){const out=[];for(let i=n-1;i>=0;i--){const x=new Date();x.setDate(x.getDate()-7*i);out.push(isoWeek(x))}return out}
function weekDays(){const d=new Date();const n=d.getDay()||7;const out=[];for(let i=1;i<=7;i++){const x=new Date(d);x.setDate(d.getDate()-n+i);out.push(x)}return out}
function ringSvg(d,n){const C=2*Math.PI*23;return `<span class="ring" role="img" aria-label="${d} z ${n} hotové"><svg viewBox="0 0 54 54"><circle class="bg" cx="27" cy="27" r="23"/><circle class="fg" cx="27" cy="27" r="23" stroke-dasharray="${(n?C*d/n:0).toFixed(1)} ${C.toFixed(1)}"/></svg><b>${d}/${n}</b></span>`}
function renderWeek(){
  const w=thisWeek(),d=today(),all=tasks(),fb=focusBiz();
  const old=all.filter(t=>!t.done&&t.week&&t.week<w&&!taskFrozen(t)).sort(byOrd);
  const doneW=all.filter(t=>t.done&&t.doneAt&&isoWeek(new Date(t.doneAt))===w);
  const other=all.filter(t=>t.week===w&&!fb.some(b=>taskBiz(t)?.id===b.id)).sort(byOrd);
  const back=all.filter(t=>!t.done&&!t.week&&!t.day&&!taskFrozen(t)).sort(byOrd);
  const planned=S.meta.lastReview&&isoWeek(new Date(S.meta.lastReview+"T12:00:00"))===w;
  const days=weekDays();const per=days.map(x=>{const k=ymd(x);const ts=all.filter(t=>(t.done&&t.doneAt?ymd(new Date(t.doneAt))===k:t.day===k)).sort((a,b)=>(b.done-a.done)||byOrd(a,b));return{x,k,ts}});
  const any=per.some(p=>p.ts.length);
  let h=`<div class="wk-head head" style="display:grid"><div class="wk-no" aria-hidden="true">${esc(w.split("-W")[1])}</div><div><span class="eyebrow">Týždeň ${esc(w.split("-W")[1])} · ${esc(weekRange())}</span><h2 style="font-family:var(--f-ui);margin-top:8px">Čo tento týždeň <em class="s" style="font-size:1.15em">naozaj</em> posunie veci</h2><p>Priority patria businessom vo fokuse. Pretiahni úlohu na deň a máš plán.</p></div>
    <div class="row">${doneW.length?`<span class="muted mono">${doneW.length} ${plural(doneW.length,"hotová","hotové","hotových")}</span>`:""}${planned?`<span class="pill" data-st="live">Naplánovaný</span>`:`<button class="btn primary" data-a="weekDone">Týždeň je naplánovaný</button>`}</div></div>`;
  h+=`<div class="timeline ink reveal ${any?"":"quiet"}">${per.map(p=>`<div class="day ${p.k===d?"td":p.k<d?"past":""}" data-dropzone="day:${p.k}"><div class="dh"><span class="dn">${esc(DAY(p.x))}${p.k===d?" · dnes":""}</span><span class="dd">${p.x.getDate()}</span></div>
      ${p.ts.slice(0,5).map(t=>`<button class="tk hue ${t.done?"done":""}" style="--h:${hueOf(taskItem(t))}" draggable="true" data-drag="task" data-id="${esc(t.id)}" data-a="tEdit" data-tip="${esc(taskBiz(t)?.title||"Bez businessu")}"><span>${esc(t.title)}</span></button>`).join("")}${p.ts.length>5?`<span class="none">+ ${p.ts.length-5} ďalších</span>`:""}${!p.ts.length&&any?`<span class="none">${p.k<d?"":"voľno"}</span>`:""}</div>`).join("")}
    ${any?"":`<div class="wk-empty"><span>Týždeň je zatiaľ čistý list. Napíš prvú prioritu nižšie a pretiahni ju na deň, keď ju chceš spraviť.</span></div>`}</div>`;
  if(old.length)h+=`<div class="reveal" style="margin-top:34px"><div class="sec-h"><span class="eyebrow">Z minulých týždňov · ${old.length}</span><span class="muted" style="font-size:12.5px">Je to stále priorita, alebo to môže ísť?</span></div><ul class="tasks">${old.map(t=>taskRow(t,"oldweek")).join("")}</ul></div>`;
  h+=`<div class="wk-body reveal"><div><span class="eyebrow">Fokus</span>`;
  if(!fb.length)h+=`<div class="fb" style="display:block"><h3>Nič vo fokuse</h3><p class="muted" style="margin:10px 0 14px;max-width:44ch">Bez fokusu je všetko rovnako dôležité. Vyber najviac dva businessy, ktorým dáš tento týždeň energiu.</p><button class="btn primary" data-a="triage">Vybrať fokus</button></div>`;
  for(const b of fb){const ts=all.filter(t=>t.week===w&&taskBiz(t)?.id===b.id).sort(byOrd);const openN=ts.filter(t=>!t.done).length;const hl=health(b);
    h+=`<div class="fb hue" style="--h:${hueOf(b)}"><div><h3><button data-a="open" data-id="${esc(b.id)}">${esc(b.title)}</button></h3><div class="row" style="margin-top:14px;gap:14px">${ringSvg(ts.filter(t=>t.done).length,ts.length)}<span class="health ${hl.k}">${esc(hl.l)}</span></div></div>
      <div>${ts.length?`<ul class="tasks pri">${ts.map(t=>taskRow(t,"week")).join("")}</ul>`:`<p class="empty-hint" style="padding:8px 0">Aká jedna vec by tento týždeň ${esc(b.title)} najviac posunula?</p>`}
      ${openN<MAX_WEEK?`<div class="line-in">${IC.plus}<input type="text" id="addW-${esc(b.id)}" data-keep data-add="week" data-item="${esc(b.id)}" placeholder="Priorita týždňa…" aria-label="Nová priorita pre ${esc(b.title)}"></div>`:`<p class="empty-hint" style="margin-top:10px">Tri priority stačia. Ďalšiu pridaj, až keď jednu dokončíš.</p>`}</div></div>`}
  h+=`</div><aside><span class="eyebrow">Údržba</span><div style="border-top:1px solid var(--line);margin-top:22px;padding-top:18px"><div class="side-h serif">Len to nevyhnutné</div><p class="empty-hint" style="margin-bottom:6px">Čo musí tento týždeň prebehnúť mimo fokusu.</p>
    ${other.length?`<ul class="tasks">${other.map(t=>taskRow(t,"week")).join("")}</ul>`:""}
    <div class="line-in">${IC.plus}<input type="text" id="addWo" data-keep data-add="week" placeholder="Nevyhnutná vec…" aria-label="Nová úloha mimo fokusu"><select id="addWoBiz" data-keep aria-label="Business">${bizOptions("")}</select></div></div></aside></div>`;
  // figures: only when there is something real to show
  const openBy=new Map();for(const t of all){if(t.done||taskFrozen(t))continue;const b=taskBiz(t);const k=b?b.id:"";openBy.set(k,(openBy.get(k)||0)+1)}
  const load=[...openBy].sort((a,b)=>b[1]-a[1]),ltot=load.reduce((a,x)=>a+x[1],0);
  const wks=weekKeys(6),wc=wks.map(k=>all.filter(t=>t.done&&t.doneAt&&isoWeek(new Date(t.doneAt))===k).length),wmx=Math.max(1,...wc),hasTrend=wc.some(x=>x>0);
  if(ltot||hasTrend){const pts=wc.map((v,i)=>[6+i*(248/5),62-52*v/wmx]);const diff=wc[5]-wc[4];
    h+=`<div class="figs reveal"><div><h3>Kde leží práca <span class="muted" style="font-weight:400">${ltot} ${plural(ltot,"otvorená úloha","otvorené úlohy","otvorených úloh")}</span></h3>
      ${ltot?`<div class="spread">${load.map(([id,c])=>{const b=S.items.get(id);return `<button class="hue" style="${b?`--h:${hueOf(b)};`:"--hc:var(--faint);"}flex:${c}" ${b?`data-a="open" data-id="${esc(id)}"`:""} data-tip="${esc(b?b.title:"Bez businessu")}: ${c}" aria-label="${esc(b?b.title:"Bez businessu")}: ${c} otvorených"></button>`}).join("")}</div>
        <div class="spread-l">${load.map(([id,c])=>{const b=S.items.get(id);return `<span class="bizchip hue" style="${b?`--h:${hueOf(b)}`:"--hc:var(--faint)"}"><b>${esc(b?b.title:"Bez businessu")}</b>${c}</span>`}).join("")}</div>`:`<p class="empty-hint">Žiadne otvorené úlohy.</p>`}</div>
      <div class="trend"><h3>Hotové za týždeň <span class="muted" style="font-weight:400">6 týždňov</span></h3><div class="row" style="align-items:baseline;gap:12px"><span class="big">${wc[5]}</span><span class="muted">${diff===0?"rovnako ako minulý týždeň":(diff>0?"o "+diff+" viac":"o "+(-diff)+" menej")+" ako minulý"}</span></div>
        <svg viewBox="0 0 260 70" role="img" aria-label="Hotové úlohy za posledných 6 týždňov: ${wc.join(", ")}"><path d="M${pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L")}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===5?5:3}" fill="${i===5?"var(--accent)":"var(--paper)"}" stroke="var(--ink)" stroke-width="1.5" data-tip="Týždeň ${esc(wks[i].split("-W")[1])}: ${wc[i]} hotových"/>`).join("")}</svg></div></div>`}
  if(back.length){const groups=new Map();for(const t of back){const k=taskBiz(t)?.title||"Bez businessu";(groups.get(k)||groups.set(k,[]).get(k)).push(t)}
    h+=`<details class="fold" id="foldBack"><summary>Zásobník úloh · ${back.length}</summary><div>${[...groups].map(([k,ts])=>`<div class="lbl2" style="margin-top:14px">${esc(k)}</div><ul class="tasks">${ts.map(t=>taskRow(t,"back")).join("")}</ul>`).join("")}</div></details>`}
  if(doneW.length)h+=`<details class="fold" id="foldDone"><summary>Hotové tento týždeň · ${doneW.length}</summary><div><ul class="tasks">${doneW.sort((a,b)=>String(b.doneAt).localeCompare(String(a.doneAt))).map(t=>taskRow(t,"none")).join("")}</ul></div></details>`;
  keep($("#v-tyzden"),h);
}

