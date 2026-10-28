import React, {
  useEffect,
  useMemo,
  useRef
} from "react";

import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

/* =====================================================
   SYNTAXIA — MODELOS ANATÓMICOS REALES
   BodyParts3D / GLB
===================================================== */

function AnatomyMesh({
  item,
  selected,
  onSelect,
  playing,
  onBounds
}) {
  const { scene } = useGLTF(item.url);

  const groupRef = useRef(null);

  // Cada estructura necesita sus propios materiales.
  // Nunca modificamos directamente los materiales
  // compartidos por el modelo original de useGLTF.
  const model = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((node) => {
      if (!node.isMesh) return;

      node.material = new THREE.MeshStandardMaterial({
        color: item.color || "#C2D9DC",
        roughness: 0.76,
        metalness: 0.02,
        side: THREE.DoubleSide
      });

      node.castShadow = false;
      node.receiveShadow = false;
    });

    return clone;
  }, [scene, item.color]);

  // Calcular los límites reales del modelo.
  useEffect(() => {
    model.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(model);

    if (!bounds.isEmpty()) {
      const center = bounds.getCenter(new THREE.Vector3());
      const size = bounds.getSize(new THREE.Vector3());

      onBounds?.(item.id, {
        center: center.toArray(),
        size: size.toArray()
      });
    }
  }, [model, item.id, onBounds]);

  // Resaltar el órgano o hueso seleccionado.
  useEffect(() => {
    const active = selected === item.id;

    model.traverse((node) => {
      if (!node.isMesh || !node.material) return;

      node.material.color.set(
        active
          ? "#17A88B"
          : item.color || "#C2D9DC"
      );

      node.material.emissive.set(
        active ? "#087F8C" : "#000000"
      );

      node.material.emissiveIntensity =
        active ? 0.17 : 0;
    });
  }, [model, selected, item.id, item.color]);

  // Animación visual de selección.
  // No representa una contracción fisiológica real.
  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const active = selected === item.id;

    const targetScale =
      playing && active
        ? 1 + Math.sin(clock.elapsedTime * 2.6) * 0.008
        : 1;

    groupRef.current.scale.setScalar(targetScale);
  });

  // Liberar únicamente los materiales que creamos.
  // La geometría pertenece a la caché de useGLTF.
  useEffect(() => {
    return () => {
      model.traverse((node) => {
        if (node.isMesh && node.material) {
          node.material.dispose();
        }
      });
    };
  }, [model]);

  return (
    <group
      ref={groupRef}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(item.id);
      }}
    >
      <primitive
        object={model}
        dispose={null}
      />
    </group>
  );
}

/* =====================================================
   COMPONENTE PRINCIPAL
===================================================== */

export default function HumanBody3D({
  items = [],
  visibleLayers = {},
  selected = null,
  onSelect,
  onBounds,
  playing = true
}) {
  const visibleItems = useMemo(
    () =>
      items.filter(
        (item) => visibleLayers[item.capa]
      ),
    [items, visibleLayers]
  );

  return (
    <group>
      {visibleItems.map((item) => (
        <AnatomyMesh
          key={item.id}
          item={item}
          selected={selected}
          onSelect={onSelect}
          onBounds={onBounds}
          playing={playing}
        />
      ))}
    </group>
  );
}