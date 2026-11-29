
const MANIFEST={"version": "b9e7155806bcc7a3", "cache": "mycar-paddle-production:b9e7155806bcc7a3", "files": ["assets/index-ypEGY2Sf.js", "assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm", "assets/ort.bundle.min-cPGNux9E.js", "assets/worker-entry-C9UNuyOJ-EhIzhVdm.js", "index.html", "models/PP-OCRv5_mobile_det_onnx_infer.tar", "models/PP-OCRv5_mobile_rec_onnx_infer.tar", "offline-manifest.json"]};
const BASE=self.registration.scope, SCOPE=new URL(BASE).pathname;
const CACHE=MANIFEST.cache, PREFIX=CACHE.slice(0,CACHE.lastIndexOf(':')+1);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 for(const file of MANIFEST.files){
  const url=new URL(file,BASE).href;
  const response=await fetch(url,{cache:'reload'});
  if(!response.ok)throw Error('Missing '+file);
  await c.put(url,response);
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(SCOPE))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  const url=e.request.mode==='navigate'&&(u.pathname===SCOPE||u.pathname===SCOPE+'index.html')?new URL('index.html',BASE).href:e.request;
  return await c.match(url,{ignoreSearch:true})||await fetch(e.request);
 })());
});
