
/* ============================================================
   SYNTAXIA | SERVICIO CLOUDINARY
   NASA APOD - CARGA DE IMÁGENES
   CONFIGURACIÓN + OFFLINE + SINCRONIZACIÓN
============================================================ */

// ============================================================
// CONFIGURACIÓN DE CLOUDINARY
// ============================================================

const CLOUD_NAME =
  process.env.REACT_APP_CLOUDINARY_CLOUD_NAME?.trim() ||
  "eypsj58q";

const UPLOAD_PRESET =
  process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET?.trim() ||
  "syntaxia_nasa";

// ============================================================
// DIAGNÓSTICO DE CONFIGURACIÓN
// ============================================================

console.log("SyntaxIA | Configuración Cloudinary:", {
  cloudName: CLOUD_NAME,
  uploadPreset: UPLOAD_PRESET,
  configurado: Boolean(CLOUD_NAME && UPLOAD_PRESET),
});

// ============================================================
// CONFIGURACIÓN DE IMÁGENES
// ============================================================

export const TAMANO_MAXIMO_IMAGEN =
  5 * 1024 * 1024;

export const FORMATOS_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

// ============================================================
// VALIDAR IMAGEN
// ============================================================

export function validarImagenNASA(archivo) {

  if (!(archivo instanceof Blob)) {

    throw new Error(
      "Selecciona una imagen válida."
    );

  }

  if (!FORMATOS_PERMITIDOS.includes(archivo.type)) {

    throw new Error(
      "Solo se permiten imágenes JPG, JPEG, PNG y WEBP."
    );

  }

  if (archivo.size === 0) {

    throw new Error(
      "La imagen está vacía."
    );

  }

  if (archivo.size > TAMANO_MAXIMO_IMAGEN) {

    throw new Error(
      "La imagen no puede superar los 5 MB."
    );

  }

  return true;
}

// ============================================================
// SUBIR IMAGEN A CLOUDINARY
// ============================================================

export async function subirImagenCloudinary(
  archivo,
  idImagen,
  { signal } = {}
) {

  validarImagenNASA(archivo);

  // ==========================================================
  // COMPROBAR CONFIGURACIÓN
  // ==========================================================

  if (!CLOUD_NAME || !UPLOAD_PRESET) {

    throw new Error(
      "Cloudinary no está configurado correctamente."
    );

  }

  // ==========================================================
  // COMPROBAR CONEXIÓN
  // ==========================================================

  if (!navigator.onLine) {

    throw new Error(
      "Sin conexión. La imagen permanecerá pendiente."
    );

  }

  // ==========================================================
  // VALIDAR IDENTIFICADOR
  // ==========================================================

  if (
    typeof idImagen !== "string" ||
    !/^[a-zA-Z0-9_-]+$/.test(idImagen)
  ) {

    throw new Error(
      "Identificador de imagen inválido."
    );

  }

  // ==========================================================
  // PREPARAR ARCHIVO
  // ==========================================================

  const formulario = new FormData();

  formulario.append(
    "file",
    archivo,
    archivo.name || "imagen-nasa"
  );

  formulario.append(
    "upload_preset",
    UPLOAD_PRESET
  );

  formulario.append(
    "public_id",
    `nasa_${idImagen}`
  );

  // ==========================================================
  // ENDPOINT CLOUDINARY
  // ==========================================================

  const url =
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

  console.log(
    "SyntaxIA: iniciando subida a Cloudinary.",
    idImagen
  );

  // ==========================================================
  // ENVIAR ARCHIVO
  // ==========================================================

  const respuesta = await fetch(url, {

    method: "POST",

    body: formulario,

    signal,

  });

  // ==========================================================
  // PROCESAR RESPUESTA
  // ==========================================================

  let datos;

  try {

    datos = await respuesta.json();

  } catch {

    throw new Error(
      `Cloudinary devolvió una respuesta inválida. HTTP ${respuesta.status}`
    );

  }

  // ==========================================================
  // CONTROLAR ERRORES
  // ==========================================================

  if (!respuesta.ok) {

    throw new Error(

      datos.error?.message ||

      `No se pudo subir la imagen. HTTP ${respuesta.status}`

    );

  }

  if (
    typeof datos.secure_url !== "string" ||
    !datos.secure_url.startsWith(
      `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/`
    )
  ) {

    throw new Error(
      "Cloudinary no devolvió una URL válida."
    );

  }

  // ==========================================================
  // CONFIRMAR SUBIDA
  // ==========================================================

  console.log(
    "SyntaxIA: imagen subida correctamente."
  );

  console.log(
    "SyntaxIA: URL de fotografía:",
    datos.secure_url
  );

  // ==========================================================
  // RESULTADO DE LA CARGA
  // ==========================================================

  return {

    url: datos.secure_url,

    publicId: datos.public_id,

    formato: datos.format,

    ancho: datos.width,

    alto: datos.height,

    bytes: datos.bytes,

  };
}
