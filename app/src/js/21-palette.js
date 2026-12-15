/* ---------- command palette: search, navigate, capture ---------- */
let palSel=0;
function openPalette(){$("#palette").hidden=false;$("#palScrim").hidden=false;const i=$("#palInput");i.value="";palSel=0;palRender();setTimeout(()=>i.focus(),0)}
function closePalette(){$("#palette").hidden=true;$("#palScrim").hidden=true}
function palCmds(){return [...VIEWS.map((v,i)=>({k:"go:"+v,l:"Prejsť: "+VIEW_NAMES[v],kbd:String(i+1)})),
  {k:"act:overwhelmed",l:"Som zahltená: ukáž mi jednu vec"},{k:"act:focusAdd",l:"Nová úloha na dnes",kbd:"N"},{k:"act:triage",l:"Pretriediť businessy"},...(S.sample?[{k:"act:planDay",l:"Navrhni mi deň"}]:[]),{k:"act:newBiz",l:"Nový business"},{k:"act:keys",l:"Klávesové skratky",kbd:"?"}]}
function palRender(){
  const raw=$("#palInput").value.trim();const norm=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();const nq=norm(raw);
  const groups=[];
  if(raw){groups.push(["Uložiť",[["cap:inbox","Odložiť do inboxu"],["cap:today","Úloha na dnes"],["cap:task","Úloha do zásobníka"],["cap:idea","Nápad"]].map(([k,l])=>({k,l:l+": „"+raw+"“",plus:true}))]);
    const its=items().filter(i=>norm(i.title+" "+(i.summary||"")+" "+(i.notes||"")).includes(nq)).sort(sortSt).slice(0,5).map(i=>({k:"item:"+i.id,l:i.title,tag:TYPES[i.type],st:i.status}));
    const ts=tasks().filter(t=>!t.done&&norm(t.title).includes(nq)).slice(0,5).map(t=>({k:"task:"+t.id,l:t.title,tag:"Úloha"}));
    if(its.length||ts.length)groups.push(["Nájdené",[...its,...ts]]);
    const cm=palCmds().filter(c=>norm(c.l).includes(nq));if(cm.length)groups.push(["Príkazy",cm])}
  else groups.push(["Príkazy",palCmds()]);
  let n=0;const total=groups.reduce((a,g)=>a+g[1].length,0);palSel=Math.max(0,Math.min(palSel,total-1));
  $("#palRes").innerHTML=groups.map(([g,rows])=>`<div class="eyebrow grp">${g}</div>`+rows.map(r=>{const i=n++;return `<button data-a="palRun" data-id="${esc(r.k)}" aria-selected="${i===palSel}">${r.plus?`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 4v10M4 9h10"/></svg>`:r.st?dot(r.st):`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9h10M10 5l4 4-4 4"/></svg>`}<span class="t">${esc(r.l)}</span>${r.tag?`<span class="tag">${esc(r.tag)}</span>`:""}${r.kbd?`<kbd>${esc(r.kbd)}</kbd>`:""}</button>`}).join("")).join("");
  const s=$("#palRes").querySelector('[aria-selected="true"]');if(s)s.scrollIntoView({block:"nearest"});
}
async function palRun(key){
  const [kind,id]=[key.slice(0,key.indexOf(":")),key.slice(key.indexOf(":")+1)];const v=$("#palInput").value.trim();closePalette();
  if(kind==="go")location.hash="#"+id;else if(kind==="act"){if(A[id])A[id]({})}
  else if(kind==="item")openDrawer(id);else if(kind==="task")taskSheet(id);
  else if(kind==="cap"&&v){if(id==="inbox")await addInbox(v);else if(id==="today"){if(await createTask(v,{toToday:true}))toast("Pridané na dnes")}
    else if(id==="task"){if(await createTask(v))toast("Pridané do zásobníka")}else if(id==="idea"){if(await createItem({type:"idea",title:v.slice(0,120)}))toast("Nápad uložený")}}
}

