"use client";
import { motion } from "framer-motion";

export default function StripedWaveBackground() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900 flex items-center justify-center">
      {/* Animation principale */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              120deg,
              rgba(0, 255, 255, 0.2) 0px,
              rgba(0, 255, 255, 0.2) 2px,
              transparent 2px,
              transparent 40px
            )
          `,
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "200% 0%"],
        }}
        transition={{
          duration: 8,
          ease: "linear",
          repeat: Infinity,
        }}
      />

      {/* Effet d’onde douce */}
      <motion.div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(
              circle at 50% 50%,
              rgba(0, 255, 255, 0.1),
              transparent 70%
            )
          `,
          maskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 40%, transparent 100%)",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 12,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* Contenu centré */}
      <div className="z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-cyan-300 drop-shadow-lg">
          Fond Rayé Ondulé
        </h1>
        <p className="text-gray-300 mt-4 text-lg">
          Animation linéaire fluide de gauche à droite 🌊
        </p>
      </div>
    </div>
  );
}