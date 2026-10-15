
const express = require("express");
const cheerio = require("cheerio");

const router = express.Router();

// ============================================================
// NASA EXPLORER - FUENTES OFICIALES
// ============================================================

const NASA_API_URL =
  "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

const NASA_ARCHIVE_URL =
  "https://apod.nasa.gov/apod/";

const FIRST_APOD_DATE = "1995-06-16";

const REQUEST_TIMEOUT = 30000;

// ============================================================
// FECHAS
// ============================================================

const getToday = () => {
  return new Date().toISOString().slice(0, 10);
};

const isValidDate = (date) => {
  if (typeof date !== "string") {
    return false;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date &&
    date >= FIRST_APOD_DATE &&
    date <= getToday()
  );
};

const buildArchiveUrl = (date) => {
  const [year, month, day] = date.split("-");

  return (
    NASA_ARCHIVE_URL +
    `ap${year.slice(-2)}${month}${day}.html`
  );
};

// ============================================================
// ERRORES
// ============================================================

const createError = (message, status = 502) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// ============================================================
// LIMPIAR TEXTO
// ============================================================

const cleanText = (value) => {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const normalizeWhitespace = (value) => {
  return cleanText(value)
    .replace(/\s+/g, " ")
    .trim();
};

// ============================================================
// URL SEGURA
// ============================================================

const absoluteUrl = (value, baseUrl) => {
  if (
    typeof value !== "string" ||
    !value.trim()
  ) {
    return null;
  }

  try {
    const url = new URL(value, baseUrl);

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
};

const isImageUrl = (value) => {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);

    return /\.(jpg|jpeg|png|webp|gif)$/i.test(
      url.pathname
    );
  } catch {
    return false;
  }
};

const isVideoUrl = (value) => {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);

    return (
      /\.(mp4|webm|ogg)$/i.test(url.pathname) ||
      /youtube\.com|youtube-nocookie\.com|youtu\.be|player\.vimeo\.com/i.test(
        url.hostname
      )
    );
  } catch {
    return false;
  }
};

// ============================================================
// PETICIONES HTTP CON TIMEOUT
// ============================================================

const fetchWithTimeout = async (url, accept) => {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: accept,
        "User-Agent": "SyntaxIA-NASAExplorer/1.0"
      },
      signal: controller.signal,
      redirect: "follow"
    });

    return response;
  } finally {
    clearTimeout(timeout);
  }
};

// ============================================================
// NORMALIZAR API MODERNA
// ============================================================

const normalizeModernApod = (raw) => {
  const mediaType = raw.media_type || "image";

  const imageUrl = isImageUrl(raw.hdurl)
    ? raw.hdurl
    : isImageUrl(raw.url)
    ? raw.url
    : null;

  const articleUrl =
    raw.article_url ||
    (
      raw.url && !isImageUrl(raw.url)
        ? raw.url
        : null
    );

  return {
    date: raw.date || null,
    title: normalizeWhitespace(raw.title),
    explanation: cleanText(raw.explanation),
    copyright: normalizeWhitespace(
      raw.copyright || ""
    ),
    media_type: mediaType,

    url:
      mediaType === "image"
        ? imageUrl
        : raw.url || null,

    hdurl: imageUrl,
    article_url: articleUrl,
    service_version: "v1"
  };
};

// ============================================================
// CONSULTAR API MODERNA
// ============================================================

const getModernApod = async () => {
  const response = await fetchWithTimeout(
    NASA_API_URL,
    "application/json"
  );

  if (!response.ok) {
    throw createError(
      `NASA Science respondió con HTTP ${response.status}`,
      response.status >= 500 ? 502 : response.status
    );
  }

  const rawData = await response.json();

  const records = Array.isArray(rawData)
    ? rawData
    : Array.isArray(rawData?.data)
    ? rawData.data
    : [rawData];

  const selected = records[0];

  if (!selected) {
    throw createError(
      "La API moderna no devolvió registros."
    );
  }

  const apod = normalizeModernApod(selected);

  if (
    !apod.date ||
    !apod.title ||
    (apod.media_type === "image" && !apod.url)
  ) {
    throw createError(
      "La API moderna devolvió información incompleta."
    );
  }

  return apod;
};

// ============================================================
// LIMPIAR TÍTULO HISTÓRICO
// ============================================================

const cleanApodTitle = (value) => {
  let title = normalizeWhitespace(value);

  // Ejemplo:
  // APOD: 2024 February 6 - NGC 1566 ... - NASA Science

  title = title.replace(
    /^APOD:\s*\d{4}\s+[A-Za-z]+\s+\d{1,2}\s*[-–—:]\s*/i,
    ""
  );

  title = title.replace(
    /\s*[-–—|]\s*NASA Science\s*$/i,
    ""
  );

  title = title.replace(
    /\s*[-–—|]\s*Astronomy Picture of the Day\s*$/i,
    ""
  );

  return title.trim();
};

