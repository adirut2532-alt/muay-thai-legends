// Keeps the whole game on the phone, so it opens without a connection.
// GAME: set by the web.app address, whose copy of the game is fetched from here.
// A new version is fetched quietly while the old one is played, and used the next time the game opens.
const V='mtl-56.98',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-mask.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(async f=>{
 const r=await fetch(f==='./'&&self.GAME||f,{cache:'no-cache'});if(!r.ok)throw new Error(f+' '+r.status)
 await c.put(f,r.redirected||r.type==='cors'?new Response(await r.blob(),{headers:{'content-type':r.headers.get('content-type')}}):r)
}))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mtl-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
 e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(hit=>hit||fetch(r)))
})
