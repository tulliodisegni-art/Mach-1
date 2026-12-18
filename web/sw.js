/* L'appli s'ouvre même sans réseau : les pages et les cours sont gardés sur le téléphone. */
const CACHE = "mach-v9";
const SHELL = ["./", "index.html", "app.css", "app.js", "config.js", "exemples.js", "exemples-materiaux.js", "exemples-elec-info.js", "biblio-meca-rdm.js", "biblio-thermo-fluides.js", "biblio-conception-dessin.js", "biblio-fabrication.js", "biblio-impression3d.js", "biblio-plasturgie.js", "biblio-systemes.js", "biblio-maths.js", "simu.js", "tableau.js", "manifest.webmanifest", "vendor/supabase.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // les données Supabase et l'IA ne sont jamais mises en cache
  // réseau d'abord (pour recevoir les mises à jour), cache si pas de réseau
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
