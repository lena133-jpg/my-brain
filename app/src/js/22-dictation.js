/* ---------- dictation ---------- */
function attachMic(btn,getEl){if(!S.dict||!btn)return;btn.hidden=false;
  btn.addEventListener("click",()=>{if(S.dict.active()){S.dict.stop();return}S._micTarget=getEl();S._micBtn=btn;
    S.dict.start({language:"sk"}).catch(e=>{if(e&&e.code==="not_granted")document.querySelectorAll(".mic").forEach(b=>b.hidden=true);else if(e&&e.code!=="stopped")toast("Diktovanie sa nespustilo.")})})}

