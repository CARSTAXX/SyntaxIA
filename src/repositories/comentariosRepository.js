
/* ============================================================
   SYNTAXIA | REPOSITORIO DE COMENTARIOS NASA
   FIRESTORE + OFFLINE FIRST
============================================================ */

import {
  collection,
  doc,
  setDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import { db, auth } from "../config/firebase";

// ============================================================
// CONFIGURACIÓN
// ============================================================

const COLECCION = "comentariosNASA";

const LIMITE_TEXTO = 1000;

// ============================================================
// PUBLICAR COMENTARIO
// ============================================================

export function publicarComentarioNASA({
  apodId,
  texto,
}) {

  const usuario = auth.currentUser;

  if (!usuario) {
    throw new Error(
      "Debes iniciar sesión para comentar."
    );
  }

  if (!apodId) {
    throw new Error(
      "No se identificó la publicación de NASA."
    );
  }

  const contenido = String(texto ?? "").trim();

  if (!contenido) {
    throw new Error(
      "Escribe un comentario antes de enviarlo."
    );
  }

  if (contenido.length > LIMITE_TEXTO) {
    throw new Error(
      "El comentario supera los 1000 caracteres."
    );
  }

  // Crear un identificador único incluso sin internet.

  const referencia = doc(
    collection(db, COLECCION)
  );

  const comentario = {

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

    imagenUrl: null,

    imagenPendiente: false,

    creadoEn: serverTimestamp(),

    creadoLocalEn: Date.now(),

  };

  // Firestore conserva esta escritura localmente
  // y la envía cuando recupera la conexión.
  //
  // No utilizamos await aquí porque la promesa
  // puede permanecer pendiente mientras no hay red.

  const confirmacion = setDoc(
    referencia,
    comentario
  );

  return {

    id: referencia.id,

    confirmacion,

  };
}

// ============================================================
// ESCUCHAR COMENTARIOS EN TIEMPO REAL
// ============================================================

export function escucharComentariosNASA(
  apodId,
  onDatos,
  onError
) {

  const consulta = query(

    collection(db, COLECCION),

    where(
      "apodId",
      "==",
      String(apodId)
    )

  );

  return onSnapshot(

    consulta,

    {
      includeMetadataChanges: true,
    },

    (snapshot) => {

      const comentarios = snapshot.docs.map(
        (documento) => {

          const datos = documento.data({
            serverTimestamps: "estimate",
          });

          return {

            ...datos,

            id: documento.id,

            pendiente:
              documento.metadata.hasPendingWrites,

          };
        }
      );

      // Ordenar desde el comentario más antiguo
      // hasta el más reciente.

      comentarios.sort(
        (a, b) =>
          (a.creadoLocalEn || 0) -
          (b.creadoLocalEn || 0)
      );

      onDatos({

        comentarios,

        desdeCache:
          snapshot.metadata.fromCache,

      });

    },

    onError

  );
}
