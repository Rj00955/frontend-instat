import React, { useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";

// 💧 WaterDropNeonPro.jsx
// Version améliorée : Animation ultra-réaliste de goutte d'eau avec ondes centrées
export default function WaterDropNeon({
  size = 300,
  color = "#00E5FF",
  repeat = true,
  speed = 1,
}) {
  const dropControls = useAnimation();
  const rippleControls = useAnimation();
  const splashControls = useAnimation();

  const dropSize = Math.max(10, size * 0.07);
  const maxRipple = size * 0.9;

  useEffect(() => {
    let mounted = true;

    async function loop() {
      while (mounted && repeat) {
        // Réinitialisation des ondes
        await rippleControls.start({
          r: 0,
          opacity: 0,
          strokeWidth: 0,
        });

        // Animation de la goutte (chute avec physique réaliste)
        await dropControls.start({
          y: [-size * 0.6, 0],
          scale: [0.8, 1.1, 1],
          rotateX: [15, 0],
          transition: { 
            duration: 0.8 / speed, 
            ease: [0.25, 0.46, 0.45, 0.94],
            scale: {
              duration: 0.8 / speed,
              times: [0, 0.7, 1],
              ease: "easeOut"
            }
          },
        });

        // Impact simultané : ondes + éclaboussures
        await Promise.all([
          // Ondes concentriques avec délais progressifs
          ...rippleRings.map((_, i) =>
            rippleControls.start((index) => ({
              r: [0, maxRipple * 0.4 * (1 + index * 0.3)],
              opacity: [0.9, 0.6, 0],
              strokeWidth: [6, 3, 0],
              transition: { 
                duration: 1.6 / speed, 
                delay: i * 0.1 / speed,
                ease: "circOut",
                opacity: {
                  duration: 1.2 / speed,
                  times: [0, 0.3, 1],
                  ease: "easeOut"
                }
              },
            }))
          ),
          
          // Éclaboussures principales
          splashControls.start({
            scale: [0, 1.2, 0],
            opacity: [0.8, 0.4, 0],
            transition: { 
              duration: 0.6 / speed,
              ease: "easeOut"
            },
          })
        ]);

        // Pause naturelle avant la prochaine goutte
        await new Promise((r) => setTimeout(r, Math.round(1200 / speed)));
      }
    }

    loop();
    return () => {
      mounted = false;
    };
  }, [dropControls, rippleControls, splashControls, repeat, speed, size, maxRipple]);

  const rippleRings = Array.from({ length: 4 }).map((_, i) => i);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size, perspective: size * 3 }}
    >
      {/* Surface d'eau améliorée */}
      <div
        className="relative w-full h-full rounded-full overflow-hidden"
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 40%,
              rgba(255,255,255,0.12) 0%,
              rgba(255,255,255,0.05) 25%,
              rgba(0,0,0,0.1) 60%,
              rgba(0,0,0,0.3) 100%
            )
          `,
          boxShadow: `
            inset 0 25px 50px rgba(0,0,0,0.4),
            inset 0 -10px 20px rgba(255,255,255,0.1),
            0 8px 25px rgba(0,0,0,0.3)
          `,
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Reflet principal amélioré */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-10 w-4/5 h-20 rounded-full opacity-25"
          style={{
            background: `
              linear-gradient(
                90deg, 
                transparent, 
                rgba(255,255,255,0.7) 30%,
                rgba(255,255,255,0.9) 50%,
                rgba(255,255,255,0.7) 70%,
                transparent
              )
            `,
            filter: "blur(20px)",
            mixBlendMode: "overlay",
          }}
        />

        {/* Ondes en néon centrées sur le point d'impact */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox={`0 0 ${size} ${size}`}
        >
          <defs>
            <radialGradient id="neonGrad" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor={color} stopOpacity="0.95" />
              <stop offset="50%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </radialGradient>
            
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            
            <filter id="innerGlow">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"/>
              <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="glow"/>
              <feComposite in="glow" in2="SourceGraphic" operator="over"/>
            </filter>
          </defs>

          {/* Groupe centré sur le point d'impact (bas de la surface) */}
          <g transform={`translate(${size / 2}, ${size * 0.85})`}>
            {rippleRings.map((i) => (
              <motion.circle
                key={i}
                custom={i}
                cx={0}
                cy={0}
                r={5}
                fill="none"
                stroke={`url(#neonGrad)`}
                strokeOpacity={0.8 - i * 0.15}
                strokeWidth={8 - i * 1.5}
                style={{ 
                  mixBlendMode: "screen", 
                  filter: "url(#glow)",
                }}
                animate={rippleControls}
                initial={{ r: 0, opacity: 0, strokeWidth: 0 }}
              />
            ))}
            
            {/* Cercle d'impact principal */}
            <motion.circle
              cx={0}
              cy={0}
              r={dropSize * 0.8}
              fill={color}
              fillOpacity={0.3}
              style={{
                mixBlendMode: "screen",
                filter: "url(#innerGlow)",
              }}
              animate={splashControls}
              initial={{ scale: 0, opacity: 0 }}
            />
          </g>
        </svg>

        {/* Goutte d'eau améliorée */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            width: dropSize,
            height: dropSize * 1.4,
            top: size * 0.02,
            zIndex: 30,
            transformOrigin: "center bottom",
          }}
          animate={dropControls}
          initial={{ y: -size * 0.6, scale: 0.8 }}
        >
          <svg viewBox="0 0 60 90" width="100%" height="100%">
            <defs>
              <linearGradient id="dropGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#ffffff" stopOpacity="0.7" />
                <stop offset="60%" stopColor={color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={color} stopOpacity="0.4" />
              </linearGradient>
              
              <filter id="dropShadow">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={color} floodOpacity="0.3"/>
              </filter>
            </defs>

            <path
              d="M30 2 C18 22, 8 36, 10 52 C12 72, 30 88, 30 88 C30 88, 48 72, 50 52 C52 36, 42 22, 30 2 Z"
              fill="url(#dropGrad)"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth={1.5}
              style={{ filter: "url(#dropShadow)" }}
            />
            
            {/* Reflet intérieur amélioré */}
            <path
              d="M22 15 C26 8, 34 8, 38 15 C34 12, 26 12, 22 15 Z"
              fill="#ffffff"
              opacity={0.8}
              style={{ filter: "blur(1px)" }}
            />
          </svg>

          {/* Éclaboussures réalistes */}
          <div className="absolute inset-0 pointer-events-none">
            <AnimatePresence>
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const distance = 15 + (i % 3) * 8;
                return (
                  <motion.span
                    key={i}
                    className="absolute block rounded-full"
                    style={{
                      width: 4 + (i % 2) * 2,
                      height: 4 + (i % 2) * 2,
                      left: "50%",
                      top: "85%",
                      background: color,
                      opacity: 0.9 - i * 0.08,
                      boxShadow: `0 0 ${8 + i * 1.5}px ${color}`,
                      filter: "blur(0.5px)",
                    }}
                    animate={{
                      y: [-5, -distance * 1.5],
                      x: [0, Math.cos(angle) * distance],
                      scale: [0.4, 1.2, 0.1],
                      opacity: [0.8, 0.6, 0],
                    }}
                    transition={{
                      duration: 0.8 / speed,
                      delay: 0.05 * (i % 3),
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                  />
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
        
        {/* Effet de profondeur supplémentaire */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: `
              radial-gradient(
                circle at 50% 85%,
                ${color}20 0%,
                transparent 60%
              )
            `,
            mixBlendMode: "overlay",
            opacity: 0.3,
          }}
        />
      </div>
    </div>
  );
}