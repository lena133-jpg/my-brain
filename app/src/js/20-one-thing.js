/* ---------- one thing: a calm full-screen timer for a single task ---------- */
const Z={id:null,left:0,total:0,run:false,int:0,calm:false};
function zenTask(){const d=today(),w=thisWeek();const ts=tasks().filter(t=>!t.done&&!taskFrozen(t));return ts.filter(t=>t.day===d&&t.slot==="must").sort(byOrd)[0]||ts.filter(t=>t.day===d).sort(byOrd)[0]||ts.filter(t=>t.week===w).sort(byOrd)[0]||ts.sort(byOrd)[0]||null}
function zenOpen(id,calm){const t=S.tasks.get(id);if(!t)return;if(S.sheet)closeSheet();Z.id=id;Z.calm=!!calm;Z.total=Z.left=15*60;Z.run=false;clearInterval(Z.int);$("#zen").hidden=false;zenRender()}
function zenClose(){clearInterval(Z.int);Z.id=null;Z.run=false;$("#zen").hidden=true;softRender();refreshDrawer()}
function zenStart(){if(Z.run)return;Z.run=true;const end=Date.now()+Z.left*1000;clearInterval(Z.int);Z.int=setInterval(()=>{Z.left=Math.max(0,Math.round((end-Date.now())/1000));if(!Z.left){Z.run=false;clearInterval(Z.int);zenRender()}else zenTick()},500);zenRender()}
function zenTick(){const el=$("#zenTime");if(!el)return;const m=Math.floor(Z.left/60),s=Z.left%60;el.textContent=m+":"+String(s).padStart(2,"0");const C=2*Math.PI*96,r=$("#zenRing");if(r)r.setAttribute("stroke-dasharray",`${(C*(Z.total?Z.left/Z.total:0)).toFixed(1)} ${C.toFixed(1)}`)}
function zenRender(){
  const t=S.tasks.get(Z.id);if(!t){zenClose();return}const b=taskBiz(t),it=taskItem(t),over=!Z.left,idle=!Z.run&&Z.left===Z.total;
  $("#zen").innerHTML=`<button class="btn ghost zen-x" data-a="zenClose">Zavrieť</button><div class="zen-in hue" style="--h:${hueOf(it)}">
    <span class="eyebrow">${Z.calm&&idle?"Nemusíš všetko. Stačí jedna vec.":"Len jedna vec"}</span>
    <h2>${esc(t.title)}</h2>${b?`<span class="bizchip">${esc(b.title)}${it&&it.id!==b.id?" · "+esc(it.title):""}</span>`:""}
    <div class="zen-ring"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="96" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="6"/><circle id="zenRing" cx="110" cy="110" r="96" fill="none" stroke="var(--hc)" stroke-width="6" stroke-linecap="round" transform="rotate(-90 110 110)"/></svg><b id="zenTime" role="timer"></b></div>
    ${over?`<p class="zen-say">Čas vypršal. Ako to išlo?</p><div class="row" style="justify-content:center"><button class="btn primary big" data-a="zenDone">${CHECK}Hotovo</button><button class="btn big" data-a="zenMore" data-id="5">Ešte 5 minút</button><button class="btn ghost big" data-a="zenClose">Stačilo na dnes</button></div>`
     :idle?`<div class="row" style="justify-content:center;margin-bottom:14px" role="group" aria-label="Dĺžka">${[5,15,25].map(m=>`<button class="chip" data-a="zenLen" data-id="${m}" aria-pressed="${Z.total===m*60}">${m} min</button>`).join("")}</div><div class="row" style="justify-content:center"><button class="btn primary big" data-a="zenStart">Začať</button></div><p class="zen-say">Všetko ostatné počká. Nič sa medzitým nestratí.</p>`
     :`<div class="row" style="justify-content:center"><button class="btn primary big" data-a="zenDone">${CHECK}Hotovo</button><button class="btn big" data-a="${Z.run?"zenPause":"zenStart"}">${Z.run?"Pauza":"Pokračovať"}</button><button class="btn ghost big" data-a="zenClose">Stačilo</button></div><p class="zen-say">${Z.run?"Ak ti niečo napadne, stlač ⌘K a odlož to. Potom sa vráť sem.":"Pauza. Vráť sa, keď budeš môcť."}</p>`}
  </div>`;zenTick();
}
function closeDrawer(){S.openId=null;$("#drawer").hidden=true;$("#scrim").hidden=true;$("#drawer").innerHTML=""}
function refreshDrawer(){if(S.openId&&S.items.has(S.openId)){const sc=$(".dr-body")?.scrollTop||0;openDrawer(S.openId);const b=$(".dr-body");if(b)b.scrollTop=sc}}

