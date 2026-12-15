/* ---------- home ---------- */
/* ---------- Čaká na teba + Dashboardy: read-only mirror of what waits in every HQ (collection "waiting", written by the brain-sync task); each business item carries dash / dashLabel / dashMobile ---------- */
const WAIT_TOP=6,WAIT_OK=/^(https:\/\/|http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/)/,WAIT_LOCAL=/^http:\/\//;
const ON_PHONE=!!(window.matchMedia&&window.matchMedia("(hover:none) and (pointer:coarse)").matches);
function waitRows(){const rk=r=>typeof r.rank==="number"?r.rank:3,u=r=>rk(r)<=1?0:1,f=r=>{const it=S.items.get(r.biz);return it&&it.mode==="focus"?0:1};
  return (S.waiting||[]).slice().sort((a,b)=>(u(a)-u(b))||(f(a)-f(b))||(rk(a)-rk(b))||String(a.due||"9999").localeCompare(String(b.due||"9999"))||String(a.id).localeCompare(String(b.id)))}
function waitDue(r){const d=today();if(!r.due)return r.rank===0?{t:"dnes",hot:true}:null;
  const k=String(r.due).slice(0,10),p=new Date(k+"T12:00:00");if(isNaN(p))return null;
  const s=p.toLocaleDateString("sk-SK",{day:"numeric",month:"numeric"});
  if(k<d)return{t:"po termíne · "+s,hot:true};if(k===d)return{t:"dnes",hot:true};
  return{t:Math.round((p-new Date(d+"T12:00:00"))/864e5)===1?"zajtra":"do "+s,hot:false}}
function waitMore(r){return (Array.isArray(r.more)?r.more:[]).filter(m=>m&&m.t)}
function waitRow(r,withBiz){const b=S.items.get(r.biz),du=waitDue(r),href=String(r.href||""),mo=waitMore(r),open=S.waitOpen===r.id;
  const ok=WAIT_OK.test(href)&&!(ON_PHONE&&WAIT_LOCAL.test(href));
  const inner=`<span class="w-top"><span class="w-ttl">${esc(r.title||"")}</span>${ok?`<span class="w-go" aria-hidden="true">↗</span>`:""}</span>${r.detail&&!open?`<span class="w-det">${esc(r.detail)}</span>`:""}<span class="w-sub">${withBiz&&b?`<span class="bizchip hue" style="--h:${hueOf(b)}">${esc(b.title)}</span>`:""}${r.kind?`<span class="tag">${esc(r.kind)}</span>`:""}${du?`<span class="w-due ${du.hot?"hot":""}">${esc(du.t)}</span>`:""}${r.minutes?`<span>${esc(String(r.minutes))} min</span>`:""}${r.where?`<span>${esc(r.where)}</span>`:""}</span>`;
  let h=`<li class="wli">${ok?`<a class="wrow" href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>`:`<div class="wrow"${mo.length||r.detail?` data-wmore="${esc(r.id)}" style="cursor:pointer"`:""}>${inner}</div>`}`;
  if(mo.length||r.detail||waitOpts(r).length)h+=`<button class="btn link w-tog" data-wmore="${esc(r.id)}" aria-expanded="${open}">${open?"Skryť detail":waitOpts(r).length&&!replyOf(r)?"Celý detail a odpoveď":"Celý detail"}</button>`;
  if(open)h+=`<div class="w-more">${r.detail?`<div class="ms"><span class="mt">${esc(r.detail)}</span></div>`:""}${mo.map((m,i)=>{const u=/^https:\/\//.test(String(m.u||""))?String(m.u):"";
    return u?`<div class="ms"><a href="${esc(u)}" target="_blank" rel="noopener">${esc(m.l||u)} ↗</a></div>`:`<div class="ms"><span class="ml">${esc(m.l||"")}${m.copy?`<button class="btn small" data-wcopy="${esc(r.id)}:${i}">Kopírovať</button>`:""}</span><span class="mt">${esc(m.t)}</span></div>`}).join("")}${WAIT_LOCAL.test(href)&&!waitOpts(r).length?`<div class="ms"><span class="ml">Kde to vybaviť</span><span class="mt">${esc(r.where||"V dashboarde")}, na Macu.</span></div>`:""}${waitAnswer(r)}</div>`;
  return h+waitReply(r)+`</li>`}
