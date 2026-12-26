// يُستدعى من sw.js: يعرض الإشعار عندما يكون التطبيق مغلقاً أو في الخلفية
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (x) {}
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    // التطبيق ظاهر على الشاشة: الإشعار الداخلي يكفي
    if (list.some(c => c.visibilityState === 'visible')) return;
    return self.registration.showNotification(d.title || 'وصلتك معلومات', {body: d.body || '', tag: 'inbox'});
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : clients.openWindow(self.registration.scope);
  }));
});
