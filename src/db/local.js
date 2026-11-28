
/* ============================================================
   SYNTAXIA | BASE DE DATOS LOCAL
   INDEXEDDB - PWA OFFLINE
============================================================ */

import { openDB } from "idb";

// ============================================================
// CONFIGURACIÓN
// ============================================================

const DB_NAME = "syntaxia-offline";
const DB_VERSION = 1;

let dbPromise = null;

// ============================================================
// ABRIR BASE DE DATOS
// ============================================================

export function abrirDB() {

  if (!dbPromise) {

    dbPromise = openDB(DB_NAME, DB_VERSION, {

      upgrade(db) {

        // ================================================
        // PUBLICACIONES DE NASA
        // ================================================

        if (!db.objectStoreNames.contains("nasaApod")) {

          db.createObjectStore("nasaApod", {
            keyPath: "id",
          });

        }

        // ================================================
        // LISTADO DE PUBLICACIONES
        // ================================================

        if (!db.objectStoreNames.contains("nasaListas")) {

          db.createObjectStore("nasaListas", {
            keyPath: "id",
          });

        }

        // ================================================
        // IMÁGENES PENDIENTES DE SINCRONIZAR
        // ================================================

        if (
          !db.objectStoreNames.contains("imagenesPendientes")
        ) {

          const almacen = db.createObjectStore(
            "imagenesPendientes",
            {
              keyPath: "id",
            }
          );

          almacen.createIndex("porUsuario", "uid");

          almacen.createIndex("porPublicacion", "apodId");

        }

      },

    }).catch((error) => {
      dbPromise = null;
      throw error;
    });

  }

  return dbPromise;
}

// ============================================================
// GUARDAR LISTA NASA
// ============================================================

export async function guardarListaNASA(publicaciones) {

  const db = await abrirDB();

  await db.put("nasaListas", {
    id: "apod-principal",
    datos: publicaciones,
    actualizadoEn: Date.now(),
  });

}

// ============================================================
// RECUPERAR LISTA NASA
// ============================================================

export async function obtenerListaNASA() {

  const db = await abrirDB();

  const registro = await db.get(
    "nasaListas",
    "apod-principal"
  );

  return registro?.datos ?? null;
}

// ============================================================
// GUARDAR DETALLE NASA
// ============================================================

export async function guardarDetalleNASA(id, recurso) {

  const db = await abrirDB();

  await db.put("nasaApod", {
    id: String(id),
    datos: recurso,
    actualizadoEn: Date.now(),
  });

}

// ============================================================
// RECUPERAR DETALLE NASA
// ============================================================

export async function obtenerDetalleNASA(id) {

  const db = await abrirDB();

  const registro = await db.get(
    "nasaApod",
    String(id)
  );

  return registro?.datos ?? null;
}

// ============================================================
// GUARDAR IMAGEN PENDIENTE
// ============================================================

export async function guardarImagenPendiente(imagen) {

  const db = await abrirDB();

  await db.put("imagenesPendientes", imagen);

}

// ============================================================
// OBTENER IMÁGENES PENDIENTES
// ============================================================

export async function obtenerImagenesPendientes(uid) {

  const db = await abrirDB();

  return db.getAllFromIndex(
    "imagenesPendientes",
    "porUsuario",
    uid
  );

}

// ============================================================
// ELIMINAR IMAGEN SINCRONIZADA
// ============================================================

export async function eliminarImagenPendiente(id) {

  const db = await abrirDB();

  await db.delete("imagenesPendientes", id);

}

// ============================================================
// CONTAR IMÁGENES PENDIENTES
// ============================================================

export async function contarImagenesPendientes(uid) {

  const db = await abrirDB();

  return db.countFromIndex(
    "imagenesPendientes",
    "porUsuario",
    uid
  );

}
