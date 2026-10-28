
/*
 * SyntaxIA — Service Worker
 *
 * Estrategia conservadora:
 * - Cachea únicamente recursos básicos de la interfaz.
 * - No intercepta solicitudes al backend.
 * - No guarda respuestas de chats ni datos privados.
 * - No cachea modelos 3D.
 */

const CACHE_NAME = "syntaxia-shell-v1";

const APP_SHELL_ASSETS = [
  "/",
  "/manifest.json",
  "/favicon.ico",
  "/logo192.png",
  "/logo512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(APP_SHELL_ASSETS)
    )
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter((name) =>
            name.startsWith("syntaxia-shell-") &&
            name !== CACHE_NAME
          )
          .map((name) => caches.delete(name))
      );

      await self.clients.claim();
    })()
  );
});

/*
 * Solo interceptamos peticiones de recursos
 * explícitamente incluidos en APP_SHELL_ASSETS.
 *
 * Las demás solicitudes van directamente a la red.
 */

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (
    request.method !== "GET" ||
    request.mode === "navigate"
  ) {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (!APP_SHELL_ASSETS.includes(url.pathname)) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });
        }

        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);

        return cached || Response.error();
      })
  );
});
