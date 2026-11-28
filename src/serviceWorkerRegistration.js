
/* ============================================================
   SYNTAXIA | REGISTRO DEL SERVICE WORKER
============================================================ */

import { Workbox } from "workbox-window";

let workbox = null;

// ============================================================
// REGISTRAR SERVICE WORKER
// ============================================================

export function register(config = {}) {
  if (
    process.env.NODE_ENV !== "production" ||
    !("serviceWorker" in navigator)
  ) {
    return;
  }

  if (workbox) {
    return workbox;
  }

  const swUrl =
    `${process.env.PUBLIC_URL}/service-worker.js`;

  workbox = new Workbox(swUrl);

  // ==========================================================
  // SERVICE WORKER INSTALADO
  // ==========================================================

  workbox.addEventListener("installed", (event) => {
    if (!event.isUpdate) {
      console.log(
        "SyntaxIA: recursos offline instalados."
      );

      config.onSuccess?.(event);
    }
  });

  // ==========================================================
  // NUEVA VERSIÓN DISPONIBLE
  // ==========================================================

  workbox.addEventListener("waiting", () => {
    console.log(
      "SyntaxIA: hay una nueva versión disponible."
    );

    config.onUpdate?.(workbox);
  });

  // ==========================================================
  // REGISTRO
  // ==========================================================

  workbox.register().catch((error) => {
    console.error(
      "SyntaxIA: error al registrar Service Worker:",
      error
    );
  });

  return workbox;
}

// ============================================================
// ACTIVAR NUEVA VERSIÓN
// ============================================================

export function actualizarAplicacion() {
  if (!workbox) return;

  workbox.addEventListener(
    "controlling",
    () => {
      window.location.reload();
    },
    { once: true }
  );

  workbox.messageSkipWaiting();
}

// ============================================================
// DESREGISTRAR SERVICE WORKER
// ============================================================

export async function unregister() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  const registro =
    await navigator.serviceWorker.getRegistration();

  if (registro) {
    await registro.unregister();
    workbox = null;
  }
}
