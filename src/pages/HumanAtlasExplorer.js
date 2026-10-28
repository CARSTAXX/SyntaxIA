import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import { useNavigate } from "react-router-dom";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { AnimatePresence, motion } from "motion/react";

import {
  ArrowLeft,
  HeartPulse,
  RotateCcw,
  Layers3,
  Activity,
  ShieldCheck,
  Bone,
  Play,
  Pause,
  Search,
  Scan,
  Eye,
  EyeOff,
  Info,
  MapPin,
  Stethoscope,
  Lightbulb
} from "lucide-react";

import * as THREE from "three";

import HumanBody3D from "../components/human-atlas/HumanBody3D";
import { ANATOMY_INFO } from "../data/anatomyInfo";

import "../styles/HumanAtlasExplorer.css";

/* ==========================================================
   SYNTAXIA — ATLAS HUMANO 3D

   VERSIÓN CON FICHAS ANATÓMICAS RESUMIDAS

   - Modelos reales BodyParts3D
   - Cámara anatómica animada
   - Selección de estructuras
   - Capas anatómicas
   - Buscador
   - Información médica resumida
   - Datos centralizados en anatomyInfo.js

   IDENTIDAD VISUAL: #123E52
========================================================== */

/* ==========================================================
   CAPAS ANATÓMICAS
========================================================== */

const LAYERS = [
  {
    id: "organos",
    label: "Órganos",
    icon: HeartPulse
  },
  {
    id: "esqueleto",
    label: "Esqueleto",
    icon: Bone
  },
  {
    id: "musculos",
    label: "Músculos",
    icon: Activity
  },
  {
    id: "arterias",
    label: "Arterias",
    icon: Activity
  },
  {
    id: "venas",
    label: "Venas",
    icon: Activity
  },
  {
    id: "nervios",
    label: "Nervios",
    icon: Activity
  },
  {
    id: "piel",
    label: "Piel",
    icon: Layers3
  }
];

const INITIAL_LAYERS = {
  organos: true,
  esqueleto: true,
  musculos: false,
  arterias: false,
  venas: false,
  nervios: false,
  piel: false
};

/* ==========================================================
   UTILIDADES PARA RESUMIR LA INFORMACIÓN

   Todos los textos originales se obtienen de anatomyInfo.js.

   Las fichas muestran:
   1. Qué es
   2. Ubicación
   3. Función
   4. Importancia clínica
   5. Dato interesante

   Si anatomyInfo.js contiene campos resumen,
   tendrán prioridad sobre los textos extensos.
========================================================== */

function getFirstText(value) {
  if (typeof value === "string") {
    return value.trim();
  }

  if (Array.isArray(value)) {
    const first = value.find(
      (entry) =>
        typeof entry === "string" &&
        entry.trim().length > 0
    );

    return first ? first.trim() : "";
  }

  return "";
}

function shortenText(value, maxLength = 190) {
  const text = getFirstText(value);

  if (!text || text.length <= maxLength) {
    return text;
  }

  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g);

  if (sentences && sentences.length > 0) {
    let result = "";

    for (const sentence of sentences) {
      const next = `${result} ${sentence.trim()}`.trim();

      if (next.length > maxLength) {
        break;
      }

      result = next;
    }

    if (result) {
      return result;
    }
  }

  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");

  return (
    cut.slice(0, lastSpace > 50 ? lastSpace : maxLength)
      .trim()
      .replace(/[,;:]$/, "") + "…"
  );
}

/* ==========================================================
   COMPONENTE DE SECCIÓN RESUMIDA
========================================================== */

function QuickInfoSection({
  title,
  icon: Icon,
  content,
  isLast = false
}) {
  if (!content) {
    return null;
  }

  return (
    <section
      style={{
        paddingBottom: isLast ? 0 : 14,
        marginBottom: isLast ? 0 : 14,
        borderBottom: isLast
          ? "none"
          : "1px solid #E5EEF0"
      }}
    >
      <h4
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          color: "#123E52",
          fontSize: 14,
          fontWeight: 700,
          margin: "0 0 7px"
        }}
      >
        <Icon
          size={17}
          color="#0D9296"
          style={{
            flexShrink: 0
          }}
        />

        {title}
      </h4>

      <p
        style={{
          color: "#4B6672",
          fontSize: 13,
          lineHeight: 1.65,
          margin: 0
        }}
      >
        {content}
      </p>
    </section>
  );
}

