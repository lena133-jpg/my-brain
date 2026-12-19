const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [n,w,h] of [['d',1440,900],['m',390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(n+': '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(n+' console: '+m.text().slice(0,200))});
 await p.setContent('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+require('fs').readFileSync('garden-room-preview.html','utf8')+'</body></html>',{waitUntil:'load'});
 await p.waitForTimeout(4500);
 console.log(n,'room',await p.evaluate(()=>MB.room),'scrollW',await p.evaluate(()=>document.documentElement.scrollWidth));
 await p.screenshot({path:`g-${n}.png`,fullPage:true});
 if(n==='d'){await p.click('[data-gd-open="i2"]',{force:true});await p.waitForTimeout(900);await p.screenshot({path:'g-d-page.png',fullPage:true});}
}
console.log('errors',JSON.stringify(errs.filter(e=>!/fonts|net::|Failed to load resource/.test(e))));await b.close()})();
