// Captura completa de cada lección:  node fotografiar.mjs <capítulo.html> <carpeta> [ancho]   (375 = celular)
import {createServer} from 'node:net';
import {asegurarCierre,CHROME} from './cerrar_chrome.mjs';
import {spawn} from 'node:child_process';import {mkdtempSync,writeFileSync,readFileSync,rmSync,mkdirSync} from 'node:fs';import {pathToFileURL} from 'node:url';import {tmpdir} from 'node:os';import {join} from 'node:path';
const d=mkdtempSync(join(tmpdir(),'enp-'));const puerto=await new Promise(ok=>{const s=createServer();s.listen(0,'127.0.0.1',()=>{const n=s.address().port;s.close(()=>ok(n))})});
const p=spawn(CHROME,['--headless=new','--remote-debugging-port='+puerto,'--user-data-dir='+d,'--window-size=1300,900','about:blank'],{stdio:'ignore'});
asegurarCierre(p,d);
const W=+(process.argv[4]||1300);const z=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<60&&!t;i++){await z(250);t=await fetch(`http://127.0.0.1:${puerto}/json`).then(r=>r.json()).then(a=>a.find(x=>x.type==='page')).catch(()=>0)}
const w=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);let n=0;const esp={};w.onmessage=e=>{const m=JSON.parse(e.data);if(esp[m.id])esp[m.id](m)};
const c=(method,params={})=>new Promise(r=>{esp[++n]=r;w.send(JSON.stringify({id:n,method,params}))});
const ev=async x=>{const r=await c('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});return r.result.result.value??JSON.stringify(r.result.exceptionDetails)};
if(W<900)await c('Emulation.setDeviceMetricsOverride',{width:W,height:812,deviceScaleFactor:1,mobile:false});await c('Page.navigate',{url:pathToFileURL(process.argv[2]).href});for(let i=0;i<80;i++){await z(500);if(+(await ev(`document.querySelectorAll('aside nav button').length`))>0)break}await z(2500);
mkdirSync(process.argv[3],{recursive:true});const lecs=await ev(`document.querySelectorAll('aside nav button').length`);
if(!(lecs>0)){console.log('✗ no montó en 40 s: no hay capturas');process.exitCode=1}
for(let k=0;k<lecs;k++){await ev(`document.querySelectorAll('aside nav button')[${k}].click();setTimeout(()=>document.querySelectorAll('.prose-np details').forEach(d=>d.open=true),200)`);await z(1800);
await ev(`document.querySelectorAll('.prose-np button').forEach(b=>{if(/Todos|Los 126/.test(b.innerText))b.click()})`);await z(500);
const h=await ev(`document.getElementById('contenido-scroll').scrollHeight`);
if(W<900){await c('Emulation.setDeviceMetricsOverride',{width:W,height:h+200,deviceScaleFactor:1,mobile:false});await z(700)}else await ev(`(()=>{for(const e of [document.documentElement,document.body,document.getElementById('root')]){e.style.height='auto';e.style.overflow='visible'}let e=document.getElementById('contenido-scroll');while(e&&e.id!=='root'){e.style.height='auto';e.style.maxHeight='none';e.style.overflow='visible';e=e.parentElement}})()`);
const r=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:W>900?288:0,y:0,width:W>900?W-288:W,height:h+80,scale:1}});writeFileSync(join(process.argv[3],'lec'+k+'.png'),Buffer.from(r.result.data,'base64'));if(W<900)await c('Emulation.setDeviceMetricsOverride',{width:W,height:812,deviceScaleFactor:1,mobile:false});console.log(k,h)}
w.close();p.kill();await z(400);rmSync(d,{recursive:true,force:true,maxRetries:10,retryDelay:200});process.exit(process.exitCode||0)