/* ==========================================================
   FICHA ANATÓMICA COMPACTA

   IMPORTANTE:
   No almacenamos información médica en este componente.
   Solo presentamos la información de anatomyInfo.js.
========================================================== */

function AnatomyKnowledgePanel({ item, info }) {
  const nombre =
    info?.nombre ||
    item.nombre ||
    item.id;

  const nombreCientifico =
    info?.nombreCientifico || "";

  const sistema =
    info?.sistema ||
    item.capa ||
    "Anatomía humana";

  const descripcion = shortenText(
    info?.resumen?.descripcion ||
      info?.descripcionCorta ||
      info?.descripcion,
    190
  );

  const ubicacion = shortenText(
    info?.resumen?.ubicacion ||
      info?.ubicacionCorta ||
      info?.ubicacion,
    155
  );

  const funcion = shortenText(
    info?.resumen?.funcion ||
      info?.funcionCorta ||
      info?.funcion,
    170
  );

  const importanciaClinica = shortenText(
    info?.resumen?.importanciaClinica ||
      info?.importanciaClinicaCorta ||
      info?.importanciaClinica,
    180
  );

  const datoInteresante = shortenText(
    info?.resumen?.datoInteresante ||
      info?.datoInteresante ||
      getFirstText(info?.datosInteresantes),
    160
  );

  const sections = [
    {
      title: "Ubicación",
      icon: MapPin,
      content: ubicacion
    },
    {
      title: "Función",
      icon: Activity,
      content: funcion
    },
    {
      title: "Importancia clínica",
      icon: Stethoscope,
      content: importanciaClinica
    },
    {
      title: "¿Sabías que...?",
      icon: Lightbulb,
      content: datoInteresante
    }
  ].filter((section) => Boolean(section.content));

  return (
    <div className="human-atlas-info">

      {/* SISTEMA ANATÓMICO */}

      <span className="human-atlas-system">
        {sistema}
      </span>

      {/* NOMBRE */}

      <h3
        style={{
          color: "#123E52",
          fontSize: 21,
          fontWeight: 800,
          margin: "10px 0 4px",
          lineHeight: 1.3
        }}
      >
        {nombre}
      </h3>

      {/* NOMBRE CIENTÍFICO */}

      {nombreCientifico && (
        <p
          style={{
            color: "#718995",
            fontSize: 13,
            fontStyle: "italic",
            margin: "0 0 12px"
          }}
        >
          {nombreCientifico}
        </p>
      )}

      {/* IDENTIFICADORES DISCRETOS */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 7,
          marginBottom: 17
        }}
      >
        <span
          style={{
            background: "#EDF5F6",
            color: "#416777",
            borderRadius: 7,
            padding: "5px 9px",
            fontSize: 11,
            fontWeight: 600
          }}
        >
          BodyParts3D: {item.id}
        </span>

        {(item.fma || info?.fma) && (
          <span
            style={{
              background: "#EDF5F6",
              color: "#416777",
              borderRadius: 7,
              padding: "5px 9px",
              fontSize: 11,
              fontWeight: 600
            }}
          >
            FMA: {item.fma || info.fma}
          </span>
        )}
      </div>

      {/* QUÉ ES */}

      <div
        style={{
          background: "#F0F7F8",
          borderLeft: "3px solid #17A88B",
          borderRadius: 10,
          padding: "13px 14px",
          marginBottom: 19
        }}
      >
        <strong
          style={{
            display: "block",
            color: "#123E52",
            fontSize: 14,
            marginBottom: 7
          }}
        >
          ¿Qué es?
        </strong>

        <p
          style={{
            color: "#405D6A",
            fontSize: 13,
            lineHeight: 1.65,
            margin: 0
          }}
        >
          {descripcion ||
            "Información anatómica en preparación."}
        </p>
      </div>

      {/* SECCIONES EDUCATIVAS */}

      <div>
        {sections.map((section, index) => (
          <QuickInfoSection
            key={section.title}
            title={section.title}
            icon={section.icon}
            content={section.content}
            isLast={index === sections.length - 1}
          />
        ))}
      </div>

      {/* AVISO EDUCATIVO */}

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 9,
          background: "#F3F8F9",
          borderRadius: 9,
          padding: 11,
          marginTop: 19,
          color: "#6B8792",
          fontSize: 11,
          lineHeight: 1.5
        }}
      >
        <ShieldCheck
          size={16}
          style={{
            flexShrink: 0
          }}
        />

        <span>
          Información educativa.
          No sustituye una evaluación médica profesional.
        </span>
      </div>
    </div>
  );
}

