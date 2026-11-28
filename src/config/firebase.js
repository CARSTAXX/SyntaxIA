
/* ============================================================
   SYNTAXIA | CONFIGURACIÓN DE FIREBASE
   FIRESTORE + AUTHENTICATION + MODO OFFLINE
============================================================ */

import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from "firebase/firestore";

// ============================================================
// CONFIGURACIÓN DEL PROYECTO SYNTAXIA
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyA3Vs-v_Ykd7GW4cID_0XZqQ6GRCnesMyU",
  authDomain: "syntaxia-1212b.firebaseapp.com",
  projectId: "syntaxia-1212b",
  storageBucket: "syntaxia-1212b.firebasestorage.app",
  messagingSenderId: "630178346588",
  appId: "1:630178346588:web:2c50fba7ecf8dd0f6fd899",
  measurementId: "G-WVNLTRN8M2",
};

// ============================================================
// INICIALIZAR FIREBASE
// ============================================================

export const app = initializeApp(firebaseConfig);

// ============================================================
// AUTENTICACIÓN
// ============================================================

export const auth = getAuth(app);

// ============================================================
// FIRESTORE CON CACHÉ PERSISTENTE
// ============================================================

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
});

// ============================================================
// CONFIRMACIÓN DE INICIALIZACIÓN
// ============================================================

console.log(
  "SyntaxIA: Firebase inicializado."
);

console.log(
  "SyntaxIA: Firestore configurado con caché persistente."
);
