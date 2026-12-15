/* ---------- boot ---------- */
route();
function showState(title,msg){$("#boot").innerHTML=`<h2>${esc(title)}</h2><p>${esc(msg)}</p>`}
function ready(){if(S.loaded)return;S.loaded=true;$("#boot").hidden=true;route()}
(async()=>{
  const off=["Tvoj mozog sa nenačítal","Otvor túto stránku v Claude, prihlásená do svojho účtu. Dáta sú uložené len tam."];
  const use=n=>window.claude&&window.claude.use?window.claude.use(n):Promise.resolve(null);
  const timer=setTimeout(()=>{if(!S.loaded)showState(...off)},10000);
  const db=await use("db");if(!db){clearTimeout(timer);showState(...off);return}
  S.db=db;let got=0;const gotOne=()=>{if(++got>=2){clearTimeout(timer);ready()}softRender()};let i1=false,i2=false;
  const merge=(coll,snap)=>{const m=new Map();snap.docs.forEach(d=>{const p=pend.get(coll+"/"+d.id);m.set(d.id,{id:d.id,...(d.data()||{}),...(p||{})})});return m};
  db.collection("items").onSnapshot(s=>{S.items=merge("items",s);if(!i1){i1=true;gotOne()}else softRender()},err=>{clearTimeout(timer);showState("Dáta sa nedali načítať",err&&err.code==="not_granted"?"Tento mozog je súkromný. Vidí ho len jeho majiteľka.":"Skús stránku otvoriť znova o chvíľu.")});
  db.collection("tasks").onSnapshot(s=>{S.tasks=merge("tasks",s);if(!i2){i2=true;gotOne()}else softRender()},()=>{if(!i2){i2=true;gotOne()}});
  db.collection("inbox").onSnapshot(s=>{S.inbox=s.docs.map(d=>({id:d.id,...(d.data()||{})})).filter(n=>!n.status||n.status==="new").sort((a,b)=>String(b.created).localeCompare(String(a.created)));softRender()},()=>{});
  db.collection("waiting").onSnapshot(s=>{S.waiting=s.docs.map(d=>({id:d.id,...(d.data()||{})}));softRender()},()=>{});
  db.collection("replies").onSnapshot(s=>{S.replies=new Map(s.docs.map(d=>[d.id,{id:d.id,...(d.data()||{})}]));softRender()},()=>{});
  db.collection("blocks").onSnapshot(s=>{S.blocks=merge("blocks",s);softRender()},()=>{});
  db.collection("areas").onSnapshot(s=>{S.areas=new Map(s.docs.map(d=>[d.id,{id:d.id,...(d.data()||{})}]));softRender()},()=>{});
  db.collection("routines").onSnapshot(s=>{S.routines=new Map(s.docs.map(d=>[d.id,{id:d.id,...(d.data()||{})}]));softRender()},()=>{});
  db.doc("meta/planner").onSnapshot(s=>{S.plannerX=!!s.exists;S.planner=(s.exists&&s.data())||null;softRender()},()=>{});
  db.doc("meta/sync").onSnapshot(s=>{S.sync=(s.exists&&s.data())||{};softRender()},()=>{});
  db.doc("meta/state").onSnapshot(s=>{S.metaX=!!s.exists;S.meta=(s.exists&&s.data())||{};softRender()},()=>{});
  use("sample").then(s=>{S.sample=s;softRender()});
  use("dictation").then(d=>{if(!d)return;S.dict=d;attachMic($("#dumpMic"),()=>$("#dumpText"));attachMic($("#askMic"),()=>$("#askInput"));attachMic($("#palMic"),()=>$("#palInput"));
    d.onFinal(({text})=>{const el=S._micTarget;if(!el)return;el.value=(el.value?el.value+text:text.replace(/^\s+/,""));el.dispatchEvent(new Event("input"))});
    d.onState(({state})=>{document.querySelectorAll(".mic").forEach(b=>b.setAttribute("aria-pressed",String(state!=="idle"&&b===S._micBtn)))})});
})();
})();