/* ==========================================================
   CÁLCULO DE DIMENSIONES PARA LA CÁMARA
========================================================== */

function calculateView(boundsList) {
  if (!boundsList.length) {
    return {
      center: new THREE.Vector3(0, 0, 0),
      radius: 1
    };
  }

  const box = new THREE.Box3();

  boundsList.forEach((bounds) => {
    if (
      !bounds ||
      !Array.isArray(bounds.center) ||
      !Array.isArray(bounds.size)
    ) {
      return;
    }

    const center = new THREE.Vector3(
      ...bounds.center
    );

    const size = new THREE.Vector3(
      ...bounds.size
    );

    const partBox =
      new THREE.Box3().setFromCenterAndSize(
        center,
        size
      );

    box.union(partBox);
  });

  if (box.isEmpty()) {
    return {
      center: new THREE.Vector3(0, 0, 0),
      radius: 1
    };
  }

  const center = box.getCenter(
    new THREE.Vector3()
  );

  const size = box.getSize(
    new THREE.Vector3()
  );

  return {
    center,
    radius: Math.max(
      size.length() / 2,
      0.03
    )
  };
}

/* ==========================================================
   CÁMARA ANATÓMICA ANIMADA
========================================================== */

function AnatomyCamera({
  bounds,
  selected,
  visibleItems,
  resetVersion,
  controlsRef
}) {
  const { camera, size } = useThree();

  const destination = useRef(null);
  const lastKey = useRef("");
  const initialized = useRef(false);

  const visibleIds = useMemo(
    () =>
      visibleItems.map(
        (item) => item.id
      ),
    [visibleItems]
  );

  const visibleKey = visibleIds.join("|");

  const view = useMemo(() => {
    if (
      selected &&
      bounds[selected]
    ) {
      return calculateView([
        bounds[selected]
      ]);
    }

    const visibleBounds = visibleIds
      .map((id) => bounds[id])
      .filter(Boolean);

    return calculateView(
      visibleBounds
    );
  }, [
    bounds,
    selected,
    visibleIds
  ]);

  useEffect(() => {
    const key = [
      selected || "all",
      resetVersion,
      visibleKey,
      Object.keys(bounds).length,
      size.width,
      size.height
    ].join("-");

    if (key === lastKey.current) {
      return;
    }

    lastKey.current = key;

    const verticalFov =
      THREE.MathUtils.degToRad(
        camera.fov || 42
      );

    const aspect =
      size.width /
      Math.max(size.height, 1);

    const horizontalFov =
      2 *
      Math.atan(
        Math.tan(verticalFov / 2) *
          aspect
      );

    const limitingFov =
      Math.min(
        verticalFov,
        horizontalFov
      );

    const distance =
      (view.radius /
        Math.sin(
          limitingFov / 2
        )) *
      (selected ? 1.7 : 1.35);

    destination.current = {
      target: view.center.clone(),

      position: view.center
        .clone()
        .add(
          new THREE.Vector3(
            distance * 0.12,
            distance * 0.08,
            distance
          )
        )
    };

    if (!initialized.current) {
      camera.position.copy(
        destination.current.position
      );

      if (controlsRef.current) {
        controlsRef.current.target.copy(
          destination.current.target
        );

        controlsRef.current.update();
      }

      initialized.current = true;
    }
  }, [
    camera,
    size.width,
    size.height,
    view,
    selected,
    resetVersion,
    visibleKey,
    bounds,
    controlsRef
  ]);

  useFrame((_, delta) => {
    if (
      !destination.current ||
      !controlsRef.current
    ) {
      return;
    }

    const speed =
      1 -
      Math.exp(
        -4.5 *
          Math.min(delta, 0.1)
      );

    camera.position.lerp(
      destination.current.position,
      speed
    );

    controlsRef.current.target.lerp(
      destination.current.target,
      speed
    );

    controlsRef.current.update();

    const positionFinished =
      camera.position.distanceTo(
        destination.current.position
      ) < 0.001;

    const targetFinished =
      controlsRef.current.target.distanceTo(
        destination.current.target
      ) < 0.001;

    if (
      positionFinished &&
      targetFinished
    ) {
      destination.current = null;
    }
  });

  return null;
}

/* ==========================================================
   ESCENA ANATÓMICA 3D
========================================================== */

