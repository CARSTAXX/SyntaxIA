
import { useSyncExternalStore } from "react";

// ============================================================
// SYNTAXIA | DETECCIÓN DE CONEXIÓN
// ============================================================

function suscribir(avisar) {
  window.addEventListener("online", avisar);
  window.addEventListener("offline", avisar);

  return () => {
    window.removeEventListener("online", avisar);
    window.removeEventListener("offline", avisar);
  };
}

function obtenerEstado() {
  return navigator.onLine;
}

export function useEnLinea() {
  return useSyncExternalStore(
    suscribir,
    obtenerEstado,
    () => true
  );
}
