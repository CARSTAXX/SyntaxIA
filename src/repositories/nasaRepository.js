
/* ==========================================
   SYNTAXIA | REPOSITORIO NASA APOD
   ARQUITECTURA POR CAPAS + OFFLINE FIRST
========================================== */

import { API } from "../config/api";

import {
  getJSON,
  ErrorHttp
} from "../services/http";

import {
  guardarListaNASA,
  obtenerListaNASA,
  guardarDetalleNASA,
  obtenerDetalleNASA
} from "../db/local";

/* ==========================================
   LIMPIAR CONTENIDO HTML DE NASA
========================================== */

function limpiarHTML(valor = "") {

  if (typeof valor !== "string") {
    return "";
  }

  if (!valor.trim()) {
    return "";
  }

  const documento = new DOMParser().parseFromString(
    valor,
    "text/html"
  );

  return (documento.body.textContent || "")
    .replace(/\s+/g, " ")
    .trim();
}

/* ==========================================
   NASA JSON -> MODELO SYNTAXIA
========================================== */

export function aRecursoNASA(json) {

  return {
    id: String(json.date ?? ""),

    postId: json.post_id ?? null,

    titulo: limpiarHTML(
      json.title ?? "Sin título"
    ),

    descripcion: limpiarHTML(
      json.explanation ?? ""
    ),

    imagen: json.hdurl ?? null,

    imagenHD: json.hdurl ?? null,

    fecha: json.date ?? "",

    tipo: json.media_type ?? "image",

    autor: limpiarHTML(
      json.credit ?? ""
    ),

    copyright: limpiarHTML(
      json.copyright ?? ""
    ),

    textoAlternativo: limpiarHTML(
      json.alt ?? ""
    ),

    enlaceOriginal:
      json.permalink ?? json.url ?? null,
  };
}

/* ==========================================
   CONVERTIR RESPUESTA EN LISTA
========================================== */

function comoLista(datos) {

  if (Array.isArray(datos)) {
    return datos;
  }

  if (Array.isArray(datos?.results)) {
    return datos.results;
  }

  if (Array.isArray(datos?.data)) {
    return datos.data;
  }

  throw new Error(
    "La API de NASA devolvió un formato inesperado."
  );
}

/* ==========================================
   CONTROLAR CONSULTAS CANCELADAS
========================================== */

function comprobarCancelacion(signal) {

  if (signal?.aborted) {
    throw new DOMException(
      "Consulta cancelada",
      "AbortError"
    );
  }
}

/* ==========================================
   GUARDAR DATOS SIN AFECTAR LA CONSULTA
========================================== */

async function guardarEnCache(accion) {

  try {

    await accion();

  } catch (error) {

    console.warn(
      "SyntaxIA: no se pudo actualizar IndexedDB.",
      error
    );

  }
}

/* ==========================================
   OBTENER LISTA DE PUBLICACIONES NASA
========================================== */

export async function listarRecursosNASA({
  signal
} = {}) {

  comprobarCancelacion(signal);

  try {

    // Si el navegador está sin conexión,
    // consultamos directamente IndexedDB.

    if (!navigator.onLine) {

      throw new Error(
        "Sin conexión a internet."
      );

    }

    const url = `${API.base}${API.lista}`;

    const datos = await getJSON(
      url,
      { signal }
    );

    comprobarCancelacion(signal);

    const publicaciones = comoLista(datos)
      .map(aRecursoNASA);

    // Guardar la lista completa.

    await guardarEnCache(() =>
      guardarListaNASA(publicaciones)
    );

    // Guardar también cada publicación por separado.
    // Así podremos abrir sus detalles sin conexión.

    await guardarEnCache(() =>
      Promise.all(
        publicaciones
          .filter((publicacion) => publicacion.id)
          .map((publicacion) =>
            guardarDetalleNASA(
              publicacion.id,
              publicacion
            )
          )
      )
    );

    comprobarCancelacion(signal);

    console.log(
      "SyntaxIA NASA: publicaciones obtenidas de la API."
    );

    return {
      datos: publicaciones,
      origen: "red"
    };

  } catch (error) {

    if (
      error.name === "AbortError" ||
      signal?.aborted
    ) {
      throw error;
    }

    // Si la API falla, recuperamos la copia local.

    let publicacionesGuardadas = null;

    try {

      publicacionesGuardadas =
        await obtenerListaNASA();

    } catch (errorCache) {

      console.warn(
        "SyntaxIA: no se pudo leer la lista local.",
        errorCache
      );

    }

    comprobarCancelacion(signal);

    if (publicacionesGuardadas !== null) {

      console.log(
        "SyntaxIA NASA: publicaciones recuperadas de IndexedDB."
      );

      return {
        datos: publicacionesGuardadas,
        origen: "cache"
      };

    }

    // Si no existe una copia local,
    // conservamos el estado de error.

    throw error;
  }
}

/* ==========================================
   OBTENER DETALLE DE UNA PUBLICACIÓN
========================================== */

export async function obtenerRecursoNASA(
  fecha,
  { signal } = {}
) {

  if (!fecha) {

    return {
      datos: null,
      origen: "red"
    };

  }

  comprobarCancelacion(signal);

  try {

    if (!navigator.onLine) {

      throw new Error(
        "Sin conexión a internet."
      );

    }

    const url =
      `${API.base}${API.detalle(fecha)}`;

    const datos = await getJSON(
      url,
      { signal }
    );

    comprobarCancelacion(signal);

    const publicacion = Array.isArray(datos)
      ? datos[0]
      : datos;

    if (!publicacion) {

      return {
        datos: null,
        origen: "red"
      };

    }

    const recurso =
      aRecursoNASA(publicacion);

    // Actualizar la copia local del detalle.

    await guardarEnCache(() =>
      guardarDetalleNASA(
        fecha,
        recurso
      )
    );

    comprobarCancelacion(signal);

    console.log(
      "SyntaxIA NASA: detalle obtenido de la API."
    );

    return {
      datos: recurso,
      origen: "red"
    };

  } catch (error) {

    if (
      error.name === "AbortError" ||
      signal?.aborted
    ) {
      throw error;
    }

    // Mantener el estado vacío para publicaciones
    // que no existen en la API.

    if (
      error instanceof ErrorHttp &&
      error.status === 404
    ) {

      return {
        datos: null,
        origen: "red"
      };

    }

    // Recuperar publicación desde IndexedDB.

    let recursoGuardado = null;

    try {

      recursoGuardado =
        await obtenerDetalleNASA(fecha);

    } catch (errorCache) {

      console.warn(
        "SyntaxIA: no se pudo leer el detalle local.",
        errorCache
      );

    }

    comprobarCancelacion(signal);

    if (recursoGuardado !== null) {

      console.log(
        "SyntaxIA NASA: detalle recuperado de IndexedDB."
      );

      return {
        datos: recursoGuardado,
        origen: "cache"
      };

    }

    throw error;

  }
}
