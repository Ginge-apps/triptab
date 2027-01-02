// Ted's Tab service worker: keeps the app shell available offline.
const VERSION = "triptab-v2-57";
const SKINS_V = "skins-8e5fcd79"; // written by the build: changes only when a file in the skins folder changes
// The sync library has its own cache, so an app update never throws it away. Change the name only when the library version changes.
const FB = "https://www.gstatic.com/firebasejs/10.12.2/", LIB = "triptab-lib-10.12.2";
const LIBS = ["firebase-app.js", "firebase-auth.js", "firebase-firestore.js"].map(f => FB + f);
const SHELL = ["./", "index.html", "config.js", "lang/es.js", "airports.js", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png",
  "icons/food.webp", "icons/drinks.webp", "icons/lodging.webp", "icons/transport.webp", "icons/activities.webp", "icons/groceries.webp", "icons/tips.webp", "icons/deposit.webp", "icons/gift.webp", "icons/other.webp", "icons/pot.webp", "icons/buck.webp", "icons/buck-back.webp", "icons/buck-flip.webp"];
// A test copy can live in a folder under the live app (test/), and both see the same storage. So each names its caches after its own
// folder, clears only its own, and the live one leaves the test folder alone.
const HERE = new URL("./", location).pathname, TEST = HERE.endsWith("/test/");
const SOUNDS_C = HERE + "sounds-f67e7282"; // written by the build: changes only when a sound changes
const SHELL_C = HERE + VERSION, SKINS_C = HERE + SKINS_V;
const mine = k => (k.startsWith(HERE) && !k.slice(HERE.length).includes("/")) || (!TEST && /^triptab-v2-\d+$/.test(k));
const WAIT = 2500;   // how long a weak signal may hold up the app before the copy saved on the phone opens instead
let weakUntil = 0;   // after one slow answer, the rest of the app opens from the saved copy without waiting again

async function keepLibs() {
  const lib = await caches.open(LIB);
  await Promise.all(LIBS.map(async u => {
    if (await lib.match(u)) return;
    const had = await caches.match(u);   // already saved by an older version of the app
    if (had) return lib.put(u, had);
    const r = await fetch(u, { mode: "cors" }); if (r.ok) await lib.put(u, r);
  }));
}
self.addEventListener("install", e => { e.waitUntil((async () => {
  const c = await caches.open(SHELL_C);
  await c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })));
  await keepLibs().catch(() => {});      // tried again the next time the app opens with signal
  await self.skipWaiting();
})()); });
self.addEventListener("activate", e => { e.waitUntil(keepLibs().catch(() => {}).then(() => caches.keys()).then(ks => Promise.all(ks.filter(k => mine(k) && k !== SHELL_C && k !== SKINS_C && k !== SOUNDS_C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

// App files: the network first so updates land, but only for a moment. No signal, a weak signal or a server error opens the saved copy,
// and an answer that arrives late is still saved for next time.
function appFile(e, u) {
  const key = u.origin + u.pathname;     // a trip link (?join=...) is the same page
  const net = fetch(e.request).then(async r => {
    if (r.ok && r.type === "basic") { const copy = r.clone(); await (await caches.open(SHELL_C)).put(key, copy); }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const saved = () => caches.open(SHELL_C).then(async c => (await c.match(key)) || (e.request.mode === "navigate" ? c.match("index.html") : undefined));
  return (async () => {
    const wait = Date.now() < weakUntil ? 0 : WAIT;
    const first = await Promise.race([net.catch(() => null), new Promise(r => setTimeout(() => r("slow"), wait))]);
    if (first && first !== "slow" && first.status < 500) { weakUntil = 0; return first; }
    const copy = await saved();
    if (first === "slow" && copy) weakUntil = Date.now() + 15000;
    return copy || first === "slow" ? copy || net : first || Response.error();
  })();
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === location.origin) {
    if (!TEST && /^(test|games|table)\//.test(u.pathname.slice(HERE.length))) return;
    if (["games/", "table/"].some(d => u.pathname.startsWith(HERE + d))) return;
    if (u.pathname.startsWith(HERE + "sounds/")) {
      e.respondWith(caches.open(SOUNDS_C).then(async c => (await c.match(e.request)) || fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; })));
      return;
    }
    // Pictures and games: this phone's copy first. They are large, and they change only with a new SKINS_V.
    if (u.pathname.startsWith(HERE + "skins/")) {
      e.respondWith(caches.open(SKINS_C).then(async c => (await c.match(e.request)) || fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; })));
      return;
    }
    e.respondWith(appFile(e, u)); return;
  }
  // Fonts and libraries: cache first
  if (/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|gstatic\.com\/firebasejs/.test(u.href)) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(u.href.startsWith(FB) ? LIB : SHELL_C).then(x => x.put(e.request, c)); }
      return res;
    })));
  }
});
