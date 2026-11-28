
/* ============================================================
   SYNTAXIA | SINCRONIZACIÓN AUTOMÁTICA NASA
   INDEXEDDB -> CLOUDINARY -> FIRESTORE
============================================================ */

import {

  doc,
  runTransaction,
  serverTimestamp,

} from "firebase/firestore";

import { db, auth } from "../config/firebase";

import {
  subirImagenCloudinary,
} from "./cloudinary";

import {

  listarImagenesPendientesNASA,

  actualizarImagenPendienteNASA,

  finalizarImagenNASA,

} from "../repositories/imagenesRepository";

// ============================================================
// CONTROLAR EJECUCIONES SIMULTÁNEAS
// ============================================================

let sincronizando = false;

// ============================================================
// PROCESAR UNA PUBLICACIÓN
// ============================================================

async function procesarImagen(registro) {

  let actual = registro;

  try {

    if (auth.currentUser?.uid !== actual.uid) {

      return;

    }

    actual =
      await actualizarImagenPendienteNASA(
        actual,
        {
          estado: "sincronizando",

          intentos:
            (actual.intentos || 0) + 1,

          ultimoError: null,
        }
      );

    // ========================================================
    // SUBIR IMAGEN A CLOUDINARY
    // ========================================================

    if (!actual.imagenUrl) {

      const resultado =
        await subirImagenCloudinary(

          actual.archivo,

          actual.id

        );

      // Guardamos la URL localmente.
      // Si Firestore falla, no necesitamos volver
      // a subir la fotografía.

      actual =
        await actualizarImagenPendienteNASA(
          actual,
          {
            imagenUrl: resultado.url,

            publicId: resultado.publicId,
          }
        );

    }

    // ========================================================
    // COMPROBAR SESIÓN Y CONEXIÓN
    // ========================================================

    if (

      !navigator.onLine ||

      auth.currentUser?.uid !== actual.uid

    ) {

      await actualizarImagenPendienteNASA(
        actual,
        {
          estado: "pendiente",
        }
      );

      return;

    }

    // ========================================================
    // REGISTRAR COMENTARIO EN FIRESTORE
    // ========================================================

    const referencia = doc(

      db,

      "comentariosNASA",

      actual.id

    );

    // Una transacción permite comprobar si la publicación
    // ya existe antes de crearla nuevamente.

    await runTransaction(
      db,
      async (transaccion) => {

        if (
          auth.currentUser?.uid !== actual.uid
        ) {

          throw new Error(
            "La sesión del usuario ha cambiado."
          );

        }

        const documento =
          await transaccion.get(referencia);

        if (documento.exists()) {

          const datos = documento.data();

          if (
            datos.uid !== actual.uid ||
            datos.apodId !== actual.apodId ||
            datos.imagenUrl !== actual.imagenUrl ||
            datos.texto !== actual.texto
          ) {

            throw new Error(
              "El identificador ya pertenece a otra publicación."
            );

          }

          return;

        }

        transaccion.set(referencia, {

          apodId: actual.apodId,

          uid: actual.uid,

          nombre: actual.nombre,

          fotoPerfil: actual.fotoPerfil,

          texto: actual.texto,

          imagenUrl: actual.imagenUrl,

          imagenPendiente: false,

          creadoEn: serverTimestamp(),

          creadoLocalEn:
            actual.creadoLocalEn,

        });

      }
    );

    // ========================================================
    // ELIMINAR DE LA COLA LOCAL
    // ========================================================

    // Solo después de recibir confirmación de Firestore.

    await finalizarImagenNASA(actual.id);

    console.log(
      "SyntaxIA: publicación con imagen sincronizada.",
      actual.id
    );

  } catch (error) {

    // No eliminamos la fotografía si ocurre un fallo.

    await actualizarImagenPendienteNASA(
      actual,
      {
        estado: "pendiente",

        ultimoError: error.message,
      }
    );

    console.warn(
      "SyntaxIA: imagen pendiente de sincronización.",
      error.message
    );

  }
}

// ============================================================
// SINCRONIZAR COLA COMPLETA
// ============================================================

export async function sincronizarImagenesNASA() {

  const usuario = auth.currentUser;

  if (

    sincronizando ||

    !navigator.onLine ||

    !usuario

  ) {

    return;

  }

  sincronizando = true;

  try {

    const pendientes =
      await listarImagenesPendientesNASA(
        usuario.uid
      );

    for (const registro of pendientes) {

      if (

        !navigator.onLine ||

        auth.currentUser?.uid !== usuario.uid

      ) {

        break;

      }

      await procesarImagen(registro);

    }

  } finally {

    sincronizando = false;

  }
}
