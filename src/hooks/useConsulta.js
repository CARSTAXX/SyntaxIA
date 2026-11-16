
/* =========================================
   SYNTAXIA | HOOK GENÉRICO DE CONSULTA
   PASO 4
========================================= */

import { useEffect, useState } from "react";

export function useConsulta(clave, consultar) {
  const [intento, setIntento] = useState(0);

  const id = `${clave}#${intento}`;

  const [resultado, setResultado] = useState({});

  useEffect(() => {
    if (!clave) return;

    const controlador = new AbortController();

    consultar(controlador.signal)
      .then((datos) => {
        if (!controlador.signal.aborted) {
          setResultado({
            id,
            datos
          });
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setResultado({
            id,
            error
          });
        }
      });

    return () => controlador.abort();
  }, [clave, id, consultar]);

  const listo = resultado.id === id;

  return {
    datos: listo ? resultado.datos : undefined,

    error: listo ? resultado.error : undefined,

    cargando: Boolean(clave) && !listo,

    reintentar: () => {
      setIntento((actual) => actual + 1);
    }
  };
}
