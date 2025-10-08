import React from 'react';
import { motion } from 'framer-motion';

const AnimatedSineWaves = () => {
  // Configuration des vagues
  const waves = [
    { 
      id: 1, 
      color: 'rgba(59, 130, 246, 0.6)', 
      amplitude: 40, 
      frequency: 0.01, 
      speed: 2,
      points: 80 
    },
    { 
      id: 2, 
      color: 'rgba(139, 92, 246, 0.5)', 
      amplitude: 30, 
      frequency: 0.015, 
      speed: 3,
      points: 80 
    },
    { 
      id: 3, 
      color: 'rgba(236, 72, 153, 0.4)', 
      amplitude: 35, 
      frequency: 0.012, 
      speed: 1.5,
      points: 80 
    },
    { 
      id: 4, 
      color: 'rgba(16, 185, 129, 0.3)', 
      amplitude: 25, 
      frequency: 0.02, 
      speed: 2.5,
      points: 80 
    },
  ];

  // Fonction pour générer les points d'une vague sinusoïdale
  const generateWavePath = (wave, progress = 0) => {
    const points = [];
    const width = typeof window !== 'undefined' ? window.innerWidth : 1200;
    
    for (let i = 0; i <= wave.points; i++) {
      const x = (i / wave.points) * width;
      const y = wave.amplitude * Math.sin(x * wave.frequency + progress * wave.speed);
      points.push(`${x},${y}`);
    }
    
    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <svg
        className="w-full h-full"
        viewBox={`0 0 ${typeof window !== 'undefined' ? window.innerWidth : 1200} 200`}
        preserveAspectRatio="none"
      >
        {waves.map((wave) => (
          <motion.path
            key={wave.id}
            d={generateWavePath(wave)}
            fill="none"
            stroke={wave.color}
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              opacity: 1,
              d: generateWavePath(wave)
            }}
            transition={{
              pathLength: { duration: 2, ease: "easeInOut" },
              opacity: { duration: 1 },
              d: {
                duration: 20,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop"
              }
            }}
          />
        ))}
      </svg>
      
      {/* Version alternative avec plusieurs SVG pour plus de contrôle */}
      <div className="absolute inset-0">
        {waves.map((wave) => (
          <motion.svg
            key={`alt-${wave.id}`}
            className="absolute inset-0 w-full h-full"
            viewBox={`0 0 ${typeof window !== 'undefined' ? window.innerWidth : 1200} 200`}
            preserveAspectRatio="none"
          >
            <motion.path
              d={generateWavePath(wave)}
              fill="none"
              stroke={wave.color}
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: 1, 
                opacity: 0.7,
                d: generateWavePath(wave, Math.PI * 2)
              }}
              transition={{
                pathLength: { duration: 3, ease: "easeOut" },
                opacity: { duration: 2 },
                d: {
                  duration: 15 + wave.id * 2,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "loop"
                }
              }}
            />
          </motion.svg>
        ))}
      </div>
    </div>
  );
};

export default AnimatedSineWaves;