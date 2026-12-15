/* ---------- triage ---------- */
function openSheet(html){$("#sheet").innerHTML=html;$("#sheet").hidden=false;$("#sheetScrim").hidden=false;const f=$("#sheet").querySelector("button,input");if(f)f.focus()}
function closeSheet(){$("#sheet").hidden=true;$("#sheetScrim").hidden=true;$("#sheet").innerHTML="";S.sheet=null}
function addMonths(n){const d=new Date();d.setMonth(d.getMonth()+n);return ymd(d)}
function triageStart(){const list=bizList().sort((a,b)=>(a.mode?1:0)-(b.mode?1:0)||sortSt(a,b)).map(b=>b.id);if(!list.length){toast("Najprv pridaj aspoň jeden business.");return}
  S.sheet={k:"triage",list,i:0,pick:Object.fromEntries(list.map(id=>[id,{mode:S.items.get(id).mode||null,wake:S.items.get(id).wake||null}]))};triageRender()}
function triageRender(){
  const T=S.sheet;if(!T||T.k!=="triage")return;
  if(T.i>=T.list.length){ // summary / focus limit
    const f=T.list.filter(id=>T.pick[id].mode==="focus");
    if(f.length>MAX_FOCUS){openSheet(`<span class="eyebrow">Posledný krok</span><h2>Do fokusu si dala ${f.length}. Zmestia sa dva.</h2><p class="muted">Toto je to najťažšie aj najdôležitejšie rozhodnutie. Ktoré dva dostanú tvoju energiu? Ostatné pôjdu do „Udržiavam“ a nikam neutečú.</p>
      <div class="choice">${f.map(id=>`<button data-a="triKeep" data-id="${esc(id)}" aria-pressed="${!T.drop?.has(id)}"><b>${esc(S.items.get(id).title)}</b><span>${T.drop?.has(id)?"Pôjde do Udržiavam":"Zostáva vo fokuse"}</span></button>`).join("")}</div>
      <div class="row end"><button class="btn primary" data-a="triApply" ${f.length-(T.drop?.size||0)>MAX_FOCUS?"disabled":""}>Potvrdiť</button></div>`);return}
    const grp=m=>T.list.filter(id=>T.pick[id].mode===m).map(id=>esc(S.items.get(id).title)).join(", ")||"nič";
    openSheet(`<span class="eyebrow">Hotovo</span><h2>Takto to teraz stojí</h2>
      <p><span class="mode focus">Fokus</span> ${grp("focus")}</p><p><span class="mode maintain">Udržiavam</span> ${grp("maintain")}</p><p><span class="mode frozen">Zmrazené</span> ${grp("frozen")}</p>
      <p class="muted">Úlohy zmrazených businessov sa prestanú zobrazovať. Kedykoľvek to zmeníš.</p>
      <div class="row end"><button class="btn ghost" data-a="triBack">Späť</button><button class="btn primary" data-a="triApply">Uložiť a naplánovať týždeň</button></div>`);return}
  const b=S.items.get(T.list[T.i]);const p=T.pick[b.id];const kids=childrenOf(b.id).filter(k=>k.status!=="archived").length;const fN=T.list.filter(id=>T.pick[id].mode==="focus"&&id!==b.id).length;
  openSheet(`<div class="prog"><i style="width:${Math.round(100*T.i/T.list.length)}%"></i></div><span class="eyebrow">${T.i+1} z ${T.list.length} · vo fokuse zatiaľ ${fN}</span>
    <h2 class="hue" style="--h:${hueOf(b)}"><span class="bizchip hue" style="--h:${hueOf(b)};font-size:inherit;color:inherit">${esc(b.title)}</span></h2>
    <p class="muted">${esc(b.summary||"")} ${kids?`· ${kids} ${kids===1?"projekt":"projektov"}`:""}</p>
    <p>Čo s tým najbližšie týždne?</p>
    <div class="choice">${Object.entries(MODES).map(([k,m])=>`<button data-a="triPick" data-id="${k}" aria-pressed="${p.mode===k}"><b>${m.l}</b><span>${m.d}</span></button>`).join("")}</div>
    ${p.mode==="frozen"?`<div><div class="lbl2" style="margin-bottom:6px">Kedy sa k tomu vrátim?</div><div class="row">${[[1,"O mesiac"],[3,"O 3 mesiace"],[6,"O pol roka"]].map(([n,l])=>`<button class="chip" data-a="triWake" data-id="${n}" aria-pressed="${p.wake===addMonths(n)}">${l}</button>`).join("")}<button class="chip" data-a="triWake" data-id="0" aria-pressed="${!p.wake}">Neviem</button></div></div>`:""}
    <div class="row end">${T.i>0?`<button class="btn ghost" data-a="triBack">Späť</button>`:""}<button class="btn primary" data-a="triNext" ${p.mode?"":"disabled"}>Ďalej</button></div>`);
}
function triageApply(){const T=S.sheet;if(!T)return;
  for(const id of T.list){const p=T.pick[id];let m=p.mode;if(T.drop?.has(id))m="maintain";const b=S.items.get(id);if(!b||!m)continue;
    if(b.mode!==m||(m==="frozen"&&(b.wake||null)!==(p.wake||null)))patch(id,{mode:m,wake:m==="frozen"?(p.wake||null):null},{log:"Režim: "+MODES[m].l})}
  setMeta({triageAt:today()});closeSheet();toast("Uložené. Teraz vyber priority týždňa.");location.hash="#tyzden";
}

