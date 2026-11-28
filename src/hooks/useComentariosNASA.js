
/* ============================================================
   SYNTAXIA | HOOK DE COMENTARIOS NASA
   FIRESTORE + IMÁGENES + INDEXEDDB + OFFLINE
============================================================ */

import {
  useEffect,
  useState,
  useCallback,
} from "react";

import { useSesion } from "../sesion/useSesion";

import {
  escucharComentariosNASA,
  publicarComentarioNASA,
} from "../repositories/comentariosRepository";

import {
  encolarImagenNASA,
  listarImagenesPendientesNASA,
  EVENTO_COLA_NASA,
} from "../repositories/imagenesRepository";

import {
  sincronizarImagenesNASA,
} from "../services/sincronizacionNASA";

export function useComentariosNASA(apodId) {

  const { usuario } = useSesion();

  const uid = usuario?.uid;

  const clave = `${uid || ""}:${apodId || ""}`;

  const [resultado, setResultado] =
    useState(null);

  const [resultadoLocal, setResultadoLocal] =
    useState(null);

  const [errorEnvio, setErrorEnvio] =
    useState(null);

  // ==========================================================
  // ESCUCHAR COMENTARIOS DE FIRESTORE
  // ==========================================================

  useEffect(() => {

    if (!apodId || !uid) return;

    let activo = true;

    const cancelar = escucharComentariosNASA(

      apodId,

      (respuesta) => {

        if (!activo) return;

        setResultado({

          clave,

          comentarios: respuesta.comentarios,

          desdeCache: respuesta.desdeCache,

          error: null,

        });

      },

      (error) => {

        if (!activo) return;

        setResultado({

          clave,

          comentarios: [],

          desdeCache: false,

          error: error.message,

        });

      }

    );

    return () => {

      activo = false;

      cancelar();

    };

  }, [apodId, uid, clave]);

  // ==========================================================
  // RECUPERAR IMÁGENES PENDIENTES DE INDEXEDDB
  // ==========================================================

  useEffect(() => {

    if (!uid || !apodId) return;

    let activo = true;

    let version = 0;

    async function cargarPendientes() {

      const consulta = ++version;

      try {

        const registros =
          await listarImagenesPendientesNASA(

            uid,

            apodId

          );

        if (!activo || consulta !== version) return;

        setResultadoLocal({

          clave,

          registros,

          error: null,

        });

      } catch (error) {

        if (!activo || consulta !== version) return;

        setResultadoLocal({

          clave,

          registros: [],

          error: error.message,

        });

      }

    }

    cargarPendientes();

    window.addEventListener(

      EVENTO_COLA_NASA,

      cargarPendientes

    );

    window.addEventListener(

      "focus",

      cargarPendientes

    );

    return () => {

      activo = false;

      window.removeEventListener(

        EVENTO_COLA_NASA,

        cargarPendientes

      );

      window.removeEventListener(

        "focus",

        cargarPendientes

      );

    };

  }, [uid, apodId, clave]);

  // ==========================================================
  // PUBLICAR TEXTO O IMÁGENES
  // ==========================================================

  const publicar = useCallback(

    async (texto, archivo = null) => {

      setErrorEnvio(null);

      try {

        // ====================================================
        // PUBLICACIÓN CON IMAGEN
        // ====================================================

        if (archivo) {

          await encolarImagenNASA({

            apodId,

            texto,

            archivo,

          });

          // La fotografía ya está guardada en IndexedDB.
          // Intentar sincronizar sin bloquear el formulario.

          if (navigator.onLine) {

            sincronizarImagenesNASA().catch(

              (error) => {

                console.warn(

                  "SyntaxIA: sincronización pendiente.",

                  error

                );

              }

            );

          }

          return true;

        }

        // ====================================================
        // COMENTARIO DE TEXTO
        // ====================================================

        const envio = publicarComentarioNASA({

          apodId,

          texto,

        });

        envio.confirmacion.catch((error) => {

          setErrorEnvio({

            clave,

            mensaje:
              `No se pudo confirmar el comentario: ${error.message}`,

            texto,

          });

        });

        return true;

      } catch (error) {

        setErrorEnvio({

          clave,

          mensaje: error.message,

          texto,

        });

        return false;

      }

    },

    [apodId, clave]

  );

  // ==========================================================
  // COMBINAR FIRESTORE E INDEXEDDB
  // ==========================================================

  const listo = resultado?.clave === clave;

  const localesListos =
    resultadoLocal?.clave === clave;

  const comentariosFirestore = listo

    ? resultado.comentarios

    : [];

  const pendientesLocales = localesListos

    ? resultadoLocal.registros

    : [];

  const comentariosPorId = new Map();

  // Primero cargar publicaciones confirmadas.

  comentariosFirestore.forEach((comentario) => {

    comentariosPorId.set(

      comentario.id,

      comentario

    );

  });

  // Agregar publicaciones pendientes sin duplicarlas.

  pendientesLocales.forEach((registro) => {

    if (!comentariosPorId.has(registro.id)) {

      comentariosPorId.set(registro.id, {

        ...registro,

        pendiente: true,

        imagenPendiente: true,

      });

    }

  });

  const comentarios = Array.from(

    comentariosPorId.values()

  ).sort(

    (a, b) =>

      (a.creadoLocalEn || 0) -

      (b.creadoLocalEn || 0)

  );

  const pendientes = comentarios.filter(

    (comentario) =>

      comentario.pendiente ||

      comentario.imagenPendiente

  ).length;

  return {

    comentarios,

    pendientes,

    publicar,

    cargando:

      Boolean(uid && apodId) &&

      (!listo || !localesListos),

    error:

      (listo ? resultado.error : null) ||

      (localesListos ? resultadoLocal.error : null),

    errorEnvio:

      errorEnvio?.clave === clave

        ? errorEnvio

        : null,

    desdeCache:

      (listo && resultado.desdeCache) ||

      pendientesLocales.length > 0,

  };

}
