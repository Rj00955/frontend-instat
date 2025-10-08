import React from "react";
import { motion } from "framer-motion";

// 🐛 StripedHelixBackground.jsx
// Fond animé avec des demi-hélices rayées comme un bug animé
export default function StripedHelixBackground({
  stripeCount = 16,
  speed = 1,
  color = "#00f3ff",
  opacity = 0.2,
  className = "",
  waveIntensity = 0.3
}) {
  // Configuration de l'épaisseur : ligne = 1x, espace = 2x
  const lineThickness = 2;
  const spaceThickness = lineThickness * 2; // 2x l'épaisseur de la ligne
  const totalThickness = lineThickness + spaceThickness;
  
  // Génération des rayures avec motif régulier
  const stripes = Array.from({ length: stripeCount }, (_, i) => {
    const position = (i * totalThickness);
    const waveAmplitude = 15 + Math.random() * 25;
    
    return {
      id: i,
      top: `${position}%`,
      thickness: lineThickness,
      waveAmplitude,
      waveFrequency: 0.8 + Math.random() * 1.2,
      speed: 1 + Math.random() * 0.5,
      delay: Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
    };
  });

  // Points pour créer la demi-hélice (sinusoïdale)
  const createHelixPath = (amplitude, frequency, phase = 0, segments = 20) => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const progress = i / segments;
      const x = progress * 120 - 10; // Déborde légèrement
      const angle = progress * Math.PI * frequency + phase;
      const y = Math.sin(angle) * amplitude;
      points.push(`${x},${y}`);
    }
    return points.join(" ");
  };

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Fond de base sombre */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(5, 15, 25, 0.95) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(8, 20, 35, 0.9) 0%, transparent 50%),
            linear-gradient(135deg, #050a15 0%, #0a1425 100%)
          `,
        }}
      />

      {/* Conteneur SVG pour les hélices précises */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Dégradé pour les lignes */}
          <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="15%" stopColor={color} stopOpacity={opacity} />
            <stop offset="85%" stopColor={color} stopOpacity={opacity} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>

          {/* Filtre de glow */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Motif de rayure pour l'arrière-plan */}
          <pattern 
            id="stripePattern" 
            x="0" 
            y="0" 
            width="100" 
            height={totalThickness}
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="100" height={lineThickness} fill={color} opacity="0.03" />
          </pattern>
        </defs>

        {/* Arrière-plan rayé statique */}
        <rect x="0" y="0" width="100" height="100" fill="url(#stripePattern)" />

        {/* Demi-hélices animées */}
        {stripes.map((stripe) => (
          <g key={stripe.id} transform={`translate(0, ${stripe.top})`}>
            {/* Ligne de demi-hélice principale */}
            <motion.polyline
              points={createHelixPath(
                stripe.waveAmplitude, 
                stripe.waveFrequency, 
                stripe.phase
              )}
              fill="none"
              stroke="url(#helixGrad)"
              strokeWidth={stripe.thickness}
              strokeLinecap="round"
              opacity={opacity}
              style={{
                filter: "url(#glow)",
              }}
              animate={{
                x: [-20, 0],
              }}
              transition={{
                x: {
                  duration: (12 / stripe.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                },
              }}
            />

            {/* Deuxième phase pour effet de double hélice */}
            <motion.polyline
              points={createHelixPath(
                stripe.waveAmplitude * 0.7, 
                stripe.waveFrequency * 1.2, 
                stripe.phase + Math.PI * 0.3
              )}
              fill="none"
              stroke="url(#helixGrad)"
              strokeWidth={stripe.thickness * 0.6}
              strokeLinecap="round"
              opacity={opacity * 0.7}
              style={{
                filter: "url(#glow)",
              }}
              animate={{
                x: [-25, -5],
              }}
              transition={{
                x: {
                  duration: (15 / stripe.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                  delay: stripe.delay * 0.3,
                },
              }}
            />

            {/* Points navigateurs sur les hélices */}
            <motion.circle
              cx="0"
              cy="0"
              r={stripe.thickness * 0.8}
              fill={color}
              opacity={opacity * 1.5}
              style={{
                filter: `drop-shadow(0 0 2px ${color})`,
              }}
              animate={{
                cx: [0, 100],
                cy: [
                  Math.sin(stripe.phase) * stripe.waveAmplitude,
                  Math.sin(stripe.phase + Math.PI * stripe.waveFrequency) * stripe.waveAmplitude,
                ],
              }}
              transition={{
                duration: (10 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: stripe.delay,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Effets supplémentaires avec div */}
      <div className="absolute inset-0">
        {/* Traînées lumineuses entre les rayures */}
        {stripes.map((stripe) => (
          <motion.div
            key={`glow-${stripe.id}`}
            className="absolute rounded-full"
            style={{
              top: `calc(${stripe.top} + ${lineThickness / 2}%)`,
              left: '0%',
              height: `${lineThickness * 0.5}%`,
              width: '40%',
              background: `linear-gradient(90deg, 
                transparent, 
                ${color}${Math.round((opacity * 0.8) * 255).toString(16).padStart(2, '0')}, 
                transparent
              )`,
              filter: `blur(3px)`,
              transform: 'translateY(-50%)',
            }}
            animate={{
              x: [-40, 140],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              x: {
                duration: (18 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: stripe.delay + 1,
              },
              opacity: {
                duration: (9 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}

        {/* Points blancs qui circulent sur les rayures */}
        {stripes.map((stripe, index) => (
          Array.from({ length: 3 }).map((_, dotIndex) => (
            <motion.div
              key={`dot-${stripe.id}-${dotIndex}`}
              className="absolute rounded-full bg-white"
              style={{
                width: `${lineThickness * 0.4}%`,
                height: `${lineThickness * 0.4}%`,
                top: `calc(${stripe.top} + ${lineThickness / 2}%)`,
                left: '0%',
                filter: `blur(0.3px) drop-shadow(0 0 2px white)`,
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                x: [0, 100],
                y: [
                  0,
                  Math.sin(dotIndex * 1.2 + stripe.phase) * stripe.waveAmplitude * 0.01,
                ],
                opacity: [0, 0.8, 0.6, 0],
              }}
              transition={{
                x: {
                  duration: (8 + dotIndex * 2) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  delay: stripe.delay + dotIndex * 0.7,
                },
                y: {
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />
          ))
        ))}

        {/* Effet de pulsation globale */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `repeating-linear-gradient(
              to bottom,
              transparent,
              transparent ${lineThickness}%,
              ${color}05 ${lineThickness}%,
              ${color}05 ${totalThickness}%
            )`,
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

      {/* Scintillements aléatoires */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-0.5 h-0.5 rounded-full bg-white"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(0.5px) drop-shadow(0 0 2px white)',
          }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 1.5 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// 🎛️ Version avec contrôles avancés
export function AdvancedStripedHelixBackground({ 
  theme = "blue",
  density = "medium",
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

  const densities = {
    sparse: { stripeCount: 12, speed: 0.8, opacity: 0.15 },
    medium: { stripeCount: 16, speed: 1, opacity: 0.2 },
    dense: { stripeCount: 20, speed: 1.2, opacity: 0.25 },
    intense: { stripeCount: 24, speed: 1.4, opacity: 0.3 }
  };

  const config = densities[density] || densities.medium;

  return (
    <div className="relative w-full h-full min-h-screen">
      <StripedHelixBackground
        stripeCount={config.stripeCount}
        speed={config.speed}
        color={themes[theme] || themes.blue}
        opacity={config.opacity}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}