function waitOpts(r){return (Array.isArray(r.opts)?r.opts:[]).filter(o=>o&&o.k&&o.l)}
function replyOf(r){return (S.replies&&S.replies.get(r.id))||null}
function waitAnswer(r){const os=waitOpts(r),rp=replyOf(r);if(!os.length||(rp&&rp.status!=="failed"))return"";
  const pk=S.waitPick&&S.waitPick.id===r.id?os.find(o=>o.k===S.waitPick.k):null,note=(S.waitNote&&S.waitNote[r.id])||"";
  if(pk)return `<div class="w-ans"><div class="cf"><span><b>Odoslať odpoveď: „${esc(pk.l)}“?</b></span>${pk.c?`<span class="muted" style="font-size:13px">${esc(pk.c)}</span>`:""}${pk.note?`<textarea data-wnote="${esc(r.id)}" data-keep placeholder="Napíš jednou vetou, čo zmeniť…" aria-label="Čo zmeniť">${esc(note)}</textarea>`:""}<span class="muted" style="font-size:12px">Zapíše sa do ${esc(String(r.where||"dashboardu").split(" · ")[0])} pri najbližšej obnove (do hodiny). Dovtedy ju vieš vziať späť.</span><div class="ao"><button class="btn primary" data-wsend="${esc(r.id)}">Áno, odoslať</button><button class="btn" data-wcancel="1">Zrušiť</button></div></div></div>`;
  return `<div class="w-ans"><span class="ml">Odpovedať odtiaľto</span><div class="ao">${os.map(o=>`<button class="btn" data-wpick="${esc(r.id)}" data-k="${esc(o.k)}">${esc(o.l)}</button>`).join("")}</div></div>`}
function waitReply(r){const rp=replyOf(r);if(!rp)return"";
  if(rp.status==="failed")return `<div class="w-rep bad"><span>Odpoveď „${esc(rp.label||"")}“ sa nedoručila: ${esc(rp.msg||"neznámy dôvod")}</span></div>`;
  if(rp.status==="delivered")return `<div class="w-rep"><span>Doručené: „${esc(rp.label||"")}“. Riadok zmizne pri ďalšej obnove.</span></div>`;
  return `<div class="w-rep"><span>Tvoja odpoveď: <b>„${esc(rp.label||"")}“</b>${rp.note?` · ${esc(rp.note)}`:""}. Čaká na doručenie (do hodiny).</span><button class="btn small" data-wundo="${esc(r.id)}">Vziať späť</button></div>`}
