
import React, {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Canvas,
  useFrame,
  useLoader,
  useThree,
} from "@react-three/fiber";

import {
  Html,
  OrbitControls,
  Stars,
} from "@react-three/drei";

import * as THREE from "three";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowLeft,
  Orbit,
  Pause,
  Play,
  Rocket,
  Satellite,
  Sparkles,
  MousePointer2,
  ChevronDown,
  X,
  RotateCcw,
  Info,
} from "lucide-react";

import "../styles/SolarSystemExplorer.css";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   CONFIGURACIÓN
   ========================================================= */

const TEXTURE_PATH = "/textures/solar/";
const CAMERA_HOME = [0, 15, 23];

const QUALITY = {
  sphereSegments: 64,
  ringSegments: 192,
  stars: 3500,
  maxPixelRatio: 1.6,
};

/*
  SISTEMA ESTABLE DE TEXTURAS.

  No cambiar a cargadores individuales.
  No llamar texture.dispose() manualmente.
*/

const TEXTURE_FILES = {
  sun: "sun.jpg",
  mercury: "mercury.jpg",
  venus: "venus.jpg",
  earth: "earth.jpg",
  earth_clouds: "earth_clouds.jpg",
  moon: "moon.jpg",
  mars: "mars.jpg",
  jupiter: "jupiter.jpg",
  saturn: "saturn.jpg",
  uranus: "uranus.jpg",
  neptune: "neptune.jpg",
};

const TEXTURE_KEYS = [
  "sun",
  "mercury",
  "venus",
  "earth",
  "moon",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
];

const TEXTURE_URLS = TEXTURE_KEYS.map(
  (key) => `${TEXTURE_PATH}${TEXTURE_FILES[key]}`
);

/* =========================================================
   PLANETAS
   ========================================================= */

const PLANETS = [
  {
    name: "Mercurio",
    texture: "mercury",
    color: "#a5a09a",
    size: 0.17,
    orbit: 2.4,
    speed: 0.65,
    rotationSpeed: 0.08,
    angle: 0.6,
    tilt: 0.01,
    description:
      "Mercurio es el planeta más cercano al Sol. Su superficie rocosa está cubierta de cráteres.",
  },
  {
    name: "Venus",
    texture: "venus",
    color: "#e1b775",
    size: 0.26,
    orbit: 3.5,
    speed: 0.47,
    rotationSpeed: -0.035,
    angle: 2.1,
    tilt: 0.08,
    description:
      "Venus tiene una atmósfera extremadamente densa y es el planeta más caliente del Sistema Solar.",
  },
  {
    name: "Tierra",
    texture: "earth",
    color: "#3288d2",
    size: 0.3,
    orbit: 4.7,
    speed: 0.35,
    rotationSpeed: 0.22,
    angle: 3.6,
    tilt: 0.409,
    description:
      "La Tierra es nuestro hogar y el único planeta conocido donde existe vida.",
  },
  {
    name: "Marte",
    texture: "mars",
    color: "#bd6247",
    size: 0.23,
    orbit: 5.9,
    speed: 0.28,
    rotationSpeed: 0.2,
    angle: 4.6,
    tilt: 0.44,
    description:
      "Marte es conocido como el planeta rojo por el óxido de hierro presente en su superficie.",
  },
  {
    name: "Júpiter",
    texture: "jupiter",
    color: "#d8b08b",
    size: 0.69,
    orbit: 7.8,
    speed: 0.16,
    rotationSpeed: 0.42,
    angle: 1.8,
    tilt: 0.05,
    description:
      "Júpiter es el planeta más grande del Sistema Solar y posee una gigantesca tormenta llamada Gran Mancha Roja.",
  },
  {
    name: "Saturno",
    texture: "saturn",
    color: "#d9c49c",
    size: 0.57,
    orbit: 10,
    speed: 0.12,
    rotationSpeed: 0.35,
    angle: 3.1,
    tilt: 0.47,
    rings: true,
    description:
      "Saturno es famoso por sus impresionantes anillos formados principalmente por hielo y fragmentos de roca.",
  },
  {
    name: "Urano",
    texture: "uranus",
    color: "#87d1df",
    size: 0.41,
    orbit: 12,
    speed: 0.09,
    rotationSpeed: -0.18,
    angle: 4.4,
    tilt: 1.71,
    description:
      "Urano es un gigante helado con una inclinación axial extraordinaria.",
  },
  {
    name: "Neptuno",
    texture: "neptune",
    color: "#3b68d2",
    size: 0.39,
    orbit: 14,
    speed: 0.07,
    rotationSpeed: 0.23,
    angle: 5.7,
    tilt: 0.49,
    description:
      "Neptuno es el planeta más lejano del Sol y presenta vientos extremadamente intensos.",
  },
];

/* =========================================================
   INFORMACIÓN CIENTÍFICA
   ========================================================= */

