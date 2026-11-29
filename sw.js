/* bump V when you change the files so phones refresh their saved copy */
var V="games-v3",FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET")return;
  var isPage=r.mode==="navigate"||/\.html?$/.test(new URL(r.url).pathname)||new URL(r.url).pathname.slice(-1)==="/";
  if(isPage){
    e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put("index.html",cp)});return res}).catch(function(){return caches.match("index.html")}));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(c){
    return c||fetch(r).then(function(res){
      if(new URL(r.url).origin===location.origin){var cp=res.clone();caches.open(V).then(function(x){x.put(r,cp)})}
      return res;
    });
  }));
});
