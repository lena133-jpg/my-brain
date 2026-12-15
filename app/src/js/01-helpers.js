/* ---------- helpers ---------- */
function toast(t){const el=$("#toast");el.textContent=t;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>el.hidden=true,2800)}
function rel(iso){if(!iso)return"";const d=(Date.now()-new Date(iso).getTime())/864e5;
  if(d<1)return"dnes";if(d<2)return"včera";if(d<7)return"pred "+Math.floor(d)+" dňami";
  if(d<30){const w=Math.floor(d/7);return"pred "+w+(w===1?" týždňom":" týždňami")}
  const m=Math.floor(d/30);return"pred "+m+(m===1?" mesiacom":" mesiacmi")}
function fmtDate(iso){try{return new Date(iso).toLocaleDateString("sk-SK",{day:"numeric",month:"short",year:"numeric"})}catch(e){return iso}}
function rid(p){return p+"-"+Date.now().toString(36)+(Math.random().toString(36)+"000000").slice(2,8)}
function slug(t){return (String(t||"x").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,32)||"item")+"-"+Math.random().toString(36).slice(2,6)}
const items=()=>[...S.items.values()];
const tasks=()=>[...S.tasks.values()];
function bizOf(it){if(!it)return null;if(it.type==="business")return it;let p=it.parent&&S.items.get(it.parent),g=0;while(p&&p.type!=="business"&&p.parent&&g++<5)p=S.items.get(p.parent);return p&&p.type==="business"?p:null}
function hueOf(it){const b=bizOf(it);return b&&typeof b.hue==="number"?b.hue:(it&&typeof it.hue==="number"?it.hue:250)}
function modeOf(it){const b=bizOf(it);return b?(b.mode||null):null}
function childrenOf(id){return items().filter(i=>i.parent===id).sort(sortSt)}
const stIdx=k=>STATUSES.findIndex(s=>s.k===k);
function sortSt(a,b){return stIdx(a.status)-stIdx(b.status)||String(a.title).localeCompare(String(b.title),"sk")}
const byCreated=(a,b)=>String(a.created).localeCompare(String(b.created));
function pill(st){const s=ST[st]||ST.spark;return `<span class="pill" data-st="${s.k}">${s.l}</span>`}
function dot(st){return `<span class="dot ${st==="spark"?"spark":""}" data-st="${esc(st||"spark")}"></span>`}
function modeTag(m){return m?`<span class="mode ${m}">${MODES[m].l}</span>`:`<span class="mode none">Nezaradené</span>`}
function initials(t){return esc(String(t||"?").trim().slice(0,1).toUpperCase())}
const bizList=()=>items().filter(i=>i.type==="business"&&i.status!=="archived");
const focusBiz=()=>bizList().filter(b=>b.mode==="focus").sort(sortSt);
function taskItem(t){return t.item?S.items.get(t.item):null}
function taskBiz(t){return bizOf(taskItem(t))}
function taskFrozen(t){const b=taskBiz(t);return !!b&&b.mode==="frozen"}
function tasksOfBiz(id){return tasks().filter(t=>{const b=taskBiz(t);return b&&b.id===id})}
function openTasksFor(itemId){return tasks().filter(t=>!t.done&&t.item===itemId).sort(byCreated)}
function bizOptions(sel){const bs=bizList().filter(b=>b.mode!=="frozen").sort((a,b)=>(a.mode==="focus"?0:1)-(b.mode==="focus"?0:1)||String(a.title).localeCompare(String(b.title),"sk"));
  return `<option value="">Bez businessu</option>`+bs.map(b=>`<option value="${esc(b.id)}" ${sel===b.id?"selected":""}>${esc(b.title)}</option>`).join("")}

