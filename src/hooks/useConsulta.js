
/* =========================================
   SYNTAXIA | HOOK GENÉRICO DE CONSULTA
   SOPORTE OFFLINE + INDEXEDDB
========================================= */

import {
  useEffect,
  useState,
  useCallback
} from "react";

export function useConsulta(clave, consultar) {

  const [intento, setIntento] = useState(0);

  const id = `${clave}#${intento}`;

  const [resultado, setResultado] =
    useState({});

  // ========================================
  // REINTENTAR CONSULTA
  // ========================================

  const reintentar = useCallback(() => {

    setIntento(
      (actual) => actual + 1
    );

  }, []);

  // ========================================
  // ACTUALIZAR AL RECUPERAR INTERNET
  // ========================================

  useEffect(() => {

    if (!clave) return;

    window.addEventListener(
      "online",
      reintentar
    );

    return () => {

      window.removeEventListener(
        "online",
        reintentar
      );

    };

  }, [clave, reintentar]);

  // ========================================
  // REALIZAR CONSULTA
  // ========================================

  useEffect(() => {

    if (!clave) return;

    const controlador =
      new AbortController();

    consultar(controlador.signal)

      .then((respuesta) => {

        if (controlador.signal.aborted) {
          return;
        }

        // Compatible con las consultas anteriores
        // y con el nuevo formato del repositorio.

        const tieneOrigen =
          respuesta !== null &&
          typeof respuesta === "object" &&
          Object.prototype.hasOwnProperty.call(
            respuesta,
            "datos"
          ) &&
          (
            respuesta.origen === "red" ||
            respuesta.origen === "cache"
          );

        const datos = tieneOrigen
          ? respuesta.datos
          : respuesta;

        const origen = tieneOrigen
          ? respuesta.origen
          : "red";

        setResultado({
          id,
          datos,
          origen
        });

      })

      .catch((error) => {

        if (
          controlador.signal.aborted ||
          error.name === "AbortError"
        ) {
          return;
        }

        setResultado({
          id,
          error
        });

      });

    return () => {

      controlador.abort();

    };

  }, [clave, id, consultar]);

  // ========================================
  // ESTADO DE LA CONSULTA
  // ========================================

  const listo = resultado.id === id;

  const origen = listo
    ? resultado.origen
    : undefined;

  return {

    datos: listo
      ? resultado.datos
      : undefined,

    error: listo
      ? resultado.error
      : undefined,

    cargando:
      Boolean(clave) && !listo,

    origen,

    desdeCache:
      origen === "cache",

    reintentar

  };
}
