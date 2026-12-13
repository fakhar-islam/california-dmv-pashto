/* Bump this version whenever any precached file changes. All URLs are repository-relative. */
const VERSION='2026-12-13-v2';
const PREFIX='ca-dmv-'+new URL('./',self.location).pathname+'-';
const CACHE=PREFIX+VERSION;
const FILES=['./','./index.html','./style.css','./core.js','./app.js','./questions.json','./questions.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./source-audit.json','./README.md'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES);})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const name of await caches.keys()){if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);}await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();if(e.data?.type==='CACHE_STATUS')e.waitUntil((async()=>{const c=await caches.open(CACHE);const checks=await Promise.all(FILES.map(f=>c.match(f)));e.ports[0]?.postMessage({ready:checks.every(Boolean),version:VERSION});})());});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL('./',self.location).pathname))return;e.respondWith((async()=>{const c=await caches.open(CACHE);const path=u.pathname;const root=new URL('./',self.location).pathname;if(e.request.mode==='navigate'&&(path===root||path===root+'index.html'))return (await c.match('./index.html'))||fetch(e.request);const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;return fetch(e.request);})());});
