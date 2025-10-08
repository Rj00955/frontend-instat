import React from "react";
import { motion } from "framer-motion";

// 🧬 DataStreamBackground.jsx
// Fond animé style transfert de données dans des circuits informatiques
export default function DataStreamBackground({
  lineCount = 15,
  speed = 1,
  color = "#ffffff",
  opacity = 0.1,
  className = "",
}) {
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const lineVariants = {
    initial: {
      x: "-100%",
      opacity: 0,
    },
    animate: {
      x: "100%",
      opacity: [0, opacity, 0],
      transition: {
        x: {
          duration: 4 / speed,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
        },
        opacity: {
          duration: 4 / speed,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
          times: [0, 0.1, 1],
        },
      },
    },
  };

  const nodeVariants = {
    animate: {
      scale: [0.8, 1.2, 0.8],
      opacity: [0.3, 0.8, 0.3],
      transition: {
        duration: 2 / speed,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      },
    },
  };

  // Génération des lignes avec positions aléatoires mais organisées
  const lines = Array.from({ length: lineCount }, (_, i) => ({
    id: i,
    top: `${(i / lineCount) * 100}%`,
    delay: Math.random() * 2,
    nodes: Array.from({ length: 8 + Math.floor(Math.random() * 6) }, (_, j) => ({
      id: j,
      position: Math.random() * 100,
    })),
  }));

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Fond de base avec dégradé style circuit */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(10, 20, 40, 0.8) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(15, 30, 60, 0.6) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(5, 15, 35, 0.7) 0%, transparent 50%),
            linear-gradient(135deg, #0a1429 0%, #1a2b4d 100%)
          `,
        }}
      />

      {/* Grille de circuit subtile */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <motion.div
        className="absolute inset-0"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {/* Lignes principales de données */}
        {lines.map((line) => (
          <motion.div
            key={line.id}
            className="absolute h-px w-full"
            style={{
              top: line.top,
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            }}
            variants={lineVariants}
            initial="initial"
            animate="animate"
          />

        ))}

        {/* Nœuds de données (points connecteurs) */}
        {lines.map((line) => (
          <div key={`nodes-${line.id}`} className="absolute w-full" style={{ top: line.top }}>
            {line.nodes.map((node) => (
              <motion.div
                key={`${line.id}-${node.id}`}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  left: `${node.position}%`,
                  backgroundColor: color,
                  boxShadow: `0 0 8px ${color}, 0 0 16px ${color}`,
                }}
                variants={nodeVariants}
                initial="animate"
                animate="animate"
                transition={{
                  delay: node.position * 0.02 + line.delay,
                }}
              />
            ))}
          </div>
        ))}

        {/* Effets de connexion entre les lignes */}
        {lines.slice(0, -1).map((line, index) => (
          <motion.div
            key={`connector-${line.id}`}
            className="absolute w-px"
            style={{
              left: `${30 + (index % 5) * 15}%`,
              top: line.top,
              height: `calc(${100 / lineCount}% - 2px)`,
              background: `linear-gradient(to bottom, transparent, ${color}40, transparent)`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3 / speed,
              repeat: Infinity,
              repeatType: "loop",
              delay: index * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Particules de données flottantes */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-0.5 h-0.5 rounded-full"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 6px ${color}`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "loop",
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Surbrillance centrale style flux de données */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-0 w-full h-32"
          style={{
            background: `linear-gradient(90deg, 
              transparent 0%, 
              ${color}15 20%, 
              ${color}25 50%, 
              ${color}15 80%, 
              transparent 100%
            )`,
            filter: "blur(20px)",
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4 / speed,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Effets de scintillement */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute w-1 h-4 rounded-full"
            style={{
              backgroundColor: color,
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 30}%`,
              filter: `blur(4px)`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scaleY: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 1.5 / speed,
              repeat: Infinity,
              repeatType: "loop",
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// 🎛️ Version avec contrôles pour l'intégration
export function ControlledDataStreamBackground({ 
  intensity = "medium",
  theme = "blue",
  children 
}) {
  const configs = {
    low: { lineCount: 8, speed: 0.8, opacity: 0.05 },
    medium: { lineCount: 15, speed: 1, opacity: 0.1 },
    high: { lineCount: 25, speed: 1.2, opacity: 0.15 },
  };

  const themes = {
    blue: "#00f3ff",
    green: "#00ff88",
    purple: "#b967ff",
    orange: "#ff6b35",
  };

  const config = configs[intensity] || configs.medium;
  const color = themes[theme] || themes.blue;

  return (
    <div className="relative w-full h-full min-h-screen">
      <DataStreamBackground
        lineCount={config.lineCount}
        speed={config.speed}
        color={color}
        opacity={config.opacity}
      />
      
      {/* Contenu par-dessus le fond */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}