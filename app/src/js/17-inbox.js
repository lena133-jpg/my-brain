/* ---------- inbox ---------- */
function renderInbox(){
  $("#inboxN").textContent=S.inbox.length||"";$("#inboxEmpty").hidden=S.inbox.length>0;
  $("#inboxList").innerHTML=S.inbox.map(n=>`<li><div class="txt">${esc(n.text)}</div><div class="row"><span class="muted grow" style="font-size:12px">${rel(n.created)}</span>
    <button class="btn small" data-a="inTask" data-id="${esc(n.id)}">Úloha</button><button class="btn small" data-a="inIdea" data-id="${esc(n.id)}">Nápad</button><button class="btn small" data-a="inDump" data-id="${esc(n.id)}">Roztriediť</button><button class="btn small ghost" data-a="inDel" data-id="${esc(n.id)}" aria-label="Zmazať">✕</button></div></li>`).join("");
  const ideas=items().filter(i=>i.type==="idea"&&i.status!=="archived").sort(sortSt);
  $("#ideaN").textContent=ideas.length||"";
  $("#ideaGrid").innerHTML=ideas.map(i=>{const b=bizOf(i);return `<button class="card hue" style="--h:${hueOf(i)}" data-a="open" data-id="${esc(i.id)}"><span class="ct">${esc(i.title)}</span><span class="cm">${pill(i.status)}${b?`<span>${esc(b.title)}</span>`:""}</span></button>`}).join("");
}
let proposal=null;
async function runDump(){
  const text=$("#dumpText").value.trim();if(!text){toast("Najprv niečo napíš.");return}
  if(!S.sample){toast("Triedenie funguje, keď je stránka otvorená v Claude.");return}
  const btn=$("#dumpRun");btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Triedim…';
  const existing=items().map(i=>({id:i.id,type:i.type,title:i.title,parent:i.parent||null,rezim:modeOf(i)}));
  const prompt=`Si osobný organizátor. Používateľka je preťažená, má veľa rozbehnutých vecí. Jej "mozog" obsahuje tieto položky (JSON):
${JSON.stringify(existing)}

Brain dump:
"""${text}"""

Roztrieď ho. Každú samostatnú myšlienku zaraď do JEDNEJ kategórie:
- "tasks": konkrétna vec na spravenie (väčšina vecí). "item" = id existujúcej položky, ku ktorej patrí, alebo null.
- "new": nová položka typu "idea" (nápad na neskôr), "project" (väčšia vec v rámci businessu), "business" alebo "goal". "parent" = id existujúcej položky alebo null. Nové businessy navrhuj len keď je to výslovne povedané.
- "notes": doplnenie informácie k existujúcej položke (id + note).
Nevymýšľaj nič, čo v dumpe nie je. Píš po slovensky, stručne. Úlohy začínaj slovesom.
Odpovedz IBA JSON: {"tasks":[{"title":"…","item":null}],"new":[{"type":"idea","title":"…","summary":"…","parent":null}],"notes":[{"id":"…","note":"…"}]}`;
  try{const r=await S.sample.json(prompt,{modelTier:"default",cache:false});
    proposal={tasks:(Array.isArray(r?.tasks)?r.tasks:[]).filter(x=>x&&x.title),new:(Array.isArray(r?.new)?r.new:[]).filter(x=>x&&x.title),notes:(Array.isArray(r?.notes)?r.notes:[]).filter(u=>u&&S.items.has(u.id)&&u.note)};renderProposal();
  }catch(e){toast(e&&e.code==="not_granted"?"Bez povolenia sa Claude na text nepozrie. Odlož ho do inboxu.":e&&e.code==="rate_limited"?"Claude je teraz vyťažený. Skús o chvíľu.":"Triedenie sa nepodarilo. Skús kratší text.")}
  finally{btn.disabled=false;btn.textContent="Roztriediť s Claude"}
}
function renderProposal(){
  const el=$("#proposal");if(!proposal){el.innerHTML="";return}
  const {tasks:T,new:N,notes:U}=proposal;
  if(!T.length&&!N.length&&!U.length){el.innerHTML=`<div class="proposal"><p class="empty-hint">Claude v texte nenašiel nič na zatriedenie.</p></div>`;return}
  const nm=id=>S.items.get(id)?.title;
  el.innerHTML=`<div class="proposal"><span class="eyebrow">Návrh · ${T.length} úloh, ${N.length} nových položiek, ${U.length} poznámok</span>
  ${T.map((x,i)=>`<label class="prop"><input type="checkbox" checked data-pk="t" data-i="${i}"><span class="pt">${esc(x.title)} <span class="tag">Úloha</span></span><span class="pd">${nm(x.item)?esc(nm(x.item)):"Bez businessu"} · pôjde do zásobníka</span></label>`).join("")}
  ${N.map((x,i)=>`<label class="prop"><input type="checkbox" checked data-pk="n" data-i="${i}"><span class="pt">${esc(x.title)} <span class="tag">${esc(TYPES[x.type]||"Nápad")}</span></span><span class="pd">${esc(x.summary||"")}${nm(x.parent)?` · ${esc(nm(x.parent))}`:""}</span></label>`).join("")}
  ${U.map((x,i)=>`<label class="prop"><input type="checkbox" checked data-pk="u" data-i="${i}"><span class="pt">Poznámka k: ${esc(nm(x.id))}</span><span class="pd">${esc(x.note)}</span></label>`).join("")}
  <div class="row end"><button class="btn ghost" data-a="propNo" type="button">Zahodiť</button><button class="btn primary" data-a="propYes" type="button">Uložiť vybrané</button></div></div>`;
}
async function applyProposal(){
  if(!proposal)return;const on=k=>[...document.querySelectorAll(`[data-pk="${k}"]`)].filter(c=>c.checked).map(c=>+c.dataset.i);
  const T=on("t").map(i=>proposal.tasks[i]),N=on("n").map(i=>proposal.new[i]),U=on("u").map(i=>proposal.notes[i]);
  for(const x of N)await createItem({type:TYPES[x.type]?x.type:"idea",title:String(x.title).slice(0,120),summary:String(x.summary||""),status:x.type==="idea"?"spark":"exploring",parent:S.items.has(x.parent)?x.parent:null});
  for(const x of T)await createTask(x.title,{item:S.items.has(x.item)?x.item:null});
  for(const u of U)patch(u.id,{},{log:String(u.note)});
  proposal=null;renderProposal();$("#dumpText").value="";toast(`Uložené: ${T.length} úloh, ${N.length} položiek, ${U.length} poznámok`);
}

