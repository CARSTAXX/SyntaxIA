
import React, { useMemo } from "react";
import { motion } from "motion/react";
import "../../styles/NasaSpaceBackground.css";

export default function NasaSpaceBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 90 }, (_, index) => ({
      id: index,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 5
    }));
  }, []);

  return (
    <div
      className="nasa-space-background"
      aria-hidden="true"
    >
      <div className="nasa-nebula nasa-nebula-blue" />
      <div className="nasa-nebula nasa-nebula-purple" />
      <div className="nasa-nebula nasa-nebula-cyan" />

      <div className="nasa-stars">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="nasa-star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.3, 0.7]
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="nasa-space-vignette" />
    </div>
  );
}
