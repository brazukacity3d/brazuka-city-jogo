// Painel Brazuka City (DEC-046): recebe o aviso de venda (Web Push) e mostra a notificação no celular.
// Só cuida de notificações: não guarda nada em cache (o painel sempre busca os números na hora).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { corpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Nova venda no Brazuka City', {
    body: d.corpo || '', icon: '../icone-192.png', badge: '../icone-192.png', tag: d.tag || 'venda', renotify: true,
    vibrate: [120, 60, 120], data: { url: './' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ls) => {
    for (const c of ls) if (c.url.includes('/painel')) { c.navigate(c.url); return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