function AnatomyScene({
  items,
  visibleLayers,
  selected,
  onSelect,
  playing,
  bounds,
  onBounds,
  resetVersion
}) {
  const controlsRef = useRef(null);

  const visibleItems = useMemo(
    () =>
      items.filter(
        (item) =>
          visibleLayers[item.capa]
      ),
    [items, visibleLayers]
  );

  return (
    <>
      <ambientLight
        intensity={1.65}
      />

      <hemisphereLight
        args={[
          "#ffffff",
          "#c5e5e8",
          1.1
        ]}
      />

      <directionalLight
        position={[4, 7, 6]}
        intensity={2.2}
        color="#ffffff"
      />

      <directionalLight
        position={[-4, 3, -5]}
        intensity={1}
        color="#b4f2ed"
      />

      <Suspense fallback={null}>
        <HumanBody3D
          items={items}
          visibleLayers={visibleLayers}
          selected={selected}
          onSelect={onSelect}
          onBounds={onBounds}
          playing={playing}
        />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        enablePan
        minDistance={0.001}
        maxDistance={1000}
        makeDefault
      />

      <AnatomyCamera
        bounds={bounds}
        selected={selected}
        visibleItems={visibleItems}
        resetVersion={resetVersion}
        controlsRef={controlsRef}
      />
    </>
  );
}

/* ==========================================================
   PÁGINA PRINCIPAL — ATLAS HUMANO 3D
========================================================== */

