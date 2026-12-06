
/* =========================================
   SYNTAXIA | SERVICIO HTTP
   Consumo de API NASA
   CONTROL DE TIMEOUT + OFFLINE FIRST
========================================= */

export class ErrorHttp extends Error {

  constructor(mensaje, status = 0) {

    super(mensaje);

    this.name = "ErrorHttp";
    this.status = status;

  }

}

/* =========================================
   CONFIGURACIÓN DE TIEMPO DE ESPERA
========================================= */

const TIMEOUT_HTTP = 15000;

/* =========================================
   CONSULTAR API JSON
========================================= */

export async function getJSON(
  url,
  {
    signal,
    timeout = TIMEOUT_HTTP
  } = {}
) {

  const controlador = new AbortController();

  let tiempoAgotado = false;

  /* =========================================
     CONSERVAR CANCELACIÓN EXTERNA
  ========================================= */

  const cancelarConsulta = () => {

    controlador.abort();

  };

  if (signal?.aborted) {

    throw new DOMException(
      "Consulta cancelada.",
      "AbortError"
    );

  }

  signal?.addEventListener(
    "abort",
    cancelarConsulta,
    { once: true }
  );

  /* =========================================
     CONFIGURAR TIMEOUT
  ========================================= */

  const temporizador = setTimeout(() => {

    tiempoAgotado = true;

    controlador.abort();

  }, timeout);

  try {

    console.log(
      "SyntaxIA HTTP: consultando",
      url
    );

    const respuesta = await fetch(url, {

      signal: controlador.signal,

      headers: {
        Accept: "application/json",
      },

    });

    /* =========================================
       VALIDAR RESPUESTA HTTP
    ========================================= */

    if (!respuesta.ok) {

      throw new ErrorHttp(
        `La API de NASA respondió ${respuesta.status}`,
        respuesta.status
      );

    }

    /* =========================================
       CONVERTIR RESPUESTA JSON
    ========================================= */

    let datos;

    try {

      datos = await respuesta.json();

    } catch (error) {

      if (
        controlador.signal.aborted ||
        error.name === "AbortError"
      ) {
        throw error;
      }

      throw new ErrorHttp(
        "La API devolvió una respuesta JSON inválida.",
        respuesta.status
      );

    }

    console.log(
      "SyntaxIA HTTP: respuesta recibida",
      respuesta.status
    );

    return datos;

  } catch (error) {

    /* =========================================
       CANCELACIÓN SOLICITADA POR REACT
    ========================================= */

    if (signal?.aborted) {

      throw new DOMException(
        "Consulta cancelada.",
        "AbortError"
      );

    }

    /* =========================================
       TIEMPO DE ESPERA AGOTADO
    ========================================= */

    if (tiempoAgotado) {

      console.warn(
        "SyntaxIA HTTP: tiempo de espera agotado.",
        url
      );

      throw new ErrorHttp(
        "La API de NASA tardó demasiado en responder.",
        408
      );

    }

    /* =========================================
       CONSERVAR ERRORES HTTP
    ========================================= */

    if (
      error instanceof ErrorHttp ||
      error.name === "AbortError"
    ) {

      throw error;

    }

    /* =========================================
       ERRORES DE CONEXIÓN
    ========================================= */

    console.warn(
      "SyntaxIA HTTP: error de conexión.",
      error
    );

    throw new ErrorHttp(

      navigator.onLine
        ? "No se pudo conectar con la API de NASA."
        : "Sin conexión a internet."

    );

  } finally {

    clearTimeout(temporizador);

    signal?.removeEventListener(
      "abort",
      cancelarConsulta
    );

  }

}
