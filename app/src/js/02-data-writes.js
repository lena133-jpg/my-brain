/* ---------- writes (one in flight per doc, debounced) ---------- */
const pend=new Map(),timers=new Map(),busy=new Set();
function queue(path,p){pend.set(path,Object.assign(pend.get(path)||{},p));clearTimeout(timers.get(path));timers.set(path,setTimeout(()=>flush(path),350))}
async function flush(path){
  if(busy.has(path)){timers.set(path,setTimeout(()=>flush(path),250));return}
  const p=pend.get(path);if(!p||!S.db)return;pend.delete(path);busy.add(path);
  try{await S.db.doc(path).update(p)}catch(e){toast("Zmenu sa nepodarilo uložiť. Skús to znova.");console.warn(e)}finally{busy.delete(path)}
}
function patch(id,p,{log}={}){
  const it=S.items.get(id);if(!it)return;
  if(log){it.log=[{at:now(),text:log},...(it.log||[])].slice(0,200);p.log=it.log}
  Object.assign(it,p,{updated:now()});queue("items/"+id,{...p,updated:it.updated});softRender();
}
function patchTask(id,p){const t=S.tasks.get(id);if(!t)return;Object.assign(t,p);queue("tasks/"+id,p);softRender()}
function needDb(){if(!S.db){toast("Ukladanie funguje, keď je stránka otvorená v Claude.");return false}return true}
async function createItem(data){
  if(!needDb())return null;const id=slug(data.title);const t=now();
  const it={type:"idea",status:"spark",parent:null,summary:"",tags:[],links:[],notes:"",log:[{at:t,text:"Vytvorené"}],created:t,updated:t,...data};
  if(it.type==="business"&&typeof it.hue!=="number"){const used=new Set(bizList().map(i=>i.hue));it.hue=HUES.find(h=>!used.has(h))??Math.floor(Math.random()*360)}
  S.items.set(id,{id,...it});softRender();
  try{await S.db.doc("items/"+id).set(it)}catch(e){toast("Položku sa nepodarilo uložiť.");S.items.delete(id);softRender();return null}
  return id;
}
async function removeItem(id){
  if(!needDb())return;const kids=childrenOf(id);
  try{await S.db.doc("items/"+id).delete();for(const k of kids)patch(k.id,{parent:null});for(const t of tasks().filter(t=>t.item===id))patchTask(t.id,{item:null});S.items.delete(id);closeDrawer();softRender();toast("Zmazané")}
  catch(e){toast("Zmazanie zlyhalo.")}
}
function mustCount(){const d=today();return tasks().filter(t=>t.day===d&&t.slot==="must").length}
async function createTask(title,{item=null,toToday=false,toWeek=false,area=null}={}){
  title=String(title||"").trim();if(!title||!needDb())return null;
  const id=rid("t");const t={title:title.slice(0,200),item:item||null,done:false,doneAt:null,day:null,slot:null,week:toWeek?thisWeek():null,created:now()};if(area)t.area=area;
  if(toToday){t.day=today();t.slot=mustCount()<MAX_MUST?"must":"bonus"}
  S.tasks.set(id,{id,...t});softRender();
  try{await S.db.doc("tasks/"+id).set(t)}catch(e){toast("Úlohu sa nepodarilo uložiť.");S.tasks.delete(id);softRender();return null}
  if(toToday&&t.slot==="bonus")toast("Dnešné 3 sú plné. Pridané medzi „ak zvýši čas“.");
  return id;
}
function toToday(id){const t=S.tasks.get(id);if(!t)return;const slot=mustCount()<MAX_MUST?"must":"bonus";patchTask(id,{day:today(),slot});if(slot==="bonus")toast("Dnešné 3 sú plné. Pridané medzi „ak zvýši čas“.")}
function toggleDone(id){const t=S.tasks.get(id);if(!t)return;const done=!t.done;
  patchTask(id,{done,doneAt:done?now():null});
  if(done){const d=today();const m=tasks().filter(x=>x.day===d&&x.slot==="must");if(m.length===MAX_MUST&&m.every(x=>x.done))toast("Dnešné 3 sú hotové. Všetko ďalšie je bonus.")}}
async function removeTask(id){if(!needDb())return;S.tasks.delete(id);softRender();try{await S.db.doc("tasks/"+id).delete()}catch(e){toast("Nepodarilo sa zmazať.")}}
async function addInbox(text){text=String(text||"").trim();if(!text||!needDb())return;
  try{await S.db.doc("inbox/"+rid("in")).set({text,created:now(),kind:"text",status:"new"});toast("Odložené do inboxu. Môžeš pokračovať.")}catch(e){toast("Nepodarilo sa uložiť.")}}
/* a capture is never deleted: it is marked and keeps links to what was made from it */
async function doneInbox(id,status,results,via){const p={status,results:results||[],processedAt:now()};if(via)p.via=via;S.inbox=S.inbox.filter(n=>n.id!==id);softRender();try{await S.db.doc("inbox/"+id).update(p)}catch(e){toast("Nepodarilo sa uložiť.")}}
async function setMeta(p){if(!needDb())return;S.meta={...S.meta,...p};softRender();try{const d=S.db.doc("meta/state");if(S.metaX)await d.update(p);else await d.set(S.meta)}catch(e){console.warn(e)}}
function setMode(id,mode,wake){
  const b=S.items.get(id);if(!b)return false;
  if(mode==="focus"&&b.mode!=="focus"&&focusBiz().length>=MAX_FOCUS){toast(`Vo fokuse môžu byť najviac ${MAX_FOCUS}. Najprv jeden presuň do „Udržiavam“.`);return false}
  patch(id,{mode,wake:mode==="frozen"?(wake||null):null},{log:"Režim: "+MODES[mode].l+(mode==="frozen"&&wake?" do "+fmtDate(wake):"")});return true;
}

