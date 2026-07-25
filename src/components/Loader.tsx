import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small delay for fadeout animation
          return 100;
        }
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] overflow-hidden" id="loader-screen">
      {/* Dark Ambient Ambient glow in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[80px] animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full bg-purple-500/10 blur-[60px] animate-pulse-slow" />

      <div className="relative flex flex-col items-center max-w-xs w-full px-4 text-center">
        {/* Animated Accent Diamond */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 8, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          }}
          className="w-10 h-10 border border-cyan-500/40 rotate-45 flex items-center justify-center mb-8"
        >
          <div className="w-5 h-5 border border-purple-500/50 bg-pink-500/10" />
        </motion.div>

        {/* Brand Name with letter spacing expansion */}
        <motion.h1
          initial={{ letterSpacing: "0.1em", opacity: 0, filter: "blur(5px)" }}
          animate={{ letterSpacing: "0.4em", opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-4xl font-extrabold font-display tracking-[0.4em] bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 glow-text-cyan mb-2"
        >
          TALENTIA
        </motion.h1>

        {/* Fest Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs tracking-[0.2em] font-mono uppercase text-gray-400 mb-8"
        >
          Annual Cultural Fest
        </motion.p>

        {/* Loading Progress Bar */}
        <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden relative mb-3">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading Status Labels */}
        <div className="flex justify-between items-center w-full text-[10px] font-mono text-gray-500">
          <span className="uppercase tracking-widest animate-pulse">
            {progress < 40 ? "Configuring Holo-grid..." : progress < 80 ? "Injecting Stellar Stage..." : "Casting Glow Fields..."}
          </span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Subtle corner ticks */}
      <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-white/10" />
      <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-white/10" />
      <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-white/10" />
      <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-white/10" />
    </div>
  );
}
