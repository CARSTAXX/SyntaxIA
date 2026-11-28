
import { useContext } from "react";
import { SesionContext } from "./SesionContext";

// ============================================================
// SYNTAXIA | HOOK DE SESIÓN
// ============================================================

export function useSesion() {
  const contexto = useContext(SesionContext);

  if (!contexto) {
    throw new Error(
      "useSesion debe utilizarse dentro de SesionProvider"
    );
  }

  return contexto;
}
