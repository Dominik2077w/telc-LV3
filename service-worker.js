const CACHE_VERSION = "telc-trainer-20261212-baustein-hide-chinese";
const CACHE_NAME = `telc-trainer-${CACHE_VERSION}`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./lv1-quiz.js",
  "./lv1-translations.js",
  "./lv3-table.js",
  "./data/lv1_questions.js",
  "./baustein-study.js",
  "./baustein-quiz.js",
  "./baustein-explanations.js",
  "./baustein-grammar.js",
  "./hv2-quiz.js",
  "./hv2-distractors.js",
  "./hv3-quiz.js",
  "./hv3-view.js",
  "./data/hv3_questions.js",
  "./hv1-order.js",
  "./hv1-quiz.js",
  "./manifest.webmanifest",
  "./data/lv2_questions.js",
  "./data/lv3_questions.js",
  "./data/hv1_questions.js",
  "./data/hv2_questions.js",
  "./data/writing_questions.js",
  "./data/baustein_questions.js",
  "./data/speaking_questions.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              (cacheName.startsWith("telc-lv3-") || cacheName.startsWith("telc-trainer-")) &&
              cacheName !== CACHE_NAME
          )
          .map((cacheName) => caches.delete(cacheName))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const isAppFile =
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/app.js") ||
    url.pathname.endsWith("/lv1-translations.js") ||
    url.pathname.endsWith("/lv3-table.js") ||
    url.pathname.endsWith("/hv2-quiz.js") ||
    url.pathname.endsWith("/hv2-distractors.js") ||
    url.pathname.endsWith("/hv3-quiz.js") ||
    url.pathname.endsWith("/hv3-view.js") ||
    url.pathname.endsWith("/hv1-quiz.js") ||
    url.pathname.endsWith("/baustein-quiz.js") ||
    url.pathname.endsWith("/baustein-study.js") ||
    url.pathname.endsWith("/baustein-explanations.js") ||
    url.pathname.endsWith("/baustein-grammar.js") ||
    url.pathname.endsWith("/styles.css") ||
    url.pathname.includes("/data/");

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => {
        if (!isAppFile) return caches.match(event.request);
        return caches.match(event.request, { ignoreSearch: true });
      })
  );
});
