
/* ============================================================
   SYNTAXIA | SINCRONIZACIÓN AUTOMÁTICA NASA
============================================================ */

import { useEffect } from "react";

import { useSesion } from "../sesion/useSesion";

import {

  sincronizarImagenesNASA,

} from "../services/sincronizacionNASA";

export function useSincronizacionNASA() {

  const {

    usuario,

    enLinea,

  } = useSesion();

  const uid = usuario?.uid;

  useEffect(() => {

    if (!uid || !enLinea) return;

    function sincronizar() {

      sincronizarImagenesNASA().catch((error) => {

        console.warn(

          "SyntaxIA: sincronización pendiente.",

          error

        );

      });

    }

    // Al recuperar la sesión o iniciar la aplicación.

    sincronizar();

    // Al recuperar internet.

    window.addEventListener(

      "online",

      sincronizar

    );

    // Al regresar a la ventana de SyntaxIA.

    window.addEventListener(

      "focus",

      sincronizar

    );

    // Reintento automático cada 30 segundos.

    const intervalo = window.setInterval(

      sincronizar,

      30000

    );

    return () => {

      window.removeEventListener(

        "online",

        sincronizar

      );

      window.removeEventListener(

        "focus",

        sincronizar

      );

      window.clearInterval(intervalo);

    };

  }, [uid, enLinea]);

}

// ============================================================
// COMPONENTE DE SINCRONIZACIÓN GLOBAL
// ============================================================

export function SincronizadorNASA() {

  useSincronizacionNASA();

  return null;

}