// ============================================================
// IDENTIFICAR TÍTULO HISTÓRICO
// ============================================================

const extractHistoricalTitle = ($) => {
  // Preferir el título del artículo.
  const candidates = [
    $("article h1").first().text(),
    $("main h1").first().text(),
    $("h1.entry-title").first().text(),
    $("meta[property='og:title']").attr("content"),
    $("title").first().text()
  ];

  for (const candidate of candidates) {
    const title = cleanApodTitle(candidate);

    if (
      title &&
      !/^(APOD|NASA Science|Astronomy Picture of the Day)$/i.test(
        title
      )
    ) {
      return title;
    }
  }

  // Respaldo para páginas APOD antiguas.
  const boldTexts = $("center b, body b")
    .map((index, element) =>
      normalizeWhitespace($(element).text())
    )
    .get();

  for (const candidate of boldTexts) {
    const title = cleanApodTitle(candidate);

    if (
      title.length > 5 &&
      !/^(Explanation:|Discover the cosmos)/i.test(
        title
      ) &&
      !/Astronomy Picture of the Day/i.test(
        title
      )
    ) {
      return title;
    }
  }

  return "";
};

// ============================================================
// IDENTIFICAR IMAGEN PRINCIPAL
// ============================================================

const extractHistoricalImage = ($, pageUrl) => {
  const candidates = [];

  const addCandidate = (value, priority) => {
    const url = absoluteUrl(value, pageUrl);

    if (!url || !isImageUrl(url)) {
      return;
    }

    const parsed = new URL(url);
    const pathname = parsed.pathname.toLowerCase();

    // Excluir imágenes decorativas conocidas.
    if (
      /logo|icon|avatar|banner|placeholder|advert|thumbnail/i.test(
        pathname
      )
    ) {
      return;
    }

    // Solo admitir imágenes alojadas en dominios
    // oficiales de NASA para evitar seleccionar
    // fotografías externas ajenas a APOD.
    const officialHost =
      parsed.hostname === "apod.nasa.gov" ||
      parsed.hostname === "science.nasa.gov" ||
      parsed.hostname === "assets.science.nasa.gov";

    if (!officialHost) {
      return;
    }

    // Priorizar imágenes del directorio histórico APOD.
    const archiveImage =
      /\/apod\/image\//i.test(pathname) ||
      /^\/image\//i.test(pathname);

    candidates.push({
      url,
      priority: priority + (archiveImage ? 100 : 0)
    });
  };

  // Imagen principal dentro del artículo.
  $(
    "article a[href], main a[href]"
  ).each((index, element) => {
    addCandidate(
      $(element).attr("href"),
      80
    );
  });

  $(
    "article img[src], main img[src]"
  ).each((index, element) => {
    addCandidate(
      $(element).attr("src"),
      70
    );
  });

  // APOD clásico: imagen enlazada desde /image/.
  $(
    'a[href*="/image/"], a[href^="image/"]'
  ).each((index, element) => {
    addCandidate(
      $(element).attr("href"),
      90
    );
  });

  // Metadatos del artículo.
  addCandidate(
    $('meta[property="og:image"]').attr("content"),
    50
  );

  addCandidate(
    $('meta[name="twitter:image"]').attr("content"),
    40
  );

  // Respaldo para HTML clásico.
  $(
    'img[src^="image/"], img[src*="/apod/image/"]'
  ).each((index, element) => {
    addCandidate(
      $(element).attr("src"),
      60
    );
  });

  candidates.sort(
    (a, b) => b.priority - a.priority
  );

  return candidates[0]?.url || null;
};

// ============================================================
// IDENTIFICAR VIDEO HISTÓRICO
// ============================================================

const extractHistoricalVideo = ($, pageUrl) => {
  const selectors = [
    "article iframe[src]",
    "main iframe[src]",
    "article video source[src]",
    "main video source[src]",
    "iframe[src]",
    "video source[src]"
  ];

  for (const selector of selectors) {
    const elements = $(selector);

    for (let index = 0; index < elements.length; index++) {
      const element = elements.eq(index);

      const url = absoluteUrl(
        element.attr("src"),
        pageUrl
      );

      if (isVideoUrl(url)) {
        return url;
      }
    }
  }

  return null;
};

// ============================================================
// EXTRAER EXPLICACIÓN HISTÓRICA
// ============================================================

