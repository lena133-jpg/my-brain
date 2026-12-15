/* ---------- task sheet + stuck ---------- */
function taskSheet(id){const t=S.tasks.get(id);if(!t)return;S.sheet={k:"task",id};
  openSheet(`<span class="eyebrow">Úloha</span><input class="inp" id="tsTitle" style="font-size:18px;font-weight:600;flex:none" value="${esc(t.title)}" aria-label="Názov úlohy">
    <div class="fields"><div class="field"><label for="tsBiz">Patrí k</label><select id="tsBiz">${itemOptions(t.item)}</select></div>
      <div class="field"><label for="tsArea">Oblasť života</label><select id="tsArea"><option value="">Žiadna</option>${areaList().map(a=>`<option value="${esc(a.id)}" ${t.area===a.id?"selected":""}>${esc(a.title)}</option>`).join("")}</select></div>
      <div class="field"><label for="tsEst">Odhad času</label><select id="tsEst">${DUR.map(m=>`<option value="${m}" ${(+t.est||30)===m?"selected":""}>${durT(m)}</option>`).join("")}</select></div></div>
    <div class="row">${t.done?"":`${t.day===today()?`<button class="btn small" data-a="tsLater">Dnes nie</button>`:`<button class="btn small" data-a="tsToday">+ Dnes</button>`}${t.week===thisWeek()?`<button class="btn small" data-a="tsUnweek">Zrušiť prioritu týždňa</button>`:`<button class="btn small" data-a="tsWeek">Priorita týždňa</button>`}${S.sample?`<button class="btn small" data-a="stuck" data-id="${esc(id)}">Zasekla som sa</button>`:""}`}
      <span class="grow"></span><button class="btn small ghost danger" data-a="tsDel">Zmazať</button></div>
    <div class="row end"><button class="btn primary" data-a="tsSave">Hotovo</button></div>`)}
function itemOptions(sel){const out=[`<option value="">Bez businessu</option>`];
  for(const b of bizList().sort((a,b)=>String(a.title).localeCompare(String(b.title),"sk"))){out.push(`<option value="${esc(b.id)}" ${sel===b.id?"selected":""}>${esc(b.title)}</option>`);
    for(const k of childrenOf(b.id).filter(k=>k.status!=="archived"))out.push(`<option value="${esc(k.id)}" ${sel===k.id?"selected":""}>&nbsp;&nbsp;↳ ${esc(k.title)}</option>`)}
  return out.join("")}
function taskSheetSave(){const T=S.sheet;if(!T||T.k!=="task")return;const t=S.tasks.get(T.id);if(!t)return;const title=$("#tsTitle")?.value.trim();const item=$("#tsBiz")?.value||null;
  const p={};if(title&&title!==t.title)p.title=title.slice(0,200);if(item!==(t.item||null))p.item=item;const ar=$("#tsArea")?$("#tsArea").value||null:(t.area||null);if(ar!==(t.area||null))p.area=ar;const es=+($("#tsEst")?.value)||0;if(es&&es!==(+t.est||30))p.est=es;if(Object.keys(p).length)patchTask(T.id,p)}
async function stuck(id){const t=S.tasks.get(id);if(!t)return;
  if(!S.sample){toast("Táto pomoc funguje, keď je stránka otvorená v Claude.");return}
  S.sheet={k:"stuck",id};openSheet(`<span class="eyebrow">Zasekla som sa</span><h2>${esc(t.title)}</h2><p class="muted"><span class="spinner"></span> Hľadám najmenší prvý krok…</p>`);
  const it=taskItem(t),b=taskBiz(t);
  const prompt=`Zasekla som sa na úlohe a neviem začať. Pomôž mi rozbiť ju na malé kroky.
Úloha: "${t.title}"
Kontext: business ${b?b.title+" – "+(b.summary||""):"žiadny"}${it&&it.type!=="business"?"; projekt "+it.title+" – "+(it.summary||""):""}
Odpovedz IBA JSON po slovensky: {"first":"jeden konkrétny krok, ktorý zvládnem do 10 minút a začína slovesom","steps":["2 až 4 ďalšie malé kroky v poradí"],"tip":"jedna veta, prečo sa na takejto úlohe ľudia zasekávajú a ako to obísť"}`;
  try{const r=await S.sample.json(prompt,{modelTier:"default",cache:false});
    if(S.sheet?.k!=="stuck"||S.sheet.id!==id)return;
    S.sheet.r={first:String(r?.first||"").slice(0,200),steps:(Array.isArray(r?.steps)?r.steps:[]).map(String).slice(0,4)};
    openSheet(`<span class="eyebrow">Zasekla som sa</span><h2>${esc(t.title)}</h2>
      <div class="card-b" style="background:var(--accent-soft);border:0"><div class="lbl2">Začni týmto (do 10 minút)</div><p style="font-size:16px;font-weight:600;margin-top:4px">${esc(S.sheet.r.first)}</p></div>
      ${S.sheet.r.steps.length?`<div><div class="lbl2" style="margin-bottom:6px">Potom</div><ol class="steps">${S.sheet.r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>`:""}
      ${r?.tip?`<p class="muted">${esc(String(r.tip))}</p>`:""}
      <div class="row end"><button class="btn ghost" data-a="closeSheet">Zavrieť</button><button class="btn" data-a="stuckAll">Pridať všetky kroky</button><button class="btn primary" data-a="stuckFirst">Dať prvý krok na dnes</button></div>`);
  }catch(e){if(S.sheet?.k==="stuck")openSheet(`<span class="eyebrow">Zasekla som sa</span><h2>${esc(t.title)}</h2><p class="muted">${e&&e.code==="not_granted"?"Bez povolenia ti Claude nepomôže.":"Nepodarilo sa. Skús to o chvíľu."}</p><div class="row end"><button class="btn" data-a="closeSheet">Zavrieť</button></div>`)}
}

