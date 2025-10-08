import React from "react";
import { motion } from "framer-motion";

const WavyBackground = ({ 
  children, 
  className = "",
  lineColor = "#000000",
  opacity = 0.1,
  speed = 15,
  lineWidth = 1,
  spacing = 2
}) => {
  // Calcul de la hauteur totale basée sur l'espacement
  const patternHeight = lineWidth + spacing;
  
  return (
    <div className={`relative overflow-hidden w-full h-full ${className}`}>
      {/* Fond ondulé animé avec superposition pour un effet plus riche */}
      <div className="absolute inset-0">
        {/* Première couche de vagues */}
        <motion.div
          className="absolute inset-0"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: speed,
            ease: "linear",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-[200%] h-full"
            viewBox={`0 0 100 ${patternHeight * 4}`}
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="waveLines1"
                x="0"
                y="0"
                width="100"
                height={patternHeight}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 2 Q 25 0, 50 2 T 100 2"
                  fill="transparent"
                  stroke={lineColor}
                  strokeWidth={lineWidth}
                  strokeLinecap="round"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#waveLines1)" />
          </svg>
        </motion.div>

        {/* Deuxième couche de vagues (décalée pour plus de profondeur) */}
        <motion.div
          className="absolute inset-0"
          animate={{ x: ["-100%", "0%"] }}
          transition={{
            repeat: Infinity,
            duration: speed * 1.3,
            ease: "linear",
          }}
          style={{ opacity: opacity * 0.7 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-[200%] h-full"
            viewBox={`0 0 100 ${patternHeight * 4}`}
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="waveLines2"
                x="0"
                y="0"
                width="100"
                height={patternHeight}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 2 Q 25 4, 50 2 T 100 2"
                  fill="transparent"
                  stroke={lineColor}
                  strokeWidth={lineWidth}
                  strokeLinecap="round"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#waveLines2)" />
          </svg>
        </motion.div>

        {/* Troisième couche subtile */}
        <motion.div
          className="absolute inset-0"
          animate={{ x: ["0%", "-150%"] }}
          transition={{
            repeat: Infinity,
            duration: speed * 0.8,
            ease: "linear",
          }}
          style={{ opacity: opacity * 0.4 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-[300%] h-full"
            viewBox={`0 0 150 ${patternHeight * 4}`}
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="waveLines3"
                x="0"
                y="0"
                width="150"
                height={patternHeight}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 2 Q 37.5 1, 75 2 T 150 2"
                  fill="transparent"
                  stroke={lineColor}
                  strokeWidth={lineWidth}
                  strokeLinecap="round"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#waveLines3)" />
          </svg>
        </motion.div>
      </div>

      {/* Overlay de dégradé pour adoucir les bords */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(90deg, rgba(255,255,255,0.1) 0%, transparent 10%, transparent 90%, rgba(255,255,255,0.1) 100%),
            linear-gradient(0deg, rgba(255,255,255,0.05) 0%, transparent 20%, transparent 80%, rgba(255,255,255,0.05) 100%)
          `
        }}
      />

      {/* Contenu au-dessus */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};

export default WavyBackground;