import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

const RainBackground = () => {
  const [raindrops, setRaindrops] = useState([]);
  const [ripples, setRipples] = useState([]);

  // Générer des gouttes de pluie
  const generateRaindrop = () => {
    const left = Math.random() * 100;
    const duration = 0.5 + Math.random() * 0.5;
    const delay = Math.random() * 2;
    
    return {
      id: Date.now() + Math.random(),
      left: `${left}%`,
      duration,
      delay,
    };
  };

  // Créer une ondulation quand une goutte touche le sol
  const createRipple = (x, y) => {
    const newRipple = {
      id: Date.now() + Math.random(),
      x: x,
      y: y,
      size: 0,
    };
    
    setRipples(prev => [...prev, newRipple]);
    
    // Animation de l'ondulation
    setTimeout(() => {
      setRipples(prev => prev.map(ripple => 
        ripple.id === newRipple.id 
          ? { ...ripple, size: 100 }
          : ripple
      ));
    }, 10);
    
    // Supprimer l'ondulation après l'animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 2000);
  };

  // Gérer le clic pour montrer l'effet
  const handleBackgroundClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    createRipple(x, y);
    
    // Optionnel: Afficher une alerte avec SweetAlert
    Swal.fire({
      title: 'Pluie Interactive!',
      text: 'Cliquez partout pour créer des ondulations!',
      icon: 'info',
      confirmButtonText: 'Compris',
      background: '#1e293b',
      color: 'white',
      confirmButtonColor: '#3b82f6',
    });
  };

  useEffect(() => {
    // Générer des gouttes de pluie initiales
    const initialDrops = Array.from({ length: 50 }, generateRaindrop);
    setRaindrops(initialDrops);

    // Ajouter de nouvelles gouttes régulièrement
    const rainInterval = setInterval(() => {
      setRaindrops(prev => {
        const newDrops = [...prev, generateRaindrop()];
        // Garder seulement les 100 dernières gouttes
        return newDrops.slice(-100);
      });
    }, 100);

    // Simuler des ondulations aléatoires
    const rippleInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const x = 20 + Math.random() * 60;
        const y = 80 + Math.random() * 15;
        createRipple(`${x}%`, `${y}%`);
      }
    }, 300);

    return () => {
      clearInterval(rainInterval);
      clearInterval(rippleInterval);
    };
  }, []);

  return (
    <div 
      className="relative w-full h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800 overflow-hidden cursor-pointer"
      onClick={handleBackgroundClick}
    >
      {/* Gouttes de pluie */}
      {raindrops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute w-0.5 h-4 bg-blue-300 rounded-full opacity-70"
          style={{
            left: drop.left,
            top: '-1rem',
          }}
          initial={{ y: -20 }}
          animate={{ y: '100vh' }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            repeat: Infinity,
            ease: "linear"
          }}
          onAnimationComplete={() => {
            // Créer une ondulation quand la goutte atteint le bas
            const x = parseFloat(drop.left);
            createRipple(`${x}%`, '95%');
          }}
        />
      ))}

      {/* Ondulations */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute border-2 border-blue-300 rounded-full"
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ 
            scale: 3, 
            opacity: 0,
          }}
          transition={{
            duration: 2,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Texte d'instruction */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-white text-center p-6 bg-black/30 rounded-lg backdrop-blur-sm"
        >
          <h1 className="text-4xl font-bold mb-4">Effet de Pluie Interactive</h1>
          <p className="text-xl mb-2">Regardez la pluie tomber...</p>
          <p className="text-lg">Cliquez n'importe où pour créer des ondulations!</p>
        </motion.div>
      </div>

      {/* Effet de surface de l'eau */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-blue-600/20 to-transparent" />
    </div>
  );
};

export default RainBackground;