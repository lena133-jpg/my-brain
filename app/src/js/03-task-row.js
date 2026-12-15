/* ---------- task row ---------- */
const CHECK=`<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.4 5.8 10 11 4.2"/></svg>`;
function ord(t){return typeof t.order==="number"?t.order:(Date.parse(t.created)||0)}
const byOrd=(a,b)=>ord(a)-ord(b);
function chk(t){return `<button class="chk" data-a="tDone" data-id="${esc(t.id)}" aria-label="${t.done?"Označiť ako nehotové":"Hotovo"}: ${esc(t.title)}" aria-pressed="${!!t.done}">${CHECK}</button>`}
function taskRow(t,acts){
  const it=taskItem(t),b=taskBiz(t);
  const meta=[];if(b)meta.push(`<span class="bizchip hue" style="--h:${hueOf(b)}">${esc(b.title)}</span>`);
  if(it&&it.type!=="business")meta.push(`<span>${esc(it.title)}</span>`);
  if(t.week===thisWeek()&&acts!=="week")meta.push(`<span class="tag">priorita týždňa</span>`);
  const A={
    add:`<button class="btn small" data-a="tToday" data-id="${esc(t.id)}">+ Dnes</button>`,
    week:t.day===today()?`<span class="tag">dnes</span>`:`<button class="btn small" data-a="tToday" data-id="${esc(t.id)}">+ Dnes</button>`,
    left:`<button class="btn small" data-a="tToday" data-id="${esc(t.id)}">Dnes</button><button class="btn small ghost" data-a="tDrop" data-id="${esc(t.id)}">Pustiť</button>`,
    oldweek:`<button class="btn small" data-a="tWeek" data-id="${esc(t.id)}">Nechať</button><button class="btn small ghost" data-a="tUnweek" data-id="${esc(t.id)}">Pustiť</button>`,
    back:`<button class="btn small" data-a="tWeek" data-id="${esc(t.id)}">Tento týždeň</button>`,
    none:""}[acts||"none"]||"";
  return `<li class="task hue ${t.done?"done":""}" style="--h:${hueOf(it)}" draggable="true" data-drag="task" data-id="${esc(t.id)}">${chk(t)}
    <div class="body"><button class="ttl" data-a="tEdit" data-id="${esc(t.id)}">${esc(t.title)}</button>${meta.length?`<div class="tmeta">${meta.join("")}</div>`:""}</div>
    ${t.done||!A?"":`<div class="acts">${A}</div>`}</li>`;
}

