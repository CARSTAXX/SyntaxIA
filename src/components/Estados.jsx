
import React from "react";
import "./Estados.css";

// ==========================================
// SYNTAXIA - ESTADO CARGANDO
// ==========================================

export function Cargando() {
  return (
    <div
      className="syntaxia-estado syntaxia-cargando"
      role="status"
      aria-live="polite"
    >
      <div
        className="syntaxia-spinner"
        aria-hidden="true"
      />

      <p>Consultando información de la NASA...</p>
    </div>
  );
}

// ==========================================
// SYNTAXIA - ESTADO ERROR
// ==========================================

export function ErrorCarga({
  mensaje,
  onReintentar
}) {
  return (
    <div
      className="syntaxia-estado syntaxia-error"
      role="alert"
    >
      <span className="syntaxia-estado-icono">
        ⚠️
      </span>

      <div className="syntaxia-estado-contenido">
        <strong>No se pudo cargar la información</strong>
        <p>
          {mensaje || "Ocurrió un error inesperado."}
        </p>
      </div>

      <button
        type="button"
        className="syntaxia-btn-reintentar"
        onClick={onReintentar}
      >
        Reintentar
      </button>
    </div>
  );
}

// ==========================================
// SYNTAXIA - ESTADO VACÍO
// ==========================================

export function Vacio({
  texto = "No se encontraron resultados."
}) {
  return (
    <div className="syntaxia-estado syntaxia-vacio">
      <span
        className="syntaxia-estado-icono"
        aria-hidden="true"
      >
        🔭
      </span>

      <h3>No hay información disponible</h3>

      <p>{texto}</p>
    </div>
  );
}
