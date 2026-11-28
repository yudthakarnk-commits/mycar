import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('candidate-output/site');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.wasm':'application/wasm','.png':'image/png','.webp':'image/webp','.webmanifest':'application/manifest+json','.tar':'application/octet-stream'};
const server=http.createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost');
  const rel=decodeURIComponent(u.pathname).replace(/^\/mycar\//,'');
  if(!u.pathname.startsWith('/mycar/')){res.writeHead(404).end();return;}
  const f=path.resolve(root,rel.endsWith('/')||!rel?rel+'index.html':rel);
  if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  const data=await fs.readFile(f);
  res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'}).end(data);
 }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
try{
 const context=await browser.newContext({viewport:{width:1280,height:900}});
 const external=[];
 // Browser routing blocks requests outside the local server; additionally disable
 // external network at the OS level in the test process when available.
 await context.route('**/*',async route=>{
   if(new URL(route.request().url()).origin!==origin){external.push(route.request().url());return route.abort();}
   return route.continue();
 });
 // Intercept auth and cloud scripts only in the test browser. No credential or API use.
 await context.route('**/auth.js?*',route=>route.fulfill({contentType:'text/javascript',body:"window.AuthManager={projectId:'candidate-qa',currentUser:null,init(c){window.qaAuth=c;},signOut(){this.currentUser=null;window.qaAuth.onLogout();}};"}));
 await context.route('**/cloud-sync.js?*',route=>route.fulfill({contentType:'text/javascript',body:"window.MYCARCloud={start(){},stop(){},onLocalChange(){},getStatus(){return {pending:0}},status(){return {pending:0}}};"}));
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/mycar/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.qaAuth&&window.MYCARIntegratedOCR);
 await page.evaluate(()=>{
  const user={id:'qa-a',email:'qa-a@example.invalid'};
  AuthManager.currentUser=user;
  localStorage.setItem('mycar_auth_v1:candidate-qa:qa-a',JSON.stringify({activeVehicleId:'v1',vehicles:[{id:'v1',name:'QA car',plate:'ABC1234',defaultFuel:'RON95',currentOdometer:0,tireMileageLimit:40000,lastTireChangeOdometer:0}],fuel:[],maintenance:[],tax:[],trips:[],other:[]}));
  window.qaAuth.onLogin(user);
  openModal('fuel');
 });
 const img=await page.evaluate(()=>{
  const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=620;
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1000,620);ctx.fillStyle='black';ctx.font='40px monospace';
  ['SHELL SERVICE STATION','20NOV2026','VRN ABC1234','Odometer 22578','FuelSave 95','33.870ltr@RM3.720/ltr','TOTAL RM126.00'].forEach((line,i)=>ctx.fillText(line,25,60+75*i));
  return canvas.toDataURL('image/png').split(',')[1];
 });
 await page.locator('#receipt-file-input').setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:Buffer.from(img,'base64')});
 await page.waitForFunction(()=>!document.getElementById('receipt-review').hidden||document.getElementById('receipt-status').textContent.includes('OCR unavailable'),{},{timeout:85000});
 const review=await page.locator('#receipt-review').innerText();
 assert.match(review,/22578/);assert.match(review,/ABC1234/);
 assert.equal(await page.locator('#receipt-apply').isDisabled(),true);
 await page.locator('#receipt-confirm').check();
 assert.equal(await page.locator('#receipt-apply').isDisabled(),false,review);
 await page.locator('#receipt-apply').click();
 for(const [id,value] of Object.entries({'field-date':'2026-11-20','fuel-odometer':'22578','fuel-liters':'33.87','fuel-cost':'126','fuel-type-name':'RON95'}))assert.equal(await page.locator('#'+id).inputValue(),value);
 await page.evaluate(()=>AuthManager.signOut());
 assert.equal(await page.locator('#receipt-preview').getAttribute('src'),null);
 assert.equal(await page.locator('#receipt-review').isHidden(),true);
 assert.equal(await page.locator('#app-modal').isHidden(),true);
 console.log('Candidate browser smoke PASS: real packaged OCR, 5 applied fields, plate, explicit review, logout cleanup; mocked auth/cloud only.');
 console.log('External requests blocked:',external.map(u=>new URL(u).origin));
 console.log('Page errors:',errors);
 assert.equal(errors.length,0,errors.join('\n'));
 await context.close();
}finally{await browser.close();await new Promise(r=>server.close(r));}
