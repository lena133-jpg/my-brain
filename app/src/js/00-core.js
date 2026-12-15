(function(){
"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const now=()=>new Date().toISOString();
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>ymd(new Date());
function isoWeek(dt){const d=new Date(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate()));const n=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-n);const y=d.getUTCFullYear();return y+"-W"+String(Math.ceil(((d-Date.UTC(y,0,1))/864e5+1)/7)).padStart(2,"0")}
const thisWeek=()=>isoWeek(new Date());
function weekRange(){const d=new Date();const n=d.getDay()||7;const a=new Date(d);a.setDate(d.getDate()-n+1);const b=new Date(a);b.setDate(a.getDate()+6);const f=x=>x.toLocaleDateString("sk-SK",{day:"numeric",month:"short"});return f(a)+" – "+f(b)}

const STATUSES=[{k:"spark",l:"Iskra",d:"surový nápad"},{k:"exploring",l:"Skúmam",d:"overujem"},{k:"building",l:"Budujem",d:"staviam"},{k:"live",l:"Beží",d:"spustené"},{k:"paused",l:"Pauza",d:"odložené"},{k:"archived",l:"Archív",d:"ukončené"}];
const ST=Object.fromEntries(STATUSES.map(s=>[s.k,s]));
const TYPES={business:"Business",project:"Projekt",idea:"Nápad",goal:"Cieľ"};
const MODES={focus:{l:"Fokus",d:"Sem ide moja energia. Najviac dva naraz."},maintain:{l:"Udržiavam",d:"Beží v minimálnom režime, nič nové."},frozen:{l:"Zmrazené",d:"Vedome odložené. Vrátim sa k tomu neskôr."}};
const HUES=[14,212,150,282,38,330,186,98,250,0];
const MAX_FOCUS=2,MAX_MUST=3,MAX_WEEK=3;

const S={items:new Map(),tasks:new Map(),inbox:[],meta:{},db:null,sample:null,dict:null,view:"den",sub:"karty",
  filter:{biz:"all",frozen:false},openId:null,chat:[],loaded:false,plan:null,sheet:null,blocks:new Map(),areas:new Map(),routines:new Map(),planner:null,pday:null};

