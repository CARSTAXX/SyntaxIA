import { BACKEND_URL } from "../config/backend";

const API_URL = BACKEND_URL;

// ============================================================
// OBTENER FOTOGRAFÍA ASTRONÓMICA DEL DÍA
// ============================================================

export const getNasaApod = async (date = null) => {
  const params = new URLSearchParams();

  if (date) {
    params.set("date", date);
  }

  const query = params.toString();

  const url = `${API_URL}/api/nasa/apod${
    query ? `?${query}` : ""
  }`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json"
    }
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(
      data.error || "No se pudo obtener la información de NASA."
    );
  }

  return data;
};
