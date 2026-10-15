
import React from "react";
import { motion, useReducedMotion } from "motion/react";

import "../../styles/NasaEarthHero.css";

const NasaEarthHero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="nasa-earth-scene"
      aria-label="Representación animada del planeta Tierra"
      role="img"
    >
      <motion.div
        className="nasa-earth-orbit"
        animate={
          reduceMotion
            ? {}
            : { rotate: 360 }
        }
        transition={{
          duration: 90,
          ease: "linear",
          repeat: Infinity
        }}
      />

      <motion.div
        className="nasa-earth-container"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <div className="nasa-earth-atmosphere" />

        <motion.div
          className="nasa-earth-globe"
          animate={
            reduceMotion
              ? {}
              : { backgroundPositionX: ["0%", "200%"] }
          }
          transition={{
            duration: 75,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <div className="nasa-earth-shadow" />
        <div className="nasa-earth-shine" />
      </motion.div>

      <motion.div
        className="nasa-earth-caption"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <span className="nasa-earth-caption-dot" />
        PLANETA TIERRA · SISTEMA SOLAR
      </motion.div>
    </div>
  );
};

export default NasaEarthHero;
