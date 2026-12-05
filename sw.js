const CACHE_NAME = "atlas-shell-v4";
const APP_SHELL = ["./","./index.html","./manifest.json","./assets/css/style.css","./assets/js/app.js","./assets/icons/atlas.svg"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)));self.skipWaiting();});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>(key.startsWith("atlas-shell-")||key.startsWith("orbit-shell-"))&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put("./index.html",copy));}return response;}).catch(async()=>{const cache=await caches.open(CACHE_NAME);return(await cache.match("./index.html"))||Response.error();}));
    return;
  }
  event.respondWith(caches.open(CACHE_NAME).then(async cache=>{const cached=await cache.match(request);if(cached)return cached;const response=await fetch(request);if(response.ok)cache.put(request,response.clone());return response;}));
});