
import React from "react";
import ReactDOM from "react-dom/client";


import "./index.css";

import App from "./App";
import "./config/firebase";
import reportWebVitals from "./reportWebVitals";

import SesionProvider from "./sesion/SesionProvider";

import {
  SincronizadorNASA
} from "./hooks/useSincronizacionNASA";

import {
  register,
  actualizarAplicacion
} from "./serviceWorkerRegistration";

// ============================================================
// SYNTAXIA — INICIALIZACIÓN DE REACT
// ============================================================

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>

    <SesionProvider>

      <SincronizadorNASA />

      <App />

    </SesionProvider>

  </React.StrictMode>
);

// ============================================================
// SYNTAXIA — SERVICE WORKER PWA
// ============================================================

register({

  // Primera instalación de la caché.
  onSuccess: () => {
    console.log(
      "✅ SyntaxIA preparada para funcionar sin conexión."
    );
  },

  // Detectar una nueva versión de la aplicación.
  onUpdate: () => {
    console.log(
      "🚀 Nueva versión de SyntaxIA disponible."
    );

    mostrarAvisoActualizacion();
  }

});

// ============================================================
// SYNTAXIA — AVISO DE ACTUALIZACIÓN
// ============================================================

function mostrarAvisoActualizacion() {

  // Evitar avisos duplicados.
  if (document.getElementById("syntaxia-update-notice")) {
    return;
  }

  const aviso = document.createElement("div");

  aviso.id = "syntaxia-update-notice";
  aviso.className = "syntaxia-update-notice";
  aviso.setAttribute("role", "status");

  aviso.innerHTML = `
    <div class="syntaxia-update-icon">🚀</div>

    <div class="syntaxia-update-content">
      <strong>Nueva versión disponible</strong>

      <p>
        Actualiza SyntaxIA para disfrutar
        de las últimas mejoras.
      </p>

      <div class="syntaxia-update-actions">
        <button
          type="button"
          id="syntaxia-update-confirm"
        >
          Actualizar
        </button>

        <button
          type="button"
          id="syntaxia-update-cancel"
        >
          Después
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(aviso);

  document
    .getElementById("syntaxia-update-confirm")
    .addEventListener("click", () => {
      actualizarAplicacion();
    });

  document
    .getElementById("syntaxia-update-cancel")
    .addEventListener("click", () => {
      aviso.remove();
    });
}

// ============================================================
// MÉTRICAS DE RENDIMIENTO
// ============================================================

reportWebVitals();
