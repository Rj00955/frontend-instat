import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

const DataFlowBackground = () => {
  const canvasRef = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [particles, setParticles] = useState([]);

  // Configuration
  const CONFIG = {
    NODE_COUNT: 25,
    MAX_CONNECTIONS: 3,
    PARTICLE_SPEED: 2,
    GLOW_INTENSITY: 0.8,
    colors: {
      primary: '#00ff88',
      secondary: '#0088ff',
      accent: '#ff0088',
      background: '#0a0a1a'
    }
  };

  // Initialiser les nœuds
  useEffect(() => {
    const initializeNodes = () => {
      const newNodes = [];
      for (let i = 0; i < CONFIG.NODE_COUNT; i++) {
        newNodes.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          radius: 2 + Math.random() * 3,
          connections: [],
          pulse: 0,
          color: Math.random() > 0.7 ? CONFIG.colors.secondary : CONFIG.colors.primary
        });
      }
      setNodes(newNodes);
    };

    initializeNodes();
  }, []);

  // Créer les connexions
  useEffect(() => {
    if (nodes.length === 0) return;

    const newConnections = [];
    nodes.forEach(node => {
      const availableNodes = nodes.filter(n => n.id !== node.id);
      const connectionCount = Math.floor(Math.random() * CONFIG.MAX_CONNECTIONS) + 1;
      
      for (let i = 0; i < connectionCount; i++) {
        if (availableNodes.length > 0) {
          const targetNode = availableNodes[Math.floor(Math.random() * availableNodes.length)];
          if (!newConnections.some(conn => 
            (conn.from === node.id && conn.to === targetNode.id) ||
            (conn.from === targetNode.id && conn.to === node.id)
          )) {
            newConnections.push({
              id: `${node.id}-${targetNode.id}`,
              from: node.id,
              to: targetNode.id,
              particles: [],
              active: Math.random() > 0.5
            });
          }
        }
      }
    });

    setConnections(newConnections);
  }, [nodes]);

  // Générer des particules de données
  useEffect(() => {
    const particleInterval = setInterval(() => {
      if (connections.length === 0) return;

      const activeConnections = connections.filter(conn => conn.active);
      if (activeConnections.length === 0) return;

      const randomConnection = activeConnections[
        Math.floor(Math.random() * activeConnections.length)
      ];
      
      const fromNode = nodes.find(n => n.id === randomConnection.from);
      const toNode = nodes.find(n => n.id === randomConnection.to);

      if (fromNode && toNode) {
        const newParticle = {
          id: Date.now() + Math.random(),
          connectionId: randomConnection.id,
          progress: 0,
          color: Math.random() > 0.8 ? CONFIG.colors.accent : CONFIG.colors.primary,
          size: 1 + Math.random() * 2
        };

        setParticles(prev => [...prev, newParticle]);
      }
    }, 100);

    return () => clearInterval(particleInterval);
  }, [connections, nodes]);

  // Animer les particules
  useEffect(() => {
    const animationFrame = requestAnimationFrame(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          progress: particle.progress + (CONFIG.PARTICLE_SPEED / 100)
        })).filter(particle => particle.progress <= 1)
      );
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [particles]);

  // Animation de pulsation des nœuds
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setNodes(prev => prev.map(node => ({
        ...node,
        pulse: Math.random() > 0.8 ? 1 : 0
      })));
    }, 2000);

    return () => clearInterval(pulseInterval);
  }, []);

  // Gérer les clics pour l'interactivité
  const handleBackgroundClick = () => {
    Swal.fire({
      title: 'Réseau de Données',
      html: `
        <div class="text-left">
          <p class="mb-2">🌐 <strong>${nodes.length}</strong> nœuds actifs</p>
          <p class="mb-2">🔗 <strong>${connections.length}</strong> connexions établies</p>
          <p class="mb-2">📡 <strong>${particles.length}</strong> paquets en transit</p>
        </div>
      `,
      icon: 'info',
      background: '#0a0a1a',
      color: '#00ff88',
      confirmButtonColor: '#0088ff',
      confirmButtonText: 'Analyser',
      customClass: {
        popup: 'border border-cyan-500 rounded-lg'
      }
    });
  };

  // Calculer la position d'une particule sur une connexion
  const getParticlePosition = (particle) => {
    const connection = connections.find(conn => conn.id === particle.connectionId);
    if (!connection) return { x: 0, y: 0 };

    const fromNode = nodes.find(n => n.id === connection.from);
    const toNode = nodes.find(n => n.id === connection.to);

    if (!fromNode || !toNode) return { x: 0, y: 0 };

    const x = fromNode.x + (toNode.x - fromNode.x) * particle.progress;
    const y = fromNode.y + (toNode.y - fromNode.y) * particle.progress;

    return { x, y };
  };

  return (
    <div 
      className="relative w-full h-screen bg-gray-900 overflow-hidden cursor-pointer"
      onClick={handleBackgroundClick}
      style={{ backgroundColor: CONFIG.colors.background }}
    >
      {/* Canvas pour les connexions */}
      <div className="absolute inset-0">
        {/* Lignes de connexion */}
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={CONFIG.colors.primary} />
              <stop offset="100%" stopColor={CONFIG.colors.secondary} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {connections.map(connection => {
            const fromNode = nodes.find(n => n.id === connection.from);
            const toNode = nodes.find(n => n.id === connection.to);
            
            if (!fromNode || !toNode) return null;

            return (
              <motion.line
                key={connection.id}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke={connection.active ? "url(#lineGradient)" : "#334155"}
                strokeWidth="1"
                opacity={connection.active ? 0.6 : 0.3}
                filter={connection.active ? "url(#glow)" : "none"}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            );
          })}
        </svg>

        {/* Nœuds */}
        {nodes.map(node => (
          <motion.div
            key={node.id}
            className="absolute rounded-full"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              backgroundColor: node.color,
              width: `${node.radius * 2}px`,
              height: `${node.radius * 2}px`,
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 20px ${node.color}`
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Particules de données */}
        {particles.map(particle => {
          const position = getParticlePosition(particle);
          
          return (
            <motion.div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                backgroundColor: particle.color,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                transform: 'translate(-50%, -50%)',
                boxShadow: `0 0 10px ${particle.color}`
              }}
            />
          );
        })}
      </div>

      {/* Overlay d'information */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center p-8 bg-black/40 rounded-2xl backdrop-blur-sm border border-cyan-500/30"
        >
          <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
            RÉSEAU DE DONNÉES
          </h1>
          <p className="text-xl text-cyan-200 mb-2">
            Simulation de flux de données en temps réel
          </p>
          <p className="text-lg text-green-200">
            Cliquez pour analyser le réseau
          </p>
          
          <div className="mt-6 flex justify-center space-x-6 text-sm">
            <div className="text-cyan-300">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-cyan-400 rounded-full mr-2"></div>
                Nœuds: {nodes.length}
              </div>
            </div>
            <div className="text-green-300">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                Connexions: {connections.length}
              </div>
            </div>
            <div className="text-pink-300">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-pink-400 rounded-full mr-2"></div>
                Données: {particles.length}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Effet de grille en arrière-plan */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-gradient-to-br from-cyan-500/10 via-transparent to-green-500/10" 
             style={{
               backgroundImage: `
                 linear-gradient(#00ff88 1px, transparent 1px),
                 linear-gradient(90deg, #00ff88 1px, transparent 1px)
               `,
               backgroundSize: '50px 50px'
             }} />
      </div>
    </div>
  );
};

export default DataFlowBackground;