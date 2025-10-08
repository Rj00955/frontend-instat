import React from "react";
import { motion } from "framer-motion";

// 🎨 StripedAnimatedBackground.jsx
// Fond animé avec des rayures qui se déplacent verticalement
export default function StripedAnimatedBackground({
  stripeCount = 12,
  speed = 1,
  color = "#00f3ff",
  opacity = 0.15,
  className = "",
  stripeWidth = 4,
  gap = 8,
  angle = -45
}) {
  // Génération des rayures avec variations subtiles
  const stripes = Array.from({ length: stripeCount }, (_, i) => {
    const width = stripeWidth * (0.8 + Math.random() * 0.4);
    const spacing = 100 / stripeCount;
    
    return {
      id: i,
      left: (i * spacing) + (Math.random() * spacing * 0.2),
      width,
      speed: 0.5 + Math.random() * 1,
      delay: Math.random() * 2,
      height: 120 + Math.random() * 40, // Longueur des rayures
      opacity: opacity * (0.7 + Math.random() * 0.6),
    };
  });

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

      {/* Conteneur principal pour les rayures */}
      <div className="absolute inset-0">
        {/* Rayures animées */}
        {stripes.map((stripe) => (
          <motion.div
            key={stripe.id}
            className="absolute rounded-sm"
            style={{
              left: `${stripe.left}%`,
              width: `${stripe.width}px`,
              height: `${stripe.height}%`,
              backgroundColor: color,
              opacity: stripe.opacity,
              filter: `blur(0.5px) drop-shadow(0 0 2px ${color})`,
              transform: `rotate(${angle}deg)`,
              transformOrigin: 'center center',
            }}
            animate={{
              y: [-150, 150],
              x: [0, Math.sin(stripe.id * 0.5) * 10], // Léger mouvement horizontal
            }}
            transition={{
              y: {
                duration: (8 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "linear",
              },
              x: {
                duration: (12 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}

        {/* Deuxième couche de rayures plus fines pour la profondeur */}
        {stripes.slice(0, Math.floor(stripeCount * 0.7)).map((stripe) => (
          <motion.div
            key={`thin-${stripe.id}`}
            className="absolute rounded-sm"
            style={{
              left: `${stripe.left + 5}%`,
              width: `${stripe.width * 0.4}px`,
              height: `${stripe.height * 0.8}%`,
              backgroundColor: color,
              opacity: stripe.opacity * 0.6,
              filter: `blur(0.3px)`,
              transform: `rotate(${angle}deg)`,
              transformOrigin: 'center center',
            }}
            animate={{
              y: [100, -100],
              x: [Math.cos(stripe.id * 0.3) * 5, 0],
            }}
            transition={{
              y: {
                duration: (10 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: stripe.delay,
              },
              x: {
                duration: (15 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}

        {/* Points lumineux qui suivent les rayures */}
        {stripes.map((stripe, index) => (
          <motion.div
            key={`glow-${stripe.id}`}
            className="absolute rounded-full"
            style={{
              left: `${stripe.left}%`,
              width: `${stripe.width * 2}px`,
              height: '3px',
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              opacity: stripe.opacity * 0.8,
              filter: `blur(3px)`,
              transform: `rotate(${angle}deg)`,
            }}
            animate={{
              y: [-100, 200],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              y: {
                duration: (6 / stripe.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: index * 0.1,
              },
              opacity: {
                duration: (4 / stripe.speed) / speed,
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
          <linearGradient id="stripeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity={opacity * 0.3} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>

          {/* Motif de rayures statiques subtiles */}
          <pattern 
            id="staticStripes" 
            x="0" 
            y="0" 
            width="10" 
            height="10" 
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${angle})`}
          >
            <rect width="1" height="10" fill={color} opacity={opacity * 0.1}/>
          </pattern>
        </defs>

        {/* Rayures statiques de fond */}
        <rect x="0" y="0" width="100" height="100" fill="url(#staticStripes)" />

        {/* Lignes de connexion animées */}
        {Array.from({ length: Math.floor(stripeCount / 2) }).map((_, i) => (
          <motion.line
            key={`connector-${i}`}
            x1="0"
            y1={i * 20}
            x2="100"
            y2={i * 20 + 10}
            stroke="url(#stripeGlow)"
            strokeWidth="0.3"
            opacity={opacity * 0.4}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              strokeDashoffset: [0, 20],
            }}
            transition={{
              duration: (4 + i) / speed,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </svg>

      {/* Effet de surbrillance centrale */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${color}03 0%, transparent 70%)`,
        }}
        animate={{
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 8 / speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Couche de bruit subtile */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

// 🎛️ Version avec contrôles avancés
export function AdvancedStripedBackground({ 
  theme = "blue",
  intensity = "medium",
  direction = "diagonal",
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
    subtle: { stripeCount: 8, speed: 0.6, opacity: 0.08, stripeWidth: 3, gap: 12 },
    medium: { stripeCount: 12, speed: 1, opacity: 0.15, stripeWidth: 4, gap: 8 },
    bold: { stripeCount: 16, speed: 1.3, opacity: 0.22, stripeWidth: 5, gap: 6 },
    intense: { stripeCount: 20, speed: 1.6, opacity: 0.3, stripeWidth: 6, gap: 4 }
  };

  const directions = {
    horizontal: 0,
    vertical: 90,
    diagonal: -45,
    diagonalReverse: 45
  };

  const config = intensities[intensity] || intensities.medium;
  const angle = directions[direction] || directions.diagonal;

  return (
    <div className="relative w-full h-full min-h-screen">
      <StripedAnimatedBackground
        stripeCount={config.stripeCount}
        speed={config.speed}
        color={themes[theme] || themes.blue}
        opacity={config.opacity}
        stripeWidth={config.stripeWidth}
        gap={config.gap}
        angle={angle}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// 🎯 Composant simple avec props de base
export function SimpleStripedBackground({ 
  color = "#00f3ff", 
  speed = 1,
  children 
}) {
  return (
    <div className="relative w-full h-full min-h-screen">
      <StripedAnimatedBackground
        color={color}
        speed={speed}
        stripeCount={10}
        opacity={0.12}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}