const extractHistoricalExplanation = ($) => {
  // Trabajar con una copia independiente.
  const $copy = cheerio.load($.html());

  // Eliminar código, navegación y elementos
  // que nunca forman parte de la explicación.
  $copy(
    "script, style, noscript, nav, footer, header, form, svg"
  ).remove();

  const selectors = [
    "article .entry-content",
    "article .article-body",
    "article .wysiwyg",
    "article",
    "main"
  ];

  let explanation = "";

  // Intentar encontrar un bloque que contenga
  // el marcador Explanation:.
  for (const selector of selectors) {
    const element = $copy(selector).first();

    if (!element.length) {
      continue;
    }

    const text = element.text();

    const markerIndex = text.indexOf(
      "Explanation:"
    );

    if (markerIndex !== -1) {
      explanation = text.slice(
        markerIndex + "Explanation:".length
      );

      break;
    }
  }

  // Respaldo para APOD clásico.
  if (!explanation) {
    const bodyText = $copy("body").text();

    const markerIndex = bodyText.indexOf(
      "Explanation:"
    );

    if (markerIndex !== -1) {
      explanation = bodyText.slice(
        markerIndex + "Explanation:".length
      );
    }
  }

  explanation = normalizeWhitespace(explanation);

  if (!explanation) {
    return "";
  }

  // Separar la explicación de otros elementos
  // habituales de las páginas NASA.
  const stopMarkers = [
    "Tomorrow's picture:",
    "Tomorrow's Picture:",
    "Tomorrow's Image",
    "Yesterday's Image",
    "Image Credit & Copyright",
    "Image Credit:",
    "Image Credits:",
    "Authors & editors:",
    "Authors and editors:",
    "A service of:",
    "Random APOD Generator",
    "NASA explores the unknown",
    "Did you find what you were looking for?",
    "NASA Science Mission Directorate",
    "NASA Official:",
    "NASA Privacy Policy"
  ];

  let cutPosition = explanation.length;

  for (const marker of stopMarkers) {
    const position = explanation.indexOf(marker);

    if (
      position !== -1 &&
      position < cutPosition
    ) {
      cutPosition = position;
    }
  }

  explanation = explanation
    .slice(0, cutPosition)
    .trim();

  return explanation;
};

// ============================================================
// CONSULTAR ARCHIVO HISTÓRICO
// ============================================================

const getHistoricalApod = async (date) => {
  const pageUrl = buildArchiveUrl(date);

  const response = await fetchWithTimeout(
    pageUrl,
    "text/html"
  );

  if (response.status === 404) {
    throw createError(
      `NASA no tiene una publicación disponible para ${date}.`,
      404
    );
  }

  if (!response.ok) {
    throw createError(
      `El archivo APOD respondió con HTTP ${response.status}.`
    );
  }

  const html = await response.text();

  const $ = cheerio.load(html);

  const title = extractHistoricalTitle($);

  const imageUrl = extractHistoricalImage(
    $,
    response.url || pageUrl
  );

  const videoUrl = extractHistoricalVideo(
    $,
    response.url || pageUrl
  );

  const explanation =
    extractHistoricalExplanation($);

  if (!title) {
    throw createError(
      "No fue posible identificar el título de APOD."
    );
  }

  if (!imageUrl && !videoUrl) {
    throw createError(
      "NASA no proporcionó una imagen o video reconocible para esta fecha."
    );
  }

  const mediaType = imageUrl
    ? "image"
    : "video";

  return {
    date,
    title,
    explanation,
    copyright: "",
    media_type: mediaType,

    url:
      mediaType === "image"
        ? imageUrl
        : videoUrl,

    hdurl:
      mediaType === "image"
        ? imageUrl
        : null,

    article_url: response.url || pageUrl,
    service_version: "archive"
  };
};

// ============================================================
// GET /api/nasa/apod
// ============================================================

router.get("/apod", async (req, res) => {
  const startTime = Date.now();

  try {
    const { date } = req.query;

    if (
      date !== undefined &&
      !isValidDate(date)
    ) {
      return res.status(400).json({
        success: false,
        error:
          "Fecha inválida. Utiliza YYYY-MM-DD, desde 1995-06-16 hasta hoy."
      });
    }

    let apod;
    let source;

    if (date) {
      // Fecha específica: archivo histórico.
      apod = await getHistoricalApod(date);

      source = "NASA APOD Archive";
    } else {
      // Sin fecha: API moderna.
      try {
        apod = await getModernApod();

        source = "NASA Science API";
      } catch (modernError) {
        console.warn(
          "NASA Science API no disponible:",
          modernError.message
        );

        // Respaldo con el archivo histórico.
        apod = await getHistoricalApod(
          getToday()
        );

        source = "NASA APOD Archive";
      }
    }

    return res.status(200).json({
      success: true,
      status: 200,
      responseTime: Date.now() - startTime,
      endpoint: "/planetary/apod",
      source,
      data: apod
    });

  } catch (error) {
    console.error("Error NASA Explorer:", {
      message: error.message,
      name: error.name,
      cause: error.cause
    });

    const isTimeout =
      error.name === "AbortError";

    const status = isTimeout
      ? 504
      : error.status || 502;

    return res.status(status).json({
      success: false,
      error: isTimeout
        ? "NASA tardó demasiado en responder."
        : error.message ||
          "No se pudo consultar NASA.",
      responseTime: Date.now() - startTime
    });
  }
});

module.exports = router;
