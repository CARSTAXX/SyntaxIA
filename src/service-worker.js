
/* eslint-disable no-restricted-globals */

/* ============================================================
   SYNTAXIA | SERVICE WORKER
   PWA - MODO OFFLINE
============================================================ */

import { clientsClaim } from "workbox-core";

import {
  precacheAndRoute,
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
} from "workbox-precaching";

import { registerRoute } from "workbox-routing";

import { CacheFirst } from "workbox-strategies";

import { ExpirationPlugin } from "workbox-expiration";

// ============================================================
// CONTROL DEL SERVICE WORKER
// ============================================================

clientsClaim();

cleanupOutdatedCaches();

// ============================================================
// PRECACHE DE LA APLICACIÓN
// ============================================================

// React Scripts genera automáticamente
// la lista de archivos durante npm run build.

precacheAndRoute(self.__WB_MANIFEST);

// ============================================================
// NAVEGACIÓN OFFLINE
// ============================================================

const fileExtensionRegexp = /\/[^/?]+\.[^/]+$/;

registerRoute(
  ({ request, url }) => {
    if (request.mode !== "navigate") {
      return false;
    }

    if (url.origin !== self.location.origin) {
      return false;
    }

    if (url.pathname.startsWith("/api/")) {
      return false;
    }

    if (url.pathname.startsWith("/_")) {
      return false;
    }

    if (url.pathname.match(fileExtensionRegexp)) {
      return false;
    }

    return true;
  },

  createHandlerBoundToURL(
    process.env.PUBLIC_URL + "/index.html"
  )
);

// ============================================================
// CACHE DE IMÁGENES PÚBLICAS DE NASA
// ============================================================

registerRoute(
  ({ request, url }) =>
    request.destination === "image" &&
    (
      url.hostname === "nasa.gov" ||
      url.hostname.endsWith(".nasa.gov")
    ),

  new CacheFirst({
    cacheName: "syntaxia-nasa-imagenes-v1",

    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,

        maxAgeSeconds: 60 * 60 * 24 * 30,

        purgeOnQuotaError: true,
      }),
    ],
  })
);

// ============================================================
// ACTUALIZACIÓN DEL SERVICE WORKER
// ============================================================

self.addEventListener("message", (event) => {
  if (
    event.data &&
    event.data.type === "SKIP_WAITING"
  ) {
    self.skipWaiting();
  }
});
