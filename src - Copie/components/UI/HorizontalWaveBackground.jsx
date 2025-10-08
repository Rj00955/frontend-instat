import React from "react";
import { motion } from "framer-motion";

// 🌊 HorizontalWaveBackground.jsx
// Fond animé avec des lignes horizontales sinusoïdales qui circulent
export default function HorizontalWaveBackground({
  lineCount = 8,
  speed = 1,
  color = "#00f3ff",
  opacity = 0.15,
  className = "",
  waveHeight = 20,
  thickness = 2,
  amplitude = 30,
  frequency = 0.5
}) {
  // Génération des lignes avec variations
  const lines = Array.from({ length: lineCount }, (_, i) => {
    const verticalSpacing = 100 / lineCount;
    const lineAmplitude = amplitude * (0.7 + Math.random() * 0.6);
    const lineFrequency = frequency * (0.8 + Math.random() * 0.4);
    
    return {
      id: i,
      top: (i * verticalSpacing) + (Math.random() * verticalSpacing * 0.2),
      amplitude: lineAmplitude,
      frequency: lineFrequency,
      speed: 0.8 + Math.random() * 0.8,
      delay: Math.random() * 3,
      thickness: thickness + Math.random() * 2,
      segments: 40 + Math.floor(Math.random() * 20),
      opacity: opacity * (0.8 + Math.random() * 0.4),
    };
  });

  // Fonction pour créer des points de ligne sinusoïdale
  const createWavePoints = (amplitude, segments, phase = 0, width = 100) => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const x = (i / segments) * width;
      const y = Math.sin((i / segments) * Math.PI * 2 * frequency + phase) * amplitude;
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

      {/* Conteneur SVG pour les lignes sinusoïdales */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Dégradé pour les lignes */}
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="20%" stopColor={color} stopOpacity={opacity} />
            <stop offset="80%" stopColor={color} stopOpacity={opacity} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>

          {/* Dégradé vertical pour effet de fondu */}
          <linearGradient id="verticalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="20%" stopColor={color} stopOpacity={opacity * 0.8} />
            <stop offset="50%" stopColor={color} stopOpacity={opacity} />
            <stop offset="80%" stopColor={color} stopOpacity={opacity * 0.8} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>

          {/* Filtre de glow */}
          <filter id="waveGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Motif de vague pour le fond */}
          <pattern 
            id="wavePattern" 
            x="0" 
            y="0" 
            width="100" 
            height="20" 
            patternUnits="userSpaceOnUse"
          >
            <motion.path
              d="M 0,10 Q 25,5 50,10 T 100,10"
              fill="none"
              stroke={color}
              strokeWidth="0.3"
              opacity="0.05"
              animate={{
                d: [
                  "M 0,10 Q 25,5 50,10 T 100,10",
                  "M 0,10 Q 25,15 50,10 T 100,10",
                  "M 0,10 Q 25,5 50,10 T 100,10"
                ]
              }}
              transition={{
                duration: 4 / speed,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </pattern>
        </defs>

        {/* Fond avec motif de vagues subtiles */}
        <rect x="0" y="0" width="100" height="100" fill="url(#wavePattern)" />

        {/* Lignes sinusoïdales principales */}
        {lines.map((line) => (
          <g key={line.id} transform={`translate(0, ${line.top})`}>
            {/* Ligne sinusoïdale animée */}
            <motion.polyline
              points={createWavePoints(line.amplitude, line.segments, 0, 100)}
              fill="none"
              stroke="url(#waveGrad)"
              strokeWidth={line.thickness}
              strokeLinecap="round"
              opacity={line.opacity}
              style={{
                filter: "url(#waveGlow)",
              }}
              animate={{
                x: [-100, 100],
              }}
              transition={{
                x: {
                  duration: (20 / line.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                },
              }}
            />

            {/* Deuxième ligne en décalage pour effet de profondeur */}
            <motion.polyline
              points={createWavePoints(line.amplitude * 0.6, line.segments, Math.PI, 100)}
              fill="none"
              stroke="url(#verticalGrad)"
              strokeWidth={line.thickness * 0.6}
              strokeLinecap="round"
              opacity={line.opacity * 0.7}
              style={{
                filter: "url(#waveGlow)",
              }}
              animate={{
                x: [-80, 120],
              }}
              transition={{
                x: {
                  duration: (25 / line.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop",
                  delay: line.delay,
                },
              }}
            />
          </g>
        ))}

        {/* Points de connexion qui suivent les vagues */}
        {lines.slice(0, Math.floor(lineCount * 0.4)).map((line, index) => (
          <motion.circle
            key={`node-${line.id}`}
            cx="0"
            cy={line.top}
            r="0.6"
            fill={color}
            opacity={line.opacity * 1.2}
            style={{
              filter: `drop-shadow(0 0 2px ${color})`,
            }}
            animate={{
              cx: [0, 100],
              cy: [
                line.top + Math.sin(0) * line.amplitude,
                line.top + Math.sin(Math.PI * 2) * line.amplitude,
              ],
            }}
            transition={{
              duration: (15 / line.speed) / speed,
              repeat: Infinity,
              ease: "linear",
              delay: index * 0.2,
            }}
          />
        ))}

        {/* Lignes horizontales statiques subtiles */}
        {lines.map((line) => (
          <motion.line
            key={`static-${line.id}`}
            x1="0"
            y1={line.top}
            x2="100"
            y2={line.top}
            stroke={color}
            strokeWidth="0.1"
            opacity={0.03}
            strokeDasharray="2 2"
            animate={{
              opacity: [0.02, 0.05, 0.02],
            }}
            transition={{
              duration: 8 / speed,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Effets supplémentaires avec div pour plus de contrôle */}
      <div className="absolute inset-0">
        {/* Traînées lumineuses horizontales */}
        {lines.map((line) => (
          <motion.div
            key={`trail-${line.id}`}
            className="absolute h-0.5 rounded-full"
            style={{
              top: `${line.top}%`,
              left: '0%',
              width: '40%',
              background: `linear-gradient(90deg, transparent, ${color}${Math.round(line.opacity * 255).toString(16).padStart(2, '0')}, transparent)`,
              filter: `blur(6px)`,
            }}
            animate={{
              x: [-40, 140],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              x: {
                duration: (15 / line.speed) / speed,
                repeat: Infinity,
                ease: "linear",
                delay: line.delay * 0.7,
              },
              opacity: {
                duration: 8 / speed,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}

        {/* Vagues supplémentaires avec des divs */}
        {lines.slice(0, Math.floor(lineCount * 0.6)).map((line) => (
          <motion.div
            key={`div-wave-${line.id}`}
            className="absolute left-0 right-0"
            style={{
              top: `${line.top}%`,
              height: `${line.thickness}px`,
              background: `linear-gradient(90deg, 
                transparent 0%, 
                ${color}${Math.round(line.opacity * 255).toString(16).padStart(2, '0')} 20%, 
                ${color}${Math.round(line.opacity * 255).toString(16).padStart(2, '0')} 80%, 
                transparent 100%)`,
              filter: `blur(0.5px)`,
            }}
            animate={{
              y: [
                Math.sin(0) * line.amplitude * 0.1,
                Math.sin(Math.PI) * line.amplitude * 0.1,
                Math.sin(Math.PI * 2) * line.amplitude * 0.1,
              ],
              opacity: [line.opacity * 0.3, line.opacity * 0.7, line.opacity * 0.3],
            }}
            transition={{
              duration: (6 / line.frequency) / speed,
              repeat: Infinity,
              ease: "easeInOut",
              delay: line.delay,
            }}
          />
        ))}

        {/* Scintillements aléatoires le long des lignes */}
        {Array.from({ length: 15 }).map((_, i) => {
          const line = lines[i % lineCount];
          return (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: color,
                top: `${line.top}%`,
                left: '0%',
                filter: `blur(0.5px) drop-shadow(0 0 3px ${color})`,
              }}
              animate={{
                x: [0, 100],
                y: [
                  Math.sin(0) * line.amplitude * 0.1,
                  Math.sin(Math.PI * 2) * line.amplitude * 0.1,
                ],
                opacity: [0, 0.8, 0],
                scale: [0.3, 1, 0.3],
              }}
              transition={{
                duration: (10 + Math.random() * 10) / speed,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 8,
              }}
            />
          );
        })}
      </div>

      {/* Surbrillance centrale */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${color}03 0%, transparent 60%)`,
        }}
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 8 / speed,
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
export function AdvancedWaveBackground({ 
  theme = "blue",
  intensity = "medium",
  waveStyle = "smooth",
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
    calm: { lineCount: 6, speed: 0.7, opacity: 0.1, waveHeight: 15, amplitude: 20 },
    medium: { lineCount: 8, speed: 1, opacity: 0.15, waveHeight: 20, amplitude: 30 },
    energetic: { lineCount: 12, speed: 1.3, opacity: 0.2, waveHeight: 25, amplitude: 40 },
    intense: { lineCount: 16, speed: 1.6, opacity: 0.25, waveHeight: 30, amplitude: 50 }
  };

  const waveStyles = {
    smooth: { frequency: 0.5, thickness: 2 },
    choppy: { frequency: 1.2, thickness: 1.5 },
    gentle: { frequency: 0.3, thickness: 2.5 }
  };

  const config = intensities[intensity] || intensities.medium;
  const styleConfig = waveStyles[waveStyle] || waveStyles.smooth;

  return (
    <div className="relative w-full h-full min-h-screen">
      <HorizontalWaveBackground
        lineCount={config.lineCount}
        speed={config.speed}
        color={themes[theme] || themes.blue}
        opacity={config.opacity}
        waveHeight={config.waveHeight}
        amplitude={config.amplitude}
        thickness={styleConfig.thickness}
        frequency={styleConfig.frequency}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// 🎯 Composant simple avec props de base
export function SimpleWaveBackground({ 
  color = "#00f3ff", 
  speed = 1,
  children 
}) {
  return (
    <div className="relative w-full h-full min-h-screen">
      <HorizontalWaveBackground
        color={color}
        speed={speed}
        lineCount={8}
        opacity={0.12}
        waveHeight={18}
        amplitude={25}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}