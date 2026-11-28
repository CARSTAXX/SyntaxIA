
/* ============================================================
   SYNTAXIA | CÁMARA NASA APOD
   PERMISOS + CAPTURA + MODO OFFLINE
============================================================ */

import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  Camera,
  SwitchCamera,
  X,
  Check,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import {
  validarImagenNASA,
} from "../services/cloudinary";

import "./CamaraNASA.css";

/* ============================================================
   COMPONENTE PRINCIPAL
============================================================ */

export default function CamaraNASA({
  onCapturar,
  onCerrar,
}) {

  const videoRef = useRef(null);
  const montadoRef = useRef(false);

  const [camara, setCamara] =
    useState("environment");

  const [cargando, setCargando] =
    useState(true);

  const [activa, setActiva] =
    useState(false);

  const [error, setError] =
    useState("");

  const [foto, setFoto] =
    useState(null);

  const [vistaPrevia, setVistaPrevia] =
    useState("");

  const [capturando, setCapturando] =
    useState(false);

  const [intento, setIntento] =
    useState(0);

  const [camaraReal, setCamaraReal] =
    useState("");

  /* ========================================================
     CONTROLAR MONTAJE
  ======================================================== */

  useEffect(() => {

    montadoRef.current = true;

    return () => {
      montadoRef.current = false;
    };

  }, []);

  /* ========================================================
     SOLICITAR PERMISO DE CÁMARA
  ======================================================== */

  useEffect(() => {

    if (foto) return;

    let cancelado = false;
    let stream = null;

    async function iniciarCamara() {

      setCargando(true);
      setActiva(false);
      setError("");
      setCamaraReal("");

      try {

        if (
          !window.isSecureContext ||
          !navigator.mediaDevices?.getUserMedia
        ) {

          throw new Error(
            "La cámara requiere localhost o HTTPS."
          );

        }

        // Solicitar permiso al navegador.
        // No solicitamos acceso al micrófono.

        stream =
          await navigator.mediaDevices.getUserMedia({

            video: {

              facingMode: {
                ideal: camara,
              },

              width: {
                ideal: 1280,
              },

              height: {
                ideal: 720,
              },

            },

            audio: false,

          });

        // Liberar cámara si el usuario cerró
        // la ventana mientras esperaba el permiso.

        if (cancelado) {

          stream.getTracks().forEach(
            (track) => track.stop()
          );

          return;

        }

        const video = videoRef.current;

        if (!video) {

          stream.getTracks().forEach(
            (track) => track.stop()
          );

          return;

        }

        video.srcObject = stream;

        await video.play();

        if (cancelado) return;

        const pista =
          stream.getVideoTracks()[0];

        setCamaraReal(
          pista?.getSettings().facingMode || ""
        );

        setActiva(true);

      } catch (err) {

        if (stream) {

          stream.getTracks().forEach(
            (track) => track.stop()
          );

        }

        if (cancelado) return;

        if (err.name === "NotAllowedError") {

          setError(
            "Permiso de cámara denegado. Habilítalo desde la configuración de tu navegador."
          );

        } else if (err.name === "NotFoundError") {

          setError(
            "No se encontró una cámara disponible."
          );

        } else if (err.name === "NotReadableError") {

          setError(
            "La cámara puede estar siendo utilizada por otra aplicación."
          );

        } else {

          setError(
            err.message ||
            "No se pudo iniciar la cámara."
          );

        }

      } finally {

        if (!cancelado) {

          setCargando(false);

        }

      }

    }

    iniciarCamara();

    // Liberar la cámara al cerrar,
    // cambiar de cámara o capturar.

    return () => {

      cancelado = true;

      if (stream) {

        stream.getTracks().forEach(
          (track) => track.stop()
        );

      }

    };

  }, [camara, foto, intento]);

  /* ========================================================
     VISTA PREVIA DE LA FOTOGRAFÍA
  ======================================================== */

  useEffect(() => {

    if (!foto) {

      setVistaPrevia("");

      return;

    }

    const url = URL.createObjectURL(foto);

    setVistaPrevia(url);

    return () => {

      URL.revokeObjectURL(url);

    };

  }, [foto]);

  /* ========================================================
     CERRAR CON ESCAPE
  ======================================================== */

  useEffect(() => {

    function manejarTecla(evento) {

      if (evento.key === "Escape") {

        onCerrar?.();

      }

    }

    window.addEventListener(
      "keydown",
      manejarTecla
    );

    return () => {

      window.removeEventListener(
        "keydown",
        manejarTecla
      );

    };

  }, [onCerrar]);

  /* ========================================================
     CAPTURAR FOTOGRAFÍA
  ======================================================== */

  function capturarFotografia() {

    const video = videoRef.current;

    if (
      !video ||
      !activa ||
      capturando ||
      !video.videoWidth ||
      !video.videoHeight
    ) {

      return;

    }

    setCapturando(true);
    setError("");

    try {

      const canvas =
        document.createElement("canvas");

      // Reducir dimensiones para ahorrar
      // espacio dentro de IndexedDB.

      const dimensionMaxima = 1280;

      const escala = Math.min(

        1,

        dimensionMaxima / Math.max(
          video.videoWidth,
          video.videoHeight
        )

      );

      canvas.width = Math.round(
        video.videoWidth * escala
      );

      canvas.height = Math.round(
        video.videoHeight * escala
      );

      const contexto = canvas.getContext("2d");

      if (!contexto) {

        throw new Error(
          "No se pudo preparar la fotografía."
        );

      }

      contexto.drawImage(

        video,

        0,

        0,

        canvas.width,

        canvas.height

      );

      // Convertir fotografía en archivo JPEG.

      canvas.toBlob(

        (blob) => {

          if (!montadoRef.current) return;

          try {

            if (!blob) {

              throw new Error(
                "No se pudo capturar la fotografía."
              );

            }

            const archivo = new File(

              [blob],

              `syntaxia-nasa-${Date.now()}.jpg`,

              {

                type: "image/jpeg",

                lastModified: Date.now(),

              }

            );

            validarImagenNASA(archivo);

            setFoto(archivo);

            setActiva(false);

          } catch (err) {

            setError(err.message);

          } finally {

            setCapturando(false);

          }

        },

        "image/jpeg",

        0.85

      );

    } catch (err) {

      setError(err.message);

      setCapturando(false);

    }

  }

  /* ========================================================
     CAMBIAR CÁMARA
  ======================================================== */

  function cambiarCamara() {

    if (cargando || capturando || foto) {

      return;

    }

    setCamara((actual) =>

      actual === "environment"
        ? "user"
        : "environment"

    );

  }

  /* ========================================================
     REPETIR FOTOGRAFÍA
  ======================================================== */

  function repetirFotografia() {

    setFoto(null);
    setVistaPrevia("");
    setError("");
    setCargando(true);

  }

  /* ========================================================
     UTILIZAR FOTOGRAFÍA
  ======================================================== */

  function utilizarFotografia() {

    if (!foto) return;

    onCapturar?.(foto);

    onCerrar?.();

  }

  /* ========================================================
     INTERFAZ DE LA CÁMARA
  ======================================================== */

  return createPortal(

    <div className="nasa-camara-overlay">

      <section
        className="nasa-camara-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nasa-camara-titulo"
      >

        {/* ENCABEZADO */}

        <header className="nasa-camara-header">

          <div className="nasa-camara-titulo">

            <Camera size={25} />

            <h2 id="nasa-camara-titulo">

              Cámara SyntaxIA

            </h2>

          </div>

          <button
            type="button"
            className="nasa-camara-cerrar"
            onClick={onCerrar}
            aria-label="Cerrar cámara"
          >

            <X size={24} />

          </button>

        </header>

        {/* ESTADO DE LA CÁMARA */}

        <div className="nasa-camara-estado">

          <span className={activa ? "activa" : ""}>

            {foto
              ? "Fotografía capturada"
              : activa
                ? "● Cámara activa"
                : "Cámara inactiva"}

          </span>

          <span>

            {camaraReal === "user"
              ? "Cámara frontal"
              : camaraReal === "environment"
                ? "Cámara trasera"
                : "Cámara del dispositivo"}

          </span>

        </div>

        {/* VISOR */}

        <div className="nasa-camara-visor">

          {foto ? (

            vistaPrevia && (

              <img
                src={vistaPrevia}
                alt="Fotografía capturada"
                className="nasa-camara-foto"
              />

            )

          ) : (

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`nasa-camara-video ${
                camaraReal === "user"
                  ? "frontal"
                  : ""
              }`}
            />

          )}

          {/* MARCO DE CAPTURA */}

          {!foto && activa && (

            <div
              className="nasa-camara-marco"
              aria-hidden="true"
            >

              <span />
              <span />
              <span />
              <span />

            </div>

          )}

          {/* CARGANDO */}

          {cargando && !foto && (

            <div className="nasa-camara-cargando">

              <LoaderCircle
                size={35}
                className="nasa-camara-spinner"
              />

              <strong>

                Iniciando cámara...

              </strong>

              <p>

                Autoriza el acceso a la cámara
                cuando tu navegador lo solicite.

              </p>

            </div>

          )}

          {/* ERRORES */}

          {error && (

            <div
              className="nasa-camara-error"
              role="alert"
            >

              <AlertCircle size={32} />

              <p>{error}</p>

              <button
                type="button"
                onClick={() =>
                  setIntento(
                    (actual) => actual + 1
                  )
                }
              >

                Reintentar

              </button>

            </div>

          )}

        </div>

        {/* CONTROLES */}

        {foto ? (

          <div className="nasa-camara-confirmacion">

            <button
              type="button"
              className="nasa-camara-repetir"
              onClick={repetirFotografia}
            >

              <RotateCcw size={19} />

              Repetir fotografía

            </button>

            <button
              type="button"
              className="nasa-camara-utilizar"
              onClick={utilizarFotografia}
            >

              <Check size={20} />

              Usar fotografía

            </button>

          </div>

        ) : (

          <div className="nasa-camara-controles">

            <button
              type="button"
              className="nasa-camara-control"
              onClick={cambiarCamara}
              disabled={cargando || capturando}
              aria-label="Cambiar cámara"
              title="Cambiar cámara"
            >

              <SwitchCamera size={24} />

            </button>

            <button
              type="button"
              className="nasa-camara-disparador"
              onClick={capturarFotografia}
              disabled={
                !activa ||
                cargando ||
                capturando
              }
              aria-label="Capturar fotografía"
            >

              <span />

            </button>

            <button
              type="button"
              className="nasa-camara-control"
              onClick={onCerrar}
              aria-label="Cancelar captura"
              title="Cancelar captura"
            >

              <X size={24} />

            </button>

          </div>

        )}

        {/* PRIVACIDAD */}

        <div className="nasa-camara-privacidad">

          <ShieldCheck size={20} />

          <span>

            La cámara solo estará activa mientras
            utilices esta ventana. No se utiliza
            el micrófono.

          </span>

        </div>

      </section>

    </div>,

    document.body

  );

}
