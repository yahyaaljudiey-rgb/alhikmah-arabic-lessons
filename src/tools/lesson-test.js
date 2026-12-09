const {chromium}=require('playwright');
(async()=>{const [key,w,h]=process.argv.slice(2);const BASE=process.env.BASE||'http://localhost:8777/lessons/';const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w||1280,height:+h||800}});
const errs=[];p.on('pageerror',e=>errs.push('PAGE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CON '+m.text())});
await p.goto(BASE+key+'.html',{waitUntil:'load'});await p.waitForTimeout(500);
const n=await p.$$eval('.slide',s=>s.length);console.log('slides',n);
for(let i=0;i<n;i++){await p.evaluate(i=>U.go(i),i);await p.waitForTimeout(350);
 await p.screenshot({path:`/tmp/prev/${key}-${i}.png`});
 // solve drills on this slide
 let guard=0;
 while(guard++<400){const st=await p.evaluate(()=>{const s=document.querySelector('.slide.on');
   const nx=s.querySelector('.u-next');if(nx){nx.click();return 'next'}
   const o=[...s.querySelectorAll('.u-opt:not([disabled]),.act button:not([disabled]),.chip button:not([disabled])')];if(o.length){o[Math.floor(Math.random()*o.length)].click();return 'opt'}return 'none'});
  if(st==='none')break;await p.waitForTimeout(20);}
 if(guard>1){await p.screenshot({path:`/tmp/prev/${key}-${i}-done.png`})}
}
const dots=await p.$$eval('#dots button',d=>d.map(x=>x.className.includes('done')?'✓':'·').join(''));
console.log('done-dots',dots,'score',await p.evaluate(()=>U.score()));
console.log('errors',errs.length,errs.slice(0,5).join('\n'));await b.close();})();
