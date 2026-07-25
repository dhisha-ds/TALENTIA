import React from "react";
import { motion } from "motion/react";

export default function AnimatedBackground() {
  // Generate random stats for particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1.5,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 20,
    delay: Math.random() * -20,
  }));

  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden bg-[#050505]" id="animated-bg">
      {/* Background radial gradient to give depth */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(10,10,15,0.4)_0%,rgba(5,5,5,1)_100%]" />

      {/* Large glowing blobs and light streaks removed to keep the background clean and matte */}

      {/* Floating Sparkles / Particle Stars */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            animate={{
              y: ["0vh", "-100vh"],
              x: ["0vw", `${Math.random() * 10 - 5}vw`],
              opacity: [0, 0.4, 0.8, 0.4, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              bottom: "-5vh",
              left: `${p.x}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: "50%",
              background: p.id % 3 === 0 ? "rgba(34, 211, 238, 0.4)" : p.id % 3 === 1 ? "rgba(192, 132, 252, 0.4)" : "rgba(244, 114, 182, 0.4)",
            }}
            className="pointer-events-none"
          />
        ))}
      </div>

      {/* Premium Cinematic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none mix-blend-overlay" />
      
      {/* Subtle vignettes overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
}
