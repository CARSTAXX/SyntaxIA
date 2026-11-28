
/* ============================================================
   SYNTAXIA | FORMULARIO DE COMENTARIOS NASA
   TEXTO + GALERÍA + CÁMARA + OFFLINE
============================================================ */

import React, {
  useState,
  useRef,
  useEffect,
} from "react";

import {
  Send,
  MessageSquare,
  WifiOff,
  Camera,
  ImagePlus,
  Trash2,
  AlertCircle,
  LoaderCircle,
  Image,
  ShieldCheck,
} from "lucide-react";

import CamaraNASA from "./CamaraNASA";

import {
  validarImagenNASA,
} from "../services/cloudinary";

// ============================================================
// CONFIGURACIÓN
// ============================================================

const LIMITE = 1000;

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================

export default function FormComentarioNASA({

  onPublicar,

  enLinea,

  textoRecuperado,

}) {

  // ==========================================================
  // ESTADOS
  // ==========================================================

  const [texto, setTexto] =
    useState("");

  const [archivo, setArchivo] =
    useState(null);

  const [vistaPrevia, setVistaPrevia] =
    useState(null);

  const [camaraAbierta, setCamaraAbierta] =
    useState(false);

  const [errorLocal, setErrorLocal] =
    useState(null);

  const [enviando, setEnviando] =
    useState(false);

  const inputArchivoRef = useRef(null);

  const enviandoRef = useRef(false);

  // ==========================================================
  // GENERAR VISTA PREVIA LOCAL
  // ==========================================================

  useEffect(() => {

    if (!archivo) {

      setVistaPrevia(null);

      return;

    }

    const url =
      URL.createObjectURL(archivo);

    setVistaPrevia(url);

    return () => {

      URL.revokeObjectURL(url);

    };

  }, [archivo]);

  // ==========================================================
  // ADJUNTAR IMAGEN
  // ==========================================================

  function adjuntarImagen(nuevoArchivo) {

    setErrorLocal(null);

    try {

      validarImagenNASA(nuevoArchivo);

      setArchivo(nuevoArchivo);

    } catch (error) {

      setErrorLocal(error.message);

    }

  }

  // ==========================================================
  // ABRIR GALERÍA
  // ==========================================================

  function abrirGaleria() {

    if (enviando) return;

    inputArchivoRef.current?.click();

  }

  // ==========================================================
  // SELECCIONAR ARCHIVO DE GALERÍA
  // ==========================================================

  function seleccionarArchivo(evento) {

    const seleccionado =
      evento.target.files?.[0];

    if (seleccionado) {

      adjuntarImagen(seleccionado);

    }

    evento.target.value = "";

  }

  // ==========================================================
  // ABRIR CÁMARA
  // ==========================================================

  function abrirCamara() {

    setErrorLocal(null);

    if (!window.isSecureContext) {

      setErrorLocal(
        "La cámara necesita localhost o HTTPS."
      );

      return;

    }

    setCamaraAbierta(true);

  }

  // ==========================================================
  // RECIBIR FOTOGRAFÍA CAPTURADA
  // ==========================================================

  function recibirFotografia(fotografia) {

    adjuntarImagen(fotografia);

    setCamaraAbierta(false);

  }

  // ==========================================================
  // ELIMINAR IMAGEN ADJUNTA
  // ==========================================================

  function eliminarImagen() {

    setArchivo(null);

    setVistaPrevia(null);

    setErrorLocal(null);

  }

  // ==========================================================
  // FORMATEAR TAMAÑO DEL ARCHIVO
  // ==========================================================

  function formatearTamano(bytes) {

    if (bytes < 1024) {

      return `${bytes} B`;

    }

    if (bytes < 1024 * 1024) {

      return `${(bytes / 1024).toFixed(1)} KB`;

    }

    return `${(
      bytes / (1024 * 1024)
    ).toFixed(2)} MB`;

  }

  // ==========================================================
  // ENVIAR PUBLICACIÓN
  // ==========================================================

  async function enviar(evento) {

    evento.preventDefault();

    if (enviandoRef.current) return;

    const contenido = texto.trim();

    // Permitir texto, fotografía o ambos.

    if (!contenido && !archivo) {

      setErrorLocal(
        "Escribe un comentario o adjunta una fotografía."
      );

      return;

    }

    enviandoRef.current = true;

    setEnviando(true);

    setErrorLocal(null);

    try {

      if (archivo) {

        validarImagenNASA(archivo);

      }

      // En el siguiente apartado conectaremos
      // el segundo parámetro con IndexedDB.

      const aceptado = await onPublicar(

        contenido,

        archivo

      );

      // Limpiar únicamente cuando la publicación
      // haya sido aceptada por el sistema.

      if (aceptado) {

        setTexto("");

        setArchivo(null);

        setVistaPrevia(null);

      } else {

        setErrorLocal(
          "No se pudo guardar la publicación. Inténtalo nuevamente."
        );

      }

    } catch (error) {

      setErrorLocal(

        error.message ||

        "No se pudo guardar la publicación."

      );

    } finally {

      enviandoRef.current = false;

      setEnviando(false);

    }

  }

  // ==========================================================
  // ESTADO DEL BOTÓN ENVIAR
  // ==========================================================

  const puedeEnviar =

    Boolean(texto.trim() || archivo) &&

    !enviando;

  // ==========================================================
  // INTERFAZ
  // ==========================================================

  return (

    <>

      <form

        className="nasa-comentario-form"

        onSubmit={enviar}

      >

        {/* ENCABEZADO */}

        <label

          className="nasa-comentario-label"

          htmlFor="nasa-comentario-texto"

        >

          <MessageSquare size={18} />

          Escribe tu comentario

        </label>

        {/* CAMPO DE TEXTO */}

        <textarea

          id="nasa-comentario-texto"

          value={texto}

          onChange={(evento) =>
            setTexto(evento.target.value)
          }

          placeholder="¿Qué opinas de esta publicación astronómica?"

          maxLength={LIMITE}

          rows={4}

          disabled={enviando}

          className="nasa-comentario-textarea"

        />

        {/* RECUPERAR COMENTARIO FALLIDO */}

        {textoRecuperado && !texto && (

          <button

            type="button"

            className="nasa-comentario-recuperar"

            disabled={enviando}

            onClick={() =>
              setTexto(textoRecuperado)
            }

          >

            Recuperar comentario no enviado

          </button>

        )}

        {/* INPUT DE ARCHIVOS OCULTO */}

        <input

          ref={inputArchivoRef}

          type="file"

          accept="image/jpeg,image/png,image/webp"

          onChange={seleccionarArchivo}

          hidden

        />

        {/* BOTONES GALERÍA Y CÁMARA */}

        <div className="nasa-adjuntos-acciones">

          <button

            type="button"

            className="nasa-adjunto-boton"

            onClick={abrirGaleria}

            disabled={enviando}

          >

            <ImagePlus size={20} />

            Galería

          </button>

          <button

            type="button"

            className="nasa-adjunto-boton"

            onClick={abrirCamara}

            disabled={enviando}

          >

            <Camera size={20} />

            Cámara

          </button>

          <span className="nasa-adjuntos-limite">

            JPG, PNG, WEBP · Máximo 5 MB

          </span>

        </div>

        {/* VISTA PREVIA DE IMAGEN */}

        {archivo && vistaPrevia && (

          <div className="nasa-adjunto-preview">

            <div className="nasa-adjunto-imagen">

              <img

                src={vistaPrevia}

                alt="Vista previa de la fotografía adjunta"

              />

              <button

                type="button"

                className="nasa-adjunto-eliminar"

                onClick={eliminarImagen}

                disabled={enviando}

                aria-label="Eliminar fotografía"

                title="Eliminar fotografía"

              >

                <Trash2 size={18} />

              </button>

            </div>

            <div className="nasa-adjunto-info">

              <Image size={23} />

              <div>

                <strong>

                  {archivo.name || "Fotografía NASA"}

                </strong>

                <span>

                  {formatearTamano(archivo.size)}

                </span>

              </div>

            </div>

            <div className="nasa-adjunto-listo">

              <ShieldCheck size={16} />

              Imagen lista para adjuntar

            </div>

          </div>

        )}

        {/* CONTADOR Y BOTÓN ENVIAR */}

        <div className="nasa-comentario-form-footer">

          <span className="nasa-comentario-contador">

            {texto.length} / {LIMITE} caracteres

          </span>

          <button

            type="submit"

            className="nasa-comentario-enviar"

            disabled={!puedeEnviar}

          >

            {enviando ? (

              <>

                Guardando...

                <LoaderCircle

                  size={18}

                  className="nasa-comentarios-spinner"

                />

              </>

            ) : (

              <>

                {!enLinea

                  ? "Guardar y enviar después"

                  : archivo

                    ? "Enviar publicación"

                    : "Enviar comentario"

                }

                <Send size={17} />

              </>

            )}

          </button>

        </div>

        {/* AVISO DE FOTOGRAFÍA ADJUNTA */}

{archivo && (

  <div className="nasa-comentario-offline">

    <ShieldCheck size={18} />

    <span>

      Tu fotografía y comentario se guardarán
      localmente antes de enviarse a la nube.

    </span>

  </div>

)}

{/* AVISO SIN CONEXIÓN */}

{!enLinea && (

  <div className="nasa-comentario-offline">

    <WifiOff size={18} />

    <span>

      Estás sin conexión. Tus comentarios e
      imágenes quedarán guardados localmente
      y se sincronizarán automáticamente
      cuando recuperes internet.

    </span>

  </div>

)}

        {/* ERRORES */}

        {errorLocal && (

          <div

            className="nasa-comentarios-error"

            role="alert"

          >

            <AlertCircle size={18} />

            <span>{errorLocal}</span>

          </div>

        )}

      </form>

      {/* MODAL DE CÁMARA */}

      {camaraAbierta && (

        <CamaraNASA

          onCapturar={recibirFotografia}

          onCerrar={() =>
            setCamaraAbierta(false)
          }

        />

      )}

    </>

  );

}
