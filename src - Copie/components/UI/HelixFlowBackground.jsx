import React from "react";
import { motion } from "framer-motion";

// 🌀 HelixFlowBackground.jsx
// Fond animé avec des flux en demi-hélice/spirale circulant horizontalement
export default function HelixFlowBackground({
  helixCount = 8,
  speed = 1,
  color = "#00f3ff",
  opacity = 0.15,
  className = "",
  waveHeight = 80,
  thickness = 2
}) {
  // Génération des hélices avec positions et tailles variées
  const helices = Array.from({ length: helixCount }, (_, i) => {
    const height = waveHeight * (0.6 + Math.random() * 0.8);
    const verticalSpacing = 100 / helixCount;
    
    return {
      id: i,
      top: (i * verticalSpacing) + (Math.random() * verticalSpacing * 0.3),
      height,
      amplitude: 20 + Math.random() * 40,
      frequency: 0.5 + Math.random() * 1.5,
      speed: 0.8 + Math.random() * 0.8,
      delay: Math.random() * 4,
      thickness: thickness + Math.random() * 3,
      segments: 12 + Math.floor(Math.random() * 8),
    };
  });

  // Points pour créer une demi-hélice/spirale
  const createHelixPoints = (amplitude, segments, phase = 0) => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const progress = i / segments;
      const angle = progress * Math.PI + phase; // Demi-cercle seulement
      const x = progress * 100; // Avancement horizontal
      const y = Math.sin(angle) * amplitude; // Mouvement vertical sinusoïdal
      points.push(`${x},${y}`);
    }
    return points.join(" ");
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

      {/* Effet de profondeur avec grille */}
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

      {/* Conteneur SVG pour toutes les hélices */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Dégradé pour les lignes */}
          <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="20%" stopColor={color} stopOpacity={opacity} />
            <stop offset="80%" stopColor={color} stopOpacity={opacity} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>

          {/* Filtre de glow */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Motif de vague sinusoïdale */}
          <pattern 
            id="wavePattern" 
            x="0" 
            y="0" 
            width="100" 
            height="100" 
            patternUnits="userSpaceOnUse"
          >
            <motion.path
              d="M 0,50 Q 25,30 50,50 T 100,50"
              fill="none"
              stroke={color}
              strokeWidth="0.5"
              opacity="0.1"
              animate={{
                d: [
                  "M 0,50 Q 25,30 50,50 T 100,50",
                  "M 0,50 Q 25,70 50,50 T 100,50",
                  "M 0,50 Q 25,30 50,50 T 100,50"
                ]
              }}
              transition={{
                duration: 3 / speed,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </pattern>
        </defs>

        {/* Fond avec motif de vague subtile */}
        <rect x="0" y="0" width="100" height="100" fill="url(#wavePattern)" />

        {/* Hélices principales */}
        {helices.map((helix) => (
          <g key={helix.id} transform={`translate(0, ${helix.top})`}>
            {/* Ligne de demi-hélice */}
            <motion.polyline
              points={createHelixPoints(helix.amplitude, helix.segments)}
              fill="none"
              stroke="url(#helixGrad)"
              strokeWidth={helix.thickness}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={opacity}
              style={{
                filter: "url(#glow)",
              }}
              animate={{
                x: [-100, 100],
              }}
              transition={{
                x: {
                  duration: (15 / helix.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                },
              }}
            />

            {/* Deuxième phase pour effet de double hélice */}
            <motion.polyline
              points={createHelixPoints(helix.amplitude * 0.7, helix.segments, Math.PI * 0.5)}
              fill="none"
              stroke="url(#helixGrad)"
              strokeWidth={helix.thickness * 0.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={opacity * 0.7}
              style={{
                filter: "url(#glow)",
              }}
              animate={{
                x: [-120, 80],
              }}
              transition={{
                x: {
                  duration: (18 / helix.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                  delay: helix.delay * 0.5,
                },
              }}
            />
          </g>
        ))}

        {/* Points de connexion qui suivent les hélices */}
        {helices.slice(0, Math.floor(helixCount * 0.6)).map((helix, index) => (
          <motion.circle
            key={`node-${helix.id}`}
            cx="0"
            cy={helix.top}
            r="0.8"
            fill={color}
            opacity={opacity * 1.5}
            style={{
              filter: `drop-shadow(0 0 3px ${color})`,
            }}
            animate={{
              cx: [0, 100],
              cy: [
                helix.top + Math.sin(0) * helix.amplitude,
                helix.top + Math.sin(Math.PI) * helix.amplitude,
              ],
            }}
            transition={{
              duration: (12 / helix.speed) / speed,
              repeat: Infinity,
              ease: "linear",
              delay: index * 0.3,
            }}
          />
        ))}
      </svg>

      {/* Effets supplémentaires avec div pour plus de contrôle */}
      <div className="absolute inset-0">
        {/* Traînées lumineuses */}
        {helices.map((helix) => (
          <motion.div
            key={`glow-${helix.id}`}
            className="absolute h-0.5 rounded-full"
            style={{
              top: `${helix.top}%`,
              left: '0%',
              width: '30%',
              background: `linear-gradient(90deg, transparent, ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}, transparent)`,
              filter: `blur(8px)`,
            }}
            animate={{
              x: [-30, 130],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              x: {
                duration: (20 / helix.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: helix.delay,
              },
              opacity: {
                duration: 10 / speed,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}

        {/* Scintillements aléatoires le long des chemins */}
        {Array.from({ length: 20 }).map((_, i) => {
          const helix = helices[i % helixCount];
          return (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: color,
                top: `${helix.top}%`,
                left: '0%',
                filter: `blur(1px) drop-shadow(0 0 4px ${color})`,
              }}
              animate={{
                x: [0, 100],
                y: [
                  Math.sin(0) * helix.amplitude * 0.01,
                  Math.sin(Math.PI) * helix.amplitude * 0.01,
                ],
                opacity: [0, 0.8, 0],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: (8 + Math.random() * 8) / speed,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 10,
              }}
            />
          );
        })}
      </div>

      {/* Surbrillance centrale */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${color}05 0%, transparent 60%)`,
        }}
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 6 / speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

// 🎛️ Version avec contrôles avancés
export function AdvancedHelixBackground({ 
  theme = "blue",
  intensity = "medium",
  children 
}) {
  const themes = {
    blue: "#00f3ff",
    green: "#00ff88",
    purple: "#b967ff", 
    cyan: "#00ffcc",
    orange: "#ff6b35",
    pink: "#ff2a6d"
  };

  const intensities = {
    low: { helixCount: 5, speed: 0.7, opacity: 0.1, waveHeight: 60 },
    medium: { helixCount: 8, speed: 1, opacity: 0.15, waveHeight: 80 },
    high: { helixCount: 12, speed: 1.3, opacity: 0.2, waveHeight: 100 },
    extreme: { helixCount: 16, speed: 1.5, opacity: 0.25, waveHeight: 120 }
  };

  const config = intensities[intensity] || intensities.medium;

  return (
    <div className="relative w-full h-full min-h-screen">
      <HelixFlowBackground
        helixCount={config.helixCount}
        speed={config.speed}
        color={themes[theme] || themes.blue}
        opacity={config.opacity}
        waveHeight={config.waveHeight}
        thickness={intensity === 'low' ? 1.5 : 2}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}