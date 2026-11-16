
/* =========================================
   SYNTAXIA | SERVICIO HTTP
   Consumo de API NASA
========================================= */

export class ErrorHttp extends Error {
  constructor(mensaje, status = 0) {
    super(mensaje);
    this.name = "ErrorHttp";
    this.status = status;
  }
}

export async function getJSON(url, { signal } = {}) {
  let respuesta;

  try {
    respuesta = await fetch(url, {
      signal,
      headers: {
        Accept: "application/json",
      },
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new ErrorHttp(
      navigator.onLine
        ? "No se pudo conectar con la API de NASA."
        : "Sin conexión a internet."
    );
  }

  if (!respuesta.ok) {
    throw new ErrorHttp(
      `La API de NASA respondió ${respuesta.status}`,
      respuesta.status
    );
  }

  try {
    return await respuesta.json();
  } catch {
    throw new ErrorHttp(
      "La API devolvió una respuesta JSON inválida.",
      respuesta.status
    );
  }
}
