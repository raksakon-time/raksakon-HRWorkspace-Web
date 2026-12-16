self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var o = { body: d.body || '', icon: 'icon-192.png', badge: 'badge-72.png', lang: 'th', data: { go: d.go || '' } };
  if (d.tag) { o.tag = d.tag; o.renotify = true; }
  e.waitUntil(self.registration.showNotification(d.title || 'HR Workspace', o));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var go = (e.notification.data && e.notification.data.go) || '', base = self.registration.scope, url = base + (go ? '#go=' + go : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ws) {
    for (var i = 0; i < ws.length; i++) { var w = ws[i]; if (w.url.indexOf(base) === 0 && 'focus' in w) { w.postMessage({ go: go }); return w.focus(); } }
    return self.clients.openWindow(url);
  }));
});
