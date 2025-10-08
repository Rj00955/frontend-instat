import React from "react";
import { motion } from "framer-motion";

// 🦠 NanoParticleBackground.jsx
// Fond animé style circulation de nano-particules/virus digitaux
export default function NanoParticleBackground({
  particleCount = 40,
  speed = 1,
  color = "#00ff88",
  opacity = 0.8,
  className = "",
  intensity = "medium"
}) {
  const intensityConfig = {
    low: { particleCount: 25, speed: 0.7, complexity: 1 },
    medium: { particleCount: 40, speed: 1, complexity: 2 },
    high: { particleCount: 60, speed: 1.3, complexity: 3 },
    extreme: { particleCount: 80, speed: 1.5, complexity: 4 }
  };

  const config = intensityConfig[intensity] || intensityConfig.medium;

  // Génération des particules avec différentes formes et comportements
  const particles = Array.from({ length: config.particleCount }, (_, i) => {
    const size = 2 + Math.random() * 6;
    const isVirus = Math.random() > 0.7;
    const isSpike = Math.random() > 0.5;
    
    return {
      id: i,
      size,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10,
      type: isVirus ? 'virus' : isSpike ? 'spike' : 'particle',
      rotation: Math.random() * 360,
      pathVariation: Math.floor(Math.random() * 4),
    };
  });

  // Chemins de mouvement organiques
  const getPathAnimation = (variation) => {
    const paths = [
      { x: [0, 30, -20, 40, 10, 0], y: [0, -25, 15, -10, 25, 0] }, // Mouvement circulaire
      { x: [0, 40, -30, 20, -40, 0], y: [0, 15, -20, 30, -15, 0] }, // Mouvement en 8
      { x: [0, 25, -35, 45, -25, 0], y: [0, -30, 20, -25, 35, 0] }, // Mouvement sinueux
      { x: [0, 50, -20, 30, -50, 0], y: [0, 10, -40, 25, -10, 0] }, // Mouvement large
    ];
    return paths[variation % paths.length];
  };

  // Variantes pour les différents types de particules
  const particleVariants = {
    particle: {
      animate: {
        scale: [1, 1.3, 1],
        opacity: [0.6, 1, 0.6],
        transition: {
          duration: 2 / speed,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    virus: {
      animate: {
        scale: [1, 1.5, 1],
        rotate: [0, 180, 360],
        opacity: [0.7, 1, 0.7],
        transition: {
          duration: 3 / speed,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    spike: {
      animate: {
        scale: [1, 1.8, 1],
        opacity: [0.4, 0.9, 0.4],
        transition: {
          duration: 1.5 / speed,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    }
  };

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Fond style microscope électronique */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(0, 20, 10, 0.9) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(0, 15, 5, 0.8) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(5, 25, 0, 0.7) 0%, transparent 50%),
            linear-gradient(135deg, #001005 0%, #002010 100%)
          `,
        }}
      />

      {/* Effet de grille microscopique */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />

      {/* Particules principales */}
      {particles.map((particle) => {
        const path = getPathAnimation(particle.pathVariation);
        
        return (
          <motion.div
            key={particle.id}
            className="absolute"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: color,
              borderRadius: particle.type === 'particle' ? '50%' : '0%',
              opacity: opacity,
              filter: `blur(${particle.size * 0.3}px) drop-shadow(0 0 ${particle.size * 0.5}px ${color})`,
            }}
            variants={particleVariants[particle.type]}
            initial="animate"
            animate="animate"
            transition={{
              delay: particle.delay / speed,
            }}
          >
            {/* Forme de virus avec spikes */}
            {particle.type === 'virus' && (
              <div className="absolute inset-0">
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-2 rounded-full"
                    style={{
                      backgroundColor: color,
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateX(${particle.size * 0.8}px)`,
                      transformOrigin: 'center',
                    }}
                    animate={{
                      scaleY: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 1.5 / speed,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            )}

            {/* Forme spike */}
            {particle.type === 'spike' && (
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle, ${color} 30%, transparent 70%)`,
                }}
                animate={{
                  borderRadius: ['30% 70% 70% 30% / 30% 30% 70% 70%', '70% 30% 30% 70% / 70% 70% 30% 30%'],
                }}
                transition={{
                  duration: 3 / speed,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
          </motion.div>
        );
      })}

      {/* Traînées de mouvement */}
      {particles.slice(0, Math.floor(config.particleCount * 0.3)).map((particle) => (
        <motion.div
          key={`trail-${particle.id}`}
          className="absolute rounded-full"
          style={{
            width: particle.size * 0.5,
            height: particle.size * 0.5,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: color,
            opacity: 0.3,
            filter: `blur(2px)`,
          }}
          animate={{
            x: [0, 50, -30, 20, 0],
            y: [0, -30, 40, -20, 0],
            opacity: [0, 0.4, 0],
            scale: [1, 0.5, 0],
          }}
          transition={{
            duration: particle.duration / speed,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear"
          }}
        />
      ))}

      {/* Connexions entre particules */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {particles.slice(0, Math.floor(config.particleCount * 0.2)).map((particle, index) => {
          if (index % 3 === 0 && particles[index + 2]) {
            return (
              <motion.line
                key={`connection-${particle.id}`}
                x1={`${particle.x}%`}
                y1={`${particle.y}%`}
                x2={`${particles[index + 2].x}%`}
                y2={`${particles[index + 2].y}%`}
                stroke="url(#connectionGrad)"
                strokeWidth="0.5"
                animate={{
                  opacity: [0, 0.4, 0],
                }}
                transition={{
                  duration: 2 / speed,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeInOut"
                }}
              />
            );
          }
          return null;
        })}
      </svg>

      {/* Effet de pulsation globale */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}05 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 8 / speed,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Scintillements aléatoires */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: color,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: `blur(1px) drop-shadow(0 0 4px ${color})`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 2, 0],
          }}
          transition={{
            duration: 1 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

// 🎛️ Version avec contrôles avancés
export function AdvancedNanoBackground({ 
  theme = "green",
  intensity = "medium",
  children 
}) {
  const themes = {
    green: "#00ff88",
    blue: "#00f3ff", 
    red: "#ff3366",
    purple: "#b967ff",
    toxic: "#39ff14",
    virus: "#ff6b35"
  };

  return (
    <div className="relative w-full h-full min-h-screen bg-black">
      <NanoParticleBackground
        color={themes[theme] || themes.green}
        intensity={intensity}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}