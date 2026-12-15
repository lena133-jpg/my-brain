/* ---------- ask ---------- */
const SUGG=["Čo mám pustiť, aby som stíhala?","Na čom sa tento týždeň sústrediť?","Kde robím tú istú prácu dvakrát pre rôzne businessy?","Ktorý business si zaslúži fokus a prečo?","Čo dlho stojí a mám to zmraziť?"];
function renderAskSuggest(){$("#suggest").innerHTML=S.chat.length?"":SUGG.map(q=>`<button class="chip" data-a="ask" data-id="${esc(q)}">${esc(q)}</button>`).join("");$("#askOff").hidden=!!S.sample}
function md(t){const lines=esc(t).split(/\n/);let out="",ul=false;const inl=s=>s.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  for(const l of lines){const m=l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);if(m){if(!ul){out+="<ul>";ul=true}out+=`<li>${inl(m[1])}</li>`;continue}if(ul){out+="</ul>";ul=false}
    const hm=l.match(/^#{1,4}\s+(.*)/);if(hm){out+=`<p><strong>${inl(hm[1])}</strong></p>`;continue}if(l.trim())out+=`<p>${inl(l)}</p>`}
  if(ul)out+="</ul>";return out}
function renderChat(){$("#chat").innerHTML=S.chat.map(m=>m.role==="user"?`<div class="msg u">${esc(m.content)}</div>`:`<div class="msg a">${m.content?md(m.content):'<span class="spinner"></span>'}</div>`).join("");renderAskSuggest()}
let askCtl=null;
async function ask(q){
  q=String(q||"").trim();if(!q)return;if(!S.sample){$("#askOff").hidden=false;return}
  if(askCtl)askCtl.abort();askCtl=new AbortController();const w=thisWeek(),d=today();
  const ctx={polozky:items().map(i=>({typ:TYPES[i.type],nazov:i.title,stav:ST[i.status]?.l,rezim:i.type==="business"?(i.mode?MODES[i.mode].l:"nezaradené"):undefined,navrat:i.wake||undefined,patri_k:i.parent?S.items.get(i.parent)?.title:null,zhrnutie:i.summary,poznamky:(i.notes||"").slice(0,400),zmenene:i.updated?.slice(0,10)})),
    ulohy:tasks().filter(t=>!t.done||(t.doneAt&&(Date.now()-new Date(t.doneAt))/864e5<14)).map(t=>({uloha:t.title,business:taskBiz(t)?.title||null,hotova:t.done?String(t.doneAt).slice(0,10):false,dnes:t.day===d,priorita_tyzdna:t.week===w,vytvorena:String(t.created).slice(0,10)})),inbox:S.inbox.length};
  const sys=`Si moja pravá ruka. Dnes je ${d}. Budujem viac businessov naraz a bývam zahltená. Pomáhaj mi zjednodušovať a rozhodovať, nie pridávať prácu. Toto je môj mozog (JSON):
${JSON.stringify(ctx)}
Odpovedaj po slovensky, stručne a konkrétne, odkazuj na položky názvom. Ak niečo z dát nevyplýva, povedz to a nevymýšľaj si.`;
  S.chat.push({role:"user",content:q});const ans={role:"assistant",content:""};S.chat.push(ans);renderChat();
  const turns=S.chat.slice(0,-1).map((m,i)=>i===0?{role:"user",content:sys+"\n\nOtázka: "+m.content}:m).filter(m=>m.content);
  try{const r=await S.sample(turns,{cache:false,signal:askCtl.signal,onText:({text})=>{ans.content=text;renderChat()}});ans.content=r.text||ans.content;renderChat()}
  catch(e){ans.content=e&&e.code==="not_granted"?"Bez povolenia sa na tvoj mozog nepozriem.":e&&e.code==="rate_limited"?"Som teraz vyťažený, skús to o chvíľu.":(e&&e.text)||"Odpoveď sa nepodarila. Skús to znova.";renderChat()}
}

