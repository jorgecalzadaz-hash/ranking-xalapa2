self.addEventListener("push", function(e){
  var d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || "Ranking Xalapa 2", { body: d.body || "Reporta tu avance del día.", tag: "alerta-8pm" }));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(function(l){ return l.length ? l[0].focus() : clients.openWindow("./"); }));
});
