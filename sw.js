const ONBELLEK = "tahta-v4";
const DOSYALAR = ["./", "index.html", "WhatsApp_Image_2026-12-17_at_20.40.16.jpeg", "manifest.webmanifest", "ikon/ikon-192.png", "ikon/ikon-512.png",
  "ses1.webm", "ses2.webm", "ses3.webm", "ses4.webm", "ses5.webm", "ses6.webm", "ses7.webm", "ses8.webm",
  "voicefx-recording%20(3).webm", "voicefx-recording%20(4).webm"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== ONBELLEK).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
