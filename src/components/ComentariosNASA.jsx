
/* ============================================================
   SYNTAXIA | COMUNIDAD NASA APOD
   COMENTARIOS + FOTOGRAFÍAS + OFFLINE
============================================================ */

import React, {
  useEffect,
  useState,
} from "react";

import {

  MessageSquare,
  UserRound,
  Clock3,
  CheckCheck,
  LoaderCircle,
  AlertCircle,
  Database,

} from "lucide-react";

import { useSesion } from "../sesion/useSesion";

import {
  useComentariosNASA,
} from "../hooks/useComentariosNASA";

import FormComentarioNASA from "./FormComentarioNASA";

import "./ComentariosNASA.css";

// ============================================================
// FORMATEAR FECHA
// ============================================================

function formatearHora(comentario) {

  const fecha = comentario.creadoEn?.toDate

    ? comentario.creadoEn.toDate()

    : new Date(

        comentario.creadoLocalEn || Date.now()

      );

  return fecha.toLocaleString("es-MX", {

    day: "numeric",

    month: "short",

    hour: "2-digit",

    minute: "2-digit",

  });

}

// ============================================================
// MOSTRAR IMAGEN LOCAL O REMOTA
// ============================================================

function ImagenComentarioNASA({

  archivo,

  imagenUrl,

}) {

  const [urlLocal, setUrlLocal] =
    useState(null);

  useEffect(() => {

    if (!(archivo instanceof Blob)) {

      setUrlLocal(null);

      return;

    }

    const url = URL.createObjectURL(archivo);

    setUrlLocal(url);

    return () => {

      URL.revokeObjectURL(url);

    };

  }, [archivo]);

  const imagen = urlLocal || imagenUrl;

  if (!imagen) return null;

  return (

    <img

      src={imagen}

      alt="Fotografía compartida en la comunidad NASA"

      className="nasa-comentario-imagen"

      loading="lazy"

    />

  );

}

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================

export default function ComentariosNASA({ apodId }) {

  const {

    usuario,

    cargando: cargandoSesion,

    enLinea,

  } = useSesion();

  const {

    comentarios,

    cargando,

    error,

    errorEnvio,

    pendientes,

    desdeCache,

    publicar,

  } = useComentariosNASA(apodId);

  // ==========================================================
  // RECUPERAR SESIÓN
  // ==========================================================

  if (cargandoSesion) {

    return null;

  }

  // ==========================================================
  // USUARIO SIN AUTENTICACIÓN
  // ==========================================================

  if (!usuario) {

    return (

      <section className="nasa-comentarios">

        <div className="nasa-comentarios-restringido">

          <MessageSquare size={30} />

          <h3>Participa en la comunidad</h3>

          <p>

            Inicia sesión con Google o como invitado
            para publicar comentarios y fotografías.

          </p>

        </div>

      </section>

    );

  }

  // ==========================================================
  // INTERFAZ PRINCIPAL
  // ==========================================================

  return (

    <section className="nasa-comentarios">

      {/* ENCABEZADO */}

      <header className="nasa-comentarios-header">

        <div className="nasa-comentarios-titulo">

          <MessageSquare size={25} />

          <h2>

            Comentarios ({comentarios.length})

          </h2>

        </div>

        {pendientes > 0 && (

          <span className="nasa-comentarios-pendientes">

            <Clock3 size={15} />

            {pendientes} pendiente(s)

          </span>

        )}

      </header>

      {/* INFORMACIÓN LOCAL */}

      {desdeCache && (

        <div className="nasa-comentarios-cache">

          <Database size={16} />

          Mostrando publicaciones almacenadas localmente.

        </div>

      )}

      {/* FORMULARIO CON CÁMARA Y GALERÍA */}

      <FormComentarioNASA

        key={`${usuario.uid}:${apodId}`}

        onPublicar={publicar}

        enLinea={enLinea}

        textoRecuperado={errorEnvio?.texto}

      />

      {/* ERRORES */}

      {(error || errorEnvio) && (

        <div

          className="nasa-comentarios-error"

          role="alert"

        >

          <AlertCircle size={19} />

          <span>

            {errorEnvio?.mensaje || error}

          </span>

        </div>

      )}

      {/* CARGANDO */}

      {cargando && (

        <div className="nasa-comentarios-cargando">

          <LoaderCircle

            size={24}

            className="nasa-comentarios-spinner"

          />

          Recuperando publicaciones...

        </div>

      )}

      {/* ESTADO VACÍO */}

      {!cargando &&
        !error &&
        comentarios.length === 0 && (

          <div className="nasa-comentarios-vacio">

            <MessageSquare size={38} />

            <h3>Aún no hay comentarios disponibles</h3>

            <p>

              Comparte tu opinión o una fotografía
              con la comunidad de SyntaxIA.

            </p>

          </div>

      )}

      {/* LISTADO DE PUBLICACIONES */}

      <div

        className="nasa-comentarios-lista"

        aria-live="polite"

      >

        {comentarios.map((comentario) => {

          const propio =

            comentario.uid === usuario.uid;

          const pendiente =

            comentario.pendiente ||

            comentario.imagenPendiente;

          const sincronizando =

            pendiente &&

            enLinea &&

            comentario.estado === "sincronizando";

          return (

            <article

              key={comentario.id}

              className={`nasa-comentario ${
                propio ? "propio" : ""
              }`}

            >

              {/* USUARIO */}

              <div className="nasa-comentario-header">

                <div className="nasa-comentario-avatar">

                  {comentario.fotoPerfil ? (

                    <img

                      src={comentario.fotoPerfil}

                      alt=""

                      referrerPolicy="no-referrer"

                    />

                  ) : (

                    <UserRound size={21} />

                  )}

                </div>

                <div className="nasa-comentario-usuario">

                  <strong>

                    {comentario.nombre}

                    {propio && (

                      <span className="nasa-comentario-tu">

                        Tú

                      </span>

                    )}

                  </strong>

                  <span>

                    {formatearHora(comentario)}

                  </span>

                </div>

              </div>

              {/* TEXTO DEL COMENTARIO */}

              {comentario.texto && (

                <p className="nasa-comentario-texto">

                  {comentario.texto}

                </p>

              )}

              {/* FOTOGRAFÍA LOCAL O REMOTA */}

              <ImagenComentarioNASA

                archivo={comentario.archivo}

                imagenUrl={comentario.imagenUrl}

              />

              {/* ERROR DE SINCRONIZACIÓN */}

              {propio &&
                pendiente &&
                comentario.ultimoError && (

                  <div className="nasa-imagen-error">

                    <AlertCircle size={17} />

                    <span>

                      La fotografía sigue guardada.
                      Se volverá a intentar el envío.

                      {" "}

                      {comentario.ultimoError}

                    </span>

                  </div>

              )}

              {/* ESTADO DE ENVÍO */}

              {propio && (

                <footer className="nasa-comentario-estado">

                  {sincronizando ? (

                    <span className="nasa-imagen-sincronizando">

                      <LoaderCircle

                        size={16}

                        className="nasa-comentarios-spinner"

                      />

                      Sincronizando fotografía...

                    </span>

                  ) : pendiente ? (

                    <span className="nasa-estado-pendiente">

                      <Clock3 size={15} />

                      Pendiente de envío

                    </span>

                  ) : (

                    <span className="nasa-estado-enviado">

                      <CheckCheck size={19} />

                      Enviado

                    </span>

                  )}

                </footer>

              )}

            </article>

          );

        })}

      </div>

    </section>

  );

}
