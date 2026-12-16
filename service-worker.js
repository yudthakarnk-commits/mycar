/* MYCAR scoped PWA cache. Do not delete unrelated origin caches. */
const CACHE_PREFIX='mycar-rc:'+self.registration.scope+':';
const CACHE=CACHE_PREFIX+'3.5.4-service-ui.1-artwork.2-licenses.1-premium.1.0.1-smart-quick-entry.1.1.2-notifications-layout.1';
const SHELL=['./','./index.html','./auth-config.js?v=3.5.0-rc.2-production.1','./auth.js?v=3.5.0-rc.2-production.1','./cloud-sync.js?v=3.5.0-rc.2-production.1-qe111','./app.js?v=3.5.4-service-ui.1-qe111-news112-layout1','./receipt-guard.js?v=3.5.0-ocr-v9-candidate.1','./receipt-integrated-ui.js?v=3.5.0-ocr-v9-candidate.1','./sync-health.js?v=3.5.0-rc.2-production.1','./restore-dry-run.js?v=3.5.0-rc.2-production.1','./backup-preview.js?v=3.5.0-rc.2-production.1','./rpc-restore.js?v=3.5.0-rc.2-production.1','./tng-import.js?v=3.5.0-rc.2-production.1','./vehicle-photos.js?v=3.5.0-rc.2-production.1','./manifest.webmanifest','./assets/auth.css?v=3.5.0-rc.2-production.1','./assets/app.css?v=3.5.0-rc.2-production.1-premium.1.0.1-news112-layout1','./assets/car-photos.css?v=3.5.0-rc.2-production.1','./assets/tng-import.css?v=3.5.0-rc.2-production.1','./assets/mobile-viewport-fix.css?v=3.5.0-rc.2-production.1-premium.1.0.1','./assets/sync-health.css?v=3.5.0-rc.2-production.1','./assets/backup-preview.css?v=3.5.0-rc.2-production.1'];
SHELL.push('./quick-entry.js?v=1.1.2','./assets/quick-entry.css?v=1.1.1');
SHELL.push('./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./assets/toyota-corolla-cross-3q.webp');
SHELL.push(
 './assets/premium-ui/emerald_glow_pill_button.webp',
 './assets/premium-ui/glossy_emerald_my_car_icon.webp',
 './assets/premium-ui/glossy_emerald_wave_card.webp',
 './assets/premium-ui/minimal_mint_wave_gradient_background.webp',
 './assets/premium-ui/soft_mint_wave_ribbons.webp'
);
const SCOPE=new URL(self.registration.scope).pathname;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data?.type==='MYCAR_SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);
 if(u.origin!==self.location.origin||!u.pathname.startsWith(SCOPE)||u.pathname.startsWith(SCOPE+'paddle-integrated/'))return;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 try{const r=await fetch(req,{cache:'no-store'});if(r.ok&&r.type==='basic')await cache.put(req,r.clone());return r;}
 catch(e){return (await cache.match(req,{ignoreSearch:true})) || (req.mode==='navigate'?await cache.match('./index.html'):Response.error()) || Response.error();}
 })());
});
