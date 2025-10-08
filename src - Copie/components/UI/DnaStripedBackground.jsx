"use client";
import React, { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * DnaStripedBackground.jsx
 * - Lignes blanches organisées en superposition avec espacement précis
 * - Épaisseur de ligne : 0.5mm à 1mm avec espacement d'une demi-ligne
 * - Effet "veines de terre" avec animation fluide
 */

function generateSinePath(width, baselineY, amplitude, wavelength, phase = 0, resolution = 200) {
  const dx = width / resolution;
  let d = `M 0 ${baselineY}`;
  for (let i = 1; i <= resolution; i++) {
    const x = i * dx;
    const theta = (2 * Math.PI * x) / wavelength + phase;
    const y = baselineY + Math.sin(theta) * amplitude;
    d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

// Configuration pour l'effet "veines de terre"
const CONFIG = {
  LAYERS: {
    THICK: { count: 25, strokeWidth: 1.0, opacity: 0.4 }, // Lignes épaisses principales
    MEDIUM: { count: 35, strokeWidth: 0.7, opacity: 0.3 }, // Lignes moyennes
    THIN: { count: 50, strokeWidth: 0.5, opacity: 0.2 }, // Lignes fines de texture
  },
  ANIMATION: {
    BASE_DURATION: 25,
    DURATION_VARIATION: 12,
    STAGGER_FACTOR: 0.15
  },
  VISUAL: {
    // Amplitude réduite pour un effet plus organique et terrestre
    AMPLITUDE_RANGE: { min: 4, max: 15 },
    WAVELENGTH_RANGE: { min: 80, max: 200 },
    // Espacement calculé pour avoir une demi-ligne entre chaque ligne
    LINE_SPACING: 2.5, // Facteur d'espacement (1 ligne + 0.5 espace = 1.5 × hauteur de ligne)
  }
};

export default function DnaStripedBackground({
  height = "100vh",
}) {
  const svgWidth = 2000;
  const svgHeight = 1000;

  const waveLayers = useMemo(() => {
    const layers = {
      thick: [],
      medium: [],
      thin: []
    };

    // Calcul de l'espacement basé sur l'épaisseur des lignes
    const totalLines = CONFIG.LAYERS.THICK.count + CONFIG.LAYERS.MEDIUM.count + CONFIG.LAYERS.THIN.count;
    const baseSpacing = svgHeight / (totalLines * CONFIG.VISUAL.LINE_SPACING);

    let currentY = baseSpacing;

    // Fonction pour ajouter une ligne avec espacement précis
    const addLine = (layer, count, strokeWidth, opacity, index) => {
      const baseline = currentY;
      
      // Variation organique des paramètres
      const amplitude = CONFIG.VISUAL.AMPLITUDE_RANGE.min + 
        (Math.sin(index * 0.7) + 1) * 0.5 * (CONFIG.VISUAL.AMPLITUDE_RANGE.max - CONFIG.VISUAL.AMPLITUDE_RANGE.min);
      
      const wavelength = CONFIG.VISUAL.WAVELENGTH_RANGE.min + 
        (Math.cos(index * 0.5) + 1) * 0.5 * (CONFIG.VISUAL.WAVELENGTH_RANGE.max - CONFIG.VISUAL.WAVELENGTH_RANGE.min);
      
      // Phases aléatoires mais cohérentes pour l'effet naturel
      const phase = (index * Math.PI * 1.7) % (Math.PI * 2);

      const lineConfig = {
        d: generateSinePath(svgWidth, baseline, amplitude, wavelength, phase, 250),
        baseline,
        amplitude,
        wavelength,
        phase,
        strokeWidth,
        opacity: opacity * (0.8 + Math.random() * 0.4), // Variation naturelle d'opacité
        duration: CONFIG.ANIMATION.BASE_DURATION + (Math.sin(index) * CONFIG.ANIMATION.DURATION_VARIATION),
        startOffset: (index * svgWidth * 0.7) % svgWidth,
        // Propriétés pour l'effet "veines de terre"
        roughness: 0.3 + Math.random() * 0.4, // Imperfections naturelles
        segmentLength: 15 + Math.random() * 10 // Longueur de segment variable
      };

      layer.push(lineConfig);
      
      // Incrément avec espacement d'une demi-ligne
      currentY += baseSpacing * CONFIG.VISUAL.LINE_SPACING;
    };

    // Génération des lignes épaisses
    for (let i = 0; i < CONFIG.LAYERS.THICK.count; i++) {
      addLine(layers.thick, CONFIG.LAYERS.THICK.count, CONFIG.LAYERS.THICK.strokeWidth, CONFIG.LAYERS.THICK.opacity, i);
    }

    // Génération des lignes moyennes
    for (let i = 0; i < CONFIG.LAYERS.MEDIUM.count; i++) {
      addLine(layers.medium, CONFIG.LAYERS.MEDIUM.count, CONFIG.LAYERS.MEDIUM.strokeWidth, CONFIG.LAYERS.MEDIUM.opacity, i + CONFIG.LAYERS.THICK.count);
    }

    // Génération des lignes fines
    for (let i = 0; i < CONFIG.LAYERS.THIN.count; i++) {
      addLine(layers.thin, CONFIG.LAYERS.THIN.count, CONFIG.LAYERS.THIN.strokeWidth, CONFIG.LAYERS.THIN.opacity, i + CONFIG.LAYERS.THICK.count + CONFIG.LAYERS.MEDIUM.count);
    }

    return layers;
  }, []);

  // Variant d'animation pour le défilement horizontal
  const horizontalScrollVariant = (duration, startX = 0) => ({
    animate: {
      x: [startX, startX - svgWidth],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          duration,
        },
      },
    },
  });

  // Effet de pulsation subtile pour les veines
  const pulseVariant = (baseOpacity, duration, delay = 0) => ({
    animate: {
      opacity: [baseOpacity * 0.7, baseOpacity, baseOpacity * 0.7],
      transition: {
        opacity: {
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          duration,
          delay,
        },
      },
    },
  });

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height }}
      aria-hidden
    >
      {/* Fond terreux */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900" />

      {/* Container SVG */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute h-full w-[120%] -left-[10%]"
          style={{ pointerEvents: "none" }}
        >
          <defs>
            {/* Filtres pour effet "veines de terre" */}
            <filter id="earthGlowThick">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="earthGlowMedium">
              <feGaussianBlur stdDeviation="1" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="earthGlowThin">
              <feGaussianBlur stdDeviation="0.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Gradients blancs avec variations de température */}
            <linearGradient id="whiteWarm" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="50%" stopColor="#f8fafc" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="whiteCool" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f1f5f9" stopOpacity="1" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#f1f5f9" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="whiteNeutral" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fafafa" stopOpacity="1" />
              <stop offset="100%" stopColor="#fafafa" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Rendu des lignes organisées */}
          
          {/* Lignes fines en arrière-plan */}
          {waveLayers.thin.map((wave, i) => (
            <motion.g
              key={`thin-${i}`}
              variants={horizontalScrollVariant(wave.duration * 1.3, wave.startOffset)}
              initial={false}
              animate="animate"
            >
              <motion.path
                d={wave.d}
                stroke="url(#whiteNeutral)"
                strokeWidth={wave.strokeWidth}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#earthGlowThin)"
                variants={pulseVariant(wave.opacity, 8 + i * 0.2, i * 0.1)}
                initial={false}
                animate="animate"
              />
            </motion.g>
          ))}

          {/* Lignes moyennes */}
          {waveLayers.medium.map((wave, i) => (
            <motion.g
              key={`medium-${i}`}
              variants={horizontalScrollVariant(wave.duration, wave.startOffset)}
              initial={false}
              animate="animate"
            >
              <motion.path
                d={wave.d}
                stroke="url(#whiteCool)"
                strokeWidth={wave.strokeWidth}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#earthGlowMedium)"
                variants={pulseVariant(wave.opacity, 6 + i * 0.15, i * 0.08)}
                initial={false}
                animate="animate"
              />
            </motion.g>
          ))}

          {/* Lignes épaisses au premier plan */}
          {waveLayers.thick.map((wave, i) => (
            <motion.g
              key={`thick-${i}`}
              variants={horizontalScrollVariant(wave.duration * 0.8, wave.startOffset)}
              initial={false}
              animate="animate"
            >
              <motion.path
                d={wave.d}
                stroke="url(#whiteWarm)"
                strokeWidth={wave.strokeWidth}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#earthGlowThick)"
                variants={pulseVariant(wave.opacity, 4 + i * 0.1, i * 0.05)}
                initial={false}
                animate="animate"
              />
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Overlay de texture terreuse */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(120, 113, 108, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(87, 83, 78, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(68, 64, 60, 0.06) 0%, transparent 50%),
            linear-gradient(90deg, 
              rgba(28, 25, 23, 0.8) 0%, 
              transparent 10%, 
              transparent 90%, 
              rgba(28, 25, 23, 0.8) 100%
            )
          `,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Contenu */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center px-6 max-w-4xl">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white/95 drop-shadow-2xl mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            Veines Terrestres
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-stone-200/90 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
          >
            Lignes blanches organisées en superposition, espacement d'une demi-ligne
          </motion.p>
        </div>
      </div>
    </div>
  );
}