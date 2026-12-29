// Prueba cada ejercicio con una respuesta buena y una mala, en Chrome.
//   node probar_ejercicios.mjs <capítulo.html> <casos.json>
// casos.json: [{"lec":1,"tipo":"mcq","q":"texto","bien":"inicio de la opción","mal":"…"},
//   {"tipo":"traza","q","vals":[…]}, {"tipo":"det","q","linea","error","mala"},
//   {"tipo":"orden","q","pasos":[…]}, {"tipo":"par","q","pares":[["izq","der"],…]},
//   {"tipo":"quiz","q":"título del cuestionario","bien":[…],"mal":[…]}]      lec: índice en el curriculum
import {createServer} from 'node:net';
import {asegurarCierre,CHROME} from './cerrar_chrome.mjs';
import {spawn} from 'node:child_process';import {mkdtempSync,writeFileSync,readFileSync,rmSync,mkdirSync} from 'node:fs';import {pathToFileURL} from 'node:url';import {tmpdir} from 'node:os';import {join} from 'node:path';
const d=mkdtempSync(join(tmpdir(),'enp-'));const puerto=await new Promise(ok=>{const s=createServer();s.listen(0,'127.0.0.1',()=>{const n=s.address().port;s.close(()=>ok(n))})});
const p=spawn(CHROME,['--headless=new','--remote-debugging-port='+puerto,'--user-data-dir='+d,'--window-size=1300,900','about:blank'],{stdio:'ignore'});
asegurarCierre(p,d);
const z=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<60&&!t;i++){await z(250);t=await fetch(`http://127.0.0.1:${puerto}/json`).then(r=>r.json()).then(a=>a.find(x=>x.type==='page')).catch(()=>0)}
const w=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);let n=0;const esp={};w.onmessage=e=>{const m=JSON.parse(e.data);if(esp[m.id])esp[m.id](m)};
const c=(method,params={})=>new Promise(r=>{esp[++n]=r;w.send(JSON.stringify({id:n,method,params}))});
const ev=async x=>{const r=await c('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});return r.result.result.value??JSON.stringify(r.result.exceptionDetails)};
await c('Page.navigate',{url:pathToFileURL(process.argv[2]).href});await z(5000);
await ev(`window.Z=ms=>new Promise(r=>setTimeout(r,ms));
window.T=e=>e.innerText.replace(/\\s+/g,' ').trim();
window.caja=(q,sel)=>[...document.querySelectorAll('.prose-np div')].filter(d=>T(d).includes(q)&&d.querySelector('button')&&/rounded/.test(d.className)&&(sel?d.querySelector(sel):1)&&/Comprobar|Calificar|Reintentar/.test(T(d))).sort((a,b)=>a.innerText.length-b.innerText.length)[0];
window.B=(c,t)=>{const b=[...c.querySelectorAll('button')].find(b=>T(b).replace(/^([a-jA-J]|[0-9]+) /,'').startsWith(t));if(!b)throw 'sin botón: '+t;b.click()};
window.mcq=async(q,bien,mal)=>{let o=[];for(const r of [bien,mal]){let c=caja(q);B(c,r);await Z(60);B(caja(q),'Comprobar');await Z(80);c=caja(q);o.push(/¡Correcto!/.test(T(c))?'bien':/Revise la explicación/.test(T(c))?'mal':'??');B(c,'Reintentar');await Z(60)}return q.slice(0,28)+' → '+o};
window.traza=async(q,vals)=>{const o=[];for(const v of [vals,vals.map(()=> '99')]){let c=caja(q,'input');const ins=[...c.querySelectorAll('input[type=text]')];if(ins.length!==v.length)return q+' celdas '+ins.length;ins.forEach((el,k)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,v[k]);el.dispatchEvent(new Event('input',{bubbles:true}))});await Z(100);B(caja(q,'input'),'Comprobar');await Z(100);c=caja(q,'input')||[...document.querySelectorAll('.prose-np div')].filter(d=>T(d).includes(q)&&/celdas correctas/.test(T(d))).pop();o.push((T(c).match(/[0-9]+ \\/ [0-9]+ celdas/)||['??'])[0]);B(c,'Reintentar');await Z(100)}return q.slice(0,28)+' → '+o};
window.det=async(q,frag,tipo,m2)=>{const o=[];for(const [f,t] of [[frag,tipo],[m2,'Multiplicidad']]){let c=caja(q);const l=[...c.querySelectorAll('button,[role=button]')].find(b=>T(b).includes(f));if(!l)return q+' sin línea '+f;l.click();await Z(60);B(caja(q),t);await Z(60);B(caja(q),'Comprobar');await Z(100);c=caja(q);o.push(/¡Diagnóstico correcto!/.test(T(c))?'bien':'mal');B(c,'Reintentar');await Z(60)}return q.slice(0,28)+' → '+o};
window.orden=async(q,p)=>{const o=[];for(const s of [p,[...p].reverse()]){for(const x of s){B(caja(q),x);await Z(50)}B(caja(q),'Comprobar');await Z(80);const c=caja(q);o.push((T(c).match(/¡Secuencia correcta!|[0-9] de [0-9] pasos/)||['??'])[0]);B(c,'Reintentar');await Z(60)}return q.slice(0,28)+' → '+o};
window.par=async(q,ps)=>{const o=[];const R=ps.map(x=>x[1]);for(const s of [ps,ps.map((x,k)=>[x[0],R[(k+1)%R.length]])]){for(const [a,b] of s){B(caja(q),a);await Z(50);B(caja(q),b);await Z(50)}B(caja(q),'Comprobar');await Z(80);const c=caja(q);o.push((T(c).match(/¡[^!]+!|[0-9] (de|\\/) [0-9][^.]{0,20}/)||['??'])[0]);B(c,'Reintentar');await Z(60)}return q.slice(0,28)+' → '+o};1`);
const J=JSON.stringify;let ultima=-1;
const llamada=x=>({mcq:()=>`mcq(${J(x.q)},${J(x.bien)},${J(x.mal)})`,traza:()=>`traza(${J(x.q)},${J(x.vals)})`,det:()=>`det(${J(x.q)},${J(x.linea)},${J(x.error)},${J(x.mala)})`,orden:()=>`orden(${J(x.q)},${J(x.pasos)})`,par:()=>`par(${J(x.q)},${J(x.pares)})`,
 quiz:()=>`(async()=>{const o=[];for(const r of ${J([x.bien,x.mal])}){const c=[...document.querySelectorAll('.prose-np div')].filter(d=>T(d).includes(${J(x.q)})&&/shadow-md/.test(d.className)).pop();const qs=[...c.children].filter(d=>/mb-5/.test(d.className));if(qs.length!==r.length)return 'preguntas '+qs.length;for(let k=0;k<qs.length;k++){B(qs[k],r[k]);await Z(40)}B(c,'Calificar');await Z(150);o.push((T(c).match(/Puntaje: [0-9]+ \\/ [0-9]+/)||['??'])[0]);B(c,'Reintentar');await Z(100)}return 'cuestionario → '+o})()`})[x.tipo]();
for(const x of JSON.parse(readFileSync(process.argv[3],'utf8'))){if(x.lec!==ultima){await ev(`document.querySelectorAll('aside nav button')[${x.lec}].click();setTimeout(()=>document.querySelectorAll('.prose-np details').forEach(d=>d.open=true),200)`);await z(1500);ultima=x.lec}
// Con la máquina ocupada la página tarda más: se espera a que el ejercicio exista, hasta 20 s.
for(let k=0;k<80&&!(await ev(`!!document.querySelector('.prose-np')&&T(document.querySelector('.prose-np')).includes(${J(x.q)})`)===true);k++){if(k%8===7)await ev(`document.querySelectorAll('aside nav button')[${x.lec}]?.click();setTimeout(()=>document.querySelectorAll('.prose-np details').forEach(d=>d.open=true),200)`);await z(250)}
const r=await ev(`(async()=>{try{return await ${llamada(x)}}catch(e){return 'ERROR '+e+' en '+${J(x.q)}}})()`);console.log(r);if(/ERROR|\?\?|sin línea|celdas [0-9]+$/.test(r))process.exitCode=1}
w.close();p.kill();await z(400);rmSync(d,{recursive:true,force:true,maxRetries:10,retryDelay:200});process.exit(process.exitCode||0)