const PLANET_DETAILS = {
  Sol: {
    type: "Estrella · Tipo G2V",
    diameter: "1.392.700 km",
    rotation: "Variable · ≈ 25 días en el ecuador",
    revolution: "Centro del Sistema Solar",
    temperature: "≈ 5.500 °C en la superficie",
    distance: "Centro del Sistema Solar",
    accent: "#ffad55",
    fact:
      "El Sol produce energía mediante la fusión de hidrógeno en helio. Su gravedad mantiene unido nuestro Sistema Solar.",
    description:
      "El Sol es la estrella central de nuestro Sistema Solar. Su energía ilumina los planetas y hace posible la vida en la Tierra.",
  },

  Mercurio: {
    type: "Planeta rocoso",
    diameter: "4.879 km",
    rotation: "58,6 días terrestres",
    revolution: "88 días terrestres",
    temperature: "≈ 167 °C de media",
    distance: "57,9 millones de km",
    accent: "#b5aaa0",
    fact:
      "Aunque es el planeta más cercano al Sol, Venus alcanza temperaturas más altas.",
  },

  Venus: {
    type: "Planeta rocoso",
    diameter: "12.104 km",
    rotation: "243 días terrestres",
    revolution: "225 días terrestres",
    temperature: "≈ 464 °C",
    distance: "108,2 millones de km",
    accent: "#e8ba78",
    fact:
      "En Venus, una rotación completa dura más que una vuelta alrededor del Sol.",
  },

  Tierra: {
    type: "Planeta rocoso",
    diameter: "12.742 km",
    rotation: "23 h 56 min",
    revolution: "365,25 días",
    temperature: "≈ 15 °C de media",
    distance: "149,6 millones de km",
    accent: "#61adff",
    fact:
      "La Tierra es el único planeta donde se ha confirmado la existencia de vida.",
  },

  Marte: {
    type: "Planeta rocoso",
    diameter: "6.779 km",
    rotation: "24 h 37 min",
    revolution: "687 días terrestres",
    temperature: "≈ −63 °C de media",
    distance: "227,9 millones de km",
    accent: "#f08b68",
    fact:
      "Marte alberga Olympus Mons, un gigantesco volcán de aproximadamente 22 km de altura.",
  },

  Júpiter: {
    type: "Gigante gaseoso",
    diameter: "139.820 km",
    rotation: "≈ 9 h 56 min",
    revolution: "11,86 años terrestres",
    temperature: "≈ −110 °C en las nubes",
    distance: "778,6 millones de km",
    accent: "#e8c49e",
    fact:
      "La Gran Mancha Roja es una enorme tormenta que ha sido observada durante siglos.",
  },

  Saturno: {
    type: "Gigante gaseoso",
    diameter: "116.460 km",
    rotation: "≈ 10,7 horas",
    revolution: "29,45 años terrestres",
    temperature: "≈ −140 °C en las nubes",
    distance: "1.433 millones de km",
    accent: "#e9d0a6",
    fact:
      "Los anillos de Saturno están compuestos principalmente por innumerables partículas de hielo.",
  },

  Urano: {
    type: "Gigante helado",
    diameter: "50.724 km",
    rotation: "≈ 17 h 14 min",
    revolution: "84 años terrestres",
    temperature: "≈ −195 °C",
    distance: "2.872 millones de km",
    accent: "#8be1ee",
    fact:
      "Su inclinación axial es tan extrema que parece girar acostado sobre su órbita.",
  },

  Neptuno: {
    type: "Gigante helado",
    diameter: "49.244 km",
    rotation: "≈ 16 h 6 min",
    revolution: "164,8 años terrestres",
    temperature: "≈ −200 °C",
    distance: "4.495 millones de km",
    accent: "#7194ff",
    fact:
      "Neptuno presenta algunos de los vientos más veloces registrados en el Sistema Solar.",
  },
};

/* =========================================================
   HISTORIAS ORIGINALES
   ========================================================= */

const STORIES = [
  {
    number: "01",
    category: "EL ORIGEN",
    title: "Todo comienza con el Sol",
    description:
      "En el centro de nuestro Sistema Solar se encuentra una estrella extraordinaria. Su gravedad mantiene a los planetas en órbita y su energía hace posible la vida en la Tierra.",
    detail:
      "El Sol concentra aproximadamente el 99,8 % de la masa del Sistema Solar.",
    icon: "☀️",
  },
  {
    number: "02",
    category: "MUNDOS ROCOSOS",
    title: "Los planetas interiores",
    description:
      "Mercurio, Venus, la Tierra y Marte forman la región interior del Sistema Solar. Son planetas rocosos con superficies y atmósferas muy diferentes.",
    detail:
      "La Tierra es el único planeta conocido con océanos de agua líquida estables en su superficie.",
    icon: "🌍",
  },
  {
    number: "03",
    category: "GIGANTES GASEOSOS",
    title: "Júpiter y Saturno",
    description:
      "Más allá de Marte encontramos dos gigantes fascinantes. Júpiter domina por su tamaño, mientras Saturno destaca por su espectacular sistema de anillos.",
    detail:
      "Los anillos de Saturno están formados por innumerables partículas de hielo y roca.",
    icon: "🪐",
  },
  {
    number: "04",
    category: "FRONTERA EXTERIOR",
    title: "Urano y Neptuno",
    description:
      "En las regiones exteriores se encuentran dos gigantes helados. Sus atmósferas, temperaturas y grandes distancias nos recuerdan la inmensidad del espacio.",
    detail:
      "Neptuno tarda aproximadamente 165 años terrestres en completar una órbita alrededor del Sol.",
    icon: "🌌",
  },
];

