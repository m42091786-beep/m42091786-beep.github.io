/* bump V when you change index.html so phones pick up the new version */
/* التحديث بينزل بالخلفية بس ما بيشتغل لحاله: النسخة الفعّالة بتضل مسجّلة بـ games-meta لحد ما الصفحة تطلب "apply" */
var V="games-v19",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"],META="games-meta",KEY="__active";
function getActive(){return caches.open(META).then(function(c){return c.match(KEY)}).then(function(r){return r?r.text():null}).catch(function(){return null})}
function setActive(n){return caches.open(META).then(function(c){return c.put(KEY,new Response(n))})}
function cleanup(keep){return caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==keep&&x!==V&&x!==META}).map(function(x){return caches.delete(x)}))})}
function tell(msg){return self.clients.matchAll({includeUncontrolled:true}).then(function(l){l.forEach(function(c){try{c.postMessage(msg)}catch(e){}})})}
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:"reload"})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(getActive().then(function(a){
    if(!a)return setActive(V).then(function(){return V});
    return caches.has(a).then(function(ok){return ok?a:setActive(V).then(function(){return V})});
  }).then(function(a){
    return cleanup(a).then(function(){return self.clients.claim()}).then(function(){if(a!==V)return tell({type:"pending"})});
  }));
});
self.addEventListener("message",function(e){
  var d=e.data||{},src=e.source;
  if(d.type==="status"){
    e.waitUntil(getActive().then(function(a){if(src)src.postMessage({type:"status",pending:!!a&&a!==V})}));
  }else if(d.type==="apply"){
    e.waitUntil(setActive(V).then(function(){return cleanup(V)}).then(function(){if(src)src.postMessage({type:"applied"})}));
  }
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(getActive().then(function(a){
    var n=a||V;
    return caches.open(n).then(function(c){
      return c.match(e.request,{ignoreSearch:true}).then(function(r){
        return r||fetch(e.request).then(function(res){
          var u=new URL(e.request.url);
          if(u.origin===location.origin&&res&&res.ok){var cp=res.clone();c.put(e.request,cp)}
          return res;
        }).catch(function(){return c.match("index.html")});
      });
    });
  }));
});
