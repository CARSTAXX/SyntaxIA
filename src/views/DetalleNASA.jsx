
import React from "react";

import { useDetalleNASA } from "../hooks/useNASA";

import {
  Cargando,
  ErrorCarga,
  Vacio
} from "../components/Estados";

import BarraSesionNASA from "../components/BarraSesionNASA";

import AvisoCacheNASA from "../components/AvisoCacheNASA";

import ComentariosNASA from "../components/ComentariosNASA";

import "./DetalleNASA.css";

/* ==========================================
   SYNTAXIA | DETALLE NASA APOD
   ARQUITECTURA POR CAPAS + PWA OFFLINE
   FIREBASE + INDEXEDDB + COMENTARIOS
========================================== */

export default function DetalleNASA({
  id,
  onVolver
}) {

  // ========================================
  // CONSULTAR PUBLICACIÓN DE NASA
  // ========================================

  const {
    cargando,
    datos: recurso,
    error,
    reintentar,
    desdeCache
  } = useDetalleNASA(id);

  // ========================================
  // ESTADO CARGANDO
  // ========================================

  if (cargando) {
    return (
      <main className="syntaxia-detalle-nasa">

        <Cargando />

      </main>
    );
  }

  // ========================================
  // ESTADO ERROR
  // ========================================

  if (error) {
    return (
      <main className="syntaxia-detalle-nasa">

        <ErrorCarga
          mensaje={error.message}
          onReintentar={reintentar}
        />

        <BotonVolver onVolver={onVolver} />

      </main>
    );
  }

  // ========================================
  // ESTADO VACÍO
  // ========================================

  if (!recurso) {
    return (
      <main className="syntaxia-detalle-nasa">

        <Vacio
          texto="La publicación astronómica no existe o no está disponible."
        />

        <BotonVolver onVolver={onVolver} />

      </main>
    );
  }

  // ========================================
  // DATOS DE LA PUBLICACIÓN
  // ========================================

  const {
    titulo,
    descripcion,
    imagen,
    imagenHD,
    fecha,
    tipo,
    autor,
    copyright,
    textoAlternativo,
    enlaceOriginal
  } = recurso;

  // Identificador único de la publicación.
  // Cada publicación tendrá sus propios comentarios.

  const apodId = String(
    recurso.id || fecha || id || ""
  );

  // ========================================
  // FORMATEAR FECHA
  // ========================================

  const fechaFormateada = fecha
    ? new Date(`${fecha}T12:00:00`).toLocaleDateString(
        "es-MX",
        {
          day: "numeric",
          month: "long",
          year: "numeric"
        }
      )
    : "Fecha no disponible";

  // ========================================
  // MOSTRAR PUBLICACIÓN
  // ========================================

  return (

    <main className="syntaxia-detalle-nasa">

      <div className="syntaxia-detalle-nasa-contenedor">

        {/* ==================================
            BOTÓN VOLVER
        ================================== */}

        <BotonVolver onVolver={onVolver} />

        {/* ==================================
            AVISO DE DATOS ALMACENADOS
            INDEXEDDB - OFFLINE
        ================================== */}

        <AvisoCacheNASA
          visible={desdeCache}
        />

        {/* ==================================
            ENCABEZADO
        ================================== */}

        <header className="syntaxia-detalle-nasa-header">

          <span className="syntaxia-detalle-nasa-etiqueta">
            🚀 NASA APOD
          </span>

          <h1>{titulo}</h1>

          <p className="syntaxia-detalle-nasa-fecha">
            📅 {fechaFormateada}
          </p>

        </header>

        {/* ==================================
            IMAGEN O CONTENIDO MULTIMEDIA
        ================================== */}

        <section className="syntaxia-detalle-nasa-media">

          {tipo === "image" && imagen ? (

            <img
              src={imagen}
              alt={
                textoAlternativo ||
                titulo ||
                "Imagen astronómica de NASA"
              }
            />

          ) : (

            <div className="syntaxia-detalle-nasa-sin-imagen">

              <span aria-hidden="true">
                🎬
              </span>

              <h2>
                Contenido multimedia
              </h2>

              <p>
                Esta publicación no incluye una imagen
                que podamos mostrar directamente.
              </p>

              {enlaceOriginal && (

                <a
                  href={enlaceOriginal}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver publicación en NASA
                </a>

              )}

            </div>

          )}

        </section>

        {/* ==================================
            INFORMACIÓN ASTRONÓMICA
        ================================== */}

        <section className="syntaxia-detalle-nasa-info">

          <h2>
            Descripción astronómica
          </h2>

          <p className="syntaxia-detalle-nasa-descripcion">

            {descripcion ||
              "NASA no proporcionó una descripción para esta publicación."}

          </p>

          {/* CRÉDITOS */}

          {autor && (

            <p className="syntaxia-detalle-nasa-credito">

              <strong>
                Créditos:
              </strong>{" "}

              {autor}

            </p>

          )}

          {/* DERECHOS DE AUTOR */}

          {copyright && (

            <p className="syntaxia-detalle-nasa-credito">

              <strong>
                Derechos:
              </strong>{" "}

              {copyright}

            </p>

          )}

          {/* ACCIONES DE LA PUBLICACIÓN */}

          <div className="syntaxia-detalle-nasa-acciones">

            {enlaceOriginal && (

              <a
                href={enlaceOriginal}
                target="_blank"
                rel="noopener noreferrer"
                className="syntaxia-detalle-nasa-enlace"
              >

                Ver publicación oficial ↗

              </a>

            )}

            {tipo === "image" && imagenHD && (

              <a
                href={imagenHD}
                target="_blank"
                rel="noopener noreferrer"
                className="syntaxia-detalle-nasa-enlace secundario"
              >

                Ver imagen en alta resolución ↗

              </a>

            )}

          </div>

        </section>

        {/* ==================================
            COMUNIDAD NASA APOD
            AUTENTICACIÓN FIREBASE

            - Google
            - Usuario invitado
            - Sesión persistente
            - Estado de conexión
        ================================== */}

        <BarraSesionNASA />

        {/* ==================================
            COMENTARIOS NASA APOD
            FIRESTORE + OFFLINE FIRST

            - Publicar comentarios
            - Mostrar comentarios
            - Guardar escrituras localmente
            - Estado pendiente
            - Estado enviado
            - Sincronización automática
        ================================== */}

        {apodId && (

          <ComentariosNASA
            key={apodId}
            apodId={apodId}
          />

        )}

        {/* ==================================
            PASO 8 - PRÓXIMA IMPLEMENTACIÓN

            - Adjuntar imágenes
            - Capturar fotografías
            - Guardar imágenes en IndexedDB
            - Cola de imágenes pendientes
            - Subida automática
            - Sincronización con Firestore

            Estas funciones se integrarán dentro
            del componente ComentariosNASA.
        ================================== */}

      </div>

    </main>

  );
}

/* ==========================================
   BOTÓN VOLVER
========================================== */

function BotonVolver({ onVolver }) {

  return (

    <button
      type="button"
      className="syntaxia-detalle-nasa-volver"
      onClick={onVolver}
      disabled={typeof onVolver !== "function"}
    >

      ← Volver a NASA

    </button>

  );
}
