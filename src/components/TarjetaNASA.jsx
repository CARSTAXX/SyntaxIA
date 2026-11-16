
import React from "react";
import "./TarjetaNASA.css";

/* ==========================================
   SYNTAXIA | TARJETA NASA APOD
   PASO 7 - ARQUITECTURA POR CAPAS
========================================== */

export default function TarjetaNASA({
  recurso,
  onVerDetalle,
}) {
  if (!recurso) return null;

  const {
    id,
    titulo,
    descripcion,
    imagen,
    fecha,
    tipo,
    autor,
  } = recurso;

  const esImagen = tipo === "image";

  const fechaFormateada = fecha
    ? new Date(`${fecha}T12:00:00`).toLocaleDateString(
        "es-MX",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "Fecha no disponible";

  const descripcionCorta =
    descripcion && descripcion.length > 150
      ? `${descripcion.slice(0, 150).trim()}...`
      : descripcion || "Sin descripción disponible.";

  const abrirDetalle = () => {
    if (typeof onVerDetalle === "function") {
      onVerDetalle(id);
    }
  };

  return (
    <article className="syntaxia-nasa-card">
      {/* IMAGEN O VIDEO */}

      <div className="syntaxia-nasa-card-media">
        {esImagen && imagen ? (
          <img
            src={imagen}
            alt={titulo || "Imagen astronómica de NASA"}
            loading="lazy"
          />
        ) : (
          <div className="syntaxia-nasa-card-video">
            <span aria-hidden="true">🎬</span>
            <p>Contenido astronómico multimedia</p>
          </div>
        )}

        <span className="syntaxia-nasa-card-tipo">
          {esImagen ? "Fotografía" : "Multimedia"}
        </span>
      </div>

      {/* INFORMACIÓN */}

      <div className="syntaxia-nasa-card-body">
        <p className="syntaxia-nasa-card-fecha">
          <span aria-hidden="true">📅</span>
          {fechaFormateada}
        </p>

        <h2>{titulo || "Sin título"}</h2>

        <p className="syntaxia-nasa-card-descripcion">
          {descripcionCorta}
        </p>

        {autor && (
          <p className="syntaxia-nasa-card-autor">
            Crédito: {autor}
          </p>
        )}

        <button
          type="button"
          className="syntaxia-nasa-card-btn"
          onClick={abrirDetalle}
          disabled={!id || !onVerDetalle}
        >
          Ver detalles
          <span aria-hidden="true"> →</span>
        </button>
      </div>
    </article>
  );
}
