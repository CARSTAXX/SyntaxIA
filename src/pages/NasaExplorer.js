
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Code2,
  ExternalLink,
  Image as ImageIcon,
  Orbit,
  RefreshCw,
  Sparkles,
  AlertCircle
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "motion/react";

import { getNasaApod } from "../services/nasaService";

import NasaSpaceBackground from "../components/nasa/NasaSpaceBackground";
import NasaEarthHero from "../components/nasa/NasaEarthHero";

import "../styles/NasaExplorer.css";

const NASA_FIRST_DATE = "1995-06-16";

const getToday = () => {
  const now = new Date();

  const localDate = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  );

  return localDate.toISOString().slice(0, 10);
};

const NasaExplorer = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [selectedDate, setSelectedDate] = useState("");
  const [apod, setApod] = useState(null);
  const [apiInfo, setApiInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showJson, setShowJson] = useState(false);
  const [requestDate, setRequestDate] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  const today = getToday();

  useEffect(() => {
    let active = true;

    const loadApod = async () => {
      setLoading(true);
      setError("");
      setApiInfo(null);

      try {
        const response = await getNasaApod(
          requestDate || null
        );

        if (!active) return;

        setApod(response.data);

        setApiInfo({
          status: response.status,
          responseTime: response.responseTime,
          endpoint: response.endpoint,
          source: response.source
        });
      } catch (err) {
        if (!active) return;

        setApod(null);

        setError(
          err.message || "No se pudo consultar NASA."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadApod();

    return () => {
      active = false;
    };
  }, [requestDate, refreshCount]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedDate) {
      setRequestDate("");
      setRefreshCount((previous) => previous + 1);
      return;
    }

    if (
      selectedDate < NASA_FIRST_DATE ||
      selectedDate > today
    ) {
      setError("Selecciona una fecha válida.");
      return;
    }

    if (selectedDate === requestDate) {
      setRefreshCount((previous) => previous + 1);
    } else {
      setRequestDate(selectedDate);
    }
  };

  const handleRefresh = () => {
    setRequestDate("");
    setSelectedDate("");
    setError("");
    setRefreshCount((previous) => previous + 1);
  };

  const entranceTransition = reduceMotion
    ? { duration: 0 }
    : {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      };

  return (
    <main className="nasa-page">

      {/* FONDO ESPACIAL */}

      <NasaSpaceBackground />

      <div
        className="nasa-explorer"
        style={{
          position: "relative",
          zIndex: 1
        }}
      >
        <div
          className="nasa-background-glow"
          aria-hidden="true"
        />

        {/* HEADER */}

        <motion.header
          className="nasa-header"
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : -25
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={entranceTransition}
        >
          <button
            type="button"
            className="nasa-back-button"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={18} />
            Dashboard
          </button>

          <div className="nasa-header-brand">
            <Orbit size={23} />
            <span>NASA Explorer</span>
          </div>

          <div className="nasa-header-tag">
            <span className="nasa-status-dot" />
            NASA APOD
          </div>
        </motion.header>

        {/* HERO CINEMATOGRÁFICO */}

        <section className="nasa-hero">

          <motion.div
            className="nasa-hero-content"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 45,
              filter: reduceMotion
                ? "blur(0px)"
                : "blur(8px)"
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            }}
            transition={{
              ...entranceTransition,
              delay: reduceMotion ? 0 : 0.1
            }}
          >
            <motion.div
              className="nasa-eyebrow"
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.2
              }}
            >
              <Sparkles size={15} />
              EXPLORACIÓN ASTRONÓMICA
            </motion.div>

            <h1>
              Descubre el{" "}
              <span>universo</span>
            </h1>

            <p>
              Explora las imágenes astronómicas de la NASA,
              consulta fechas y descubre los datos detrás
              de cada fotografía.
            </p>
          </motion.div>

          {/* NUEVA TIERRA ANIMADA */}

          <NasaEarthHero />

        </section>

        {/* CONTROLES */}

        <motion.section
          className="nasa-controls"
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            ...entranceTransition,
            delay: reduceMotion ? 0 : 0.25
          }}
        >
          <div className="nasa-controls-heading">
            <div>
              <h2>Fotografía astronómica del día</h2>

              <p>
                Astronomy Picture of the Day · APOD
              </p>
            </div>

            <div className="nasa-endpoint-label">
              <Code2 size={15} />
              GET /planetary/apod
            </div>
          </div>

          <form
            className="nasa-date-form"
            onSubmit={handleSearch}
          >
            <label htmlFor="nasa-date">
              <CalendarDays size={17} />
              Seleccionar fecha
            </label>

            <input
              id="nasa-date"
              type="date"
              min={NASA_FIRST_DATE}
              max={today}
              value={selectedDate}
              onChange={(event) =>
                setSelectedDate(event.target.value)
              }
            />

            <motion.button
              type="submit"
              className="nasa-search-button"
              disabled={loading}
              whileHover={
                reduceMotion
                  ? {}
                  : { y: -2, scale: 1.02 }
              }
              whileTap={
                reduceMotion
                  ? {}
                  : { scale: 0.97 }
              }
            >
              Consultar
              <ArrowRight size={17} />
            </motion.button>            
<motion.button
  type="button"
  className="nasa-solar-button"
  onClick={() => navigate("/nasa/solar-system")}
  whileHover={
    reduceMotion
      ? {}
      : {
          scale: 1.045,
          y: -3
        }
  }
  whileTap={
    reduceMotion
      ? {}
      : {
          scale: 0.96
        }
  }