function renderWait(){const el=$("#hWait");if(!el)return;const all=waitRows(),sy=S.sync||{};
  if(!all.length&&!sy.at){el.hidden=true;el.innerHTML="";return}
  if(S.waitBiz&&!all.some(r=>r.biz===S.waitBiz))S.waitBiz=null;
  const fb=S.waitBiz&&S.items.get(S.waitBiz),rows=S.waitBiz?all.filter(r=>r.biz===S.waitBiz):all,hot=rows.filter(r=>r.rank===0).length;
  let H=`<div class="sec" id="waitSec"><div class="sec-h"><span class="eyebrow">Čaká na teba</span><span class="meter">${rows.length}${hot?` · ${hot} dnes alebo po termíne`:""}</span></div>`;
  if(S.waitBiz)H+=`<div class="w-filter">${fb?`<span class="bizchip hue" style="--h:${hueOf(fb)}">${esc(fb.title)}</span>`:esc(S.waitBiz)}<button class="btn small" data-wbiz="">Ukázať všetky businessy</button></div>`;
  if(!rows.length)H+=`<p class="muted">Nič na teba nečaká. Všetky dashboardy sú čisté.</p>`;
  else if(S.waitBiz)H+=`<ul class="wait-list">${rows.map(r=>waitRow(r,false)).join("")}</ul>`;
  else if(S.waitAll){const g=new Map();rows.forEach(r=>{if(!g.has(r.biz))g.set(r.biz,[]);g.get(r.biz).push(r)});
    g.forEach((rs,k)=>{const b=S.items.get(k);H+=`<div class="w-grp">${b?`<span class="bizchip hue" style="--h:${hueOf(b)}">${esc(b.title)}</span>`:esc(k)}<span>· ${rs.length}</span></div><ul class="wait-list">${rs.map(r=>waitRow(r,false)).join("")}</ul>`})}
  else H+=`<ul class="wait-list">${rows.slice(0,WAIT_TOP).map(r=>waitRow(r,true)).join("")}</ul>`;
  if(!S.waitBiz&&rows.length>WAIT_TOP)H+=`<div style="margin:10px 6px 0"><button class="btn link" data-wait="1">${S.waitAll?"Ukázať len najdôležitejšie":`Ukázať všetkých ${rows.length} podľa businessu`}</button></div>`;
  const bad=Object.entries(sy.sources||{}).filter(([,v])=>v!=="ok").map(([k])=>(S.items.get(k)||{}).title||k),at=sy.at?new Date(sy.at):null;
  H+=`<p class="wait-foot">${at&&!isNaN(at)?`Obnovené ${esc(at.toLocaleString("sk-SK",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"}))}. `:""}${bad.length?`Neodpovedalo: ${esc(bad.join(", "))}, vidíš posledný známy stav. `:""}Kde je pri detaile „Odpovedať odtiaľto“, vieš rozhodnúť priamo tu; ostatné sa vybavuje v dashboarde. ${ON_PHONE?"LUMA, Melune a LINUA HQ bežia len na Macu, v mobile si tu prečítaš celý detail.":"Odkazy na LUMA, Melune a LINUA HQ sa otvoria len na Macu."}</p></div>`;
  el.hidden=false;el.innerHTML=H}
function dashOf(b){const l=Array.isArray(b.links)?b.links:[],u=String(b.dash||(l.find(x=>/dashboard/i.test(String(x.label||"")))||{}).url||""),m=String(b.dashMobile||"");
  return{u:WAIT_OK.test(u)?u:"",m:/^https:\/\//.test(m)?m:"",local:WAIT_LOCAL.test(u),label:b.dashLabel||"dashboard"}}
function dashBtn(b,cls){const d=dashOf(b);if(!d.u)return"";
  if(d.local&&ON_PHONE)return d.m?`<a class="btn ${cls}" href="${esc(d.m)}" target="_blank" rel="noopener">Otvoriť mobilnú verziu ↗</a>`:`<span>${esc(d.label)} beží len na Macu</span>`;
  return `<a class="btn ${cls}" href="${esc(d.u)}" target="_blank" rel="noopener">Otvoriť ${esc(d.label)} ↗</a>${d.local?`<span>len na Macu</span>`:""}${d.m?`<a href="${esc(d.m)}" target="_blank" rel="noopener" style="color:inherit">mobil ↗</a>`:""}`}
function renderDash(){const el=$("#hDash");if(!el)return;const bs=bizSorted().filter(b=>dashOf(b).u);
  if(!bs.length){el.hidden=true;el.innerHTML="";return}
  const cnt=id=>(S.waiting||[]).filter(r=>r.biz===id).length;
  el.hidden=false;el.innerHTML=`<div class="sec"><div class="sec-h"><span class="eyebrow">Tvoje dashboardy</span><span class="meter">${bs.length}</span></div><div class="dgrid">${bs.map(b=>{const n=cnt(b.id);
    return `<div class="dtile hue ${b.mode==="frozen"?"off":""}" style="--h:${hueOf(b)}"><div class="d-h"><i></i><span>${esc(b.title)}</span></div>${n?`<button class="d-n" data-wbiz="${esc(b.id)}" aria-label="${n} čaká na teba, ukázať">${n}<small>${plural(n,"vec čaká","veci čakajú","vecí čaká")} · ukázať</small></button>`:`<span class="d-n" style="cursor:default;color:var(--faint)">0<small>${b.mode==="frozen"?"zmrazené":"nič nečaká"}</small></span>`}<div class="d-a">${dashBtn(b,"small")}</div></div>`}).join("")}</div></div>`}
document.addEventListener("input",e=>{const n=e.target.closest&&e.target.closest("[data-wnote]");if(n){(S.waitNote=S.waitNote||{})[n.dataset.wnote]=n.value}});
document.addEventListener("click",e=>{const t=e.target;
  const c=t.closest("[data-wcopy]");if(c){const [id,i]=c.dataset.wcopy.split(/:(?=\d+$)/),r=(S.waiting||[]).find(x=>x.id===id),m=r&&waitMore(r)[+i];if(!m)return;
    const done=()=>{c.textContent="Skopírované"};const fb=()=>{try{const ta=document.createElement("textarea");ta.value=m.t;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();done()}catch(_){c.textContent="Označ text a skopíruj ručne"}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(m.t).then(done,fb);else fb();return}
  const pk=t.closest("[data-wpick]");if(pk){S.waitPick={id:pk.dataset.wpick,k:pk.dataset.k};softRender();return}
  if(t.closest("[data-wcancel]")){S.waitPick=null;softRender();return}
  const sd=t.closest("[data-wsend]");if(sd){const id=sd.dataset.wsend,r=(S.waiting||[]).find(x=>x.id===id),o=r&&S.waitPick&&S.waitPick.id===id&&waitOpts(r).find(x=>x.k===S.waitPick.k);if(!o||!S.db)return;
    const ta=sd.closest(".w-ans").querySelector("textarea"),note=ta?ta.value.trim():"";if(o.note&&!note){toast("Napíš jednou vetou, čo zmeniť.");if(ta)ta.focus();return}
    sd.disabled=true;S.db.doc("replies/"+id).set({row:id,biz:r.biz||"",title:String(r.title||"").slice(0,200),where:r.where||"",key:o.k,label:o.l,note:note.slice(0,500),status:"queued",at:new Date().toISOString()})
      .then(()=>{S.waitPick=null;if(S.waitNote)delete S.waitNote[id];toast("Odpoveď je zapísaná. Do hodiny odíde do dashboardu.");softRender()},err=>{console.warn(err);sd.disabled=false;toast("Odpoveď sa nepodarilo uložiť. Skús to znova.")});return}
  const un=t.closest("[data-wundo]");if(un){const id=un.dataset.wundo,rp=S.replies&&S.replies.get(id);if(!rp||rp.status!=="queued"||!S.db)return;un.disabled=true;
    S.db.doc("replies/"+id).delete().then(()=>toast("Odpoveď je vzatá späť."),err=>{console.warn(err);un.disabled=false;toast("Nepodarilo sa. Skús to znova.")});return}
  const m=t.closest("[data-wmore]");if(m){S.waitOpen=S.waitOpen===m.dataset.wmore?null:m.dataset.wmore;softRender();return}
  const b=t.closest("[data-wbiz]");if(b){S.waitBiz=b.dataset.wbiz||null;S.waitOpen=null;softRender();if(S.waitBiz)requestAnimationFrame(()=>requestAnimationFrame(()=>{const w=$("#waitSec");if(w)w.scrollIntoView({behavior:"smooth",block:"start"})}));return}
  if(t.closest("[data-wait]")){S.waitAll=!S.waitAll;softRender()}});
function renderToday(){
  const d=today(),w=thisWeek(),all=tasks();
  const must=mustTasks(),bonus=all.filter(t=>t.day===d&&t.slot!=="must").sort(byOrd);
  const left=all.filter(t=>!t.done&&t.day&&t.day<d&&!taskFrozen(t)).sort(byOrd);
  const sugg=all.filter(t=>!t.done&&!t.day&&!taskFrozen(t))
    .sort((a,b)=>((a.week===w?0:1)-(b.week===w?0:1))||((modeOf(taskItem(a))==="focus"?0:1)-(modeOf(taskItem(b))==="focus"?0:1))||byOrd(a,b)).slice(0,6);
  const doneN=must.filter(t=>t.done).length,fb=focusBiz(),n=nudge();
  const hr=new Date().getHours();const g=hr<11?["Dobré","ráno"]:hr<18?["Dobrý","deň"]:["Dobrý","večer"];
  const dateStr=new Date().toLocaleDateString("sk-SK",{weekday:"long",day:"numeric",month:"long"});
  let ctx=!must.length?`Dnešok je zatiaľ prázdny. Vyber <b>jednu vec</b>, ktorá posunie fokus.`:doneN===must.length&&must.length===MAX_MUST?`<b>Dnešné tri sú hotové.</b> Všetko ďalšie je bonus.`:`<b>${doneN} z ${must.length}</b> dnes hotové.`;
  ctx+=fb.length?` Vo fokuse ${fb.length===1?"je":"sú"} ${fb.map(b=>`<b>${esc(b.title)}</b>`).join(" a ")}.`:` Zatiaľ nemáš nič vo fokuse.`;
  if(S.inbox.length)ctx+=` V inboxe ${plural(S.inbox.length,"čaká","čakajú","čaká")} ${S.inbox.length}.`;
  {const wn=(S.waiting||[]).length;if(wn)ctx+=` V dashboardoch na teba ${plural(wn,"čaká","čakajú","čaká")} <b>${wn}</b> ${plural(wn,"vec","veci","vecí")}.`}
  $("#hGreet").innerHTML=`<div class="date">${esc(dateStr)}</div><h2>${g[0]}<br><em class="s">${g[1]}.</em></h2><p>${ctx}</p>`;

  const next=must.find(t=>!t.done);let N=`<div class="sec now"><div class="sec-h"><span class="eyebrow">Teraz</span></div>`;
  if(next){const b=taskBiz(next);N+=`<div class="t"><button data-a="tEdit" data-id="${esc(next.id)}">${esc(next.title)}</button></div>
    <div class="row" style="margin-top:14px">${b?`<span class="bizchip hue grow" style="--h:${hueOf(b)}">${esc(b.title)}</span>`:`<span class="grow"></span>`}${S.sample?`<button class="btn ghost small" data-a="stuck" data-id="${esc(next.id)}">Zasekla som sa</button>`:""}<button class="btn" data-a="zen" data-id="${esc(next.id)}">Začať 15 minút</button><button class="btn primary" data-a="tDone" data-id="${esc(next.id)}">Hotovo</button></div>`}
  else if(must.length)N+=`<div class="t">Na dnes máš hotovo.</div><p class="muted" style="margin-top:8px">Môžeš skončiť, alebo si pridať bonus.</p>`;
  else N+=`<div class="t">Čo je tá jedna vec?</div><div class="row" style="margin-top:14px"><button class="btn primary" data-a="focusAdd">Vybrať úlohu</button>${S.sample&&sugg.length?`<button class="btn" data-a="planDay">Navrhni mi deň</button>`:""}</div>`;
  N+=`</div>`;if(n)N+=`<div class="nudge" style="margin-top:22px"><div class="grow"><strong>${esc(n.t)}</strong><p>${esc(n.p)}</p></div><button class="btn small" data-a="${n.a}" ${n.id?`data-id="${esc(n.id)}"`:""}>${esc(n.l)}</button></div>`;
  {const pb=dayBlocks(d,true).filter(b=>!b.done&&b.kind!=="rest"),nm=nowMin(),c=pb.find(b=>b.start<=nm&&nm<b.start+b.dur),nx=pb.find(b=>b.start>nm);
    N+=`<button class="plan-strip" data-a="go" data-id="den"><span class="eyebrow">Deň</span><span class="grow">${c?`Teraz do ${hm(c.start+c.dur)}: <b>${esc(c.title)}</b>${nx?` · potom ${esc(nx.title)}`:""}`:nx?`O ${hm(nx.start)}: <b>${esc(nx.title)}</b>`:pb.length?"Bloky z dneška ostali za tebou.":"Dnes ešte nemáš časové bloky."}</span><span class="go">${c||nx?"Otvoriť deň":pb.length?"Posunúť plán":"Rozhodiť deň"} →</span></button>`}
  $("#hNow").innerHTML=N;

  let T=`<div class="sec"><div class="sec-h"><span class="eyebrow">Dnešné tri</span><span class="meter" role="img" aria-label="Hotové ${doneN} z ${MAX_MUST}"><span class="pips">${[0,1,2].map(i=>`<i class="${i<doneN?"on":""}"></i>`).join("")}</span>${doneN}/${MAX_MUST}</span></div><ol class="tri">`;
  for(let i=0;i<MAX_MUST;i++){const t=must[i];if(!t){T+=`<li class="empty" data-dropzone="slot:${i}"><span class="n">0${i+1}</span><span>${i===must.length?"Voľné miesto. Pretiahni sem úlohu alebo ju napíš nižšie.":"Voľné miesto"}</span></li>`;continue}const b=taskBiz(t);
    T+=`<li class="hue ${t.done?"done":""}" style="--h:${hueOf(taskItem(t))}" draggable="true" data-drag="task" data-id="${esc(t.id)}" data-dropzone="slot:${i}"><span class="n">0${i+1}</span><button class="ttl" data-a="tEdit" data-id="${esc(t.id)}">${esc(t.title)}</button>${chk(t)}${b?`<span class="sub bizchip hue" style="--h:${hueOf(b)}">${esc(b.title)}</span>`:""}</li>`}
  T+=`</ol><div class="line-in">${IC.plus}<input type="text" id="addToday" data-keep data-add="today" placeholder="Nová úloha na dnes…" aria-label="Nová úloha na dnes"><select id="addTodayBiz" data-keep aria-label="Business">${bizOptions(S.sel&&S.items.has(S.sel)?S.sel:fb[0]?.id)}</select></div></div>`;
  keep($("#hTri"),T);renderWait();renderDash();
  $("#hQuick").innerHTML=`<button class="btn link" data-a="overwhelmed" style="color:var(--ink);font-weight:500">${IC.spark}Som zahltená</button><button class="btn link" data-a="palette">${IC.bulb}Odložiť myšlienku <kbd>⌘K</kbd></button>${S.sample?`<button class="btn link" id="planBtn" data-a="planDay">Navrhni mi deň</button>`:""}<button class="btn link" data-a="triage">${IC.sort}Pretriediť businessy</button>`;

  const cnt=sugg.length+left.length+bonus.length;let M="";
  if(cnt||S.plan){M=`<details class="more" id="foldMore" ${S.plan?"open":""}><summary>Viac na dnes · ${[sugg.length?sugg.length+" na výber":"",left.length?left.length+" z minula":"",bonus.length?bonus.length+" bonus":""].filter(Boolean).join(" · ")}</summary><div class="more-grid">`;
    if(sugg.length||S.plan){M+=`<div><div class="sec-h"><span class="eyebrow grow">Z čoho vyberať</span>${S.sample&&sugg.length?`<button class="btn small" data-a="planDay">Navrhni mi deň</button>`:""}</div>`;
      if(S.plan)M+=`<div class="prop" style="display:block;margin-bottom:10px"><p style="margin-bottom:8px">${esc(S.plan.note||"Návrh na dnes:")}</p><ul class="tasks">${S.plan.picks.filter(p=>S.tasks.has(p.id)).map(p=>`<li class="task"><div class="body"><span class="ttl">${esc(S.tasks.get(p.id).title)}</span><span class="why">${esc(p.why||"")}</span></div></li>`).join("")}</ul><div class="row end" style="margin-top:8px"><button class="btn small ghost" data-a="planNo">Zahodiť</button><button class="btn small primary" data-a="planYes">Dať na dnes</button></div></div>`;
      M+=`<ul class="tasks">${sugg.map(t=>taskRow(t,"add")).join("")}</ul></div>`}
    if(left.length)M+=`<div><div class="sec-h"><span class="eyebrow">Zostalo z minula · ${left.length}</span></div><ul class="tasks">${left.map(t=>taskRow(t,"left")).join("")}</ul></div>`;
    if(bonus.length)M+=`<div><div class="sec-h"><span class="eyebrow">Ak zvýši čas · ${bonus.filter(t=>!t.done).length} otvorené</span></div><ul class="tasks">${bonus.map(t=>taskRow(t,"none")).join("")}</ul></div>`;
    M+=`</div></details>`}
  keep($("#hMore"),M);

  const bs=bizList(),nf=bs.filter(b=>b.mode==="focus").length,nm=bs.filter(b=>b.mode==="maintain").length,nz=bs.filter(b=>b.mode==="frozen").length,nu=bs.filter(b=>!b.mode).length;
  $("#stTop").innerHTML=`<div class="grow"><span class="eyebrow">Tvoj ekosystém</span><div class="legend" style="margin-top:8px"><span><i style="box-shadow:0 0 0 3px rgba(165,148,255,.35)"></i>${nf} vo fokuse</span><span><i style="opacity:.6"></i>${nm} udržiavam</span><span><i style="opacity:.25"></i>${nz} spí</span>${nu?`<span><i style="background:transparent;border:1px dashed #ABA7C6"></i>${nu} nezaradené</span>`:""}</div><div class="st-chips">${bizSorted().map(b=>`<button class="chip hue" style="--h:${hueOf(b)}" data-a="sel" data-id="${esc(b.id)}" aria-pressed="${S.sel===b.id}"><span class="sw"></span>${esc(b.title)}</button>`).join("")}</div></div>`;
  const days=last7(),mx=Math.max(1,...days.map(o=>o.ts.length)),tot=days.reduce((a,o)=>a+o.ts.length,0);
  $("#stBottom").innerHTML=`<div class="pulse7"><span class="eyebrow">7 dní · ${tot} ${plural(tot,"hotová","hotové","hotových")}</span><div class="bars">${days.map(o=>`<button class="${o.k===d?"td":""}" data-a="go" data-id="tyzden" data-tip="${esc(DAYL(o.d))}: ${o.ts.length} ${plural(o.ts.length,"hotová","hotové","hotových")}" aria-label="${esc(DAYL(o.d))}: ${o.ts.length} hotových"><i class="${o.ts.length?"":"z"}" style="height:${Math.max(2,Math.round(30*o.ts.length/mx))}px"></i><span>${esc(DAY(o.d))}</span></button>`).join("")}</div></div>
    ${S.sel?"":`<span class="muted" style="font-size:12px;pointer-events:none">Potiahni a otoč · klikni na uzol</span>`}`;
  renderPanel();ensureBrain();
}
function renderPanel(){
  const el=$("#hPanel");if(S.sel&&!S.items.has(S.sel))S.sel=null;if(S.selItem&&!S.items.has(S.selItem))S.selItem=null;
  const sel=S.sel&&S.items.get(S.sel),pr=S.selItem&&S.items.get(S.selItem);
  if(!sel){el.hidden=true;el.dataset.key="";return}let h;
  if(pr){const ot=tasks().filter(t=>t.item===pr.id&&!t.done).sort(byOrd).slice(0,5);
    h=`<div class="row" style="margin-bottom:12px"><button class="btn small ghost" data-a="selItemNone">← ${esc(sel.title)}</button><span class="grow"></span><button class="btn small" data-a="open" data-id="${esc(pr.id)}">Detail</button></div>
      <span class="eyebrow">${esc(TYPES[pr.type]||"")}</span><h3 style="margin:4px 0 8px">${esc(pr.title)}</h3>${pill(pr.status)}${pr.summary?`<p class="muted" style="margin-top:10px;font-size:13px">${esc(pr.summary)}</p>`:""}
      <div class="psec"><span class="eyebrow">Otvorené úlohy</span>${ot.length?`<ul class="tasks" style="margin-top:4px">${ot.map(t=>taskRow(t,"add")).join("")}</ul>`:`<p class="empty-hint" style="margin-top:6px">Žiadne otvorené úlohy.</p>`}
        <div class="line-in">${IC.plus}<input type="text" id="addPanel" data-keep data-add="item" data-item="${esc(pr.id)}" placeholder="Pridať úlohu…" aria-label="Nová úloha pre ${esc(pr.title)}"></div></div>`}
  else{const hl=health(sel),wp=weekProg(sel);const ot=tasksOfBiz(sel.id).filter(t=>!t.done).sort(byOrd).slice(0,4);
    h=`<div class="row" style="margin-bottom:12px"><button class="btn small ghost" data-a="selNone">← Celý mozog</button><span class="grow"></span><button class="btn small" data-a="open" data-id="${esc(sel.id)}">Detail</button></div>
      <div class="hue" style="--h:${hueOf(sel)}"><span class="bizchip">Business</span><h3 style="margin:4px 0 6px">${esc(sel.title)}</h3><span class="health ${hl.k}">${esc(hl.l)}</span></div>
      <div class="seg" role="group" aria-label="Režim" style="margin-top:14px">${Object.entries(MODES).map(([k,m])=>`<button data-a="pMode" data-id="${k}" aria-pressed="${sel.mode===k}" data-tip="${esc(m.d)}">${m.l}</button>`).join("")}</div>
      ${dashOf(sel).u?`<div class="psec"><div class="d-a" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;color:var(--muted)">${dashBtn(sel,"primary")}</div>${(S.waiting||[]).some(r=>r.biz===sel.id)?`<button class="btn link" style="margin-top:10px" data-wbiz="${esc(sel.id)}">${(S.waiting||[]).filter(r=>r.biz===sel.id).length} čaká na teba · ukázať</button>`:""}</div>`:""}
      <div class="psec hue" style="--h:${hueOf(sel)}"><div class="row" style="margin-bottom:8px"><span class="eyebrow grow">Priority týždňa</span><span class="mono muted" style="font-size:12.5px">${wp.d}/${wp.n}</span></div><span class="bar"><i style="width:${wp.n?Math.round(100*wp.d/wp.n):0}%"></i></span></div>
      <div class="psec"><span class="eyebrow">Otvorené úlohy</span>${ot.length?`<ul class="tasks" style="margin-top:4px">${ot.map(t=>taskRow(t,"add")).join("")}</ul>`:`<p class="empty-hint" style="margin-top:6px">Žiadne otvorené úlohy.</p>`}
        <div class="line-in">${IC.plus}<input type="text" id="addPanel" data-keep data-add="item" data-item="${esc(sel.id)}" placeholder="Pridať úlohu…" aria-label="Nová úloha pre ${esc(sel.title)}"></div></div>`}
  const key=(pr?pr.id:sel.id);el.hidden=false;keep(el,h);if(el.dataset.key!==key){el.dataset.key=key;el.classList.remove("swap");void el.offsetWidth;el.classList.add("swap")}
}

