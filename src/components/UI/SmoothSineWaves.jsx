import React from 'react';
import { motion } from 'framer-motion';

const SmoothSineWaves = () => {
  // Créer 20 vagues avec un espacement de 5px
  const waves = Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    color: `rgba(${59 + index * 5}, ${130 - index * 3}, ${246 - index * 8}, ${0.7 - index * 0.03})`,
    yOffset: 50 + index * 5, // Espacement de 5px entre chaque vague
    speed: 0.3 + (index * 0.05), // Vitesse légèrement différente pour chaque vague
  }));

  // Points de contrôle pour couvrir toute la largeur de l'écran
  const getWavePath = (yOffset) => {
    const amplitude = 30; // Amplitude des vagues
    const segments = 20; // Nombre de segments pour une vague fluide sur toute la largeur
    
    let path = `M0,${yOffset}`;
    
    // Créer des points tous les 100px avec des courbes sinusoïdales
    for (let i = 1; i <= segments; i++) {
      const x = i * 100;
      const y = yOffset + Math.sin(i * 0.5) * amplitude;
      path += ` L${x},${y}`;
    }
    
    return path;
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-slate-900">
      <svg 
        className="w-full h-full" 
        preserveAspectRatio="none"
        viewBox="0 0 2000 400" // Ajusté pour couvrir toute la largeur
      >
        {waves.map((wave) => (
          <motion.path
            key={wave.id}
            d={getWavePath(wave.yOffset)}
            fill="none"
            stroke={wave.color}
            strokeWidth="1.5"
            initial={{ pathOffset: 0 }}
            animate={{ pathOffset: -100 }} // Décalage pour l'animation
            transition={{
              duration: 10 / wave.speed,
              ease: "linear",
              repeat: Infinity,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default SmoothSineWaves;