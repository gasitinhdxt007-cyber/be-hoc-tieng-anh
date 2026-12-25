/* Học không cần mạng: có mạng thì luôn lấy bản mới, mất mạng thì dùng bản đã lưu */
const C='bhta-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^bhta-/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
    const net=fetch(r).then(x=>{if(x.ok)c.put('./',x.clone());return x});
    if(!old)return net;
    return Promise.race([net.catch(()=>old.clone()),new Promise(z=>setTimeout(()=>z(old.clone()),5000))])})());return}
  if(/\/audio\/.+\.bin$/.test(r.url)){e.respondWith(caches.open(C).then(async c=>{const old=await c.match(r);if(old)return old;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}));return}
  if(/\/audio\/index\.json$/.test(r.url)){e.respondWith(caches.open(C).then(async c=>{try{const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}catch(q){const old=await c.match(r);if(old)return old;throw q}}));return}
  if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url))e.respondWith(caches.open(C).then(async c=>{const old=await c.match(r);const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x});if(old){net.catch(()=>{});return old}return net}))});
