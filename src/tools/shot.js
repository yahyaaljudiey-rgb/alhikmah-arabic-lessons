const {chromium}=require('playwright');
// usage: node shot.js url out.png [w h full]
(async()=>{const [url,out,w,h,full]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w||1280,height:+h||800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto(url,{waitUntil:'load'});await p.waitForTimeout(600);await p.screenshot({path:out,fullPage:full==='1'});console.log('errors',errs.length,errs.slice(0,3).join(' | '));await b.close();})();
