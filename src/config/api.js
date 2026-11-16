
/* ==========================================
   SYNTAXIA | CONFIGURACIÓN NASA APOD
========================================== */

const base =
  process.env.REACT_APP_NASA_API_URL ||
  "https://science.nasa.gov/wp-json/wp/v2";

export const API = {
  base,

  lista: "/apod-basic?per_page=12",

  // NASA requiere la fecha en formato YYMMDD.
  // Ejemplo: 2026-11-16 -> 261116
  detalle: (fecha) => {
    const fechaNormalizada = String(fecha || "")
      .replaceAll("-", "");

    const codigo = fechaNormalizada.slice(-6);

    return `/apod-basic/${encodeURIComponent(codigo)}`;
  },
};
