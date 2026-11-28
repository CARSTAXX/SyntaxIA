
/* =========================================
   SYNTAXIA | CONTROLADORES NASA
   ARQUITECTURA POR CAPAS + OFFLINE
========================================= */

import { useCallback } from "react";

import { useConsulta } from "./useConsulta";

import {
  listarRecursosNASA,
  obtenerRecursoNASA,
} from "../repositories/nasaRepository";

// =========================================
// CONSULTAR LISTA DE NASA
// =========================================

export function useListaNASA() {

  const consultar = useCallback(

    (signal) =>
      listarRecursosNASA({ signal }),

    []

  );

  return useConsulta(
    "nasa-lista",
    consultar
  );
}

// =========================================
// CONSULTAR DETALLE DE NASA
// =========================================

export function useDetalleNASA(id) {

  const consultar = useCallback(

    (signal) =>
      obtenerRecursoNASA(
        id,
        { signal }
      ),

    [id]

  );

  return useConsulta(

    id
      ? `nasa-detalle:${id}`
      : null,

    consultar

  );
}
