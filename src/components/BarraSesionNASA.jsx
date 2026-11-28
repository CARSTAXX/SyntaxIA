
/* ============================================================
   SYNTAXIA | BARRA DE SESIÓN NASA APOD
============================================================ */

import React, { useState } from "react";

import {
  UserRound,
  Wifi,
  WifiOff,
  LoaderCircle,
  Telescope,
  AlertCircle,
} from "lucide-react";

import { useSesion } from "../sesion/useSesion";

import "./BarraSesionNASA.css";

export default function BarraSesionNASA() {

  const {
    usuario,
    cargando,
    error,
    enLinea,
    entrarComoInvitado,
    entrarConGoogle,
  } = useSesion();

  const [procesando, setProcesando] = useState(false);

  // ==========================================================
  // CONTROLAR AUTENTICACIÓN
  // ==========================================================

  async function autenticar(accion) {

    if (procesando || !enLinea) return;

    setProcesando(true);

    try {
      await accion();
    } finally {
      setProcesando(false);
    }
  }

  // ==========================================================
  // INTERFAZ
  // ==========================================================

  return (
    <section className="nasa-session">

      <div className="nasa-session-header">

        <div className="nasa-session-title">
          <Telescope size={24} />

          <h2>Comunidad NASA APOD</h2>
        </div>

        <span
          className={`nasa-session-status ${
            enLinea ? "online" : "offline"
          }`}
        >
          {enLinea
            ? <Wifi size={15} />
            : <WifiOff size={15} />
          }

          {enLinea ? "En línea" : "Sin conexión"}
        </span>

      </div>

      {cargando ? (

        <div className="nasa-session-loading">

          <LoaderCircle
            size={22}
            className="nasa-session-spinner"
          />

          Recuperando sesión...

        </div>

      ) : usuario ? (

        <div className="nasa-session-user">

          <div className="nasa-session-avatar">

            {usuario.photoURL ? (
              <img
                src={usuario.photoURL}
                alt="Perfil del usuario"
                referrerPolicy="no-referrer"
              />
            ) : (
              <UserRound size={24} />
            )}

          </div>

          <div className="nasa-session-user-info">

            <strong>
              {usuario.displayName ||
                (usuario.isAnonymous
                  ? "Usuario invitado"
                  : "Usuario NASA")}
            </strong>

            <span>
              {usuario.isAnonymous
                ? "Sesión de invitado"
                : "Cuenta autenticada"}
            </span>

          </div>

          {usuario.isAnonymous && (

            <button
              type="button"
              className="nasa-session-button"
              disabled={!enLinea || procesando}
              onClick={() =>
                autenticar(entrarConGoogle)
              }
            >
              Vincular Google
            </button>

          )}

        </div>

      ) : (

        <div className="nasa-session-welcome">

          <h3>Únete a la comunidad</h3>

          <p>
            Inicia sesión para compartir comentarios
            e imágenes del universo.
          </p>

          <div className="nasa-session-actions">

            <button
              type="button"
              className="nasa-session-google"
              disabled={!enLinea || procesando}
              onClick={() =>
                autenticar(entrarConGoogle)
              }
            >
              <span className="nasa-google-letter">
                G
              </span>

              Continuar con Google

            </button>

            <button
              type="button"
              className="nasa-session-guest"
              disabled={!enLinea || procesando}
              onClick={() =>
                autenticar(entrarComoInvitado)
              }
            >
              <UserRound size={19} />

              Continuar como invitado

            </button>

          </div>

        </div>

      )}

      {!enLinea && (

        <div className="nasa-session-warning">

          <WifiOff size={18} />

          <span>
            {usuario
              ? "Estás sin conexión. Tu sesión sigue activa."
              : "Necesitas internet para iniciar tu primera sesión."
            }
          </span>

        </div>

      )}

      {procesando && (

        <div className="nasa-session-loading">

          <LoaderCircle
            size={19}
            className="nasa-session-spinner"
          />

          Iniciando sesión...

        </div>

      )}

      {error && (

        <div
          className="nasa-session-error"
          role="alert"
        >

          <AlertCircle size={18} />

          <span>{error}</span>

        </div>

      )}

    </section>
  );
}
