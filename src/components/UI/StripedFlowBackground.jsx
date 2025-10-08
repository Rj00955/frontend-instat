import React from "react";
import { motion } from "framer-motion";

// 🎯 StripedFlowBackground.jsx
// Fond animé avec multiples rayures en flux et points circulants
export default function StripedFlowBackground({
  stripeCount = 12,
  speed = 1,
  color = "#00f3ff",
  opacity = 0.15,
  className = "",
  dotCount = 30
}) {
  // Génération des rayures avec variations
  const stripes = Array.from({ length: stripeCount }, (_, i) => {
    const height = 2 + Math.random() * 4;
    const verticalSpacing = 100 / stripeCount;
    
    return {
      id: i,
      top: (i * verticalSpacing) + (Math.random() * verticalSpacing * 0.2),
      height,
      speed: 0.5 + Math.random() * 1,
      delay: Math.random() * 3,
      width: 30 + Math.random() * 40,
      pulseIntensity: 0.3 + Math.random() * 0.4,
    };
  });

  // Génération des points blancs
  const dots = Array.from({ length: dotCount }, (_, i) => {
    const stripeIndex = Math.floor(Math.random() * stripeCount);
    const stripe = stripes[stripeIndex];
    
    return {
      id: i,
      size: 1 + Math.random() * 2,
      speed: 2 + Math.random() * 3,
      delay: Math.random() * 5,
      stripeId: stripeIndex,
      startOffset: Math.random() * 100,
      pulse: Math.random() > 0.7,
    };
  });

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Fond de base */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(8, 20, 40, 0.95) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(12, 25, 45, 0.9) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(5, 15, 30, 0.8) 0%, transparent 70%),
            linear-gradient(135deg, #080f1f 0%, #121d38 100%)
          `,
        }}
      />

      {/* Grille subtile */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Rayures principales */}
      <div className="absolute inset-0">
        {stripes.map((stripe) => (
          <React.Fragment key={stripe.id}>
            {/* Rayure primaire */}
            <motion.div
              className="absolute rounded-full"
              style={{
                top: `${stripe.top}%`,
                left: '0%',
                height: stripe.height,
                width: `${stripe.width}%`,
                background: `linear-gradient(90deg, 
                  transparent, 
                  ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}, 
                  ${color}${Math.round((opacity * 1.3) * 255).toString(16).padStart(2, '0')},
                  ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')},
                  transparent
                )`,
                filter: `blur(${stripe.height * 0.3}px)`,
                opacity: opacity,
              }}
              animate={{
                x: [-stripe.width - 20, 100],
                opacity: [0, opacity * 1.5, opacity, 0],
              }}
              transition={{
                x: {
                  duration: (15 / stripe.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  delay: stripe.delay,
                },
                opacity: {
                  duration: (15 / stripe.speed) / speed,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />

            {/* Rayure secondaire (plus fine) */}
            <motion.div
              className="absolute rounded-full"
              style={{
                top: `${stripe.top + 0.5}%`,
                left: '0%',
                height: stripe.height * 0.6,
                width: `${stripe.width * 0.8}%`,
                background: `linear-gradient(90deg, 
                  transparent, 
                  ${color}${Math.round((opacity * 0.7) * 255).toString(16).padStart(2, '0')}, 
                  transparent
                )`,
                filter: `blur(${stripe.height * 0.2}px)`,
              }}
              animate={{
                x: [-stripe.width * 0.8 - 30, 120],
                opacity: [0, opacity * 0.8, 0],
              }}
              transition={{
                x: {
                  duration: (18 / stripe.speed) / speed,
                  repeat: Infinity,
                  ease: "linear",
                  delay: stripe.delay + 0.5,
                },
                opacity: {
                  duration: (18 / stripe.speed) / speed,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />

            {/* Effet de pulsation sur la position de la rayure */}
            <motion.div
              className="absolute rounded-full"
              style={{
                top: `${stripe.top}%`,
                left: '50%',
                height: stripe.height * 2,
                width: '80%',
                background: `radial-gradient(ellipse at center, 
                  ${color}${Math.round((opacity * 0.3) * 255).toString(16).padStart(2, '0')} 0%, 
                  transparent 70%
                )`,
                filter: 'blur(8px)',
                transform: 'translateX(-50%)',
              }}
              animate={{
                opacity: [0, stripe.pulseIntensity * opacity, 0],
                scaleX: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 / stripe.speed,
                repeat: Infinity,
                ease: "easeInOut",
                delay: stripe.delay,
              }}
            />
          </React.Fragment>
        ))}

        {/* Points blancs qui circulent sur les rayures */}
        {dots.map((dot) => {
          const stripe = stripes[dot.stripeId];
          return (
            <motion.div
              key={dot.id}
              className="absolute rounded-full bg-white"
              style={{
                width: dot.size,
                height: dot.size,
                top: `${stripe.top + (Math.random() * 2 - 1)}%`,
                left: '0%',
                filter: `blur(0.5px) drop-shadow(0 0 ${dot.size * 1.5}px white)`,
                opacity: 0.8,
              }}
              animate={{
                x: [-20, 120],
                y: [0, (Math.sin(dot.id * 0.5) * stripe.height * 0.8)],
                opacity: dot.pulse ? [0.4, 1, 0.4] : 0.8,
                scale: dot.pulse ? [0.8, 1.2, 0.8] : 1,
              }}
              transition={{
                x: {
                  duration: dot.speed / speed,
                  repeat: Infinity,
                  ease: "linear",
                  delay: dot.delay + (dot.startOffset * 0.01),
                },
                y: {
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: dot.pulse ? {
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                } : undefined,
                scale: dot.pulse ? {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                } : undefined,
              }}
            />
          );
        })}

        {/* Points supplémentaires aléatoires */}
        {Array.from({ length: Math.floor(dotCount * 0.4) }).map((_, i) => (
          <motion.div
            key={`random-dot-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: 0.5 + Math.random() * 1.5,
              height: 0.5 + Math.random() * 1.5,
              top: `${Math.random() * 100}%`,
              left: '0%',
              filter: `blur(0.3px) drop-shadow(0 0 3px white)`,
            }}
            animate={{
              x: [0, 100],
              y: [0, (Math.random() * 20 - 10)],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: (8 + Math.random() * 12) / speed,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 15,
            }}
          />
        ))}

        {/* Lignes de connexion entre points */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="50%" stopColor="white" stopOpacity="0.2" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {dots.slice(0, Math.floor(dotCount * 0.3)).map((dot, index) => {
            if (index % 4 === 0 && dots[index + 2]) {
              return (
                <motion.line
                  key={`connection-${dot.id}`}
                  x1="0"
                  y1={`${stripes[dot.stripeId].top}%`}
                  x2="100"
                  y2={`${stripes[dots[index + 2].stripeId].top}%`}
                  stroke="url(#connectionGrad)"
                  strokeWidth="0.3"
                  strokeDasharray="2 4"
                  animate={{
                    opacity: [0, 0.3, 0],
                    strokeDashoffset: [0, 10],
                  }}
                  transition={{
                    duration: 3 / speed,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "linear",
                  }}
                />
              );
            }
            return null;
          })}
        </svg>
      </div>

      {/* Effets de surbrillance globale */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(90deg, 
              transparent 0%, 
              ${color}08 20%, 
              ${color}12 50%, 
              ${color}08 80%, 
              transparent 100%
            )`,
          filter: 'blur(40px)',
        }}
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8 / speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Scintillements aléatoires */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-0.5 h-0.5 rounded-full bg-white"
          style={{
            left: `${10 + (i * 6)}%`,
            top: `${20 + (i % 3) * 25}%`,
            filter: 'blur(0.5px) drop-shadow(0 0 3px white)',
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// 🎛️ Version avec contrôles avancés
export function AdvancedStripedBackground({ 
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
    red: "#ff3366"
  };

  const intensities = {
    subtle: { stripeCount: 8, speed: 0.8, opacity: 0.1, dotCount: 20 },
    medium: { stripeCount: 12, speed: 1, opacity: 0.15, dotCount: 30 },
    vibrant: { stripeCount: 16, speed: 1.2, opacity: 0.2, dotCount: 40 },
    intense: { stripeCount: 20, speed: 1.4, opacity: 0.25, dotCount: 50 }
  };

  const config = intensities[intensity] || intensities.medium;

  return (
    <div className="relative w-full h-full min-h-screen">
      <StripedFlowBackground
        stripeCount={config.stripeCount}
        speed={config.speed}
        color={themes[theme] || themes.blue}
        opacity={config.opacity}
        dotCount={config.dotCount}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}