>
  <Orbit size={19} />
  Ver sistema solar 3D
  <ArrowRight size={17} />
</motion.button>


            <motion.button
              type="button"
              className="nasa-refresh-button"
              onClick={handleRefresh}
              disabled={loading}
              title="Volver a la fotografía del día"
              whileHover={
                reduceMotion
                  ? {}
                  : { rotate: 45 }
              }
              whileTap={
                reduceMotion
                  ? {}
                  : { scale: 0.9 }
              }
            >
              <RefreshCw size={18} />
            </motion.button>
          </form>
        </motion.section>

        {/* RESULTADOS */}

        <section className="nasa-results">

          <AnimatePresence mode="wait">

            {loading ? (

              <motion.div
                key="loading"
                className="nasa-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : { rotate: 360 }
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <Orbit size={58} />
                </motion.div>

                <h3>Explorando el universo...</h3>

                <p>
                  Consultando los servidores de NASA
                </p>
              </motion.div>

            ) : error ? (

              <motion.div
                key="error"
                className="nasa-error"
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{ opacity: 0 }}
              >
                <AlertCircle size={34} />

                <h3>
                  No se pudo completar la consulta
                </h3>

                <p>{error}</p>

                <button
                  type="button"
                  onClick={handleRefresh}
                >
                  Volver a intentar
                </button>
              </motion.div>

            ) : apod ? (

              <motion.div
                key={`${apod.date || "apod"}-${refreshCount}`}
                className="nasa-result-layout"
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 45,
                  scale: reduceMotion ? 1 : 0.97
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -20
                }}
                transition={entranceTransition}
              >

                {/* IMAGEN O VIDEO */}

                <div className="nasa-image-panel">

                  <div className="nasa-image-topbar">
                    <span>
                      <ImageIcon size={16} />
                      NASA · APOD
                    </span>

                    <span>{apod.date}</span>
                  </div>

                  {apod.media_type === "image" ? (

                    <motion.img
                      src={apod.url}
                      alt={
                        apod.title ||
                        "Imagen astronómica"
                      }
                      className="nasa-apod-image"
                      initial={{
                        opacity: 0,
                        scale: reduceMotion ? 1 : 1.08
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 1.1
                      }}
                    />

                  ) : apod.media_type === "video" ? (

                    <div className="nasa-video-container">
                      <iframe
                        src={apod.url}
                        title={
                          apod.title ||
                          "Video NASA"
                        }
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>

                  ) : (

                    <div className="nasa-media-unavailable">
                      Contenido multimedia no disponible.
                    </div>

                  )}

                  {apod.hdurl && (
                    <a
                      className="nasa-hd-link"
                      href={apod.hdurl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver imagen HD
                      <ExternalLink size={15} />
                    </a>
                  )}

                </div>

                {/* INFORMACIÓN */}

                <div className="nasa-info-panel">

                  <div className="nasa-info-eyebrow">
                    <Sparkles size={15} />
                    DESCUBRIMIENTO ASTRONÓMICO
                  </div>

                  <h2>{apod.title}</h2>

                  <div className="nasa-info-date">
                    <CalendarDays size={16} />
                    {apod.date}
                  </div>

                  <p className="nasa-explanation">
                    {apod.explanation}
                  </p>

                  {apod.copyright && (
                    <p className="nasa-copyright">
                      © {apod.copyright}
                    </p>
                  )}

                </div>

              </motion.div>

            ) : null}

          </AnimatePresence>

        </section>

        {/* ESTADO DE API */}

        {apiInfo && !loading && !error && (

          <motion.section
            className="nasa-api-status"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 25
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              amount: 0.25
            }}
            transition={entranceTransition}
          >
            <div className="nasa-api-status-header">
              <div>
                <h2>Estado de la API</h2>
                <p>
                  Información de la última consulta
                </p>
              </div>

              <div className="nasa-success-indicator">
                <CheckCircle2 size={17} />
                Conexión exitosa
              </div>
            </div>

            <div className="nasa-status-grid">

              <div className="nasa-status-card">
                <span>HTTP STATUS</span>

                <strong>
                  {apiInfo.status} OK
                </strong>
              </div>

              <div className="nasa-status-card">
                <span>TIEMPO DE RESPUESTA</span>

                <strong>
                  <Clock3 size={18} />
                  {apiInfo.responseTime} ms
                </strong>
              </div>

              <div className="nasa-status-card">
                <span>ENDPOINT</span>

                <strong>
                  {apiInfo.endpoint}
                </strong>
              </div>

            </div>

            <motion.button
              type="button"
              className="nasa-json-toggle"
              onClick={() =>
                setShowJson((previous) => !previous)
              }
              whileHover={
                reduceMotion ? {} : { y: -2 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.98 }
              }
            >
              <Code2 size={17} />

              {showJson
                ? "Ocultar respuesta JSON"
                : "Ver respuesta JSON"}
            </motion.button>

            <AnimatePresence>
              {showJson && (
                <motion.pre
                  className="nasa-json-viewer"
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto"
                  }}
                  exit={{
                    opacity: 0,
                    height: 0
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35
                  }}
                >
                  {JSON.stringify(apod, null, 2)}
                </motion.pre>
              )}
            </AnimatePresence>

          </motion.section>

        )}

        {/* FOOTER */}

        <footer className="nasa-footer">
          <span>
            SyntaxIA · NASA Explorer
          </span>

          <span>
            Datos proporcionados por NASA APOD
          </span>
        </footer>

      </div>
    </main>
  );
};

export default NasaExplorer;
