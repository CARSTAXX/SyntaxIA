
/* ============================================================
   SYNTAXIA | REPOSITORIO DE IMÁGENES PENDIENTES
   INDEXEDDB + CLOUDINARY + FIRESTORE
============================================================ */

import { auth } from "../config/firebase";

import {
  guardarImagenPendiente,
  obtenerImagenesPendientes,
  eliminarImagenPendiente,
} from "../db/local";

import {
  validarImagenNASA,
} from "../services/cloudinary";

// ============================================================
// NOTIFICAR CAMBIOS EN LA COLA LOCAL
// ============================================================

export const EVENTO_COLA_NASA =
  "syntaxia:imagenes-pendientes";

export function notificarColaNASA() {

  window.dispatchEvent(
    new Event(EVENTO_COLA_NASA)
  );

}

// ============================================================
// GUARDAR COMENTARIO CON IMAGEN
// ============================================================

export async function encolarImagenNASA({

  apodId,

  texto,

  archivo,

}) {

  const usuario = auth.currentUser;

  if (!usuario) {

    throw new Error(
      "Debes iniciar sesión para publicar imágenes."
    );

  }

  if (!apodId) {

    throw new Error(
      "No se identificó la publicación de NASA."
    );

  }

  validarImagenNASA(archivo);

  const contenido =
    String(texto ?? "").trim();

  if (contenido.length > 1000) {

    throw new Error(
      "El comentario no puede superar los 1000 caracteres."
    );

  }

  // Identificador estable para evitar duplicados.

  const id = crypto.randomUUID();

  const publicacion = {

    id,

    apodId: String(apodId),

    uid: usuario.uid,

    nombre:
      usuario.displayName ||
      (
        usuario.isAnonymous
          ? "Usuario invitado"
          : "Usuario NASA"
      ),

    fotoPerfil:
      usuario.photoURL || null,

    texto: contenido,

    archivo,

    nombreArchivo:
      archivo.name || "fotografia.jpg",

    tipoArchivo: archivo.type,

    tamano: archivo.size,

    imagenUrl: null,

    imagenPendiente: true,

    creadoLocalEn: Date.now(),

    estado: "pendiente",

    intentos: 0,

    ultimoError: null,

  };

  // Primero guardamos físicamente el archivo
  // en IndexedDB antes de intentar enviarlo.

  await guardarImagenPendiente(
    publicacion
  );

  notificarColaNASA();

  console.log(
    "SyntaxIA: publicación con imagen guardada localmente.",
    id
  );

  return publicacion;
}

// ============================================================
// CONSULTAR IMÁGENES PENDIENTES
// ============================================================

export async function listarImagenesPendientesNASA(
  uid,
  apodId
) {

  if (!uid) return [];

  const registros =
    await obtenerImagenesPendientes(uid);

  const publicaciones = apodId

    ? registros.filter(
        (registro) =>
          registro.apodId === String(apodId)
      )

    : registros;

  return publicaciones.sort(

    (a, b) =>
      a.creadoLocalEn - b.creadoLocalEn

  );
}

// ============================================================
// ACTUALIZAR PUBLICACIÓN PENDIENTE
// ============================================================

export async function actualizarImagenPendienteNASA(
  registro,
  cambios
) {

  const actualizado = {

    ...registro,

    ...cambios,

  };

  await guardarImagenPendiente(
    actualizado
  );

  notificarColaNASA();

  return actualizado;

}

// ============================================================
// ELIMINAR PUBLICACIÓN CONFIRMADA
// ============================================================

export async function finalizarImagenNASA(id) {

  await eliminarImagenPendiente(id);

  notificarColaNASA();

}
