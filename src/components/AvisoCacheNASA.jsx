
import React from "react";

import {
  Database,
  WifiOff
} from "lucide-react";

import "./AvisoCacheNASA.css";

/* ==========================================
   SYNTAXIA | AVISO DE DATOS ALMACENADOS
========================================== */

export default function AvisoCacheNASA({
  visible = false
}) {

  if (!visible) {
    return null;
  }

  return (

    <div
      className="nasa-cache-aviso"
      role="status"
    >

      <div className="nasa-cache-icono">

        <Database size={25} />

      </div>

      <div className="nasa-cache-contenido">

        <strong>
          Datos guardados
        </strong>

        <p>
          Estás consultando información almacenada
          en tu dispositivo. Los datos se actualizarán
          cuando se restablezca la conexión.
        </p>

      </div>

      <WifiOff
        size={21}
        className="nasa-cache-wifi"
      />

    </div>

  );
}