export default function HumanAtlasExplorer() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selected, setSelected] = useState(null);

  const [visibleLayers, setVisibleLayers] =
    useState(INITIAL_LAYERS);

  const [playing, setPlaying] = useState(true);

  const [resetVersion, setResetVersion] =
    useState(0);

  const [search, setSearch] = useState("");
  const [showInfo, setShowInfo] = useState(true);

  const [bounds, setBounds] = useState({});

  /* ========================================================
     CARGAR CATÁLOGO ANATÓMICO
  ======================================================== */

  useEffect(() => {
    const controller =
      new AbortController();

    async function loadCatalog() {
      try {
        setLoading(true);
        setError("");

        const base =
          process.env.PUBLIC_URL || "";

        const response = await fetch(
          `${base}/models/human/catalogo.json`,
          {
            signal: controller.signal,
            cache: "no-store"
          }
        );

        if (!response.ok) {
          throw new Error(
            `No se pudo cargar catalogo.json (HTTP ${response.status}).`
          );
        }

        const contentType =
          response.headers.get(
            "content-type"
          ) || "";

        if (
          !contentType.includes("json")
        ) {
          throw new Error(
            "El servidor devolvió HTML u otro contenido en lugar de JSON. Revisa public/models/human/catalogo.json."
          );
        }

        const data =
          await response.json();

        if (!Array.isArray(data)) {
          throw new Error(
            "catalogo.json debe contener una lista de estructuras."
          );
        }

        const validItems =
          data.filter(
            (item) =>
              item &&
              typeof item.id === "string" &&
              typeof item.url === "string" &&
              typeof item.capa === "string"
          );

        setItems(validItems);
      } catch (err) {
        if (
          err.name !== "AbortError"
        ) {
          setError(
            err.message ||
              "Error al cargar el catálogo."
          );
        }
      } finally {
        if (
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () =>
      controller.abort();
  }, []);

  /* ========================================================
     GUARDAR DIMENSIONES REALES DE LOS GLB
  ======================================================== */

  const handleBounds = useCallback(
    (id, value) => {
      setBounds((previous) => {
        const current =
          previous[id];

        if (
          current &&
          JSON.stringify(current) ===
            JSON.stringify(value)
        ) {
          return previous;
        }

        return {
          ...previous,
          [id]: value
        };
      });
    },
    []
  );

  /* ========================================================
     BUSCADOR ANATÓMICO
  ======================================================== */

  const filteredItems = useMemo(() => {
    const term =
      search.trim().toLowerCase();

    if (!term) {
      return items;
    }

    return items.filter((item) => {
      const info =
        ANATOMY_INFO[item.id];

      const values = [
        item.nombre,
        item.nombreOriginal,
        item.id,
        item.fma,
        item.capa,
        info?.nombre,
        info?.nombreCientifico,
        info?.nombreIngles,
        info?.sistema,
        info?.tipo,
        info?.region,
        info?.descripcion,
        ...(info?.terminosClave || [])
      ];

      return values
        .filter(Boolean)
        .some((value) =>
          String(value)
            .toLowerCase()
            .includes(term)
        );
    });
  }, [
    items,
    search
  ]);

  /* ========================================================
     ESTRUCTURA SELECCIONADA
  ======================================================== */

  const selectedItem = useMemo(
    () =>
      items.find(
        (item) =>
          item.id === selected
      ) || null,
    [
      items,
      selected
    ]
  );

  const selectedInfo =
    selected
      ? ANATOMY_INFO[selected] || null
      : null;

  /* ========================================================
     CAPAS DISPONIBLES
  ======================================================== */

  const availableLayers = useMemo(
    () =>
      new Set(
        items.map(
          (item) => item.capa
        )
      ),
    [items]
  );

  const visibleItems = useMemo(
    () =>
      items.filter(
        (item) =>
          visibleLayers[item.capa]
      ),
    [
      items,
      visibleLayers
    ]
  );

  /* ========================================================
     ACCIONES
  ======================================================== */

  function toggleLayer(layerId) {
    setVisibleLayers(
      (previous) => ({
        ...previous,
        [layerId]:
          !previous[layerId]
      })
    );
  }

  function selectStructure(item) {
    setSelected(item.id);

    setVisibleLayers(
      (previous) => ({
        ...previous,
        [item.capa]: true
      })
    );

    setShowInfo(true);
  }

  function resetView() {
    setSelected(null);

    setResetVersion(
      (value) => value + 1
    );
  }

  /* ========================================================
     INTERFAZ PRINCIPAL
  ======================================================== */

  return (
    <main className="human-atlas">

      {/* ====================================================
          ENCABEZADO
      ==================================================== */}

      <header className="human-atlas-header">
        <button
          type="button"
          className="human-atlas-back"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          <ArrowLeft size={18} />

          <span>
            Dashboard
          </span>
        </button>

        <div className="human-atlas-brand">
          <HeartPulse size={23} />

          <span>
            SyntaxIA
            <strong>
              {" "}Atlas Humano 3D
            </strong>
          </span>
        </div>

        <div className="human-atlas-phase">
          <span className="human-atlas-status-dot" />

          BodyParts3D · Anatomía real
        </div>
      </header>

      {/* ====================================================
          DISTRIBUCIÓN PRINCIPAL
      ==================================================== */}

      <div className="human-atlas-layout">

        {/* ==================================================
            VISOR 3D
        ================================================== */}

        <section className="human-atlas-viewport">

          <div className="human-atlas-intro">
            <span className="human-atlas-eyebrow">
              LABORATORIO DE ANATOMÍA
            </span>

            <h1>
              Explora el{" "}
              <span>
                cuerpo humano
              </span>
            </h1>

            <p>
              Explora estructuras anatómicas
              reales mediante una experiencia
              tridimensional interactiva y
              una enciclopedia médica.
            </p>
          </div>

          {/* ESTADO DEL CATÁLOGO */}

          <div className="atlas-model-notice">
            <Info size={16} />

            <span>
              {items.length} estructuras
              anatómicas registradas.
              Selecciona un órgano o hueso
              para estudiar sus características.
            </span>
          </div>

          {/* ERRORES */}

          {error && (
            <div
              className="atlas-model-notice error"
              role="alert"
            >
              <Info size={16} />

              <span>
                {error}
              </span>
            </div>
          )}

          {/* =================================================
              CANVAS — MODELOS ANATÓMICOS REALES
          ================================================= */}

          <div className="human-atlas-canvas">
            {!loading && !error && (
              <Canvas
                camera={{
                  position: [
                    0,
                    0.3,
                    3
                  ],
                  fov: 42,
                  near: 0.0001,
                  far: 10000
                }}
                gl={{
                  antialias: true,
                  alpha: true
                }}
                dpr={[
                  1,
                  1.75
                ]}
              >
                <AnatomyScene
                  items={items}
                  visibleLayers={
                    visibleLayers
                  }
                  selected={selected}
                  onSelect={setSelected}
                  playing={playing}
                  bounds={bounds}
                  onBounds={
                    handleBounds
                  }
                  resetVersion={
                    resetVersion
                  }
                />
              </Canvas>
            )}

            {loading && (
              <div className="atlas-loading-overlay">
                <Scan size={34} />

                <span>
                  Preparando el
                  Atlas Humano...
                </span>
              </div>
            )}

            {!loading && error && (
              <div className="atlas-loading-overlay">
                <Info size={34} />

                <span>
                  No se pudo iniciar
                  el visor anatómico.
                </span>
              </div>
            )}
          </div>

          {/* =================================================
              CONTROLES DE CAPAS
          ================================================= */}

          <div className="atlas-layer-controls">
            {LAYERS.map((layer) => {
              const Icon =
                layer.icon;

              const available =
                availableLayers.has(
                  layer.id
                );

              const enabled =
                visibleLayers[
                  layer.id
                ];

              return (
                <button
                  key={layer.id}
                  type="button"
                  disabled={
                    !available
                  }
                  className={
                    enabled &&
                    available
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    toggleLayer(
                      layer.id
                    )
                  }
                  title={
                    available
                      ? `Mostrar u ocultar ${layer.label}`
                      : "Próximamente"
                  }
                >
                  <Icon size={16} />

                  {layer.label}

                  {!available && (
                    <small>
                      Próximamente
                    </small>
                  )}
                </button>
              );
            })}
          </div>

          {/* =================================================
              HERRAMIENTAS
          ================================================= */}

          <div className="human-atlas-toolbar">
            <button
              type="button"
              onClick={() =>
                setPlaying(
                  (value) =>
                    !value
                )
              }
            >
              {playing ? (
                <Pause size={17} />
              ) : (
                <Play size={17} />
              )}

              {playing
                ? "Pausar animación"
                : "Reanudar animación"}
            </button>

            <button
              type="button"
              onClick={
                resetView
              }
            >
              <RotateCcw size={17} />

              Reiniciar vista
            </button>

            <button
              type="button"
              onClick={() =>
                setShowInfo(
                  (value) =>
                    !value
                )
              }
            >
              {showInfo ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}

              {showInfo
                ? "Ocultar información"
                : "Mostrar información"}
            </button>
          </div>

          {/* AVISO */}

          <div className="human-atlas-disclaimer">
            <ShieldCheck size={16} />

            <span>
              Recurso educativo de anatomía.
              No sustituye una evaluación médica.
            </span>
          </div>
        </section>

        {/* ==================================================
            PANEL LATERAL — ENCICLOPEDIA ANATÓMICA
        ================================================== */}

        {showInfo && (
          <aside className="human-atlas-panel">

            {/* ENCABEZADO */}

            <div className="human-atlas-panel-heading">
              <span className="human-atlas-eyebrow">
                ENCICLOPEDIA ANATÓMICA
              </span>

              <h2>
                <Layers3 size={22} />

                Estructuras
              </h2>

              <p>
                Selecciona una estructura
                para conocer su ubicación,
                función e importancia clínica.
              </p>
            </div>

            {/* BUSCADOR */}

            <div className="atlas-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Buscar órgano, hueso o término..."
                value={search}
                onChange={
                  (event) =>
                    setSearch(
                      event.target.value
                    )
                }
              />
            </div>

            {/* LISTADO DE ESTRUCTURAS */}

            <div className="atlas-structure-list">
              {filteredItems.map(
                (item) => {
                  const info =
                    ANATOMY_INFO[
                      item.id
                    ];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={
                        selected ===
                        item.id
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        selectStructure(
                          item
                        )
                      }
                    >
                      <span className="atlas-structure-name">
                        {info?.nombre ||
                          item.nombre ||
                          item.id}
                      </span>

                      <small>
                        {item.id}
                        {" · "}
                        {info?.sistema ||
                          item.capa}
                      </small>
                    </button>
                  );
                }
              )}

              {filteredItems.length === 0 && (
                <div className="human-atlas-empty">
                  No se encontraron
                  estructuras con ese término.
                </div>
              )}
            </div>

            {/* =================================================
                FICHA ANATÓMICA RESUMIDA
            ================================================= */}

            <AnimatePresence mode="wait">
              {selectedItem && (
                <motion.div
                  key={
                    selectedItem.id
                  }
                  initial={{
                    opacity: 0,
                    y: 12
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    y: -8
                  }}
                  transition={{
                    duration: 0.28
                  }}
                >
                  <AnatomyKnowledgePanel
                    item={
                      selectedItem
                    }
                    info={
                      selectedInfo
                    }
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* SIN SELECCIÓN */}

            {!selectedItem && (
              <div className="human-atlas-empty">
                <HeartPulse size={31} />

                <p>
                  Selecciona una estructura
                  anatómica para conocer
                  sus características más
                  importantes.
                </p>
              </div>
            )}

            {/* CONTADOR */}

            <div className="human-atlas-panel-footer">
              <Activity size={17} />

              <span>
                {items.length}
                {" "}estructuras en el catálogo
                {" · "}
                {visibleItems.length}
                {" "}visibles
              </span>
            </div>

          </aside>
        )}
      </div>
    </main>
  );
}