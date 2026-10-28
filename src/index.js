
import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import App from "./App";
import reportWebVitals from "./reportWebVitals";

// ============================================================
// SYNTAXIA — INICIALIZACIÓN DE REACT
// ============================================================

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ============================================================
// SYNTAXIA — SERVICE WORKER PWA
// ============================================================

// Registrar únicamente en producción para evitar
// interferencias durante el desarrollo local.

if (
  process.env.NODE_ENV === "production" &&
  "serviceWorker" in navigator
) {
  window.addEventListener("load", () => {
    const serviceWorkerUrl =
      `${process.env.PUBLIC_URL}/service-worker.js`;

    navigator.serviceWorker
      .register(serviceWorkerUrl)
      .then((registration) => {
        console.log(
          "SyntaxIA Service Worker registrado:",
          registration.scope
        );
      })
      .catch((error) => {
        console.error(
          "Error registrando Service Worker:",
          error
        );
      });
  });
}

// ============================================================
// MÉTRICAS DE RENDIMIENTO
// ============================================================

reportWebVitals();
