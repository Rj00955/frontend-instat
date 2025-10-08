import React from "react";
import { motion } from "framer-motion";

export const DNAHelixLineO = ({ 
  className = "",
  color = "#3B82F6",
  thickness = 1,
  amplitude = 20,
  frequency = 0.02,
  speed = 2,
  opacity = 1
}) => {
  const points = [];
  const totalPoints = 200;
  
  // Génération des points pour la courbe de l'hélice
  for (let i = 0; i <= totalPoints; i++) {
    const x = (i / totalPoints) * 100; // Pourcentage de la largeur
    const y = Math.sin(i * frequency) * amplitude + 50; // Position Y avec oscillation
    points.push(`${x},${y}`);
  }

  const pathData = `M ${points.join(" L ")}`;

  return (
    <div className={`w-full h-[1px] relative ${className}`}>
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0"
      >
        <motion.path
          d={pathData}
          fill="transparent"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: 1, 
            opacity: opacity,
            pathOffset: [0, 1] 
          }}
          transition={{
            pathLength: { duration: 1, ease: "easeOut" },
            opacity: { duration: 0.5 },
            pathOffset: {
              repeat: Infinity,
              duration: speed,
              ease: "linear"
            }
          }}
        />
      </motion.svg>
    </div>
  );
};


export const DNAHelixLine = ({
  className = "",
  color = "#3B82F6",
  thickness = 1,
  amplitude = 15,
  waveLength = 50,
  speed = 2,
  opacity = 1
}) => {
  // Création du path SVG pour l'hélice
  const createHelixPath = () => {
    const points = [];
    const segments = 100;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = t * 100; // 0 à 100% de la largeur
      const y = 50 + Math.sin(t * Math.PI * 2 * (100 / waveLength)) * amplitude;
      points.push([x, y]);
    }
    
    return points;
  };

  const points = createHelixPath();
  const pathData = points.map((point, i) => 
    i === 0 ? `M ${point[0]},${point[1]}` : `L ${point[0]},${point[1]}`
  ).join(" ");

  return (
    <div className={`w-full h-[1px] relative ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0"
      >
        <motion.path
          d={pathData}
          fill="transparent"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            pathOffset: [0, -1] 
          }}
          transition={{
            pathLength: { duration: 1.5, ease: "easeOut" },
            pathOffset: {
              repeat: Infinity,
              duration: speed,
              ease: "linear"
            }
          }}
          style={{ opacity }}
        />
      </svg>
    </div>
  );
};


export const DNADoubleHelixLine = ({
  className = "",
  color = "#3B82F6",
  secondaryColor = "#EF4444",
  thickness = 1,
  amplitude = 12,
  waveLength = 40,
  speed = 2,
  gap = 8,
  opacity = 1
}) => {
  const createHelixPath = (phase = 0) => {
    const points = [];
    const segments = 100;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = t * 100;
      const y = 50 + Math.sin(t * Math.PI * 2 * (100 / waveLength) + phase) * amplitude;
      points.push([x, y]);
    }
    
    return points;
  };

  const createPathData = (points) => {
    return points.map((point, i) => 
      i === 0 ? `M ${point[0]},${point[1]}` : `L ${point[0]},${point[1]}`
    ).join(" ");
  };

  const helix1Points = createHelixPath(0);
  const helix2Points = createHelixPath(Math.PI); // Déphasage de 180°

  const pathData1 = createPathData(helix1Points);
  const pathData2 = createPathData(helix2Points);

  return (
    <div className={`w-full h-[${gap * 2 + thickness}px] relative ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0"
      >
        {/* Première hélice */}
        <motion.path
          d={pathData1}
          fill="transparent"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            pathOffset: [0, -1] 
          }}
          transition={{
            pathLength: { duration: 1.5, ease: "easeOut" },
            pathOffset: {
              repeat: Infinity,
              duration: speed,
              ease: "linear"
            }
          }}
          style={{ opacity }}
        />
        
        {/* Deuxième hélice */}
        <motion.path
          d={pathData2}
          fill="transparent"
          stroke={secondaryColor}
          strokeWidth={thickness}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            pathOffset: [0, -1] 
          }}
          transition={{
            pathLength: { duration: 1.5, ease: "easeOut" },
            pathOffset: {
              repeat: Infinity,
              duration: speed * 1.1, // Légère différence de vitesse
              ease: "linear"
            }
          }}
          style={{ opacity }}
        />
      </svg>
    </div>
  );
};
