
import {
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
  signInAnonymously,
  signInWithPopup,
  linkWithPopup,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";

import { auth } from "../config/firebase";
import { SesionContext } from "./SesionContext";
import { useEnLinea } from "../hooks/useEnLinea";

// ============================================================
// SYNTAXIA | PROVEEDOR DE SESIÓN
// ============================================================

export default function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const enLinea = useEnLinea();

  // ==========================================================
  // RECUPERAR SESIÓN EXISTENTE
  // ==========================================================

  useEffect(() => {
    const cancelar = onAuthStateChanged(
      auth,

      (usuarioActual) => {
        setUsuario(usuarioActual);
        setCargando(false);
      },

      (errorAuth) => {
        setError(errorAuth.message);
        setCargando(false);
      }
    );

    return cancelar;
  }, []);

  // ==========================================================
  // INICIAR COMO INVITADO
  // ==========================================================

  async function entrarComoInvitado() {
    setError(null);

    try {
      if (auth.currentUser) {
        return auth.currentUser;
      }

      if (!navigator.onLine) {
        throw new Error(
          "Necesitas internet para iniciar tu primera sesión."
        );
      }

      const resultado = await signInAnonymously(auth);

      return resultado.user;

    } catch (err) {
      setError(err.message);
      return null;
    }
  }

  // ==========================================================
  // INICIAR SESIÓN CON GOOGLE
  // ==========================================================

  async function entrarConGoogle() {
    setError(null);

    try {
      if (!navigator.onLine) {
        throw new Error(
          "Necesitas internet para iniciar sesión con Google."
        );
      }

      const proveedor = new GoogleAuthProvider();

      proveedor.setCustomParameters({
        prompt: "select_account",
      });

      // Conserva el UID del invitado al vincular Google.
      const resultado = auth.currentUser?.isAnonymous
        ? await linkWithPopup(
            auth.currentUser,
            proveedor
          )
        : await signInWithPopup(auth, proveedor);

      setUsuario(resultado.user);

      return resultado.user;

    } catch (err) {
      setError(err.message);
      return null;
    }
  }

  // ==========================================================
  // CERRAR SESIÓN
  // ==========================================================

  async function cerrarSesion() {
    try {
      setError(null);

      await signOut(auth);

    } catch (err) {
      setError(err.message);
    }
  }

  // ==========================================================
  // COMPARTIR CONTEXTO
  // ==========================================================

  return (
    <SesionContext.Provider
      value={{
        usuario,
        cargando,
        error,
        enLinea,

        entrarComoInvitado,
        entrarConGoogle,
        cerrarSesion,
      }}
    >
      {children}
    </SesionContext.Provider>
  );
}
