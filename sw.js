// Service worker SYNTHEZCRAFT : affiche les notifications push et ouvre la bonne page au clic.
// Aucune mise en cache : le site est toujours chargé à jour depuis le réseau.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  const title = String(d.title || "SYNTHEZCRAFT").slice(0, 80);
  // Safari exige qu'une notification soit toujours affichée pour chaque push reçu.
  e.waitUntil(self.registration.showNotification(title, {
    body: String(d.body || "").slice(0, 240),
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: String(d.tag || d.kind || "synthezcraft").slice(0, 64),
    data: { url: typeof d.url === "string" ? d.url : "./" },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const scope = self.registration.scope;
  let target = scope;
  try { const u = new URL(e.notification.data && e.notification.data.url || "./", scope); if (u.href.startsWith(scope)) target = u.href; } catch (_) {}
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(scope)) { await w.focus(); try { await w.navigate(target); } catch (_) {} return; }
    }
    await self.clients.openWindow(target);
  })());
});
