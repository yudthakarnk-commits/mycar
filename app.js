
        let dbData = {
            activeVehicleId: 'v1',
            vehicles: [],
            fuel: [],
            maintenance: [],
            tax: [],
            trips: [],
            other: []
        };

        let STORAGE_KEY = null; // Assigned only after a server-verified login
        let lastSavedSnapshot = null;
        const SVG_ICON_PATHS = {"fa-gas-pump":{"w":512,"h":512,"path":"M32 64C32 28.7 60.7 0 96 0L256 0c35.3 0 64 28.7 64 64l0 192 8 0c48.6 0 88 39.4 88 88l0 32c0 13.3 10.7 24 24 24s24-10.7 24-24l0-154c-27.6-7.1-48-32.2-48-62l0-64L384 64c-8.8-8.8-8.8-23.2 0-32s23.2-8.8 32 0l77.3 77.3c12 12 18.7 28.3 18.7 45.3l0 13.5 0 24 0 32 0 152c0 39.8-32.2 72-72 72s-72-32.2-72-72l0-32c0-22.1-17.9-40-40-40l-8 0 0 144c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32L32 64zM96 80l0 96c0 8.8 7.2 16 16 16l128 0c8.8 0 16-7.2 16-16l0-96c0-8.8-7.2-16-16-16L112 64c-8.8 0-16 7.2-16 16z"},"fa-wrench":{"w":512,"h":512,"path":"M352 320c88.4 0 160-71.6 160-160c0-15.3-2.2-30.1-6.2-44.2c-3.1-10.8-16.4-13.2-24.3-5.3l-76.8 76.8c-3 3-7.1 4.7-11.3 4.7L336 192c-8.8 0-16-7.2-16-16l0-57.4c0-4.2 1.7-8.3 4.7-11.3l76.8-76.8c7.9-7.9 5.4-21.2-5.3-24.3C382.1 2.2 367.3 0 352 0C263.6 0 192 71.6 192 160c0 19.1 3.4 37.5 9.5 54.5L19.9 396.1C7.2 408.8 0 426.1 0 444.1C0 481.6 30.4 512 67.9 512c18 0 35.3-7.2 48-19.9L297.5 310.5c17 6.2 35.4 9.5 54.5 9.5zM80 408a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"},"fa-file-invoice-dollar":{"w":384,"h":512,"path":"M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-288-128 0c-17.7 0-32-14.3-32-32L224 0 64 0zM256 0l0 128 128 0L256 0zM64 80c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L80 96c-8.8 0-16-7.2-16-16zm0 64c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-64 0c-8.8 0-16-7.2-16-16zm128 72c8.8 0 16 7.2 16 16l0 17.3c8.5 1.2 16.7 3.1 24.1 5.1c8.5 2.3 13.6 11 11.3 19.6s-11 13.6-19.6 11.3c-11.1-3-22-5.2-32.1-5.3c-8.4-.1-17.4 1.8-23.6 5.5c-5.7 3.4-8.1 7.3-8.1 12.8c0 3.7 1.3 6.5 7.3 10.1c6.9 4.1 16.6 7.1 29.2 10.9l.5 .1s0 0 0 0s0 0 0 0c11.3 3.4 25.3 7.6 36.3 14.6c12.1 7.6 22.4 19.7 22.7 38.2c.3 19.3-9.6 33.3-22.9 41.6c-7.7 4.8-16.4 7.6-25.1 9.1l0 17.1c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-17.8c-11.2-2.1-21.7-5.7-30.9-8.9c0 0 0 0 0 0c-2.1-.7-4.2-1.4-6.2-2.1c-8.4-2.8-12.9-11.9-10.1-20.2s11.9-12.9 20.2-10.1c2.5 .8 4.8 1.6 7.1 2.4c0 0 0 0 0 0s0 0 0 0s0 0 0 0c13.6 4.6 24.6 8.4 36.3 8.7c9.1 .3 17.9-1.7 23.7-5.3c5.1-3.2 7.9-7.3 7.8-14c-.1-4.6-1.8-7.8-7.7-11.6c-6.8-4.3-16.5-7.4-29-11.2l-1.6-.5s0 0 0 0c-11-3.3-24.3-7.3-34.8-13.7c-12-7.2-22.6-18.9-22.7-37.3c-.1-19.4 10.8-32.8 23.8-40.5c7.5-4.4 15.8-7.2 24.1-8.7l0-17.3c0-8.8 7.2-16 16-16z"},"fa-route":{"w":512,"h":512,"path":"M512 96c0 50.2-59.1 125.1-84.6 155c-3.8 4.4-9.4 6.1-14.5 5L320 256c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c53 0 96 43 96 96s-43 96-96 96l-276.4 0c8.7-9.9 19.3-22.6 30-36.8c6.3-8.4 12.8-17.6 19-27.2L416 448c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0c-53 0-96-43-96-96s43-96 96-96l39.8 0c-21-31.5-39.8-67.7-39.8-96c0-53 43-96 96-96s96 43 96 96zM117.1 489.1c-3.8 4.3-7.2 8.1-10.1 11.3l-1.8 2-.2-.2c-6 4.6-14.6 4-20-1.8C59.8 473 0 402.5 0 352c0-53 43-96 96-96s96 43 96 96c0 30-21.1 67-43.5 97.9c-10.7 14.7-21.7 28-30.8 38.5l-.6 .7zM128 352a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM416 128a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"},"fa-receipt":{"w":384,"h":512,"path":"M14 2.2C22.5-1.7 32.5-.3 39.6 5.8L80 40.4 120.4 5.8c9-7.7 22.3-7.7 31.2 0L192 40.4 232.4 5.8c9-7.7 22.3-7.7 31.2 0L304 40.4 344.4 5.8c7.1-6.1 17.1-7.5 25.6-3.6s14 12.4 14 21.8l0 464c0 9.4-5.5 17.9-14 21.8s-18.5 2.5-25.6-3.6L304 471.6l-40.4 34.6c-9 7.7-22.3 7.7-31.2 0L192 471.6l-40.4 34.6c-9 7.7-22.3 7.7-31.2 0L80 471.6 39.6 506.2c-7.1 6.1-17.1 7.5-25.6 3.6S0 497.4 0 488L0 24C0 14.6 5.5 6.1 14 2.2zM96 144c-8.8 0-16 7.2-16 16s7.2 16 16 16l192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16L96 144zM80 352c0 8.8 7.2 16 16 16l192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16L96 336c-8.8 0-16 7.2-16 16zM96 240c-8.8 0-16 7.2-16 16s7.2 16 16 16l192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16L96 240z"}};
        function iconSVG(iconClass, className='') {
          const icon=SVG_ICON_PATHS[iconClass];
          if(!icon) return '';
          const paths=Array.isArray(icon.path)?icon.path:[icon.path];
          return `<svg aria-hidden="true" focusable="false" class="app-icon ${className}" viewBox="0 0 ${icon.w} ${icon.h}" xmlns="http://www.w3.org/2000/svg">${paths.map(p=>`<path fill="currentColor" d="${p}"></path>`).join('')}</svg>`;
        }


        function localToday() {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        }
        function escapeHTML(value) {
            return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        }
        function uniqueId(prefix='id') {
            return prefix+'_'+(globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}`);
        }
        function newEmptyData() {
            return {
                activeVehicleId: 'v1',
                vehicles: [{ id:'v1', name:'My Car', plate:'-', defaultFuel:'RON95', currentOdometer:0, tireMileageLimit:40000, lastTireChangeOdometer:0 }],
                fuel:[], maintenance:[], tax:[], trips:[], other:[]
            };
        }
        function isValidBackup(data) {
            const safeId = id => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(id);
            return !!data && typeof data === 'object' && Array.isArray(data.vehicles) && data.vehicles.length > 0 &&
                data.vehicles.every(v => v && safeId(v.id) && typeof v.name === 'string') &&
                ['fuel','maintenance','tax','trips','other'].every(k => Array.isArray(data[k]) && data[k].every(v => v && safeId(v.id) && safeId(v.vehicleId)));
        }
        function upsertRecord(collection, entry) {
            const idx=dbData[collection].findIndex(x => x.id === entry.id);
            if (idx === -1) dbData[collection].push(entry);
            else dbData[collection][idx]=entry;
        }
        // MYCAR 3.4 currency display layer; all persisted costs remain MYR.
        const MYCARCurrency = (() => {
          const KEY='mycar_display_currency_v1';
          const CACHE='mycar_fx_rates_myr_v1';
          const CURRENCIES={MYR:'RM',THB:'฿',USD:'$'};
          let selected='MYR',rates={MYR:1},rateDate='',fetchedAt='',stale=false,busy=false;
          try {const cached=JSON.parse(localStorage.getItem(CACHE)||'null');
            if(cached&&Number.isFinite(cached.rates?.THB)&&cached.rates.THB>0&&Number.isFinite(cached.rates?.USD)&&cached.rates.USD>0){rates={MYR:1,THB:cached.rates.THB,USD:cached.rates.USD};rateDate=cached.date||'';fetchedAt=cached.fetchedAt||'';stale=(fetchedAt!==new Date().toISOString().slice(0,10));}
            const pref=localStorage.getItem(KEY);if(CURRENCIES[pref]&&rates[pref])selected=pref;
          }catch(e){console.warn('FX preference cache unavailable',e);}
          function format(value){
            const n=Number(value)||0;
            const converted=n*(selected==='MYR'?1:rates[selected]);
            return CURRENCIES[selected]+converted.toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
          }
          function updateUI(){
            const sel=document.getElementById('mycar-currency-select');if(sel){sel.value=selected;sel.disabled=busy;}
            const note=document.getElementById('mycar-currency-note');
            if(note){
              if(busy)note.textContent='Checking current exchange rates…';
              else if(selected==='MYR')note.textContent='Original MYR values. No conversion. Stored records remain MYR.';
              else note.textContent=(stale?'Cached rate · ':'Reference rate · ')+
                 '1 MYR = '+rates[selected].toFixed(4)+' '+selected+
                 (rateDate?' · Updated '+rateDate:'')+'. Stored costs remain MYR.';
            }
            document.querySelectorAll('[data-money-code]').forEach(el=>{el.textContent=selected;});
          }
          async function getRates(force=false){
            if(!force && fetchedAt===new Date().toISOString().slice(0,10) && rates.THB && rates.USD)return true;
            const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),8500);
            try{
              const response=await fetch('https://open.er-api.com/v6/latest/MYR',{signal:ctl.signal,cache:'no-store'});
              if(!response.ok)throw new Error('FX service HTTP '+response.status);
              const data=await response.json();
              if(data.result!=='success'||data.base_code!=='MYR')throw new Error('Invalid FX base currency');
              if(!['USD','THB'].every(k=>Number.isFinite(data.rates?.[k])&&data.rates[k]>0))throw new Error('Missing FX rates');
              rates={MYR:1,THB:data.rates.THB,USD:data.rates.USD};
              rateDate=data.time_last_update_utc ? new Date(data.time_last_update_utc).toISOString().slice(0,10) : new Date().toISOString().slice(0,10);
              stale=false;fetchedAt=new Date().toISOString().slice(0,10);
              try{localStorage.setItem(CACHE,JSON.stringify({rates,date:rateDate,fetchedAt}));}catch(e){}
              return true;
            }catch(err){console.warn('Exchange rate retrieval failed',err);return false;}
            finally{clearTimeout(timer);}
          }
          async function choose(code){
            if(!CURRENCIES[code]||busy)return;
            if(code==='MYR'){
              selected='MYR';try{localStorage.setItem(KEY,selected);}catch(e){}
              updateUI();if(typeof refreshActiveView==='function')refreshActiveView();return;
            }
            busy=true;updateUI();
            const ok=await getRates();
            busy=false;
            if(!ok && !rates[code]){
              alert('Exchange rates are unavailable. Currency remains '+selected+'. Please reconnect and try again.');
              updateUI();return;
            }
            if(!ok)stale=true;
            selected=code;try{localStorage.setItem(KEY,selected);}catch(e){}
            updateUI();if(typeof refreshActiveView==='function')refreshActiveView();
          }
          function init(){updateUI();if(selected!=='MYR')getRates().then(ok=>{if(ok){updateUI();if(typeof refreshActiveView==='function')refreshActiveView();}});}
          return {format,choose,init,current:()=>selected,rate:()=>rates[selected]};
        })();
        const money=value=>MYCARCurrency.format(value);
        window.MYCARCurrency=MYCARCurrency;

        const fmtCount=value=>Number(value||0).toLocaleString('en-US',{maximumFractionDigits:1});
        function fuelIntervals(vehicleId) {
          const fuels=dbData.fuel.filter(f=>f.vehicleId===vehicleId && Number(f.odometer)>0)
            .sort((a,b)=>Number(a.odometer)-Number(b.odometer) || String(a.date).localeCompare(String(b.date)));
          const result=[];
          let last=null;
          for(const item of fuels){
            const odo=Number(item.odometer),liters=Number(item.liters);
            const distance=last && odo>Number(last.odometer)?odo-Number(last.odometer):null;
            const rate=distance!==null && liters>0 && item.fuelType!=='EV Charging'?distance/liters:null;
            result.push({item,distance,rate});
            last=item;
          }
          return result;
        }
        function getEfficiencyForPeriod(vehicleId) {
          // Estimated only: without verified full-to-full fills, this ratio is not actual consumption.
          const eligible=fuelIntervals(vehicleId).filter(x=>x.rate!==null && filterByDate(x.item.date));
          const km=eligible.reduce((s,x)=>s+x.distance,0);
          const liters=eligible.reduce((s,x)=>s+Number(x.item.liters),0);
          return liters>0 ? (km/liters).toFixed(1) : '—';
        }
        function estimateFuelForm() {
          const panel=document.getElementById('fuel-estimate-panel');
          if(!panel || document.getElementById('form-type')?.value!=='fuel')return;
          const date=document.getElementById('field-date')?.value||'';
          const id=document.getElementById('form-id')?.value;
          const odo=Number(document.getElementById('fuel-odometer')?.value);
          const liters=Number(document.getElementById('fuel-liters')?.value);
          const prev=dbData.fuel.filter(f=>f.vehicleId===getActiveVehicle().id && f.id!==id && Number(f.odometer)>0 && Number(f.odometer)<odo && String(f.date)<=date)
            .sort((a,b)=>Number(b.odometer)-Number(a.odometer))[0];
          const km=prev && odo>Number(prev.odometer) ? odo-Number(prev.odometer):null;
          document.getElementById('fuel-est-distance').textContent=km===null?'—':fmtCount(km)+' km';
          document.getElementById('fuel-est-efficiency').textContent=km!==null && liters>0 ? (km/liters).toFixed(1)+' km/L':'—';
        }
        let currentTrendSelection = '';
        function showMonthlyTrendDetail(month) {
          const detail=document.getElementById('mycar-v33-selected');
          const buttons=document.querySelectorAll('#mycar-monthly-trends .mycar-v33-month');
          buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.month===month)));
          const point=window.mycarTrendData?.find(d=>d.month===month);
          if(!detail||!point)return;
          currentTrendSelection=month;
          const period=new Date(month+'-01T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'});
          detail.textContent=period+'  ·  Distance: '+fmtCount(point.km)+' km  ·  Expenses: '+money(point.cost);
        }
        function renderMonthlyTrends() {
          const target=document.getElementById('mycar-monthly-trends');if(!target)return;
          const car=getActiveVehicle(),{year,month}=getFilterCriteria();
          const series=new Map();
          const getMonth=d=>typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d)?d.slice(0,7):null;
          const eligible=d=>{const m=getMonth(d);return !!m && (year==='all'||m.slice(0,4)===year) && (month==='all'||Number(m.slice(5))-1===Number(month));};
          for(const key of ['fuel','maintenance','tax','trips','other']){
            for(const entry of dbData[key]){
              if(entry.vehicleId!==car.id||!eligible(entry.date))continue;
              const m=getMonth(entry.date);
              if(!series.has(m))series.set(m,{month:m,km:0,cost:0});
              const r=series.get(m);r.cost+=Number(entry.cost)||0;
              if(key==='trips')r.km+=Math.max(0,Number(entry.distance)||0);
            }
          }
          const data=[...series.values()].sort((a,b)=>a.month.localeCompare(b.month));
          window.mycarTrendData=data;
          if(!data.length){target.innerHTML='<div class="mycar-trend-empty">No monthly records for this period.</div>';return;}
          // Dual normalized scales are intentional: RM and km have different units.
          const maxCost=Math.max(1,...data.map(d=>d.cost));
          const maxKm=Math.max(1,...data.map(d=>d.km));
          const W=Math.max(310,Math.min(820,72+data.length*62)),H=195;
          const startX=42,endX=W-16,top=20,baseline=158,height=baseline-top;
          const step=(endX-startX)/data.length;
          // Grouped bar chart: each unit (RM/km) has its own normalized maximum.
          // Two colors and adjacent bars distinguish the units; numeric values are
          // available by tapping or keyboard-selecting a month.
          const barWidth=Math.max(8,Math.min(18,step*.27));
          const gap=Math.max(2,Math.min(6,step*.08));
          const marks=data.map((d,i)=>{
            const center=startX+(i+.5)*step;
            const expenseHeight=Math.max(0,d.cost/maxCost*height);
            const distanceHeight=Math.max(0,d.km/maxKm*height);
            const expenseX=center-gap/2-barWidth;
            const distanceX=center+gap/2;
            const label=d.month.slice(5)+'/'+d.month.slice(2,4);
            const info=d.month+'; distance '+fmtCount(d.km)+' km; expenses '+money(d.cost);
            return `<g class="mycar-v33-month" data-month="${d.month}" role="button" tabindex="0" aria-label="${info}" aria-pressed="false"><rect x="${expenseX.toFixed(1)}" y="${(baseline-expenseHeight).toFixed(1)}" width="${barWidth.toFixed(1)}" height="${expenseHeight.toFixed(1)}" rx="3" fill="#0f766e"/><rect x="${distanceX.toFixed(1)}" y="${(baseline-distanceHeight).toFixed(1)}" width="${barWidth.toFixed(1)}" height="${distanceHeight.toFixed(1)}" rx="3" fill="#f59e0b"/><rect class="mycar-v33-hit" x="${(center-step*.46).toFixed(1)}" y="${top}" width="${(step*.92).toFixed(1)}" height="${baseline-top+8}" fill="transparent"/><text x="${center.toFixed(1)}" y="177" font-size="10" text-anchor="middle" fill="#64748b">${label}</text></g>`;
          }).join('');
          target.innerHTML=`<div class="mycar-v33-legend"><span><i class="mycar-v33-key" style="background:#0f766e"></i>Expenses (${MYCARCurrency.current()})</span><span><i class="mycar-v33-key" style="background:#f59e0b"></i>Trip distance (km)</span></div><div class="mycar-v33-chart"><svg viewBox="0 0 ${W} ${H}" style="width:${W}px;max-width:none" role="group" aria-label="Monthly grouped bar chart: green expenses in RM, amber trip distance in km; tap a month for exact values"><line x1="${startX}" y1="${baseline}" x2="${endX}" y2="${baseline}" stroke="#cbd5e1"/><line x1="${startX}" y1="${top}" x2="${startX}" y2="${baseline}" stroke="#cbd5e1" opacity=".6"/><text x="${startX-4}" y="15" fill="#0f766e" font-size="10" text-anchor="start">${MYCARCurrency.current()} ${Math.round(maxCost*MYCARCurrency.rate()).toLocaleString('en-US')}</text><text x="${endX}" y="15" fill="#b45309" font-size="10" text-anchor="end">${Math.round(maxKm).toLocaleString('en-US')} km</text>${marks}</svg></div><div id="mycar-v33-selected" role="status" aria-live="polite" class="mycar-v33-selected">Tap a month for values.</div>`;
          for(const node of target.querySelectorAll('.mycar-v33-month')){
            node.addEventListener('click',()=>showMonthlyTrendDetail(node.dataset.month));
            node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showMonthlyTrendDetail(node.dataset.month);}});
          }
          showMonthlyTrendDetail(data.some(d=>d.month===currentTrendSelection)?currentTrendSelection:data[data.length-1].month);
        }
        let pendingInstallPrompt = null;
        window.addEventListener('beforeinstallprompt', event => {
            event.preventDefault();
            pendingInstallPrompt = event;
            document.getElementById('install-app-btn')?.classList.remove('hidden');
        });
        window.addEventListener('appinstalled', () => {
            pendingInstallPrompt = null;
            document.getElementById('install-app-btn')?.classList.add('hidden');
        });
        async function installMYCAR() {
            if (!pendingInstallPrompt) return;
            pendingInstallPrompt.prompt();
            await pendingInstallPrompt.userChoice;
            pendingInstallPrompt=null;
            document.getElementById('install-app-btn')?.classList.add('hidden');
        }
        if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
            // A new worker takes control after install. Reload once so a standalone
            // Android PWA gets the new shell without sign-out, reinstall or cache clear.
            let changedController=false;
            navigator.serviceWorker.addEventListener('controllerchange',()=>{
                if(changedController)return;
                changedController=true;
                const versionKey='mycar-sw-loaded-3.5.4-service-ui.1';
                const editorOpen=['app-modal','vehicle-modal','tng-import-modal','settings-modal'].some(id=>{
                    const element=document.getElementById(id);
                    return !!element && !element.classList.contains('hidden') && !element.hidden;
                });
                if(!editorOpen && sessionStorage.getItem(versionKey)!=='yes'){
                    sessionStorage.setItem(versionKey,'yes');
                    window.location.reload();
                } else if (editorOpen && typeof showToast==='function') {
                    showToast('App update ready. Finish your record, then reopen MYCAR.');
                }
            });
            window.addEventListener('load',async()=>{
                try {
                    const registration=await navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'});
                    await registration.update();
                    // Check on foreground return; throttle via browser's update logic.
                    document.addEventListener('visibilitychange',()=>{
                        if(!document.hidden && navigator.onLine) registration.update().catch(console.warn);
                    });
                }catch(error){console.warn('App update check failed',error);}
            });
        }


        async function checkMYCARUpdates() {
            const status=document.getElementById('sv2-update-status');
            const button=document.getElementById('sv2-update-check');
            const report=msg=>{if(status)status.textContent=msg;else showToast(msg);};
            if(!navigator.onLine){report('Connect to internet to check for updates.');return;}
            if(button?.disabled)return;
            if(button)button.disabled=true;
            report('Checking for updates…');
            try{
                const registration=await navigator.serviceWorker?.getRegistration();
                if(!registration){report('Update service unavailable. Reopen MYCAR to try again.');return;}
                const before=navigator.serviceWorker.controller;
                await registration.update();
                if(registration.installing||registration.waiting||navigator.serviceWorker.controller!==before)
                    report('Update detected. Finish your work, sync, then close and reopen MYCAR to apply it.');
                else report('Update check complete. No new service worker detected.');
            }catch(error){console.warn('Update check failed',error);report('Unable to check for updates. Try again later.');}
            finally{if(button)button.disabled=false;}
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            const msgEl = document.getElementById('toast-msg');
            if (!toast || !msgEl) return;
            msgEl.textContent = msg;
            toast.classList.remove('opacity-0', 'pointer-events-none');
            setTimeout(() => {
                toast.classList.add('opacity-0', 'pointer-events-none');
            }, 2500);
        }

        function initYearFilter(initialDate) {
            const yearSelect = document.getElementById('filter-year');
            if (!yearSelect) return;
            const currentYear=(initialDate || new Date()).getFullYear();
            const selectedYear=initialDate ? String(currentYear) : yearSelect.value;
            const years = new Set(Array.from({length:6},(_,i)=>currentYear-i));
            if (/^\d{4}$/.test(selectedYear)) years.add(Number(selectedYear));
            for (const col of ['fuel','maintenance','tax','trips','other'])
                for (const entry of dbData[col] || []) {
                    const y=Number(String(entry.date||'').slice(0,4));
                    if (y >= 1900 && y <= currentYear+5) years.add(y);
                }
            yearSelect.innerHTML='<option value="all">All Years</option>'+
                [...years].sort((a,b)=>b-a).map(y=>`<option value="${y}">${y}</option>`).join('');
            yearSelect.value=selectedYear === 'all' || years.has(Number(selectedYear)) ? selectedYear : String(currentYear);
        }

        function loadData() {
            if (!STORAGE_KEY || !AuthManager.currentUser) return;
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                const parsed = saved ? JSON.parse(saved) : null;
                dbData = isValidBackup(parsed) ? parsed : newEmptyData();
                lastSavedSnapshot = JSON.parse(JSON.stringify(dbData));
            } catch (error) {
                console.warn('Could not read saved data', error);
                dbData = newEmptyData();
                lastSavedSnapshot = JSON.parse(JSON.stringify(dbData));
            }
        }

        function saveData() {
            if (!STORAGE_KEY || !AuthManager.currentUser) return;
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(dbData));
                if(lastSavedSnapshot) MYCARCloud.onLocalChange(lastSavedSnapshot,dbData);
                lastSavedSnapshot = JSON.parse(JSON.stringify(dbData));
            } catch(error) { alert('Unable to store changes locally. Export a backup and check storage settings.'); console.error(error); }
        }

        function getActiveVehicle() {
            let veh = dbData.vehicles.find(v => v.id === dbData.activeVehicleId);
            if (!veh && dbData.vehicles.length > 0) {
                dbData.activeVehicleId = dbData.vehicles[0].id;
                veh = dbData.vehicles[0];
            }
            return veh || { id: 'v1', name: 'My Car', plate: '-', defaultFuel: 'RON95', currentOdometer: 0, tireMileageLimit: 40000, lastTireChangeOdometer: 0 };
        }

        function updateVehicleSelector() {
            const select = document.getElementById('header-vehicle-select');
            const plateEl = document.getElementById('header-vehicle-plate');
            const vehLabel = document.getElementById('active-veh-label');
            if (!select) return;

            let html = '';
            dbData.vehicles.forEach(v => {
                html += `<option value="${v.id}" ${v.id === dbData.activeVehicleId ? 'selected' : ''}>${escapeHTML(v.name)}</option>`;
            });
            select.innerHTML = html;

            const activeVeh = getActiveVehicle();
            if (plateEl) plateEl.textContent = `Plate: ${activeVeh.plate || '-'}`;
            if (vehLabel) vehLabel.textContent = activeVeh.name;
        }

        function switchActiveVehicle(id) {
            window.MYCARService?.clear();
            closeModal();
            dbData.activeVehicleId = id;
            saveData();
            updateVehicleSelector();
            refreshActiveView();
            showToast("Switched vehicle");
        }

        let currentActiveTab = 'dashboard';

        function switchTab(tabId) {
            currentActiveTab = tabId;
            document.querySelectorAll('.tab-view').forEach(el => el.classList.add('hidden'));
            const target = document.getElementById(`tab-${tabId}`);
            if (target) target.classList.remove('hidden');

            ['dashboard', 'fuel', 'maintenance', 'tax', 'trips'].forEach(t => {
                const navBtn = document.getElementById(`nav-${t}`);
                if (!navBtn) return;
                if (t === tabId) {
                    navBtn.className = "flex flex-col items-center space-y-1 text-emerald-600 transition flex-1 py-1";
                } else {
                    navBtn.className = "flex flex-col items-center space-y-1 text-slate-400 hover:text-slate-600 transition flex-1 py-1";
                }
            });

            refreshActiveView();
            // The five tabs share #main-content as their scroll container.
            // Always open a selected tab at its heading, regardless of the prior tab position.
            const scrollRegion = document.getElementById('main-content');
            if (scrollRegion) {
                scrollRegion.scrollTop = 0;
                scrollRegion.scrollLeft = 0;
            }
        }

        function changeFilter() {
            refreshActiveView();
        }

        function getFilterCriteria() {
            const monthEl = document.getElementById('filter-month');
            const yearEl = document.getElementById('filter-year');
            return {
                month: monthEl ? monthEl.value : 'all',
                year: yearEl ? yearEl.value : 'all'
            };
        }

        function filterByDate(itemDate) {
            if (!itemDate) return true;
            const { month, year } = getFilterCriteria();
            const [itemY,monthNum] = String(itemDate).slice(0,10).split('-');
            const itemM = String(Number(monthNum)-1);

            if (month !== 'all' && itemM !== month) return false;
            if (year !== 'all' && itemY !== year) return false;
            return true;
        }

        function refreshActiveView() {
            updateRemindersBanner();
            window.MYCARService?.render();
            updateDashboard();
            renderFuelList();
            renderMaintenanceList();
            renderTaxList();
            renderTripList();
            renderOtherList();
            renderRecentActivities();
        }

        function updateRemindersBanner() {
            const banner = document.getElementById('reminders-banner');
            if (!banner) return;
            const activeVeh = getActiveVehicle();
            let html = '';

            // Check Tax expiry
            const taxes = dbData.tax.filter(t => t.vehicleId === activeVeh.id && t.expiry);
            // Most recent renewal by expense category supersedes older expiries.
            const latestByType = Object.values(taxes.reduce((acc,t) => {
                if (!acc[t.type] || String(t.date) > String(acc[t.type].date)) acc[t.type] = t;
                return acc;
            }, Object.create(null)));
            latestByType.forEach(t => {
                const expDate = new Date(t.expiry + 'T00:00:00');
                const today = new Date(localToday() + 'T00:00:00');
                const diffDays = Math.round((expDate - today) / 86400000);
                if (diffDays <= 30) {
                    html += `
                        <div class="bg-amber-50 border border-amber-200 p-3 rounded-2xl flex items-center justify-between text-xs text-amber-800">
                            <div class="flex items-center space-x-2">
                                <svg aria-hidden="true" focusable="false" class="app-icon text-amber-600" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg>
                                <span><strong>${escapeHTML(t.type)}</strong> expires in ${diffDays < 0 ? `EXPIRED ${Math.abs(diffDays)} days ago` : (diffDays === 0 ? 'TODAY' : diffDays + ' days')} (${escapeHTML(t.expiry)})</span>
                            </div>
                            <button onclick="switchTab('tax')" class="font-bold underline">View</button>
                        </div>
                    `;
                }
            });

            // Tire alerts are rendered by MYCARService from the existing tire forecast state.

            banner.innerHTML = html;
        }

        function updateDashboard() {
            const activeVeh = getActiveVehicle();
            const fuels = dbData.fuel.filter(f => f.vehicleId === activeVeh.id && filterByDate(f.date));
            const maints = dbData.maintenance.filter(m => m.vehicleId === activeVeh.id && filterByDate(m.date));
            const taxes = dbData.tax.filter(t => t.vehicleId === activeVeh.id && filterByDate(t.date));
            const trips = dbData.trips.filter(tr => tr.vehicleId === activeVeh.id && filterByDate(tr.date));
            const others = dbData.other.filter(o => o.vehicleId === activeVeh.id && filterByDate(o.date));

            const totalFuel = fuels.reduce((acc, cur) => acc + (Number(cur.cost) || 0), 0);
            const totalMaint = maints.reduce((acc, cur) => acc + (Number(cur.cost) || 0), 0);
            const totalTax = taxes.reduce((acc, cur) => acc + (Number(cur.cost) || 0), 0);
            const totalOther = others.reduce((acc, cur) => acc + (Number(cur.cost) || 0), 0) + trips.reduce((acc, cur) => acc + (Number(cur.cost) || 0), 0);

            const grandTotal = totalFuel + totalMaint + totalTax + totalOther;

            const totalDistance = trips.reduce((acc, cur) => acc + (Number(cur.distance) || 0), 0);
            // Cumulative odometer is NOT the same as the sum of logged journeys.
            // Show the latest measured odometer within the selected period. For all-time
            // views, include the stored current odometer when it is the latest reading.
            const readings = [
              ...fuels.map(x => ({date:x.date, odo:Number(x.odometer)})),
              ...maints.map(x => ({date:x.date, odo:Number(x.odometer)})),
              ...trips.map(x => ({date:x.date, odo:Number(x.endOdometer)}))
            ].filter(x => x.date && x.odo > 0 && Number.isFinite(x.odo));
            readings.sort((a,b) => a.date.localeCompare(b.date) || a.odo-b.odo);
            const recordedOdo=readings.length ? readings[readings.length-1].odo : null;
            const criteria=getFilterCriteria();
            const allPeriods=criteria.year==='all' && criteria.month==='all';
            const odometer=allPeriods ? Math.max(Number(activeVeh.currentOdometer)||0,recordedOdo||0) : recordedOdo;
            const avgEff = getEfficiencyForPeriod(activeVeh.id);

            const sumCostEl = document.getElementById('sum-total-cost');
            const sumDistEl = document.getElementById('sum-total-distance');
            const sumEffEl = document.getElementById('sum-avg-efficiency');

            if (sumCostEl) sumCostEl.textContent = money(grandTotal);
            if (sumDistEl) sumDistEl.textContent = odometer == null ? '—' : `${odometer.toLocaleString('en-US')} km`;
            const tripSumEl = document.getElementById('sum-trip-distance');
            if (tripSumEl) tripSumEl.textContent = `Logged trips: ${totalDistance.toLocaleString('en-US')} km`;
            if (sumEffEl) sumEffEl.textContent = avgEff === '—' ? '—' : `${avgEff} km/L`;

            const cfCost = document.getElementById('card-fuel-cost');
            const cfCount = document.getElementById('card-fuel-count');
            if (cfCost) cfCost.textContent = money(totalFuel);
            if (cfCount) cfCount.textContent = `${fuels.length} logs`;

            const cmCost = document.getElementById('card-maint-cost');
            const cmCount = document.getElementById('card-maint-count');
            if (cmCost) cmCost.textContent = money(totalMaint);
            if (cmCount) cmCount.textContent = `${maints.length} logs`;

            const ctCost = document.getElementById('card-tax-cost');
            const ctCount = document.getElementById('card-tax-count');
            if (ctCost) ctCost.textContent = money(totalTax + others.reduce((sum, item) => sum + (Number(item.cost) || 0), 0));
            if (ctCount) ctCount.textContent = `${taxes.length + others.length} logs`;

            const coCost = document.getElementById('card-other-cost');
            const coCount = document.getElementById('card-other-count');
            if (coCost) coCost.textContent = `${totalDistance.toLocaleString('en-US')} km`;
            if (coCount) coCount.textContent = `${trips.length} trips`;
            renderMonthlyTrends();
        }

        function renderFuelList() {
            const container = document.getElementById('fuel-list');
            if (!container) return;
            const activeVeh = getActiveVehicle();
            const list = dbData.fuel.filter(f => f.vehicleId === activeVeh.id && filterByDate(f.date)).sort((a,b) => new Date(b.date) - new Date(a.date));

            if (list.length === 0) {
                container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">No fuel records found for this period.</div>`;
                return;
            }

            let html = '';
            const intervalMap=new Map(fuelIntervals(activeVeh.id).map(x=>[x.item.id,x]));
            list.forEach(item => {
                const interval=intervalMap.get(item.id);
                const estimate=interval?.distance!=null ? `<p class="mc-fuel-interval">${fmtCount(interval.distance)} km${interval.rate!=null?' · ~'+interval.rate.toFixed(1)+' km/L':''}</p>` : '';
                html += `
                    <div class="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                                <svg aria-hidden="true" focusable="false" class="app-icon text-sm" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M32 64C32 28.7 60.7 0 96 0L256 0c35.3 0 64 28.7 64 64l0 192 8 0c48.6 0 88 39.4 88 88l0 32c0 13.3 10.7 24 24 24s24-10.7 24-24l0-154c-27.6-7.1-48-32.2-48-62l0-64L384 64c-8.8-8.8-8.8-23.2 0-32s23.2-8.8 32 0l77.3 77.3c12 12 18.7 28.3 18.7 45.3l0 13.5 0 24 0 32 0 152c0 39.8-32.2 72-72 72s-72-32.2-72-72l0-32c0-22.1-17.9-40-40-40l-8 0 0 144c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32L32 64zM96 80l0 96c0 8.8 7.2 16 16 16l128 0c8.8 0 16-7.2 16-16l0-96c0-8.8-7.2-16-16-16L112 64c-8.8 0-16 7.2-16 16z"></path></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-xs">${escapeHTML(item.fuelType || 'RON95')} • ${item.liters} L</h4>
                                <p class="text-[10px] text-slate-500">${item.date} | ${escapeHTML(item.notes||item.station||'')} (${fmtCount(item.odometer)} km)</p>
                                ${estimate}
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <span class="font-bold text-slate-900 text-sm">${money(item.cost)}</span>
                            <button onclick="editItem('fuel', '${item.id}')" title="Edit" aria-label="Edit record" class="text-emerald-600 hover:text-emerald-800 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></button>
                            <button onclick="deleteItem('fuel', '${item.id}')" class="text-slate-400 hover:text-rose-600 text-xs w-7 h-7 inline-flex items-center justify-center">
                                <svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg>
                            </button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        function renderMaintenanceList() {
            const container = document.getElementById('maintenance-list');
            if (!container) return;
            const activeVeh = getActiveVehicle();
            const list = dbData.maintenance.filter(m => m.vehicleId === activeVeh.id && filterByDate(m.date)).sort((a,b) => new Date(b.date) - new Date(a.date));

            if (list.length === 0) {
                container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">No maintenance records found.</div>`;
                return;
            }

            let html = '';
            list.forEach(item => {
                html += `
                    <div class="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                <svg aria-hidden="true" focusable="false" class="app-icon text-sm" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M352 320c88.4 0 160-71.6 160-160c0-15.3-2.2-30.1-6.2-44.2c-3.1-10.8-16.4-13.2-24.3-5.3l-76.8 76.8c-3 3-7.1 4.7-11.3 4.7L336 192c-8.8 0-16-7.2-16-16l0-57.4c0-4.2 1.7-8.3 4.7-11.3l76.8-76.8c7.9-7.9 5.4-21.2-5.3-24.3C382.1 2.2 367.3 0 352 0C263.6 0 192 71.6 192 160c0 19.1 3.4 37.5 9.5 54.5L19.9 396.1C7.2 408.8 0 426.1 0 444.1C0 481.6 30.4 512 67.9 512c18 0 35.3-7.2 48-19.9L297.5 310.5c17 6.2 35.4 9.5 54.5 9.5zM80 408a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"></path></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-xs">${escapeHTML(isTollExpense(item.type)?'Toll Fee':isParkingExpense(item.type)?'Parking':item.type)}</h4>
                                <p class="text-[10px] text-slate-500">${item.date} | ${escapeHTML(item.garage || 'Workshop')} (${item.odometer} km)</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <span class="font-bold text-slate-900 text-sm">${money(item.cost)}</span>
                            <button onclick="editItem('maintenance', '${item.id}')" title="Edit" aria-label="Edit record" class="text-emerald-600 hover:text-emerald-800 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></button>
                            <button onclick="deleteItem('maintenance', '${item.id}')" class="text-slate-400 hover:text-rose-600 text-xs w-7 h-7 inline-flex items-center justify-center">
                                <svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg>
                            </button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        function renderTaxList() {
            const container = document.getElementById('tax-list');
            if (!container) return;
            const activeVeh = getActiveVehicle();
            const list = dbData.tax.filter(t => t.vehicleId === activeVeh.id && filterByDate(t.date)).sort((a,b) => new Date(b.date) - new Date(a.date));

            if (list.length === 0) {
                container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">No expenses found for this period.</div>`;
                return;
            }

            let html = '';
            list.forEach(item => {
                html += `
                    <div class="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                                <svg aria-hidden="true" focusable="false" class="app-icon text-sm" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-288-128 0c-17.7 0-32-14.3-32-32L224 0 64 0zM256 0l0 128 128 0L256 0zM64 80c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L80 96c-8.8 0-16-7.2-16-16zm0 64c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-64 0c-8.8 0-16-7.2-16-16zm128 72c8.8 0 16 7.2 16 16l0 17.3c8.5 1.2 16.7 3.1 24.1 5.1c8.5 2.3 13.6 11 11.3 19.6s-11 13.6-19.6 11.3c-11.1-3-22-5.2-32.1-5.3c-8.4-.1-17.4 1.8-23.6 5.5c-5.7 3.4-8.1 7.3-8.1 12.8c0 3.7 1.3 6.5 7.3 10.1c6.9 4.1 16.6 7.1 29.2 10.9l.5 .1s0 0 0 0s0 0 0 0c11.3 3.4 25.3 7.6 36.3 14.6c12.1 7.6 22.4 19.7 22.7 38.2c.3 19.3-9.6 33.3-22.9 41.6c-7.7 4.8-16.4 7.6-25.1 9.1l0 17.1c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-17.8c-11.2-2.1-21.7-5.7-30.9-8.9c0 0 0 0 0 0c-2.1-.7-4.2-1.4-6.2-2.1c-8.4-2.8-12.9-11.9-10.1-20.2s11.9-12.9 20.2-10.1c2.5 .8 4.8 1.6 7.1 2.4c0 0 0 0 0 0s0 0 0 0s0 0 0 0c13.6 4.6 24.6 8.4 36.3 8.7c9.1 .3 17.9-1.7 23.7-5.3c5.1-3.2 7.9-7.3 7.8-14c-.1-4.6-1.8-7.8-7.7-11.6c-6.8-4.3-16.5-7.4-29-11.2l-1.6-.5s0 0 0 0c-11-3.3-24.3-7.3-34.8-13.7c-12-7.2-22.6-18.9-22.7-37.3c-.1-19.4 10.8-32.8 23.8-40.5c7.5-4.4 15.8-7.2 24.1-8.7l0-17.3c0-8.8 7.2-16 16-16z"></path></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-xs">${escapeHTML(item.type)}</h4>
                                <p class="text-[10px] text-slate-500">${escapeHTML(item.date)}${isTermExpense(item.type) && item.expiry ? ' | Expires: '+escapeHTML(item.expiry):''}${item.time?' · '+escapeHTML(item.time):''}${item.notes?' · '+escapeHTML(item.notes):''}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <span class="font-bold text-slate-900 text-sm">${money(item.cost)}</span>
                            <button onclick="editItem('tax', '${item.id}')" title="Edit" aria-label="Edit record" class="text-emerald-600 hover:text-emerald-800 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></button>
                            <button onclick="deleteItem('tax', '${item.id}')" class="text-slate-400 hover:text-rose-600 text-xs w-7 h-7 inline-flex items-center justify-center">
                                <svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg>
                            </button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        function renderTripList() {
            const container = document.getElementById('trip-list');
            if (!container) return;
            const activeVeh = getActiveVehicle();
            const list = dbData.trips.filter(tr => tr.vehicleId === activeVeh.id && filterByDate(tr.date)).sort((a,b) => new Date(b.date) - new Date(a.date));

            if (list.length === 0) {
                container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">No trip logs found.</div>`;
                return;
            }

            let html = '';
            list.forEach(item => {
                html += `
                    <div class="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                                <svg aria-hidden="true" focusable="false" class="app-icon text-sm" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M512 96c0 50.2-59.1 125.1-84.6 155c-3.8 4.4-9.4 6.1-14.5 5L320 256c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c53 0 96 43 96 96s-43 96-96 96l-276.4 0c8.7-9.9 19.3-22.6 30-36.8c6.3-8.4 12.8-17.6 19-27.2L416 448c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0c-53 0-96-43-96-96s43-96 96-96l39.8 0c-21-31.5-39.8-67.7-39.8-96c0-53 43-96 96-96s96 43 96 96zM117.1 489.1c-3.8 4.3-7.2 8.1-10.1 11.3l-1.8 2-.2-.2c-6 4.6-14.6 4-20-1.8C59.8 473 0 402.5 0 352c0-53 43-96 96-96s96 43 96 96c0 30-21.1 67-43.5 97.9c-10.7 14.7-21.7 28-30.8 38.5l-.6 .7zM128 352a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM416 128a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-xs">${escapeHTML(item.purpose)}</h4>
                                <p class="text-[10px] text-slate-500">${item.date}</p>
                                <p class="mc-trip-odometer">${item.startOdometer} ➔ ${item.endOdometer}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <span class="font-bold text-slate-900 text-sm">${item.distance} km</span>
                            <button onclick="editItem('trips', '${item.id}')" title="Edit" aria-label="Edit record" class="text-emerald-600 hover:text-emerald-800 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></button>
                            <button onclick="deleteItem('trips', '${item.id}')" class="text-slate-400 hover:text-rose-600 text-xs w-7 h-7 inline-flex items-center justify-center">
                                <svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg>
                            </button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        function renderOtherList() {
            const container = document.getElementById('other-list');
            if (!container) return;
            const activeVeh = getActiveVehicle();
            const list = dbData.other.filter(o => o.vehicleId === activeVeh.id && filterByDate(o.date)).sort((a,b) => new Date(b.date) - new Date(a.date));

            if (list.length === 0) {
                container.innerHTML = `<div class="text-center py-6 text-xs text-slate-400 bg-white rounded-2xl border border-slate-200">No other expenses found.</div>`;
                return;
            }

            let html = '';
            list.forEach(item => {
                html += `
                    <div class="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center font-bold">
                                <svg aria-hidden="true" focusable="false" class="app-icon text-sm" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M14 2.2C22.5-1.7 32.5-.3 39.6 5.8L80 40.4 120.4 5.8c9-7.7 22.3-7.7 31.2 0L192 40.4 232.4 5.8c9-7.7 22.3-7.7 31.2 0L304 40.4 344.4 5.8c7.1-6.1 17.1-7.5 25.6-3.6s14 12.4 14 21.8l0 464c0 9.4-5.5 17.9-14 21.8s-18.5 2.5-25.6-3.6L304 471.6l-40.4 34.6c-9 7.7-22.3 7.7-31.2 0L192 471.6l-40.4 34.6c-9 7.7-22.3 7.7-31.2 0L80 471.6 39.6 506.2c-7.1 6.1-17.1 7.5-25.6 3.6S0 497.4 0 488L0 24C0 14.6 5.5 6.1 14 2.2zM96 144c-8.8 0-16 7.2-16 16s7.2 16 16 16l192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16L96 144zM80 352c0 8.8 7.2 16 16 16l192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16L96 336c-8.8 0-16 7.2-16 16zM96 240c-8.8 0-16 7.2-16 16s7.2 16 16 16l192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16L96 240z"></path></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-xs">${escapeHTML(item.description)}</h4>
                                <p class="text-[10px] text-slate-500">${item.date} | ${escapeHTML(item.notes || '-')}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <span class="font-bold text-slate-900 text-sm">${money(item.cost)}</span>
                            <button onclick="editItem('other', '${item.id}')" title="Edit" aria-label="Edit record" class="text-emerald-600 hover:text-emerald-800 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></button>
                            <button onclick="deleteItem('other', '${item.id}')" class="text-slate-400 hover:text-rose-600 text-xs w-7 h-7 inline-flex items-center justify-center">
                                <svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg>
                            </button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        function renderRecentActivities() {
            const container = document.getElementById('recent-activities-list');
            if (!container) return;
            const activeVeh = getActiveVehicle();

            let all = [];
            dbData.fuel.filter(f => f.vehicleId === activeVeh.id).forEach(x => all.push({...x, cat: 'fuel'}));
            dbData.maintenance.filter(m => m.vehicleId === activeVeh.id).forEach(x => all.push({...x, cat: 'maintenance'}));
            dbData.tax.filter(t => t.vehicleId === activeVeh.id).forEach(x => all.push({...x, cat: 'tax'}));
            dbData.trips.filter(tr => tr.vehicleId === activeVeh.id).forEach(x => all.push({...x, cat: 'trips'}));
            dbData.other.filter(o => o.vehicleId === activeVeh.id).forEach(x => all.push({...x, cat: 'other'}));

            all.sort((a,b) => new Date(b.date) - new Date(a.date));
            const recent = all.slice(0, 4);

            if (recent.length === 0) {
                container.innerHTML = `<p class="text-xs text-slate-400 text-center py-2">No activities recorded yet.</p>`;
                return;
            }

            let html = '';
            recent.forEach(item => {
                let title = item.fuelType || item.type || item.purpose || item.description || 'Expense';
                let costStr = item.cost ? `${money(item.cost)}` : `${item.distance || 0} km`;
                let iconClass = item.cat === 'fuel' ? 'fa-gas-pump text-orange-600 bg-orange-100' :
                                item.cat === 'maintenance' ? 'fa-wrench text-blue-600 bg-blue-100' :
                                item.cat === 'tax' ? 'fa-file-invoice-dollar text-purple-600 bg-purple-100' :
                                item.cat === 'trips' ? 'fa-route text-rose-600 bg-rose-100' : 'fa-receipt text-slate-600 bg-slate-100';

                html += `
                    <div class="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                        <div class="flex items-center space-x-2.5">
                            <div class="w-8 h-8 rounded-lg flex items-center justify-center font-bold ${iconClass}">
                                ${iconSVG(iconClass.split(' ')[0], 'text-xs')}
                            </div>
                            <div>
                                <p class="text-xs font-bold text-slate-800">${escapeHTML(title)}</p>
                                <p class="text-[10px] text-slate-400">${item.date}</p>
                            </div>
                        </div>
                        <span class="text-xs font-bold text-slate-900">${costStr}</span>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        const isTermExpense = type => /road tax|insurance/i.test(String(type||''));
        const isTollExpense = type => /toll|rfid|smarttag/i.test(String(type||''));
        const isParkingExpense = type => /parking/i.test(String(type||''));
        function updateExpenseFields() {
          const select=document.getElementById('tax-type');if(!select)return;
          const type=select.value;
          const term=isTermExpense(type),quick=isTollExpense(type)||isParkingExpense(type);
          const expiry=document.getElementById('tax-expiry-group');
          const time=document.getElementById('tax-time-group');
          const again=document.getElementById('expense-add-another');
          expiry.hidden=!term;time.hidden=!quick;again.hidden=!quick;
          if(!term)document.getElementById('tax-expiry').value='';
          const label=document.getElementById('tax-notes-label'),field=document.getElementById('tax-notes');
          if(isTollExpense(type)){label.textContent='Toll plaza / route';field.placeholder='e.g. Kapar Barrier / PLUS';}
          else if(isParkingExpense(type)){label.textContent='Parking location';field.placeholder='e.g. Mall car park / zone';}
          else if(term){label.textContent='Provider / policy reference';field.placeholder='e.g. JPJ / insurance company';}
          else {label.textContent='Expense description / notes';field.placeholder='Describe the expense';}
          const title=document.getElementById('modal-title');
          title.textContent=(document.getElementById('form-id').value?'Edit ':'Add ')+(quick?(isParkingExpense(type)?'Parking':'Toll'):'Vehicle Expense')+' Record';
        }
        function saveAndAddAnotherExpense() {
          if(document.getElementById('form-type').value!=='tax')return;
          const type=document.getElementById('tax-type').value;
          const date=document.getElementById('field-date').value;
          if(!document.getElementById('entry-form').reportValidity())return;
          const saved=handleFormSubmit({preventDefault(){}});
          if(saved===false)return;
          openModal('tax');
          document.getElementById('field-date').value=date;
          document.getElementById('tax-type').value=type;
          updateExpenseFields();
          document.getElementById('tax-cost').focus();
        }
        function openModal(type) {
            const modal = document.getElementById('app-modal');
            const titleEl = document.getElementById('modal-title');
            const formTypeEl = document.getElementById('form-type');
            const dateEl = document.getElementById('field-date');
            if (!modal) return;

            window.MYCARIntegratedOCR?.reset();
            document.getElementById('entry-form').reset();
            document.getElementById('form-id').value='';
            document.getElementById('trip-start-odo').dataset.autoStart='';
            formTypeEl.value = type;
            dateEl.value = localToday();
            document.getElementById('receipt-preview').classList.add('hidden');
            document.getElementById('receipt-status').classList.add('hidden');

            document.querySelectorAll('.form-section').forEach(sec => sec.classList.add('hidden'));
            const activeSec = document.getElementById(`fields-${type === 'trip' ? 'trip' : type}`);
            if (activeSec) activeSec.classList.remove('hidden');

            titleEl.textContent = `Add ${type.charAt(0).toUpperCase() + type.slice(1)} Record`;

            // Pre-fill active vehicle fuel type if fuel modal
            if (type === 'fuel') {
                const activeVeh = getActiveVehicle();
                const fuelSel = document.getElementById('fuel-type-name');
                if (fuelSel && activeVeh.defaultFuel) {
                    fuelSel.value = activeVeh.defaultFuel;
                }
                const odoIn = document.getElementById('fuel-odometer');
                if (odoIn && activeVeh.currentOdometer) {
                    odoIn.value = activeVeh.currentOdometer;
                }
                estimateFuelForm();
            }

            if(type==='tax') {document.getElementById('tax-type').value='Toll Pass / RFID / SmartTAG';updateExpenseFields();}
            if (type === 'trip') fillSuggestedTripStart(true);
            window.MYCARService?.resetControl();
            modal.classList.remove('hidden');
        }

        // For a new journey, use the most recent preceding journey's END odometer.
        // Never overwrite a manually edited start value or an existing record.
        function fillSuggestedTripStart(force=false) {
            const id=document.getElementById('form-id').value;
            if(id) return;
            const field=document.getElementById('trip-start-odo');
            if(!field) return;
            if(!force && field.value && field.dataset.autoStart!=='yes') return;
            const date=document.getElementById('field-date').value;
            const car=getActiveVehicle();
            const previous=dbData.trips.filter(t => t.vehicleId===car.id && t.date<=date && Number(t.endOdometer)>0)
                .sort((a,b)=> b.date.localeCompare(a.date) || Number(b.endOdometer)-Number(a.endOdometer))[0];
            if(previous) {
                field.value=previous.endOdometer;
                field.dataset.autoStart='yes';
                document.getElementById('trip-start-hint').textContent=`Auto-filled from previous trip (${previous.date}).`;
            } else {
                if(field.dataset.autoStart==='yes') field.value='';
                field.dataset.autoStart='';
                document.getElementById('trip-start-hint').textContent='No earlier trip found. Enter starting odometer manually.';
            }
        }

        function closeModal() {
            window.MYCARIntegratedOCR?.reset();
            const modal = document.getElementById('app-modal');
            if (modal) modal.classList.add('hidden');
        }

        function openVehicleModal() {
            document.getElementById('vehicle-form').reset();
            document.getElementById('veh-id').value='';
            document.getElementById('veh-form-title').textContent='Add New Vehicle';
            renderVehicleManagementList();
            const modal = document.getElementById('vehicle-modal');
            if (modal) modal.classList.remove('hidden');
        }

        function closeVehicleModal() {
            const modal = document.getElementById('vehicle-modal');
            if (modal) modal.classList.add('hidden');
        }

        function openLogoModal() {
            const modal = document.getElementById('logo-modal');
            if (modal) modal.classList.remove('hidden');
        }

        function closeLogoModal() {
            const modal = document.getElementById('logo-modal');
            if (modal) modal.classList.add('hidden');
        }

        function openSettingsModal() {
            MYCARCurrency.init();
            const modal = document.getElementById('settings-modal');
            if (modal) modal.classList.remove('hidden');
            window.MYCARSettingsV2?.open();
        }

        function closeSettingsModal() {
            const modal = document.getElementById('settings-modal');
            if (modal) modal.classList.add('hidden');
            window.MYCARSettingsV2?.close();
        }

        window.MYCARReceiptContext=()=>{
            const vehicle=getActiveVehicle();
            if(!STORAGE_KEY||!AuthManager.currentUser||STORAGE_KEY!==`mycar_auth_v1:${AuthManager.projectId}:${AuthManager.currentUser.id}`||!dbData.vehicles.some(v=>v.id===vehicle.id)||document.getElementById('app-modal').classList.contains('hidden')||document.getElementById('form-type').value!=='fuel')return null;
            return {account:STORAGE_KEY,vehicle:{...vehicle},records:dbData.fuel,id:document.getElementById('form-id').value,today:localToday(),refresh:estimateFuelForm};
        };
        function previewReceipt(event) {
            if(window.MYCARIntegratedOCR)return window.MYCARIntegratedOCR.scan(event);
            const file = event.target.files?.[0];
            if (!file) return;
            const status=document.getElementById('receipt-status');
            const preview=document.getElementById('receipt-preview');
            if (!file.type.startsWith('image/')) {
                status.textContent='Choose an image file.';
                status.classList.remove('hidden');
                return;
            }
            const reader=new FileReader();
            reader.onload=()=> {
                preview.src=reader.result;
                preview.classList.remove('hidden');
                status.textContent='Photo preview only. Verify and enter actual values manually; photos are not stored.';
                status.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
        function editItem(collection,id) {
            const item=dbData[collection]?.find(x=>x.id===id);
            if (!item) return;
            const type=collection==='trips' ? 'trip' : collection;
            openModal(type);
            document.getElementById('form-id').value=id;
            document.getElementById('modal-title').textContent='Edit '+type+' Record';
            const put=(field,value)=>{const el=document.getElementById(field);if(el) el.value=value ?? '';};
            put('field-date',item.date);
            if(type==='fuel') {
                put('fuel-odometer',item.odometer); put('fuel-liters',item.liters);
                put('fuel-cost',item.cost); put('fuel-type-name',item.fuelType);
                put('fuel-station',item.station||item.notes||'');
                estimateFuelForm();
            } else if(type==='maintenance') {
                put('maint-odometer',item.odometer); put('maint-cost',item.cost); put('maint-type',item.type);
                put('maint-garage',item.garage); put('maint-notes',item.notes);
                window.MYCARService?.resetControl();
            } else if(type==='tax') {
                // Preserve imported types when editing older statements.
            const typeSelect=document.getElementById('tax-type');
            if(item.type && !Array.from(typeSelect.options).some(o=>o.value===item.type)) {
              const opt=new Option(item.type,item.type);typeSelect.add(opt);
            }
            put('tax-type',item.type); put('tax-cost',item.cost); put('tax-expiry',item.expiry); put('tax-notes',item.notes);
            put('tax-time',item.time);updateExpenseFields();
            } else if(type==='trip') {
                put('trip-purpose',item.purpose);put('trip-start-odo',item.startOdometer);
                put('trip-end-odo',item.endOdometer);put('trip-notes',item.notes);
            } else if(type==='other') {
                put('other-desc',item.description);put('other-cost',item.cost);put('other-notes',item.notes);
            }
        }

        function handleFormSubmit(event) {
            event.preventDefault();
            const type = document.getElementById('form-type').value;
            const date = document.getElementById('field-date').value;
            const activeVeh = getActiveVehicle();
            const id = document.getElementById('form-id').value || uniqueId();

            if (type === 'fuel') {
                const odo = Number(document.getElementById('fuel-odometer').value) || 0;
                const liters = Number(document.getElementById('fuel-liters').value) || 0;
                const cost = Number(document.getElementById('fuel-cost').value) || 0;
                const fuelType = document.getElementById('fuel-type-name').value;
                const station = document.getElementById('fuel-station').value;

                if (!(odo > 0 && liters > 0 && cost >= 0)) { alert('Enter an odometer, positive litres, and a valid cost.'); return; }
                if(window.MYCARIntegratedOCR&&!window.MYCARIntegratedOCR.beforeSave(window.MYCARReceiptContext()))return false;
                upsertRecord('fuel', { id, vehicleId: activeVeh.id, date, odometer: odo, liters, cost, fuelType, station, notes: station });
                if (odo > activeVeh.currentOdometer) {
                    activeVeh.currentOdometer = odo;
                }
                activeVeh.defaultFuel = fuelType;
            } else if (type === 'maintenance') {
                const odo = Number(document.getElementById('maint-odometer').value) || 0;
                const cost = Number(document.getElementById('maint-cost').value) || 0;
                const mType = document.getElementById('maint-type').value;
                const garage = document.getElementById('maint-garage').value;
                const notes = document.getElementById('maint-notes').value;

                if(window.MYCARService && !window.MYCARService.beforeMaintenance(activeVeh,{id,date,odometer:odo,type:mType}))return false;
                upsertRecord('maintenance', { id, vehicleId: activeVeh.id, date, odometer: odo, cost, type: mType, garage, notes });
                if (mType === 'Tire Replacement') {
                    activeVeh.lastTireChangeOdometer = odo;
                }
                if (odo > activeVeh.currentOdometer) {
                    activeVeh.currentOdometer = odo;
                }
            } else if (type === 'tax') {
                const tType = document.getElementById('tax-type').value;
                const cost = Number(document.getElementById('tax-cost').value) || 0;
                const expiry = isTermExpense(tType) ? document.getElementById('tax-expiry').value : '';
                const notes = document.getElementById('tax-notes').value.trim();
                const time = (isTollExpense(tType)||isParkingExpense(tType)) ? document.getElementById('tax-time').value : '';
                if(!Number.isFinite(cost)||cost<=0){alert('Please enter a positive expense amount.');return false;}
                // Unique record ID per toll gate, including multiple payments on one date.
                upsertRecord('tax', { id, vehicleId: activeVeh.id, date, type: tType, cost, expiry, notes, time });
            } else if (type === 'trip') {
                const purpose = document.getElementById('trip-purpose').value;
                const startOdo = Number(document.getElementById('trip-start-odo').value) || 0;
                const endOdo = Number(document.getElementById('trip-end-odo').value) || 0;
                const notes = document.getElementById('trip-notes').value;
                if (!(endOdo >= startOdo && endOdo > 0)) { alert('End odometer must be greater than or equal to start odometer.'); return; }
                const distance = endOdo-startOdo;

                upsertRecord('trips', { id, vehicleId: activeVeh.id, date, purpose, startOdometer: startOdo, endOdometer: endOdo, distance, notes, cost: 0 });
                if (endOdo > activeVeh.currentOdometer) {
                    activeVeh.currentOdometer = endOdo;
                }
            } else if (type === 'other') {
                const desc = document.getElementById('other-desc').value;
                const cost = Number(document.getElementById('other-cost').value) || 0;
                const notes = document.getElementById('other-notes').value;

                upsertRecord('other', { id, vehicleId: activeVeh.id, date, description: desc, cost, notes });
            }

            saveData();
            closeModal();
            updateVehicleSelector();
            refreshActiveView();
            showToast("Record saved successfully");
            return true;
        }

        function deleteItem(collection, id) {
            if (!confirm("Are you sure you want to delete this record?")) return;
            dbData[collection] = dbData[collection].filter(x => x.id !== id);
            saveData();
            refreshActiveView();
            showToast("Record deleted");
        }

        function renderVehicleManagementList() {
            const container = document.getElementById('vehicle-list-container');
            if (!container) return;

            const accountKey = STORAGE_KEY;
            const accountId = AuthManager.currentUser?.id;
            const activeId = dbData.activeVehicleId;
            const photoUrl = activeId ? MYCARVehiclePhotos.activeFleetPhotoUrl(activeId) : null;
            let html = '';
            dbData.vehicles.forEach(v => {
                const isSelected = v.id === activeId;
                html += `
                    <div class="bg-slate-50 border ${isSelected ? 'border-emerald-500 ring-1 ring-emerald-500' : 'border-slate-200'} p-3 rounded-2xl flex items-center justify-between">
                        <div class="mc-fleet-content">
                            <h4 class="font-bold text-slate-800 text-xs">${escapeHTML(v.name)} ${isSelected ? '<span class="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded ml-1">Active</span>' : ''}</h4>
                            ${isSelected ? `<p class="mc-fleet-meta text-slate-500">
                                <span>Plate: ${escapeHTML(v.plate)}</span>
                                <span>Fuel: ${escapeHTML(v.defaultFuel)}</span>
                                <span>Odo: <span class="mc-fleet-distance">${escapeHTML(
                                    Number.isFinite(v.currentOdometer) && v.currentOdometer >= 0
                                        ? v.currentOdometer.toLocaleString(undefined, { maximumSignificantDigits: 21 })
                                        : String(v.currentOdometer)
                                )} km</span></span>
                            </p>` : `<p class="text-[10px] text-slate-500">Plate: ${escapeHTML(v.plate)} | Fuel: ${escapeHTML(v.defaultFuel)} | Odo: ${escapeHTML(String(v.currentOdometer))} km</p>`}
                        </div>
                        <div class="flex items-center space-x-2">
                            ${!isSelected ? `<button onclick="switchActiveVehicle('${v.id}')" class="text-[10px] bg-slate-900 text-white px-2 py-1 rounded-lg font-bold">Select</button>` : ''}
                            <button onclick="editVehicle('${v.id}')" aria-label="Edit vehicle" title="Edit vehicle" class="text-emerald-600 hover:text-emerald-800 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"></path></svg></button>
                            <button onclick="deleteVehicle('${v.id}')" aria-label="Delete vehicle" class="text-rose-500 hover:text-rose-700 text-xs w-7 h-7 inline-flex items-center justify-center"><svg aria-hidden="true" focusable="false" class="app-icon " viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
            const shell = document.getElementById('mycar-app-shell');
            const modal = document.getElementById('vehicle-modal');
            const selector = document.getElementById('header-vehicle-select');
            const activeCard = container.querySelector('.border-emerald-500');
            if (activeCard && photoUrl) {
                const photo = document.createElement('img');
                photo.className = 'mc-fleet-photo';
                photo.alt = '';
                photo.hidden = true;
                photo.addEventListener('error', () => photo.remove(), {once:true});
                photo.addEventListener('load', () => {
                    if (photo.isConnected && STORAGE_KEY === accountKey &&
                        MYCARVehiclePhotos.activeFleetPhotoUrl(activeId) === photoUrl &&
                        !shell.hidden && !modal.classList.contains('hidden')) photo.hidden = false;
                    else photo.remove();
                }, {once:true});
                activeCard.append(photo);
                photo.src = photoUrl;
            }
            const firstRow = container.firstElementChild;
            if (!firstRow) return;

            // The existing selector refresh and shell visibility signal account and vehicle changes.
            const observer = new MutationObserver(() => {
                if (container.firstElementChild !== firstRow) {
                    observer.disconnect();
                } else if (shell.hidden || STORAGE_KEY !== accountKey || AuthManager.currentUser?.id !== accountId) {
                    observer.disconnect();
                    container.replaceChildren();
                    closeVehicleModal();
                } else if (modal.classList.contains('hidden')) {
                    observer.disconnect();
                    activeCard?.querySelector('.mc-fleet-photo')?.remove();
                } else if (dbData.activeVehicleId !== activeId ||
                           (activeId && MYCARVehiclePhotos.activeFleetPhotoUrl(activeId) !== photoUrl)) {
                    const hadFocus = container.contains(document.activeElement);
                    observer.disconnect();
                    renderVehicleManagementList();
                    if (hadFocus) container.querySelector('.border-emerald-500 button[aria-label="Edit vehicle"]')?.focus();
                }
            });
            observer.observe(container, {childList:true});
            observer.observe(selector, {childList:true});
            observer.observe(shell, {attributes:true,attributeFilter:['hidden']});
            observer.observe(modal, {attributes:true,attributeFilter:['class']});
        }

        function editVehicle(id) {
            const veh=dbData.vehicles.find(v=>v.id===id);
            if (!veh) return;
            document.getElementById('veh-form-title').textContent='Edit Vehicle';
            document.getElementById('veh-id').value=id;
            for (const [field,value] of Object.entries({
                'veh-name':veh.name,'veh-plate':veh.plate,'veh-fuel':veh.defaultFuel,
                'veh-odo':veh.currentOdometer,'veh-tire-limit':veh.tireMileageLimit,
                'veh-last-tire-odo':veh.lastTireChangeOdometer
            })) document.getElementById(field).value=value ?? '';
        }
        function handleVehicleSubmit(event) {
            event.preventDefault();
            const name = document.getElementById('veh-name').value;
            const plate = document.getElementById('veh-plate').value;
            const fuel = document.getElementById('veh-fuel').value;
            const odo = Number(document.getElementById('veh-odo').value) || 0;
            const tireLimit = Number(document.getElementById('veh-tire-limit').value) || 40000;
            const lastTireOdo = Number(document.getElementById('veh-last-tire-odo').value) || 0;

            if (odo < 0 || tireLimit <= 0 || lastTireOdo < 0 || lastTireOdo > odo) {
                alert('Please check odometer and tyre mileage values.'); return;
            }
            const id = document.getElementById('veh-id').value || uniqueId('v');
            const data={ ...dbData.vehicles.find(v=>v.id===id), id, name:name.trim(), plate:plate.trim(), defaultFuel:fuel, currentOdometer:odo, tireMileageLimit:tireLimit, lastTireChangeOdometer:lastTireOdo };
            const index=dbData.vehicles.findIndex(v=>v.id===id);
            if(index>=0) dbData.vehicles[index]=data;
            else dbData.vehicles.push(data);
            dbData.activeVehicleId = id;

            saveData();
            updateVehicleSelector();
            closeVehicleModal();
            refreshActiveView();
            showToast("New vehicle added");

            document.getElementById('vehicle-form').reset();
            document.getElementById('veh-id').value='';
            document.getElementById('veh-form-title').textContent='Add New Vehicle';
        }

        function deleteVehicle(id) {
            if (dbData.vehicles.length <= 1) {
                alert("You must keep at least one vehicle in the system.");
                return;
            }
            if (!confirm("Delete this vehicle and all its associated logs?")) return;
            dbData.vehicles = dbData.vehicles.filter(v => v.id !== id);
            dbData.fuel = dbData.fuel.filter(f => f.vehicleId !== id);
            dbData.maintenance = dbData.maintenance.filter(m => m.vehicleId !== id);
            dbData.tax = dbData.tax.filter(t => t.vehicleId !== id);
            dbData.trips = dbData.trips.filter(tr => tr.vehicleId !== id);
            dbData.other = dbData.other.filter(o => o.vehicleId !== id);

            if (dbData.activeVehicleId === id) {
                dbData.activeVehicleId = dbData.vehicles[0].id;
            }

            saveData();
            updateVehicleSelector();
            renderVehicleManagementList();
            refreshActiveView();
            showToast("Vehicle deleted");
        }

        function downloadTextFile(text, filename, mime) {
            const blob=new Blob([text],{type:mime});
            const url=URL.createObjectURL(blob);
            const anchor=document.createElement('a');
            anchor.href=url; anchor.download=filename;
            document.body.appendChild(anchor); anchor.click(); anchor.remove();
            setTimeout(()=>URL.revokeObjectURL(url), 3000);
        }
        function toggleMYCARExportPeriod() {
          const select=document.getElementById('mycar-export-scope');
          document.getElementById('mycar-export-range').hidden=select.value!=='range';
        }
        function selectedExportData() {
          const scope=document.getElementById('mycar-export-scope')?.value||'all';
          if(scope==='all')return {data:dbData,label:'all',isFull:true};
          const from=document.getElementById('mycar-export-start').value;
          const to=document.getElementById('mycar-export-end').value;
          if(!/^\d{4}-\d{2}$/.test(from)||!/^\d{4}-\d{2}$/.test(to)||from>to)throw new Error('Select a valid From and To month.');
          const data={...dbData,vehicles:dbData.vehicles.map(v=>({...v}))};
          for(const col of ['fuel','maintenance','tax','trips','other'])data[col]=dbData[col].filter(x=>typeof x.date==='string' && x.date.slice(0,7)>=from && x.date.slice(0,7)<=to);
          return {data,label:from+'_to_'+to,isFull:false};
        }
        function exportJSON() {
          let selection;try{selection=selectedExportData();}catch(e){alert(e.message);return;}
          // Date-scoped JSON is clearly a report, not a safe restore/replacement backup.
          const payload=selection.isFull?selection.data:{type:'MYCAR_PERIOD_REPORT_NOT_FOR_RESTORE',range:selection.label,generatedAt:new Date().toISOString(),records:selection.data};
          downloadTextFile(JSON.stringify(payload,null,2),`mycar_${selection.isFull?'backup':'report'}_${selection.label}_${localToday()}.json`,'application/json');
          showToast(selection.isFull?'Full JSON backup downloaded':'Period JSON report downloaded');
        }
        function exportCSV() {
          let selection;try{selection=selectedExportData();}catch(e){alert(e.message);return;}
          const data=selection.data;
          const rows=[['Category','Date','Vehicle','Plate','Details','Cost(RM)','Odometer(km)','Distance(km)','Litres','Notes']];
          const vehicleName=id=>data.vehicles.find(v=>v.id===id) || {name:'Unknown',plate:''};
          const add=(category,entry,details,notes,odo='',distance='',litres='')=>{
              const v=vehicleName(entry.vehicleId);
              rows.push([category,entry.date,v.name,v.plate,details,entry.cost ?? 0,odo,distance,litres,notes]);
          };
          data.fuel.forEach(f=>add('Fuel',f,f.fuelType,f.notes||f.station||'',f.odometer,'',f.liters));
          data.maintenance.forEach(m=>add('Maintenance',m,m.type,(m.garage||'')+' '+(m.notes||''),m.odometer));
          data.tax.forEach(t=>add('Expenses',t,t.type,(t.notes||'')+(isTermExpense(t.type)&&t.expiry?' | Expiry: '+t.expiry:'')+(t.time?' | Time: '+t.time:'')));
          data.trips.forEach(t=>add('Trip',t,t.purpose,t.notes,t.endOdometer,t.distance));
          data.other.forEach(o=>add('Other',o,o.description,o.notes));
          const safeCSV=value=>{
              const str=String(value??'');
              const cell=typeof value==='number' ? str : (/^[=+@-]/.test(str.trimStart()) ? "'"+str : str);
              return '"'+cell.replace(/"/g,'""')+'"';
          };
          const csv='\uFEFF'+rows.map(row=>row.map(safeCSV).join(',')).join('\r\n');
          downloadTextFile(csv,`mycar_report_${selection.label}_${localToday()}.csv`,'text/csv;charset=utf-8');
          showToast('CSV report downloaded');
        }

        function importJSON(event) {
            // Direct local replacement is unsafe with revision-aware cloud sync.
            if (event?.target) event.target.value='';
            alert('Direct JSON replacement is disabled. Use Verify Backup & Dry Run, then the controlled RPC Restore workflow after backend verification.');
        }

        function initializeMYCARAfterLogin(user) {
            closeModal(); // discard any receipt and draft from a previous session
            MYCARCurrency.init();
            // Namespaced by backend project + verified user UUID. No automatic legacy-data migration.
            STORAGE_KEY = `mycar_auth_v1:${AuthManager.projectId}:${user.id}`;
            dbData = newEmptyData();
            loadData();
            const today=new Date();
            document.getElementById('filter-month').value=String(today.getMonth());
            initYearFilter(today);
            updateVehicleSelector();
            switchTab('dashboard');
            document.getElementById('account-email').textContent = user.email || user.id;
            const legacyBtn = document.getElementById('import-legacy-btn');
            if (legacyBtn) legacyBtn.classList.toggle('hidden', !localStorage.getItem('mycar_app_data_v2'));
            document.getElementById('mycar-app-shell').hidden = false;
            document.getElementById('auth-screen').hidden = true;
            window.MYCARNews?.start(user);
            MYCARCloud.start(user,{
                getData:()=>JSON.parse(JSON.stringify(dbData)),
                isFreshDefault:(local)=>localStorage.getItem(STORAGE_KEY)===null &&
                    JSON.stringify(local)===JSON.stringify(newEmptyData()),
                applyData:(updated)=>{
                    // Cloud updates must not be queued again as local edits.
                    if(!isValidBackup(updated)) {
                        // An empty cloud account starts with a default vehicle.
                        if(updated?.vehicles?.length===0) return;
                        throw new Error('Unexpected cloud data format.');
                    }
                    dbData=updated;
                    lastSavedSnapshot=JSON.parse(JSON.stringify(dbData));
                    localStorage.setItem(STORAGE_KEY,JSON.stringify(dbData));
                    initYearFilter();
                    updateVehicleSelector();
                    refreshActiveView();
                }
            });
            window.MYCARRestore?.refreshReverseButton?.();
        }

        function lockMYCARAfterLogout() {
            window.MYCARNews?.reset();
            window.MYCARService?.clear();
            closeModal(); // cancel OCR, revoke the preview URL and hide the form
            document.getElementById('entry-form').reset();
            MYCARCloud.stop();
            closeSettingsModal();
            dbData = newEmptyData();
            STORAGE_KEY = null;
            lastSavedSnapshot = null;
            document.getElementById('mycar-app-shell').hidden = true;
            document.getElementById('auth-screen').hidden = false;
        }

        function importLegacyMYCARData() {
            if (!AuthManager.currentUser || !STORAGE_KEY) return;
            const old = localStorage.getItem('mycar_app_data_v2');
            if (!old) return showToast('No older records found on this device');
            try {
                const parsed = JSON.parse(old);
                if (!isValidBackup(parsed)) return alert('Older records are not in a supported backup format.');
                if (!confirm('Import previous MYCAR records to this account? This will REPLACE the current account records on this device. Your older records will not be deleted. Export a backup first.')) return;
                dbData = parsed;
                saveData();
                initYearFilter();
                updateVehicleSelector();
                refreshActiveView();
                closeSettingsModal();
                showToast('Previous MYCAR records imported');
            } catch (error) { alert('Unable to read older MYCAR records.'); }
        }

        // No data is read or exposed until Supabase has validated the account.
        window.addEventListener('DOMContentLoaded', () => {
            for(const id of ['field-date','fuel-odometer','fuel-liters']) {
                document.getElementById(id)?.addEventListener('input',estimateFuelForm);
                document.getElementById(id)?.addEventListener('change',estimateFuelForm);
            }
            AuthManager.init({onLogin: initializeMYCARAfterLogin, onLogout: lockMYCARAfterLogout});
            document.getElementById('field-date').addEventListener('change', () => {
                if (document.getElementById('form-type').value==='trip') fillSuggestedTripStart(false);
            });
            document.getElementById('trip-start-odo').addEventListener('input',e => {
                if(e.isTrusted) {
                    e.target.dataset.autoStart='';
                    document.getElementById('trip-start-hint').textContent='Manual starting odometer (will not be overwritten).';
                }
            });
        });
    
/* MYCAR What's New: account-local release inbox and release history. */
(function(){
  'use strict';
  const releases=Object.freeze([
    {
      id:'smart-quick-entry-v1.1.2',
      date:null,
      title:'MYCAR V1.1.2 is here!',
      sections:[
        {heading:'New Features',items:[
          'Smart Quick Entry for all six record types.',
          'Recent Entries and Repeat Last Entry.',
          'Smart Autofill and Quick Receipt Scan.'
        ]},
        {heading:'Improvements & Bug Fixes',items:[
          'Improved Quick Entry form layouts.',
          'Suggested values are now optional.',
          'Improved Trip saving and validation feedback.',
          'Improved cloud sync conflict detection.',
          'Current month and year as the default filter.',
          'Cleaner fuel consumption display.'
        ]}
      ]
    },
    {id:'service-ui-v2.1',date:null,title:'Service & tire forecast',description:'See service distance and days remaining, tire mileage and estimated replacement date in the redesigned Service tab.'},
    {id:'settings-ui-v2.1',date:null,title:'Settings redesigned',description:'Find settings in clear categories and add a profile photo on this device.'},
    {id:'service-reminder-v1',date:null,title:'Smart Service Reminder',description:'Configure service intervals for each vehicle. The Service tab shows an amber or red badge when maintenance approaches or is due.'},
    {id:'whats-new-v1',date:null,title:"What's New",description:'Feature updates now appear in the notification bell. Tap the MYCAR logo to open App Logo & Brand.'},
    {id:'ocr-v9',date:'2026-11-29',title:'Fuel Receipt Scanner V9',description:'Scan fuel receipts, review extracted fields and save manually. Warm offline scanning is available after preparing the OCR package.'}
  ]);
  const el=id=>document.getElementById(id);
  const keyFor=user=>user?.id?'mycar-production-news-v1:'+AuthManager.projectId+':'+user.id:null;
  const visible=()=>releases.filter(release=>!dismissed.has(release.id));
  const ids=values=>new Set(Array.isArray(values)?values.filter(value=>typeof value==='string'):[]);
  let key=null, seen=new Set(), dismissed=new Set(), undo=[], history=false, undoTimer;
  function clearUndo(){
    clearTimeout(undoTimer);
    undo=[];
    el('mycar-news-snackbar').hidden=true;
  }
  function scheduleUndoExpiry(){
    clearTimeout(undoTimer);
    undoTimer=setTimeout(()=>{
      const snackbar=el('mycar-news-snackbar');
      if(snackbar.contains(document.activeElement)||snackbar.matches(':hover'))return;
      clearUndo();
    },12000);
  }
  function load(){
    try{
      const saved=JSON.parse(localStorage.getItem(key)||'[]');
      seen=ids(Array.isArray(saved)?saved:saved?.seen);
      dismissed=ids(saved?.dismissed);
      return true;
    }catch(_){return false;}
  }
  function paint(){
    const count=key?visible().filter(release=>!seen.has(release.id)).length:0;
    el('mycar-news-dot').hidden=!count;
    el('mycar-news-button').setAttribute('aria-label',count?"What's New: "+count+" unread updates":"What's New");
  }
  function reset(){
    const dialog=el('mycar-news-dialog');
    if(dialog.open)dialog.close();
    key=null;
    seen=new Set();
    dismissed=new Set();
    clearUndo();
    history=false;
    paint();
  }
  function start(user){
    reset();
    key=keyFor(user);
    if(key)load();
    paint();
  }
  function render(){
    const list=el('mycar-news-list');
    const entries=history?releases:visible();
    list.replaceChildren();
    el('mycar-news-empty').hidden=entries.length>0;
    el('mycar-news-mark').hidden=history;
    el('mycar-news-mark').disabled=!entries.some(r=>!seen.has(r.id));
    el('mycar-news-clear').hidden=history;
    el('mycar-news-clear').disabled=!entries.length;
    el('mycar-news-snackbar').hidden=history||!undo.some(id=>dismissed.has(id));
    el('mycar-news-title').textContent=history?'Release history':"What's New";
    el('mycar-news-history').textContent=history?'Back to notifications':'Release history';
    for(const r of entries){
      const article=document.createElement('article');
      const header=document.createElement('div'),label=document.createElement('div'),content=document.createElement('div');
      const time=document.createElement(r.date?'time':'span'),title=document.createElement('h3');
      header.className='mc-news-card-header';
      label.className='mc-news-card-label';
      content.className='mc-news-card-content';
      time.className='mc-news-meta';
      article.dataset.releaseId=r.id;
      if(r.date)time.dateTime=r.date;
      time.textContent=(r.date||(r.id==='smart-quick-entry-v1.1.2'?'V1.1.2':'Previous release'))+(history||seen.has(r.id)?'':' · NEW');
      title.textContent=r.title;
      label.append(title,time);
      header.append(label);
      article.append(header,content);
      if(r.sections){
        for(const section of r.sections){
          const heading=document.createElement('h4'),items=document.createElement('ul');
          heading.textContent=section.heading;
          heading.className='mt-2 text-xs font-bold';
          items.className='list-disc pl-4 text-sm';
          for(const text of section.items){
            const item=document.createElement('li');
            item.textContent=text;
            items.append(item);
          }
          content.append(heading,items);
        }
      } else {
        const desc=document.createElement('p');
        desc.textContent=r.description;
        content.append(desc);
      }
      if(!history){
        const button=document.createElement('button');
        button.type='button';
        button.className='mc-news-action mc-news-delete';
        const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
        icon.setAttribute('viewBox','0 0 24 24');
        icon.setAttribute('aria-hidden','true');
        const path=document.createElementNS(icon.namespaceURI,'path');
        path.setAttribute('d','M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5');
        icon.append(path);
        button.append(icon);
        button.setAttribute('aria-label','Delete notification: '+r.title);
        button.addEventListener('click',()=>dismiss([r.id]));
        header.append(button);
      }
      list.append(article);
    }
  }
  function update(change,message){
    if(!key||key!==keyFor(AuthManager.currentUser))return false;
    const status=el('mycar-news-status');
    if(!load()){
      status.textContent='Unable to open saved notifications on this device.';
      return false;
    }
    const nextSeen=new Set(seen),nextDismissed=new Set(dismissed);
    change(nextSeen,nextDismissed);
    try{
      localStorage.setItem(key,JSON.stringify({seen:[...nextSeen],dismissed:[...nextDismissed]}));
    }catch(_){
      status.textContent='Unable to save notification changes on this device.';
      return false;
    }
    seen=nextSeen;
    dismissed=nextDismissed;
    status.textContent=message;
    paint();
    return true;
  }
  function dismiss(notificationIds){
    const added=[];
    const message=notificationIds.length===1?'Notification deleted.':'Notifications cleared.';
    if(!update((_,next)=>{
      for(const id of notificationIds){
        if(next.has(id))continue;
        next.add(id);
        added.push(id);
      }
    },''))return;
    if(added.length){
      undo=added;
      el('mycar-news-snackbar-message').textContent=message;
      scheduleUndoExpiry();
    }
    render();
    el('mycar-news-history').focus();
  }
  function open(){
    const dialog=el('mycar-news-dialog');
    if(!key||key!==keyFor(AuthManager.currentUser)||dialog.open)return;
    load();
    history=false;
    el('mycar-news-status').textContent='';
    render();
    paint();
    dialog.showModal();
  }
  function bind(id,action){el('mycar-news-'+id).addEventListener('click',action);}
  bind('button',open);
  bind('close',()=>el('mycar-news-dialog').close());
  bind('history',()=>{
    history=!history;
    el('mycar-news-status').textContent='';
    render();
    el('mycar-news-scroll').scrollTop=0;
  });
  bind('clear',()=>{
    const selected=visible().map(r=>r.id);
    if(selected.length&&window.confirm('Clear all notifications on this device?'))dismiss(selected);
  });
  bind('mark',()=>{
    if(update((next,hidden)=>{
      for(const r of releases)if(!hidden.has(r.id))next.add(r.id);
    },'Notifications marked as read.')){
      render();
      el('mycar-news-history').focus();
    }
  });
  bind('undo',()=>{
    if(update((_,next)=>{for(const id of undo)next.delete(id);},'Notifications restored.')){
      clearUndo();
      render();
      el('mycar-news-history').focus();
    }
  });
  window.addEventListener('storage',event=>{
    if(!key||event.key!==key||!load())return;
    // Another open tab may have restored and dismissed the same release again.
    clearUndo();
    paint();
    if(el('mycar-news-dialog').open)render();
  });
  el('mycar-news-snackbar').addEventListener('focusout',scheduleUndoExpiry);
  el('mycar-news-snackbar').addEventListener('pointerleave',scheduleUndoExpiry);
  el('mycar-news-dialog').addEventListener('close',()=>{
    if(!el('mycar-app-shell').hidden)el('mycar-news-button').focus();
  });
  window.MYCARNews={start,reset};
})();

/* MYCAR Smart Service Reminder V1 */
(function(){
'use strict';
const el=id=>document.getElementById(id);
const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const day=s=>Date.parse(s+'T00:00:00Z')/86400000;
const nonneg=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
const int=(n,max)=>nonneg(n)&&Number.isInteger(n)&&n<=max;
function addMonths(s,n){const d=new Date(s+'T00:00:00Z'),dd=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);const end=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(dd,end));return d.toISOString().slice(0,10);}
function valid(r,today){return !!r&&r.enabled===true&&int(r.intervalKm,1000000)&&int(r.intervalMonths,120)&&int(r.warningKm,1000000)&&int(r.warningDays,3650)&&(r.intervalKm>0||r.intervalMonths>0)&&(!r.intervalKm||(nonneg(r.lastServiceOdometer)&&r.warningKm<=r.intervalKm))&&(!r.intervalMonths||(validDate(r.lastServiceDate)&&r.lastServiceDate<=today));}
function currentOdo(v,data,today){const readings=[v.currentOdometer];for(const [k,f] of [['fuel','odometer'],['maintenance','odometer'],['trips','endOdometer']])for(const x of data[k]||[])if(x.vehicleId===v.id&&validDate(x.date)&&x.date<=today)readings.push(x[f]);return Math.max(0,...readings.filter(nonneg));}
function evaluate(v,data,today){const r=v.serviceReminder;if(!valid(r,today))return {state:'unconfigured'};const current=currentOdo(v,data,today),nextKm=r.intervalKm?r.lastServiceOdometer+r.intervalKm:null,nextDate=r.intervalMonths?addMonths(r.lastServiceDate,r.intervalMonths):null,km=nextKm===null?null:nextKm-current,days=nextDate===null?null:day(nextDate)-day(today);const overdue=(km!==null&&km<0)||(days!==null&&days<0),due=(km!==null&&km<=0)||(days!==null&&days<=0),soon=(km!==null&&km<=r.warningKm)||(days!==null&&days<=r.warningDays);return {state:overdue?'overdue':due?'due':soon?'soon':'normal',current,nextKm,nextDate,km,days};}
function account(){return STORAGE_KEY&&AuthManager.currentUser&&STORAGE_KEY===('mycar_auth_v1:'+AuthManager.projectId+':'+AuthManager.currentUser.id)?STORAGE_KEY:null;}
let context=null;
const labels={unconfigured:'Not configured / disabled',normal:'Normal',soon:'Due soon',due:'Service due',overdue:'Overdue'};
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:1});
function render(){const badge=el('mycar-service-badge'),banner=el('mycar-service-banner'),status=el('mycar-service-status'),detail=el('mycar-service-detail'),nav=el('nav-maintenance');if(!badge||!banner||!status||!detail)return;const v=getActiveVehicle(),s=account()?evaluate(v,dbData,localToday()):{state:'unconfigured'},alert=['soon','due','overdue'].includes(s.state),level=s.state==='soon'?'soon':alert?'due':'normal';badge.hidden=!alert;badge.dataset.level=level;banner.hidden=!alert;banner.dataset.level=level;status.dataset.level=level;status.textContent=labels[s.state];nav?.setAttribute('aria-label','Service: '+labels[s.state]);const r=v.serviceReminder;let parts=[];if(s.state!=='unconfigured'){parts.push('Current: '+fmt(s.current)+' km');if(nonneg(r.lastServiceOdometer))parts.push('Last service: '+fmt(r.lastServiceOdometer)+' km');if(validDate(r.lastServiceDate))parts.push('Last date: '+r.lastServiceDate);if(s.nextKm!==null)parts.push('Next: '+fmt(s.nextKm)+' km ('+fmt(Math.abs(s.km))+' km '+(s.km<0?'overdue':'remaining')+')');if(s.nextDate!==null)parts.push('Due date: '+s.nextDate+' ('+Math.abs(s.days)+' days '+(s.days<0?'overdue':'remaining')+')');}detail.textContent=parts.join(' · ')||'Configure a schedule for this vehicle.';el('mycar-service-mark').disabled=s.state==='unconfigured';renderV2(v,s);}
function clear(){context=null;presentation(null,{state:'unconfigured'},{state:'unconfigured'});serviceVisual(null,{state:'unconfigured'},{state:'unconfigured'});put('mycar-service-status',labels.unconfigured);put('mycar-service-detail','Configure a schedule for this vehicle.');el('mycar-service-mark').disabled=true;el('svc2-tire-config').disabled=true;el('svc2-tire-replace').disabled=true;if(el('mycar-service-dialog')?.open)el('mycar-service-dialog').close();if(el('mycar-service-badge'))el('mycar-service-badge').hidden=true;if(el('mycar-service-banner'))el('mycar-service-banner').hidden=true;if(el('mycar-tire-banner'))el('mycar-tire-banner').hidden=true;}
function open(){if(!account())return;const v=getActiveVehicle(),r=v.serviceReminder||{};context={account:account(),vehicle:v.id,baseline:JSON.stringify(r)};el('mycar-service-vehicle').textContent=v.name;el('sr-enabled').checked=r.enabled===true;for(const [id,k] of [['sr-odo','lastServiceOdometer'],['sr-date','lastServiceDate'],['sr-km','intervalKm'],['sr-months','intervalMonths'],['sr-warning-km','warningKm'],['sr-warning-days','warningDays']])el(id).value=r[k]??'';el('sr-date').max=localToday();el('sr-error').textContent='';el('mycar-service-dialog').showModal();}
function readNumber(id){const value=el(id).value.trim();return value===''?null:Number(value);}
function save(e){e.preventDefault();const v=getActiveVehicle(),err=el('sr-error');if(!context||context.account!==account()||context.vehicle!==v.id||context.baseline!==JSON.stringify(v.serviceReminder||{})){err.textContent='Vehicle or schedule changed. Close and reopen settings.';return;}const enabled=el('sr-enabled').checked,r={enabled,lastServiceOdometer:readNumber('sr-odo'),lastServiceDate:el('sr-date').value||null,intervalKm:readNumber('sr-km')??0,intervalMonths:readNumber('sr-months')??0,warningKm:readNumber('sr-warning-km')??0,warningDays:readNumber('sr-warning-days')??0};if(enabled&&(!valid(r,localToday())||(r.lastServiceDate!==null&&(!validDate(r.lastServiceDate)||r.lastServiceDate>localToday()))||(r.lastServiceOdometer!==null&&(!nonneg(r.lastServiceOdometer)||r.lastServiceOdometer>currentOdo(v,dbData,localToday()))))){err.textContent='Check the last service date and odometer, interval and warning values. At least one interval is required.';return;}v.serviceReminder=enabled?r:{...(v.serviceReminder||{}),enabled:false};saveData();el('mycar-service-dialog').close();context=null;refreshActiveView();}
function resetControl(){const box=el('mycar-service-reset'),label=el('mycar-service-reset-label');if(!box||!label)return;const show=el('form-type').value==='maintenance'&&el('maint-type').value==='Scheduled Maintenance'&&valid(getActiveVehicle().serviceReminder,localToday())&&!el('form-id').value;box.checked=false;box.disabled=!show;label.hidden=!show;label.style.display=show?'block':'none';}
function beforeMaintenance(v,entry){const box=el('mycar-service-reset');if(!box?.checked||box.disabled||entry.type!=='Scheduled Maintenance')return true;const r=v.serviceReminder,today=localToday();if(!account()||!valid(r,today)||el('form-id').value||!validDate(entry.date)||entry.date>today||!nonneg(entry.odometer)||entry.odometer<=0||(validDate(r.lastServiceDate)&&entry.date<r.lastServiceDate)||(nonneg(r.lastServiceOdometer)&&entry.odometer<r.lastServiceOdometer)){alert('Cannot reset the schedule from an older, future or invalid service record. Check the date and odometer.');return false;}v.serviceReminder={...r,lastServiceDate:entry.date,lastServiceOdometer:entry.odometer};return true;}

/* Service UI V2: presentation and mileage-only tire forecast. Existing service engine and tire reset unchanged. */
function tireForecast(v,data,today){
 const current=v?.currentOdometer,last=v?.lastTireChangeOdometer,limit=v?.tireMileageLimit||40000;
 if(!validDate(today)||!nonneg(current)||!nonneg(last)||last<=0||last>current||!nonneg(limit)||limit<=0||!Number.isFinite(last+limit))return {state:'unconfigured'};
 const used=current-last,next=last+limit,remaining=next-current,state=remaining<0?'overdue':remaining===0?'due':remaining<=3000?'soon':'normal';
 const points=new Map(),now=day(today);
 for(const [col,field] of [['fuel','odometer'],['maintenance','odometer'],['trips','endOdometer']])for(const x of data[col]||[]){
   if(x.vehicleId!==v.id||!validDate(x.date)||!nonneg(x[field])||x[field]<=0)continue;
   const d=day(x.date);if(d>now||d<now-90)continue;points.set(d,Math.max(points.get(d)||0,x[field]));
 }
 const readings=[...points].sort((a,b)=>a[0]-b[0]);let rate=null,estimatedDays=null,estimatedDate=null;
 if(readings.length>=2){const first=readings[0],end=readings[readings.length-1],span=end[0]-first[0];
  if(span>=14&&now-end[0]<=30&&end[1]<=current&&readings.every((p,i)=>!i||p[1]>=readings[i-1][1])&&end[1]>first[1]){
   rate=(end[1]-first[1])/span;
   if(remaining>0){const days=Math.ceil(remaining/rate);if(Number.isFinite(days)&&days<=3650){estimatedDays=days;estimatedDate=new Date((now+days)*86400000).toISOString().slice(0,10);}}
  }
 }
 return {state,current,last,limit,used,next,remaining,pct:used/limit*100,rate,estimatedDays,estimatedDate};
}
function put(id,value){const n=el(id);if(n)n.textContent=value;}
function progress(id,p){const n=el(id);if(!n)return;n.hidden=p===null;const value=p===null?0:Math.min(100,Math.max(0,p));n.setAttribute('aria-valuenow',String(Math.round(value)));n.querySelector('span').style.width=value+'%';}
const kmText=n=>nonneg(n)?fmt(n)+' km':'—';
const rank={unconfigured:0,normal:0,soon:1,due:2,overdue:3};
function presentation(v,s,t){
 const configured=s.state!=='unconfigured',r=v?.serviceReminder||{},tc=t.state!=='unconfigured';
 el('mycar-service-card').dataset.state=s.state;el('svc2-service-content').hidden=!configured;el('mycar-service-detail').hidden=configured;
 const sk='svc2-service-';put(sk+'label-a',configured&&s.km!==null&&s.km<0?'Distance overdue':'Distance remaining');put(sk+'label-b',configured&&s.days!==null&&s.days<0?'Days overdue':'Days remaining');
 put(sk+'value-a',configured&&s.km!==null?kmText(Math.abs(s.km)):'—');put(sk+'value-b',configured&&s.days!==null?fmt(Math.abs(s.days)):'—');
 put(sk+'current',configured?kmText(s.current):'—');put(sk+'last',configured?kmText(r.lastServiceOdometer):'—');put(sk+'date',configured&&validDate(r.lastServiceDate)?r.lastServiceDate:'—');put(sk+'next',configured?kmText(s.nextKm):'—');put(sk+'due',configured?s.nextDate||'—':'—');
 progress(sk+'progress',configured&&s.km!==null?(s.current-r.lastServiceOdometer)/r.intervalKm*100:null);
 const tk='svc2-tire-';el('mycar-tire-card').dataset.state=t.state;el(tk+'content').hidden=!tc;el(tk+'empty').hidden=tc;
 put(tk+'status',tc?({normal:'Within mileage limit',soon:'Due soon',due:'Replacement due',overdue:'Overdue'}[t.state]):'Not configured');
 put(tk+'label-a',tc&&t.remaining<0?'Estimated distance overdue':'Estimated distance remaining');put(tk+'value-a',tc?kmText(Math.abs(t.remaining)):'—');put(tk+'value-b',tc?fmt(t.pct)+'%':'—');
 for(const k of ['current','last','used','limit','next'])put(tk+k,tc?kmText(t[k]):'—');put(tk+'rate',tc&&t.rate!==null?fmt(t.rate)+' km/day':'—');
 put(tk+'date',tc?(t.remaining<=0?'Due now':t.estimatedDate||'Not enough reliable data'):'—');put(tk+'days',tc&&t.estimatedDays!==null?'Approx. '+fmt(t.estimatedDays)+' days · last 90 days of mileage history':tc&&t.remaining>0?'Requires reliable dated mileage readings.':'');
 progress(tk+'progress',tc?t.pct:null);el(tk+'config').disabled=!account();el(tk+'replace').disabled=!account();
}

function metricLevel(remaining,warning){return typeof remaining!=='number'||!Number.isFinite(remaining)?'normal':remaining<=0?'due':remaining<=warning?'soon':'normal';}
function metric(id,level){el(id).dataset.metricLevel=level;}
function progressCaption(prefix,p){el('svc21-'+prefix+'-progress-label').hidden=p===null;put('svc21-'+prefix+'-percent',p===null?'—':fmt(Math.max(0,p))+'%');}
function distanceMessage(n){return fmt(Math.abs(n))+' km '+(n<0?'overdue':n===0?'remaining (due now)':'remaining');}
function dateMessage(n,date){return n<0?fmt(-n)+' '+(n===-1?'day':'days')+' overdue · Due '+date:n===0?'Due today · '+date:fmt(n)+' '+(n===1?'day':'days')+' remaining · Due '+date;}
function showSummaryAlert(id,state,title,message){const n=el(id);n.hidden=currentActiveTab!=='dashboard'||!['soon','due','overdue'].includes(state);n.dataset.level=state==='soon'?'soon':'due';put(id+'-title',title);put(id+'-message',message);}
function serviceVisual(v,s,t){
 const r=v?.serviceReminder||{},configured=s.state!=='unconfigured',tc=t.state!=='unconfigured';
 const km=configured?metricLevel(s.km,r.warningKm):'normal',dt=configured?metricLevel(s.days,r.warningDays):'normal';
 metric('svc2-service-value-a',km);metric('svc2-service-value-b',dt);metric('svc2-service-due',dt);metric('svc2-service-next',km);metric('svc2-service-progress',km);
 const reason=el('svc21-service-reason'),reasons=[];
 if(configured){if(km==='due')reasons.push(s.km<0?'Mileage limit exceeded':'Mileage limit reached');if(dt==='due')reasons.push(s.days<0?'Date limit exceeded':'Date limit reached');if(!reasons.length&&km==='soon')reasons.push('Mileage limit approaching');if(!reasons.some(x=>x.startsWith('Date'))&&dt==='soon'&&km!=='due')reasons.push('Date limit approaching');}
 reason.hidden=!reasons.length;reason.textContent=reasons.join(' · ');
 progressCaption('service',configured&&s.km!==null?(s.current-r.lastServiceOdometer)/r.intervalKm*100:null);progressCaption('tire',tc?t.pct:null);
 const parts=[];if(configured){if(km!=='normal')parts.push(distanceMessage(s.km));if(dt!=='normal')parts.push(dateMessage(s.days,s.nextDate));}
 showSummaryAlert('mycar-service-banner',s.state,'Scheduled maintenance '+({soon:'due soon',due:'due',overdue:'overdue'}[s.state]||''),parts.join(' · '));
 showSummaryAlert('mycar-tire-banner',t.state,'Tire replacement '+({soon:'due soon',due:'due',overdue:'overdue'}[t.state]||''),tc?distanceMessage(t.remaining):'');
}
function renderV2(v,s){const t=account()?tireForecast(v,dbData,localToday()):{state:'unconfigured'};presentation(v,s,t);serviceVisual(v,s,t);const b=el('mycar-service-badge'),nav=el('nav-maintenance');if(rank[t.state]>rank[s.state]){b.hidden=false;b.dataset.level=t.state==='soon'?'soon':'due';}nav?.setAttribute('aria-label','Service: '+labels[s.state]+'; Tires: '+t.state);}
el('svc2-tire-config').addEventListener('click',()=>{if(!account())return;const v=getActiveVehicle();if(!dbData.vehicles.some(x=>x.id===v.id))return;openVehicleModal();editVehicle(v.id);el('veh-tire-limit')?.focus();});
el('svc2-tire-replace').addEventListener('click',()=>{if(!account())return;const v=getActiveVehicle();openModal('maintenance');el('maint-type').value='Tire Replacement';resetControl();el('maint-odometer').value=v.currentOdometer||'';});

window.MYCARService={evaluate,valid,addMonths,currentOdo,render,clear,resetControl,beforeMaintenance,tireForecast};
el('mycar-service-config').addEventListener('click',open);el('mycar-service-form').addEventListener('submit',save);el('mycar-service-cancel').addEventListener('click',()=>el('mycar-service-dialog').close());el('mycar-service-dialog').addEventListener('close',()=>{context=null;});el('maint-type').addEventListener('change',resetControl);el('mycar-service-mark').addEventListener('click',()=>{if(!account()||!valid(getActiveVehicle().serviceReminder,localToday()))return;openModal('maintenance');el('maint-type').value='Scheduled Maintenance';resetControl();el('mycar-service-reset').checked=true;el('maint-odometer').value=currentOdo(getActiveVehicle(),dbData,localToday())||'';});window.addEventListener('focus',()=>{if(account())render();});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&account())render();});
})();


/* MYCAR Settings UI V2 */
(function(){
'use strict';
const el=id=>document.getElementById(id);
const titles={home:'Settings',account:'Account',display:'Display & Preferences',sync:'Cloud & Sync',export:'Export & Backup',restore:'Restore Data',app:'About MYCAR',advanced:'Advanced Settings'};
let generation=0,observer=null;
function account(){return STORAGE_KEY&&AuthManager.currentUser&&STORAGE_KEY===('mycar_auth_v1:'+AuthManager.projectId+':'+AuthManager.currentUser.id)?STORAGE_KEY:null;}
function key(){const a=account();return a?'mycar_avatar_v1:'+a:null;}
function avatar(){const k=key();let img='';try{if(k)img=localStorage.getItem(k)||'';}catch(_){}if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(img)||img.length>180000)img='';const user=k?AuthManager.currentUser:null;const name=user?(user.email||'Account'):'Account';for(const id of ['sv2-home-avatar','sv2-account-avatar']){const n=el(id);if(!n)continue;const t=n.querySelector('span'),p=n.querySelector('img');t.textContent=name.trim().slice(0,1).toUpperCase()||'A';t.hidden=!!img;p.hidden=!img;if(img)p.src=img;else p.removeAttribute('src');}el('sv2-account-label').textContent=name;el('sv2-avatar-remove').disabled=!img;}
function sync(){const d=el('mycar-sync-detail');el('sv2-home-sync').textContent=d?.textContent||'Not yet synced';}
function go(id){const recovery=id==='recovery';if(recovery)id='restore';if(!Object.hasOwn(titles,id))return;const modal=el('settings-modal');modal.querySelectorAll('[data-settings-page]').forEach(n=>n.hidden=n.dataset.settingsPage!==id);el('sv2-title').textContent=titles[id];el('sv2-back').hidden=id==='home';modal.querySelector('.sv2-shell').scrollTop=0;if(recovery){el('sv2-recovery-tools').open=true;el('sv2-recovery-tools').scrollIntoView({block:'nearest'});}sync();avatar();}
function open(){generation++;go('home');if(!observer&&typeof MutationObserver==='function'){observer=new MutationObserver(sync);observer.observe(el('mycar-sync-detail'),{childList:true,characterData:true,subtree:true});}el('sv2-avatar-status').textContent='';}
function close(){generation++;observer?.disconnect();observer=null;el('sv2-avatar-file').value='';el('sv2-avatar-status').textContent='';for(const id of ['sv2-home-avatar','sv2-account-avatar']){const n=el(id);n.querySelector('img').removeAttribute('src');n.querySelector('img').hidden=true;n.querySelector('span').hidden=false;n.querySelector('span').textContent='A';}el('sv2-account-label').textContent='';const modal=el('settings-modal');modal.querySelectorAll('[data-settings-page]').forEach(n=>n.hidden=n.dataset.settingsPage!=='home');el('sv2-title').textContent=titles.home;el('sv2-back').hidden=true;el('sv2-home-sync').textContent='Not yet synced';}
async function choose(file){const k=key(),g=++generation;if(!k||!file)return;const status=el('sv2-avatar-status');if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024){status.textContent='Choose a JPEG, PNG or WebP image up to 8 MB.';return;}let url;try{url=URL.createObjectURL(file);const im=new Image();im.src=url;await im.decode();if(!im.naturalWidth||!im.naturalHeight||im.naturalWidth*im.naturalHeight>40000000)throw Error('Image too large');const canvas=document.createElement('canvas');canvas.width=canvas.height=192;const ctx=canvas.getContext('2d');const size=Math.min(im.naturalWidth,im.naturalHeight);ctx.fillStyle='#fff';ctx.fillRect(0,0,192,192);ctx.drawImage(im,(im.naturalWidth-size)/2,(im.naturalHeight-size)/2,size,size,0,0,192,192);const data=canvas.toDataURL('image/jpeg',.82);if(!/^data:image\/jpeg;base64,/.test(data)||data.length>180000)throw Error('Invalid image');if(g!==generation||key()!==k)return;localStorage.setItem(k,data);avatar();status.textContent='Photo saved on this device.';}catch(_){if(g===generation&&key()===k)status.textContent='Unable to save photo. Try a smaller image.';}finally{if(url)URL.revokeObjectURL(url);}}
function init(){const modal=el('settings-modal');if(!modal)return;modal.addEventListener('click',e=>{const b=e.target.closest('[data-settings-go]');if(b&&modal.contains(b))go(b.dataset.settingsGo);});el('sv2-avatar-choose').addEventListener('click',()=>el('sv2-avatar-file').click());el('sv2-avatar-file').addEventListener('change',e=>{const f=e.target.files?.[0];e.target.value='';choose(f);});el('sv2-avatar-remove').addEventListener('click',()=>{generation++;try{const k=key();if(k)localStorage.removeItem(k);avatar();el('sv2-avatar-status').textContent='Photo removed.';}catch(_){el('sv2-avatar-status').textContent='Unable to remove photo.';}});}
window.MYCARSettingsV2={open,close,go};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
