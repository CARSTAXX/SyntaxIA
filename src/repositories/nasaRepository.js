
/* ==========================================
   SYNTAXIA | REPOSITORIO NASA APOD
   Arquitectura por capas - Consumo de API
========================================== */

import { API } from "../config/api";

import {
  getJSON,
  ErrorHttp
} from "../services/http";

/* ==========================================
   LIMPIAR CONTENIDO HTML DE NASA
========================================== */

/**
 * NASA puede devolver explicaciones y créditos
 * que contienen etiquetas HTML como:
 *
 * <strong>Explanation:</strong>
 * <a href="...">NASA</a>
 *
 * Esta función las convierte en texto legible
 * sin utilizar dangerouslySetInnerHTML.
 */

function limpiarHTML(valor = "") {
  if (typeof valor !== "string") {
    return "";
  }

  if (!valor.trim()) {
    return "";
  }

  // DOMParser está disponible en el navegador.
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

/**
 * Adapta los campos originales de NASA APOD
 * al modelo utilizado por nuestra aplicación.
 */

export function aRecursoNASA(json) {
  return {
    // La fecha identifica cada publicación
    // y se utiliza para consultar el detalle.
    id: String(json.date ?? ""),

    // Identificador original de NASA.
    postId: json.post_id ?? null,

    // Información principal.
    titulo: limpiarHTML(
      json.title ?? "Sin título"
    ),

    // Eliminamos las etiquetas HTML.
    descripcion: limpiarHTML(
      json.explanation ?? ""
    ),

    // Imagen de NASA APOD.
    imagen: json.hdurl ?? null,

    // Imagen en alta resolución.
    imagenHD: json.hdurl ?? null,

    // Fecha de publicación.
    fecha: json.date ?? "",

    // image, video u otro formato.
    tipo: json.media_type ?? "image",

    // Créditos sin etiquetas HTML.
    autor: limpiarHTML(
      json.credit ?? ""
    ),

    // Información de derechos de autor.
    copyright: limpiarHTML(
      json.copyright ?? ""
    ),

    // Descripción accesible de la imagen.
    textoAlternativo: limpiarHTML(
      json.alt ?? ""
    ),

    // Enlace a la publicación oficial.
    enlaceOriginal:
      json.permalink ?? json.url ?? null,
  };
}

/* ==========================================
   CONVERTIR RESPUESTA EN LISTA
========================================== */

/**
 * Acepta varios formatos de respuesta:
 *
 * 1. [ ... ]
 * 2. { results: [ ... ] }
 * 3. { data: [ ... ] }
 */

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

  return [];
}

/* ==========================================
   OBTENER LISTA DE PUBLICACIONES NASA
========================================== */

export async function listarRecursosNASA({
  signal
} = {}) {
  const url = `${API.base}${API.lista}`;

  const datos = await getJSON(
    url,
    { signal }
  );

  return comoLista(datos).map(
    aRecursoNASA
  );
}

/* ==========================================
   OBTENER DETALLE DE UNA PUBLICACIÓN
========================================== */

/**
 * Consulta una publicación utilizando su fecha.
 *
 * Ejemplo:
 * Fecha: 2026-11-16
 *
 * La configuración API.detalle convierte
 * la fecha al formato requerido por NASA.
 */

export async function obtenerRecursoNASA(
  fecha,
  { signal } = {}
) {
  if (!fecha) {
    return null;
  }

  try {
    const url = `${API.base}${API.detalle(fecha)}`;

    const datos = await getJSON(
      url,
      { signal }
    );

    // Si la API devuelve un arreglo,
    // utilizamos el primer elemento.
    const publicacion = Array.isArray(datos)
      ? datos[0]
      : datos;

    if (!publicacion) {
      return null;
    }

    return aRecursoNASA(publicacion);

  } catch (error) {
    // Una publicación inexistente no debe
    // provocar un fallo general en SyntaxIA.
    if (
      error instanceof ErrorHttp &&
      error.status === 404
    ) {
      return null;
    }

    // Cualquier otro error se envía al hook
    // useConsulta para mostrar ErrorCarga.
    throw error;
  }
}
