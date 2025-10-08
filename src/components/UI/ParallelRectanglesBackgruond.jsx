import React from "react";
import { motion } from "framer-motion";

// 🟦 ParallelRectanglesBackground.jsx
// Fond animé avec des rectangles parallèles qui se déplacent et oscillent
export default function ParallelRectanglesBackground({
  rectCount = 12,
  speed = 1,
  color = "#00f3ff",
  opacity = 0.15,
  className = "",
  rectWidth = 6,
  spacing = 15,
  waveIntensity = 20,
  animationType = "slide" // 'slide', 'wave', 'pulse', 'mixed'
}) {
  // Génération des rectangles avec variations
  const rectangles = Array.from({ length: rectCount }, (_, i) => {
    const horizontalSpacing = 100 / rectCount;
    const width = rectWidth * (0.7 + Math.random() * 0.6);
    
    return {
      id: i,
      left: (i * horizontalSpacing) + (Math.random() * horizontalSpacing * 0.3),
      width,
      height: 80 + Math.random() * 40, // Hauteur variable
      speed: 0.5 + Math.random() * 1,
      delay: Math.random() * 4,
      waveSpeed: 2 + Math.random() * 3,
      opacity: opacity * (0.6 + Math.random() * 0.8),
      waveOffset: Math.random() * Math.PI * 2,
      colorVariation: Math.random() * 0.3 - 0.15,
    };
  });

  // Fonction pour générer une couleur avec variation
  const getVariatedColor = (baseColor, variation) => {
    if (baseColor.startsWith('#')) {
      // Conversion simple RGB pour la variation
      const hex = baseColor.replace('#', '');
      const r = parseInt(hex.substr(0, 2), 16);
      const g = parseInt(hex.substr(2, 2), 16);
      const b = parseInt(hex.substr(4, 2), 16);
      
      const newR = Math.min(255, Math.max(0, r + Math.round(variation * 255)));
      const newG = Math.min(255, Math.max(0, g + Math.round(variation * 255)));
      const newB = Math.min(255, Math.max(0, b + Math.round(variation * 255)));
      
      return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    }
    return baseColor;
  };

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Fond de base */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(10, 25, 47, 0.9) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(15, 30, 55, 0.8) 0%, transparent 50%),
            linear-gradient(135deg, #0a192f 0%, #1a2b4d 100%)
          `,
        }}
      />

      {/* Effet de grille subtile */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Conteneur principal pour les rectangles */}
      <div className="absolute inset-0">
        {/* Rectangles principaux */}
        {rectangles.map((rect) => (
          <motion.div
            key={rect.id}
            className="absolute rounded-sm"
            style={{
              left: `${rect.left}%`,
              width: `${rect.width}px`,
              height: `${rect.height}%`,
              backgroundColor: getVariatedColor(color, rect.colorVariation),
              opacity: rect.opacity,
              filter: `blur(0.5px) drop-shadow(0 0 2px ${color})`,
              top: '10%',
            }}
            animate={
              animationType === 'slide' ? {
                y: [-100, 100],
                opacity: [rect.opacity * 0.3, rect.opacity, rect.opacity * 0.3],
              } : animationType === 'wave' ? {
                y: [
                  Math.sin(0 + rect.waveOffset) * waveIntensity,
                  Math.sin(Math.PI + rect.waveOffset) * waveIntensity,
                  Math.sin(Math.PI * 2 + rect.waveOffset) * waveIntensity,
                ],
                x: [
                  Math.cos(0 + rect.waveOffset) * waveIntensity * 0.3,
                  Math.cos(Math.PI + rect.waveOffset) * waveIntensity * 0.3,
                ],
              } : animationType === 'pulse' ? {
                scaleY: [0.8, 1.2, 0.8],
                opacity: [rect.opacity * 0.5, rect.opacity, rect.opacity * 0.5],
              } : {
                // Mixed animation
                y: [
                  Math.sin(0 + rect.waveOffset) * waveIntensity * 0.5 - 50,
                  Math.sin(Math.PI + rect.waveOffset) * waveIntensity * 0.5 + 50,
                ],
                scaleY: [0.9, 1.1, 0.9],
                opacity: [rect.opacity * 0.6, rect.opacity, rect.opacity * 0.6],
              }
            }
            transition={{
              duration: (8 / rect.speed) / speed,
              repeat: Infinity,
              ease: animationType === 'slide' ? "linear" : "easeInOut",
              delay: rect.delay,
            }}
          />
        ))}

        {/* Deuxième couche de rectangles plus fins */}
        {rectangles.slice(0, Math.floor(rectCount * 0.7)).map((rect) => (
          <motion.div
            key={`thin-${rect.id}`}
            className="absolute rounded-sm"
            style={{
              left: `${rect.left + 2}%`,
              width: `${rect.width * 0.4}px`,
              height: `${rect.height * 1.2}%`,
              backgroundColor: getVariatedColor(color, rect.colorVariation * 0.5),
              opacity: rect.opacity * 0.6,
              filter: `blur(0.3px)`,
              top: '5%',
            }}
            animate={{
              y: [80, -80],
              scaleY: [1, 1.3, 1],
            }}
            transition={{
              duration: (12 / rect.speed) / speed,
              repeat: Infinity,
              ease: "easeInOut",
              delay: rect.delay * 1.5,
            }}
          />
        ))}

        {/* Rectangles horizontaux pour effet de liaison */}
        {Array.from({ length: Math.floor(rectCount / 3) }).map((_, i) => (
          <motion.div
            key={`connector-${i}`}
            className="absolute rounded-sm"
            style={{
              left: '0%',
              width: '100%',
              height: '1px',
              backgroundColor: color,
              opacity: opacity * 0.3,
              top: `${20 + i * 15}%`,
              filter: 'blur(0.5px)',
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleX: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: (6 + i * 2) / speed,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}

        {/* Effets de lumière qui suivent les rectangles */}
        {rectangles.map((rect) => (
          <motion.div
            key={`light-${rect.id}`}
            className="absolute rounded-full"
            style={{
              left: `${rect.left}%`,
              width: `${rect.width * 3}px`,
              height: '4px',
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              opacity: rect.opacity * 0.8,
              filter: `blur(4px)`,
              top: '50%',
            }}
            animate={{
              y: [-100, 100],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              y: {
                duration: (10 / rect.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: rect.delay * 0.8,
              },
              opacity: {
                duration: (5 / rect.speed) / speed,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}
      </div>

      {/* SVG pour effets supplémentaires */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Dégradés pour les effets de lumière */}
          <linearGradient id="rectGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity={opacity * 0.4} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>

          {/* Motif de rectangles statiques subtils */}
          <pattern 
            id="staticRects" 
            x="0" 
            y="0" 
            width="20" 
            height="100" 
            patternUnits="userSpaceOnUse"
          >
            <rect width="2" height="100" fill={color} opacity={opacity * 0.05}/>
          </pattern>
        </defs>

        {/* Rectangles statiques de fond */}
        <rect x="0" y="0" width="100" height="100" fill="url(#staticRects)" />

        {/* Lignes de connexion animées entre les rectangles */}
        {rectangles.slice(0, rectCount - 1).map((rect, i) => (
          <motion.line
            key={`line-${i}`}
            x1={rect.left}
            y1="50"
            x2={rectangles[i + 1].left}
            y2="50"
            stroke="url(#rectGlow)"
            strokeWidth="0.2"
            opacity={opacity * 0.3}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              strokeDasharray: ['2 2', '4 4', '2 2'],
            }}
            transition={{
              duration: (3 + i * 0.5) / speed,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}
      </svg>

      {/* Points lumineux qui suivent les chemins des rectangles */}
      {rectangles.map((rect, index) => (
        <motion.div
          key={`dot-${rect.id}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: color,
            left: `${rect.left}%`,
            filter: `blur(0.5px) drop-shadow(0 0 3px ${color})`,
            top: '10%',
          }}
          animate={{
            y: [0, 80],
            x: [
              Math.sin(0) * waveIntensity * 0.1,
              Math.sin(Math.PI) * waveIntensity * 0.1,
            ],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: (7 / rect.speed) / speed,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.1,
          }}
        />
      ))}

      {/* Surbrillance centrale */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${color}02 0%, transparent 60%)`,
        }}
        animate={{
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{
          duration: 6 / speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Couche de bruit subtile */}
      <div 
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

// 🎛️ Version avec contrôles avancés
export function AdvancedRectanglesBackground({ 
  theme = "blue",
  intensity = "medium",
  animationStyle = "slide",
  children 
}) {
  const themes = {
    blue: "#00f3ff",
    green: "#00ff88",
    purple: "#b967ff", 
    cyan: "#00ffcc",
    orange: "#ff6b35",
    pink: "#ff2a6d",
    gold: "#ffd700"
  };

  const intensities = {
    subtle: { rectCount: 8, speed: 0.6, opacity: 0.08, rectWidth: 4, spacing: 20 },
    medium: { rectCount: 12, speed: 1, opacity: 0.15, rectWidth: 6, spacing: 15 },
    bold: { rectCount: 16, speed: 1.3, opacity: 0.22, rectWidth: 8, spacing: 12 },
    intense: { rectCount: 20, speed: 1.6, opacity: 0.3, rectWidth: 10, spacing: 10 }
  };

  const config = intensities[intensity] || intensities.medium;

  return (
    <div className="relative w-full h-full min-h-screen">
      <ParallelRectanglesBackground
        rectCount={config.rectCount}
        speed={config.speed}
        color={themes[theme] || themes.blue}
        opacity={config.opacity}
        rectWidth={config.rectWidth}
        spacing={config.spacing}
        animationType={animationStyle}
        waveIntensity={intensity === 'subtle' ? 15 : intensity === 'intense' ? 30 : 20}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// 🎯 Composant simple avec props de base
export function SimpleRectanglesBackground({ 
  color = "#00f3ff", 
  speed = 1,
  children 
}) {
  return (
    <div className="relative w-full h-full min-h-screen">
      <ParallelRectanglesBackground
        color={color}
        speed={speed}
        rectCount={10}
        opacity={0.12}
        rectWidth={5}
        spacing={18}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}