/* =========================================================
   TEXTURAS ESTABLES — NO MODIFICAR
   ========================================================= */

function useSolarTextures() {
  const loadedTextures = useLoader(
    THREE.TextureLoader,
    TEXTURE_URLS
  );

  const textures = useMemo(() => {
    const result = {};

    loadedTextures.forEach((texture, index) => {
      const key = TEXTURE_KEYS[index];

      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.anisotropy = 8;
      texture.needsUpdate = true;

      result[key] = texture;
    });

    return result;
  }, [loadedTextures]);

  useEffect(() => {
    console.log(
      "[SyntaxIA] Texturas listas:",
      Object.keys(textures)
    );
  }, [textures]);

  return textures;
}

function PlanetMaterial({ texture, color }) {
  return (
    <meshBasicMaterial
      map={texture || null}
      color={texture ? "#ffffff" : color}
      toneMapped={false}
    />
  );
}

/* =========================================================
   ÓRBITAS
   ========================================================= */

function OrbitLine({ radius }) {
  const geometry = useMemo(() => {
    const points = [];

    for (let i = 0; i <= 256; i++) {
      const angle = (i / 256) * Math.PI * 2;

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius
        )
      );
    }

    return new THREE.BufferGeometry().setFromPoints(
      points
    );
  }, [radius]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial
        color="#35648a"
        transparent
        opacity={0.3}
        depthWrite={false}
      />
    </line>
  );
}

/* =========================================================
   LUNA
   ========================================================= */

