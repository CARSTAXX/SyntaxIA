
import React from "react";

import { useListaNASA } from "../hooks/useNASA";

import {
  Cargando,
  ErrorCarga,
  Vacio,
} from "../components/Estados";

import TarjetaNASA from "../components/TarjetaNASA";

import AvisoCacheNASA from "../components/AvisoCacheNASA";

import "./ListaNASA.css";

/* ==========================================
   SYNTAXIA | VISTA DE LISTA NASA APOD
   ARQUITECTURA POR CAPAS + OFFLINE
========================================== */

export default function ListaNASA({
  onVerDetalle,
}) {

  // ========================================
  // CONSULTA A NASA
  // ========================================

  const {
    cargando,
    datos,
    error,
    reintentar,
    desdeCache,
  } = useListaNASA();

  // ========================================
  // ESTADO CARGANDO
  // ========================================

  if (cargando) {
    return (
      <main className="syntaxia-lista-nasa">

        <EncabezadoNASA />

        <Cargando />

      </main>
    );
  }

  // ========================================
  // ESTADO ERROR
  // ========================================

  if (error) {
    return (
      <main className="syntaxia-lista-nasa">

        <EncabezadoNASA />

        <ErrorCarga
          mensaje={error.message}
          onReintentar={reintentar}
        />

      </main>
    );
  }

  // ========================================
  // ESTADO VACÍO
  // ========================================

  if (!datos || datos.length === 0) {
    return (
      <main className="syntaxia-lista-nasa">

        <EncabezadoNASA />

        <AvisoCacheNASA
          visible={desdeCache}
        />

        <Vacio
          texto="NASA no devolvió publicaciones astronómicas."
        />

      </main>
    );
  }

  // ========================================
  // ESTADO CON DATOS
  // ========================================

  return (
    <main className="syntaxia-lista-nasa">

      <EncabezadoNASA />

      {/* AVISO DE DATOS GUARDADOS */}

      <AvisoCacheNASA
        visible={desdeCache}
      />

      {/* RESUMEN Y ACTUALIZACIÓN */}

      <div className="syntaxia-lista-nasa-resumen">

        <span>
          {datos.length} publicaciones disponibles
        </span>

        <button
          type="button"
          onClick={reintentar}
          className="syntaxia-lista-nasa-actualizar"
        >
          ↻ Actualizar
        </button>

      </div>

      {/* GALERÍA DE PUBLICACIONES */}

      <section
        className="syntaxia-lista-nasa-grid"
        aria-label="Publicaciones astronómicas de NASA"
      >

        {datos.map((recurso) => (

          <TarjetaNASA
            key={recurso.id}
            recurso={recurso}
            onVerDetalle={onVerDetalle}
          />

        ))}

      </section>

    </main>
  );
}

// ==========================================
// ENCABEZADO
// ==========================================

function EncabezadoNASA() {

  return (

    <header className="syntaxia-lista-nasa-header">

      <div className="syntaxia-lista-nasa-etiqueta">
        🚀 NASA EXPLORER
      </div>

      <h1>
        Explora el <span>universo</span>
      </h1>

      <p>
        Descubre imágenes, fenómenos astronómicos
        y publicaciones de la NASA.
      </p>

    </header>

  );
}
