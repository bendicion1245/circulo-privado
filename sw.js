self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Círculo Privado',{body:'Hay un aviso nuevo. Abrí la app.',tag:'cp',icon:'icon-192.png',renotify:true,requireInteraction:true,vibrate:[800,300,800,300,800,300,800]})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>{const c=w.find(x=>x.url.startsWith(registration.scope));return c?c.focus():clients.openWindow('./')}))});
