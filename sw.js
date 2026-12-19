var CACHE='qrobna-v7';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var c=res.clone();caches.open(CACHE).then(function(ch){ch.put(r,c);}).catch(function(){});}return res;}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||new Response('غير متاح بلا إنترنت',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});});}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(function(l){
    if(l.length)return l[0].focus();
    return self.clients.openWindow('./');
  }));
});
