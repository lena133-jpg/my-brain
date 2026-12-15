/* ---------- routing / render ---------- */
const VIEWS=["den","vsetko","inbox","dnes","tyzden","biznisy","projekty","ulohy","zivot","spytaj"];const DOCKED=["den","vsetko","inbox"];
const VIEW_NAMES={dnes:"Mozog",den:"Dnes",vsetko:"Všetko",zivot:"Život",tyzden:"Týždeň",biznisy:"Businessy",projekty:"Projekty",ulohy:"Úlohy",inbox:"Inbox",spytaj:"Spýtaj sa"};
const ALIAS={prehlad:["biznisy"],board:["projekty","board"],mapa:["projekty","mapa"],napady:["inbox"]};
function dockMark(){const a=document.querySelector('.dock a[aria-current="page"]'),ind=$("#dockInd");if(!a||!ind)return;ind.style.setProperty("--ix",a.offsetLeft+"px");ind.style.setProperty("--iy",a.offsetTop+"px");ind.style.width=a.offsetWidth+"px";ind.style.height=a.offsetHeight+"px"}
function route(){
  let h=location.hash.replace("#","");if(ALIAS[h]){if(ALIAS[h][1])S.sub=ALIAS[h][1];h=ALIAS[h][0]}
  const prev=route._cur;S.view=VIEWS.includes(h)?h:"den";
  document.querySelectorAll(".dock a").forEach(a=>{if(a.dataset.view===(DOCKED.includes(S.view)?S.view:"vsetko"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  dockMark();if(!S.loaded)return;
  document.querySelectorAll("section.view").forEach(s=>s.classList.toggle("on",s.id==="v-"+S.view));
  render();
  if(prev!==S.view){route._cur=S.view;const sec=$("#v-"+S.view);sec.classList.remove("enter");void sec.offsetWidth;sec.classList.add("enter");clearTimeout(route._t);route._t=setTimeout(()=>sec.classList.remove("enter"),1100);window.scrollTo(0,0)}
}
let rq=0;function softRender(){cancelAnimationFrame(rq);rq=requestAnimationFrame(render)}
function keep(el,html){ // re-render without losing what is being typed or which folds are open
  if(!el)return;const a=document.activeElement;const aid=a&&el.contains(a)&&a.id?a.id:null;const sel=aid&&a.selectionStart!=null?[a.selectionStart,a.selectionEnd]:null;
  const vals={};el.querySelectorAll("[data-keep]").forEach(i=>{if(i.id)vals[i.id]=i.value});
  const open={};el.querySelectorAll("details[id]").forEach(d=>open[d.id]=d.open);
  el.innerHTML=html;
  for(const k in vals){const i=el.querySelector("#"+CSS.escape(k));if(i&&vals[k]!=null)i.value=vals[k]}
  for(const k in open){const d=el.querySelector("#"+CSS.escape(k));if(d)d.open=open[k]}
  if(aid){const i=el.querySelector("#"+CSS.escape(aid));if(i){i.focus();if(sel)try{i.setSelectionRange(sel[0],sel[1])}catch(e){}}}
}
function render(){
  const c=$("#inboxCount");c.textContent=S.inbox.length||"";c.hidden=!S.inbox.length;
  if(S.view==="dnes")renderToday();else if(S.view==="tyzden")renderWeek();else if(S.view==="biznisy")renderBiz();
  else if(S.view==="projekty")renderProjects();else if(S.view==="ulohy")renderTasks();
  else if(S.view==="inbox")renderInbox();else if(S.view==="den")renderDay();else if(S.view==="vsetko")renderAll();else if(S.view==="zivot")renderLife();else if(S.view==="spytaj")renderAskSuggest();
  waitSheetSync();
  if(S.openId&&!S.items.has(S.openId))closeDrawer();
  requestAnimationFrame(dockMark);
}

