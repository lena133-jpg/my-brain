/* ---------- today ---------- */
function nudge(){
  const untri=bizList().filter(b=>!b.mode);
  if(untri.length)return {t:"Najprv si urči, čo je teraz dôležité",p:`${untri.length} ${untri.length===1?"business nemá":"businessov nemá"} určený režim. Vyber najviac dva do fokusu, zvyšok udržiavaj alebo zmraz. Zaberie to 5 minút a hlava sa ti vyčistí.`,a:"triage",l:"Začať triedenie"};
  const wake=bizList().filter(b=>b.mode==="frozen"&&b.wake&&b.wake<=today());
  if(wake.length)return {t:`Čas rozhodnúť: ${wake[0].title}`,p:"Zmrazenie vypršalo. Prebudiť, alebo nechať spať ďalej?",a:"open",id:wake[0].id,l:"Rozhodnúť"};
  const w=thisWeek();
  if(focusBiz().length&&!tasks().some(t=>t.week===w))return {t:"Naplánuj si týždeň",p:"Vyber najviac 3 priority pre každý business vo fokuse. Dnešné úlohy sa potom vyberajú samy.",a:"go",id:"tyzden",l:"Naplánovať týždeň"};
  if(S.inbox.length>=5)return {t:`V inboxe čaká ${S.inbox.length} myšlienok`,p:"Roztrieď ich naraz, nech ti nevisia v hlave.",a:"go",id:"inbox",l:"Otvoriť inbox"};
  return null;
}
/* ---------- derived data (everything shown is computed from stored tasks and items) ---------- */
function hsl2rgb(h,s,l){const a=s*Math.min(l,1-l);const f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]}
function health(b){
  if(b.mode==="frozen")return{k:"sleep",l:b.wake?"Spí do "+fmtDate(b.wake):"Spí"};
  const ts=tasksOfBiz(b.id),open=ts.filter(t=>!t.done);
  const last=ts.filter(t=>t.done&&t.doneAt).map(t=>Date.parse(t.doneAt)).sort((x,y)=>y-x)[0];
  if(b.mode==="focus"&&!ts.some(t=>t.week===thisWeek()))return{k:"warn",l:"Bez priority na tento týždeň"};
  if(last&&Date.now()-last<7*864e5)return{k:"ok",l:"Hýbe sa"};
  if(open.length){const since=last||Math.min(...open.map(t=>Date.parse(t.created)||Date.now()));const d=Math.floor((Date.now()-since)/864e5);if(d>=7)return{k:"warn",l:"Stojí "+d+" dní"}}
  return{k:"",l:open.length?open.length+" "+plural(open.length,"otvorená úloha","otvorené úlohy","otvorených úloh"):"Pokoj"};
}
function weekProg(b){const w=thisWeek();const ts=tasksOfBiz(b.id).filter(t=>t.week===w);return{n:ts.length,d:ts.filter(t=>t.done).length}}
function bizSorted(){const o={focus:0,maintain:1,frozen:3};return bizList().sort((a,b)=>((o[a.mode]??2)-(o[b.mode]??2))||String(a.title).localeCompare(String(b.title),"sk"))}
function mustTasks(){const d=today();return tasks().filter(t=>t.day===d&&t.slot==="must").sort(byOrd)}
function last7(){const out=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);out.push({k:ymd(x),d:x})}
  const done=tasks().filter(t=>t.done&&t.doneAt);for(const o of out)o.ts=done.filter(t=>ymd(new Date(t.doneAt))===o.k);return out}
const DAY=d=>d.toLocaleDateString("sk-SK",{weekday:"short"}).replace(".","");
const DAYL=d=>d.toLocaleDateString("sk-SK",{weekday:"long"});
function plural(n,a,b,c){return n===1?a:n>=2&&n<=4?b:c}
const kidsOf=id=>childrenOf(id).filter(k=>k.status!=="archived");
const IC={plus:`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 3.5v11M3.5 9h11"/></svg>`,bulb:`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2.5a5 5 0 0 0-2.8 9.1V13h5.6v-1.4A5 5 0 0 0 9 2.5ZM7 15.5h4"/></svg>`,
  spark:`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2.5 10.5 7 15 8.5 10.5 10 9 14.5 7.5 10 3 8.5 7.5 7Z"/></svg>`,sort:`<svg class="i" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 5h8M3 9h12M3 13h5M13.5 3.5v3M12 5h3"/></svg>`};

