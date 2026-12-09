const {chromium}=require('playwright');
// usage: node clicks.js key slide "js-to-run" out.png [w h]
(async()=>{const [key,slide,js,out,w,h]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w||1280,height:+h||800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:8777/lessons/${key}.html`,{waitUntil:'load'});await p.waitForTimeout(400);
await p.evaluate(i=>U.go(i),+slide);await p.waitForTimeout(200);if(js)await p.evaluate(js);await p.waitForTimeout(400);
await p.screenshot({path:out});console.log('errors',errs.length,errs.join('|'));await b.close();})();
