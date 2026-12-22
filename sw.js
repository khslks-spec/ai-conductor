/* AI 지휘자 · 무료 3AI — Service Worker
 * 정적 파일만 캐시하고, 외부 AI API 요청(fetch)은 그대로 통과시킵니다.
 * API 키는 브라우저 localStorage에만 있고 캐시에 저장되지 않습니다.
 */
const CACHE_NAME = "ai-conductor-free3-v3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  // 외부 API(Google Gemini, Groq, OpenRouter 등)는 절대 가로채지 않고 그대로 통과
  if (url.origin !== self.location.origin) return;

  // 같은 사이트 정적 파일: 캐시 우선, 없으면 네트워크 후 캐시 저장
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