function Moon({ playing, texture }) {
  const orbitRef = useRef(null);
  const globeRef = useRef(null);

  useFrame((_, delta) => {
    if (!playing) return;

    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.6;
    }

    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group ref={orbitRef}>
      <mesh ref={globeRef} position={[0.56, 0, 0]}>
        <sphereGeometry args={[0.085, 40, 32]} />
        <PlanetMaterial
          texture={texture}
          color="#b7b7b7"
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   ATMÓSFERA TERRESTRE
   ========================================================= */

function EarthAtmosphere({ size }) {
  return (
    <group>
      <mesh scale={1.065}>
        <sphereGeometry args={[size, 64, 48]} />
        <meshBasicMaterial
          color="#2879e8"
          transparent
          opacity={0.055}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh scale={1.12}>
        <sphereGeometry args={[size, 48, 32]} />
        <meshBasicMaterial
          color="#1666dd"
          transparent
          opacity={0.018}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   ANILLOS DE SATURNO
   ========================================================= */

const SATURN_RING_BANDS = [
  { inner: 0.70, outer: 0.76, color: "#807367", opacity: 0.28 },
  { inner: 0.765, outer: 0.84, color: "#c3b095", opacity: 0.48 },
  { inner: 0.845, outer: 1.02, color: "#ddc8a5", opacity: 0.76 },
  { inner: 1.025, outer: 1.065, color: "#a08c76", opacity: 0.43 },
  { inner: 1.075, outer: 1.11, color: "#39322d", opacity: 0.12 },
  { inner: 1.115, outer: 1.25, color: "#c4ae8f", opacity: 0.69 },
  { inner: 1.255, outer: 1.34, color: "#aa947c", opacity: 0.44 },
  { inner: 1.345, outer: 1.4, color: "#81705e", opacity: 0.2 },
];

function SaturnRings() {
  return (
    <group>
      {SATURN_RING_BANDS.map((ring, index) => (
        <mesh
          key={index}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry
            args={[
              ring.inner,
              ring.outer,
              QUALITY.ringSegments,
            ]}
          />
          <meshBasicMaterial
            color={ring.color}
            side={THREE.DoubleSide}
            transparent
            opacity={ring.opacity}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* =========================================================
   PLANETA INTERACTIVO

   La referencia apunta al grupo orbital real.
   Esto permite seguir el planeta en movimiento.
   ========================================================= */

function Planet({
  planet,
  texture,
  moonTexture,
  playing,
  onSelect,
  objectRefs,
}) {
  const pivotRef = useRef(null);
  const globeRef = useRef(null);

  useFrame((_, delta) => {
    if (!playing) return;

    if (pivotRef.current) {
      pivotRef.current.rotation.y +=
        delta * planet.speed * 0.12;
    }

    if (globeRef.current) {
      globeRef.current.rotation.y +=
        delta * planet.rotationSpeed;
    }
  });

  return (
    <>
      <OrbitLine radius={planet.orbit} />

      <group
        ref={pivotRef}
        rotation={[0, planet.angle, 0]}
      >
        <group
          ref={(object) => {
            if (object) {
              objectRefs.current[planet.name] = object;
            } else {
              delete objectRefs.current[planet.name];
            }
          }}
          position={[planet.orbit, 0, 0]}
        >
          <group rotation={[0, 0, planet.tilt]}>
            <mesh
              ref={globeRef}
              onClick={(event) => {
                event.stopPropagation();
                onSelect(planet.name);
              }}
              onPointerOver={() => {
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "";
              }}
            >
              <sphereGeometry
                args={[
                  planet.size,
                  QUALITY.sphereSegments,
                  48,
                ]}
              />

              <PlanetMaterial
                texture={texture}
                color={planet.color}
              />
            </mesh>

            {planet.name === "Tierra" && (
              <>
                <EarthAtmosphere size={planet.size} />

                <Moon
                  playing={playing}
                  texture={moonTexture}
                />
              </>
            )}

            {planet.rings && <SaturnRings />}
          </group>

          <Html
            position={[0, planet.size + 0.3, 0]}
            center
            distanceFactor={13}
            style={{ pointerEvents: "none" }}
          >
            <span className="solar-planet-label">
              {planet.name}
            </span>
          </Html>
        </group>
      </group>
    </>
  );
}

/* =========================================================
   CORONA SOLAR CINEMATOGRÁFICA
   ========================================================= */

function SolarCorona({ playing }) {
  const coronaRef = useRef(null);

  useFrame((state) => {
    if (!coronaRef.current || !playing) return;

    const pulse =
      1 +
      Math.sin(state.clock.elapsedTime * 0.65) *
        0.018;

    coronaRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={coronaRef}>
      <mesh scale={1.12}>
        <sphereGeometry args={[1.35, 64, 48]} />
        <meshBasicMaterial
          color="#ffb347"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
          depthTest
          toneMapped={false}
        />
      </mesh>

      <mesh scale={1.24}>
        <sphereGeometry args={[1.35, 64, 48]} />
        <meshBasicMaterial
          color="#ff7a28"
          transparent
          opacity={0.035}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
          depthTest
          toneMapped={false}
        />
      </mesh>

      <mesh scale={1.4}>
        <sphereGeometry args={[1.35, 48, 32]} />
        <meshBasicMaterial
          color="#ff571c"
          transparent
          opacity={0.012}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
          depthTest
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   SOL INTERACTIVO
   ========================================================= */

function Sun({
  texture,
  playing,
  onSelect,
  objectRefs,
}) {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (playing && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group
      ref={(object) => {
        if (object) {
          objectRefs.current.Sol = object;
        } else {
          delete objectRefs.current.Sol;
        }
      }}
    >
      <mesh
        ref={meshRef}
        onClick={(event) => {
          event.stopPropagation();
          onSelect("Sol");
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        <sphereGeometry args={[1.35, 80, 56]} />

        <PlanetMaterial
          texture={texture}
          color="#ed9e3c"
        />
      </mesh>

      <SolarCorona playing={playing} />

      <pointLight
        color="#fff1d9"
        intensity={180}
        distance={80}
        decay={2}
      />
    </group>
  );
}

/* =========================================================
   SATÉLITE
   ========================================================= */

function SatelliteModel({ playing }) {
  const satelliteRef = useRef(null);

  useFrame((state, delta) => {
    if (!satelliteRef.current) return;

    if (playing) {
      satelliteRef.current.rotation.y += delta * 0.28;
    }

    satelliteRef.current.position.y =
      1.5 +
      Math.sin(state.clock.elapsedTime * 0.8) *
        0.2;
  });

  return (
    <group
      ref={satelliteRef}
      position={[6.5, 1.5, -2]}
    >
      <mesh>
        <boxGeometry args={[0.32, 0.25, 0.3]} />
        <meshStandardMaterial
          color="#d1dce7"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {[-0.58, 0.58].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.76, 0.035, 0.4]} />
          <meshStandardMaterial
            color="#1f67ba"
            metalness={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

/* =========================================================
   PARTÍCULAS
   ========================================================= */

function SpaceParticles({ playing }) {
  const particlesRef = useRef(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(1200 * 3);

    for (let i = 0; i < 1200; i++) {
      const index = i * 3;

      positions[index] =
        (Math.random() - 0.5) * 80;

      positions[index + 1] =
        (Math.random() - 0.5) * 45;

      positions[index + 2] =
        (Math.random() - 0.5) * 80;
    }

    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return result;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((_, delta) => {
    if (!playing || !particlesRef.current) return;

    particlesRef.current.rotation.y +=
      delta * 0.0008;
  });

  return (
    <points
      ref={particlesRef}
      geometry={geometry}
    >
      <pointsMaterial
        color="#9bcfff"
        size={0.035}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* =========================================================
   NUEVO: CÁMARA CINEMATOGRÁFICA

   - Transición suave al seleccionar.
   - Seguimiento de órbitas.
   - Regreso animado.
   - Respeta rotación manual.
   - Ctrl + rueda mantiene el zoom.
   - Scroll normal sigue moviendo la página.
   ========================================================= */

function CameraController({
  selected,
  resetCamera,
  objectRefs,
  reducedMotion,
}) {
  const { camera, gl } = useThree();

  const controlsRef = useRef(null);

  const focusedRef = useRef(null);
  const selectedRef = useRef(selected);

  const interactingRef = useRef(false);
  const transitioningRef = useRef(false);

  const homePositionRef = useRef(
    new THREE.Vector3(...CAMERA_HOME)
  );

  const desiredPositionRef = useRef(
    new THREE.Vector3(...CAMERA_HOME)
  );

  const desiredTargetRef = useRef(
    new THREE.Vector3(0, 0, 0)
  );

  const focusOffsetRef = useRef(
    new THREE.Vector3(0, 2, 4)
  );

  const previousPlanetPositionRef = useRef(
    new THREE.Vector3()
  );

  const currentPlanetPosition = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const movementDelta = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    initializedRef.current = true;

    camera.position.set(...CAMERA_HOME);

    const controls = controlsRef.current;

    if (controls) {
      controls.target.set(0, 0, 0);
      controls.update();
    }
  }, [camera]);

  /*
    Cuando cambia el planeta seleccionado,
    calculamos el encuadre deseado.
  */

  useEffect(() => {
    selectedRef.current = selected;

    const controls = controlsRef.current;

    if (!controls) return;

    if (selected === "Sistema Solar") {
      focusedRef.current = null;
      transitioningRef.current = true;

      desiredPositionRef.current.copy(
        homePositionRef.current
      );

      desiredTargetRef.current.set(0, 0, 0);

      return;
    }

    const object = objectRefs.current[selected];

    if (!object) return;

    object.updateWorldMatrix(true, false);

    object.getWorldPosition(
      currentPlanetPosition
    );

    const planet = PLANETS.find(
      (item) => item.name === selected
    );

    const radius =
      selected === "Sol"
        ? 1.35
        : planet?.size || 0.4;

    /*
      Distancias elegidas para mostrar
      los planetas sin atravesar su superficie.
    */

    let distance = Math.max(
      1.55,
      radius * 5.2
    );

    if (selected === "Sol") {
      distance = 5.4;
    }

    if (selected === "Saturno") {
      distance = 4.1;
    }

    if (selected === "Júpiter") {
      distance = 4.2;
    }

    const direction = camera.position
      .clone()
      .sub(currentPlanetPosition);

    if (direction.lengthSq() < 0.001) {
      direction.set(0, 0.4, 1);
    }

    direction.normalize();

    /*
      Mantenemos una ligera perspectiva
      superior para un encuadre espacial.
    */

    direction.y = Math.max(
      direction.y,
      0.22
    );

    direction.normalize();

    focusOffsetRef.current.copy(
      direction.multiplyScalar(distance)
    );

    previousPlanetPositionRef.current.copy(
      currentPlanetPosition
    );

    desiredTargetRef.current.copy(
      currentPlanetPosition
    );

    desiredPositionRef.current
      .copy(currentPlanetPosition)
      .add(focusOffsetRef.current);

    focusedRef.current = object;
    transitioningRef.current = true;
  }, [
    selected,
    camera,
    objectRefs,
    currentPlanetPosition,
  ]);

  /*
    Permite pulsar "Centrar" aunque
    ya estemos en la vista general.
  */

  useEffect(() => {
    if (selectedRef.current !== "Sistema Solar") {
      return;
    }

    focusedRef.current = null;
    transitioningRef.current = true;

    desiredPositionRef.current.set(
      ...CAMERA_HOME
    );

    desiredTargetRef.current.set(0, 0, 0);
  }, [resetCamera]);

  /*
    Animación de cámara.

    Mientras seguimos un planeta:
    - trasladamos la cámara con su órbita;
    - conservamos el ángulo elegido por el usuario;
    - interpolamos únicamente al entrar o regresar.
  */

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (!controls) return;

    const object = focusedRef.current;

    if (object) {
      object.updateWorldMatrix(true, false);

      object.getWorldPosition(
        currentPlanetPosition
      );

      movementDelta
        .copy(currentPlanetPosition)
        .sub(previousPlanetPositionRef.current);

      previousPlanetPositionRef.current.copy(
        currentPlanetPosition
      );

      if (!transitioningRef.current) {
        /*
          Seguimiento exacto del movimiento orbital,
          sin luchar contra OrbitControls.
        */

        camera.position.add(movementDelta);
        controls.target.add(movementDelta);

        if (!interactingRef.current) {
          controls.update();
        }

        focusOffsetRef.current
          .copy(camera.position)
          .sub(controls.target);

        return;
      }

      desiredTargetRef.current.copy(
        currentPlanetPosition
      );

      desiredPositionRef.current
        .copy(currentPlanetPosition)
        .add(focusOffsetRef.current);
    }

    if (
      !transitioningRef.current ||
      interactingRef.current
    ) {
      return;
    }

    const speed = reducedMotion ? 12 : 2.6;

    const factor =
      1 - Math.exp(-speed * Math.min(delta, 0.05));

    camera.position.lerp(
      desiredPositionRef.current,
      factor
    );

    controls.target.lerp(
      desiredTargetRef.current,
      factor
    );

    controls.update();

    const positionError =
      camera.position.distanceTo(
        desiredPositionRef.current
      );

    const targetError =
      controls.target.distanceTo(
        desiredTargetRef.current
      );

    if (
      positionError < 0.015 &&
      targetError < 0.015
    ) {
      camera.position.copy(
        desiredPositionRef.current
      );

      controls.target.copy(
        desiredTargetRef.current
      );

      controls.update();

      transitioningRef.current = false;

      if (object) {
        focusOffsetRef.current
          .copy(camera.position)
          .sub(controls.target);
      }
    }
  });

  /*
    Ctrl + rueda = zoom.

    El zoom modifica la distancia real y
    cancela el acercamiento automático
    para respetar la decisión del usuario.
  */

  useEffect(() => {
    const canvas = gl.domElement;

    const handleWheel = (event) => {
      if (!event.ctrlKey) return;

      event.preventDefault();

      const controls = controlsRef.current;

      if (!controls) return;

      const direction =
        event.deltaY > 0 ? 1.08 : 0.92;

      const offset = camera.position
        .clone()
        .sub(controls.target);

      const minDistance =
        selectedRef.current === "Sistema Solar"
          ? 2.5
          : 0.65;

      const nextDistance = THREE.MathUtils.clamp(
        offset.length() * direction,
        minDistance,
        55
      );

      offset.setLength(nextDistance);

      camera.position.copy(
        controls.target.clone().add(offset)
      );

      transitioningRef.current = false;

      if (focusedRef.current) {
        focusOffsetRef.current.copy(offset);
      }

      controls.update();
    };

    canvas.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    return () => {
      canvas.removeEventListener(
        "wheel",
        handleWheel
      );
    };
  }, [camera, gl]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      enableRotate
      enablePan
      enableZoom={false}
      rotateSpeed={0.6}
      panSpeed={0.7}
      minDistance={0.65}
      maxDistance={55}
      maxPolarAngle={Math.PI * 0.9}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        RIGHT: THREE.MOUSE.PAN,
      }}
      onStart={() => {
        interactingRef.current = true;
        transitioningRef.current = false;
      }}
      onEnd={() => {
        interactingRef.current = false;

        const controls = controlsRef.current;

        if (!controls) return;

        if (focusedRef.current) {
          focusOffsetRef.current
            .copy(camera.position)
            .sub(controls.target);
        }
      }}
    />
  );
}

/* =========================================================
   ESCENA CON TEXTURAS COMPARTIDAS
   ========================================================= */

function SolarSceneContent({
  playing,
  onSelect,
  objectRefs,
}) {
  const textures = useSolarTextures();

  return (
    <>
      <ambientLight intensity={0.45} />

      <Stars
        radius={90}
        depth={55}
        count={QUALITY.stars}
        factor={3}
        saturation={0}
        fade
        speed={playing ? 0.25 : 0}
      />

      <SpaceParticles playing={playing} />

      <Sun
        texture={textures.sun}
        playing={playing}
        onSelect={onSelect}
        objectRefs={objectRefs}
      />

      {PLANETS.map((planet) => (
        <Planet
          key={planet.name}
          planet={planet}
          texture={textures[planet.texture]}
          moonTexture={textures.moon}
          playing={playing}
          onSelect={onSelect}
          objectRefs={objectRefs}
        />
      ))}

      <SatelliteModel playing={playing} />
    </>
  );
}

function SolarScene({
  playing,
  selected,
  onSelect,
  resetCamera,
  objectRefs,
  reducedMotion,
}) {
  return (
    <>
      <color
        attach="background"
        args={["#020613"]}
      />

      <Suspense fallback={null}>
        <SolarSceneContent
          playing={playing}
          onSelect={onSelect}
          objectRefs={objectRefs}
        />
      </Suspense>

      <CameraController
        selected={selected}
        resetCamera={resetCamera}
        objectRefs={objectRefs}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

/* =========================================================
   NUEVO: PANEL DE INFORMACIÓN ANIMADO
   ========================================================= */

function PlanetInfoPanel({
  selected,
  onClose,
  reducedMotion,
}) {
  const details = PLANET_DETAILS[selected];

  const planet = PLANETS.find(
    (item) => item.name === selected
  );

  if (!details) return null;

  const description =
    details.description ||
    planet?.description ||
    "";

  const stats = [
    {
      label: "Diámetro",
      value: details.diameter,
    },
    {
      label: "Rotación",
      value: details.rotation,
    },
    {
      label: "Periodo orbital",
      value: details.revolution,
    },
    {
      label: "Temperatura",
      value: details.temperature,
    },
    {
      label: "Distancia media al Sol",
      value: details.distance,
    },
  ];

  const transition = {
    duration: reducedMotion ? 0 : 0.55,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <motion.aside
      className="solar-cinematic-panel"
      aria-label={`Información de ${selected}`}
      style={{
        "--planet-accent": details.accent,
      }}
      initial={{
        opacity: 0,
        x: reducedMotion ? 0 : 42,
        scale: reducedMotion ? 1 : 0.97,
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        x: reducedMotion ? 0 : 28,
        scale: reducedMotion ? 1 : 0.98,
      }}
      transition={transition}
    >
      <div className="solar-cinematic-panel-header">
        <span className="solar-cinematic-kicker">
          <Sparkles size={15} />
          MISIÓN DE EXPLORACIÓN
        </span>

        <button
          type="button"
          className="solar-cinematic-close"
          onClick={onClose}
          aria-label="Cerrar información y volver"
        >
          <X size={18} />
        </button>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: reducedMotion ? 0 : 18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.5,
          delay: reducedMotion ? 0 : 0.08,
        }}
      >
        <div className="solar-cinematic-overline">
          OBJETO CELESTE SELECCIONADO
        </div>

        <h2>{selected}</h2>

        <span className="solar-cinematic-type">
          <span className="solar-cinematic-dot" />
          {details.type}
        </span>
      </motion.div>

      <motion.p
        className="solar-cinematic-description"
        initial={{
          opacity: 0,
          y: reducedMotion ? 0 : 12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.5,
          delay: reducedMotion ? 0 : 0.16,
        }}
      >
        {description}
      </motion.p>

      <div className="solar-cinematic-section-label">
        <Info size={15} />
        DATOS DEL CUERPO CELESTE
      </div>

      <div className="solar-cinematic-stats">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="solar-cinematic-stat"
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.4,
              delay: reducedMotion
                ? 0
                : 0.2 + index * 0.07,
            }}
          >
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="solar-cinematic-fact"
        initial={{
          opacity: 0,
          y: reducedMotion ? 0 : 12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.5,
          delay: reducedMotion ? 0 : 0.55,
        }}
      >
        <Sparkles size={19} />

        <div>
          <strong>¿Sabías que...?</strong>
          <p>{details.fact}</p>
        </div>
      </motion.div>

      <motion.button
        type="button"
        className="solar-cinematic-return"
        onClick={onClose}
        whileHover={
          reducedMotion ? undefined : { y: -2 }
        }
        whileTap={{ scale: 0.98 }}
      >
        <ArrowLeft size={17} />
        Volver al Sistema Solar
      </motion.button>

      <p className="solar-cinematic-footnote">
        Datos aproximados con fines educativos.
      </p>
    </motion.aside>
  );
}

/* =========================================================
   PÁGINA PRINCIPAL
   ========================================================= */

export default function SolarSystemExplorer() {
  const navigate = useNavigate();

  const reducedMotion = useReducedMotion();

  const [playing, setPlaying] = useState(
    !reducedMotion
  );

  const [selected, setSelected] = useState(
    "Sistema Solar"
  );

  const [ready, setReady] = useState(false);

  const [resetCamera, setResetCamera] =
    useState(0);

  const pageRef = useRef(null);

  /*
    Referencias compartidas entre los objetos
    3D y la cámara.

    Guardamos los objetos, no las texturas.
  */

  const objectRefs = useRef({});

  const returnToSystem = () => {
    setSelected("Sistema Solar");

    setResetCamera((value) => value + 1);
  };

  const selectPlanet = (name) => {
    setSelected(name);
  };

  /* =====================================================
     ANIMACIONES GSAP ORIGINALES
     ===================================================== */

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        ".solar-intro",
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        ".solar-stage",
        {
          opacity: 0,
          y: 35,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        ".solar-story-heading",
        { y: 55 },
        {
          y: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".solar-story-heading",
            start: "top 90%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        }
      );

      const cards = gsap.utils.toArray(
        ".solar-story-card"
      );

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 55,
            scale: 0.97,
          },
          {
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );

        const icon = card.querySelector(
          ".solar-story-icon"
        );

        if (icon) {
          gsap.fromTo(
            icon,
            {
              rotate: -12,
              scale: 0.8,
            },
            {
              rotate: 0,
              scale: 1,
              duration: 0.8,
              ease: "back.out(1.7)",
              clearProps: "transform",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, pageRef);

    const refresh = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", refresh);

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.removeEventListener("resize", refresh);
      cancelAnimationFrame(frame);
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <main className="solar-page" ref={pageRef}>
      {/* =========================================
          ENCABEZADO
          ========================================= */}

      <header className="solar-topbar">
        <button
          type="button"
          onClick={() => navigate("/nasa")}
        >
          <ArrowLeft size={18} />
          Volver a NASA Explorer
        </button>

        <span>
          <Orbit size={19} />
          SYNTAXIA · SISTEMA SOLAR 3D
        </span>
      </header>

      {/* =========================================
          INTRODUCCIÓN
          ========================================= */}

      <section className="solar-intro">
        <span className="solar-kicker">
          <Rocket size={16} />
          EXPLORACIÓN INTERACTIVA
        </span>

        <h1>
          Viaja por el <em>Sistema Solar</em>
        </h1>

        <p>
          Descubre nuestro vecindario cósmico
          mediante una experiencia interactiva
          en tres dimensiones.
        </p>
      </section>

      {/* =========================================
          ESCENA 3D
          ========================================= */}

      <section className="solar-universe">
        <div className="solar-stage">
          {!ready && (
            <div className="solar-loading">
              <Orbit size={34} />
              Preparando el universo...
            </div>
          )}

          <Canvas
            camera={{
              position: CAMERA_HOME,
              fov: 49,
              near: 0.1,
              far: 250,
            }}
            dpr={[1, QUALITY.maxPixelRatio]}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: "high-performance",
            }}
            onCreated={() => {
              setReady(true);
            }}
          >
            <SolarScene
              playing={playing}
              selected={selected}
              onSelect={selectPlanet}
              resetCamera={resetCamera}
              objectRefs={objectRefs}
              reducedMotion={reducedMotion}
            />
          </Canvas>

          {/* =====================================
              NUEVO PANEL CINEMATOGRÁFICO
              ===================================== */}

          <AnimatePresence mode="wait">
            {selected !== "Sistema Solar" && (
              <PlanetInfoPanel
                key={selected}
                selected={selected}
                onClose={returnToSystem}
                reducedMotion={reducedMotion}
              />
            )}
          </AnimatePresence>

          {/* =====================================
              INDICACIONES
              ===================================== */}

          <div className="solar-stage-hint">
            <MousePointer2 size={15} />

            {selected === "Sistema Solar"
              ? "Haz clic en un planeta · Arrastra para explorar · Ctrl + rueda para zoom"
              : `Explorando ${selected} · Arrastra para rotar · Ctrl + rueda para zoom`}
          </div>

          {/* =====================================
              BARRA DE CONTROLES
              ===================================== */}

          <div className="solar-stage-toolbar">
            <span>
              Seleccionado:{" "}
              <strong>{selected}</strong>
            </span>

            <div className="solar-stage-actions">
              {selected !== "Sistema Solar" && (
                <button
                  type="button"
                  onClick={returnToSystem}
                  className="solar-toolbar-return"
                >
                  <ArrowLeft size={16} />
                  Vista general
                </button>
              )}

              <button
                type="button"
                onClick={returnToSystem}
              >
                {selected === "Sistema Solar" ? (
                  <Orbit size={16} />
                ) : (
                  <RotateCcw size={16} />
                )}

                Centrar
              </button>

              <button
                type="button"
                onClick={() =>
                  setPlaying((value) => !value)
                }
              >
                {playing ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} />
                )}

                {playing ? "Pausar" : "Reanudar"}
              </button>
            </div>
          </div>
        </div>

        <div className="solar-scroll-indicator">
          <span>Continúa la exploración</span>
          <ChevronDown size={24} />
        </div>
      </section>

      {/* =========================================
          HISTORIAS
          ========================================= */}

      <section className="solar-story">
        <div className="solar-story-heading">
          <span>
            <Satellite size={20} />
            MISIÓN DE EXPLORACIÓN
          </span>

          <h2>
            Un viaje por nuestro
            vecindario cósmico
          </h2>

          <p>
            Cada planeta cuenta una historia.
            Descubre los secretos del Sistema
            Solar mientras avanzas por nuestro
            recorrido espacial.
          </p>
        </div>

        <div className="solar-story-list">
          {STORIES.map((story) => (
            <article
              className="solar-story-card"
              key={story.number}
            >
              <div className="solar-story-card-top">
                <span className="solar-story-number">
                  {story.number}
                </span>

                <span className="solar-story-category">
                  {story.category}
                </span>
              </div>

              <div className="solar-story-icon">
                {story.icon}
              </div>

              <h3>{story.title}</h3>

              <p>{story.description}</p>

              <div className="solar-story-detail">
                <Sparkles size={17} />
                <span>{story.detail}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================
          DECORACIÓN
          ========================================= */}

      <div
        className="solar-spacecraft"
        aria-hidden="true"
      >
        <Rocket size={30} />
      </div>

      <p className="solar-disclaimer">
        Representación educativa estilizada.
        Los tamaños, distancias y velocidades
        orbitales no están a escala real.
      </p>

      <footer className="solar-footer">
        SyntaxIA · Exploración espacial interactiva
      </footer>
    </main>
  );
}
