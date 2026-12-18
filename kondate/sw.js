const PREFIX = 'kondate-home-'
const CACHE = PREFIX + 'b54c5c989eb9'
const ASSETS = ["./","./assets/index-CstMixbB.css","./assets/index-BCQcMccd.js","./manifest.webmanifest","./favicon.svg","./icon-192.png","./icon-512.png"]

const save = () => caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))

self.addEventListener('install', (event) => event.waitUntil(save().then(() => self.skipWaiting())))

self.addEventListener('activate', (event) => event.waitUntil(
  caches.keys()
    // 同じ住所にある、ほかのアプリの控えは消さない
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()),
))

// 売り場で待たせないよう、先に控えから出す。新しい版は裏で取り、次に開いた時に変わる
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return
  // ignoreVary が無いと、同じファイルでも「通信の種類がちがう」とみなされ、電波の無い所で真っ白になる
  const target = event.request.mode === 'navigate' ? './' : event.request
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(target, { ignoreVary: true })).then((saved) => saved ?? fetch(event.request)))
  if (event.request.mode === 'navigate') {
    event.waitUntil(caches.has(CACHE).then((has) => (has ? null : save())).catch(() => {}))
  }
})
