import React, { useEffect, useRef, useState } from "react";
import { Award, Sparkles, Trophy } from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

interface WinnerPodiumProps {
  first?: string;
  second?: string;
  third?: string;
  title?: string;
}

export default function WinnerPodium({
  first = "Computer Science Engineering",
  second = "Artificial Intelligence & Data Science",
  third = "Information Technology",
  title = "Department Leaderboard",
}: WinnerPodiumProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasFired, setHasFired] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFired) {
          // Fire confetti from left, right, and center
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#06b6d4", "#a855f7", "#ec4899"],
          });
          
          setTimeout(() => {
            confetti({
              particleCount: 50,
              angle: 60,
              spread: 55,
              origin: { x: 0 },
              colors: ["#06b6d4", "#a855f7"],
            });
          }, 250);

          setTimeout(() => {
            confetti({
              particleCount: 50,
              angle: 120,
              spread: 55,
              origin: { x: 1 },
              colors: ["#ec4899", "#a855f7"],
            });
          }, 400);

          setHasFired(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasFired]);

  // Restrigger confetti manually if clicked for high engagement!
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.65 },
      colors: ["#06b6d4", "#a855f7", "#ec4899"],
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative py-12 px-6 rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl overflow-hidden max-w-4xl mx-auto my-12 shadow-2xl"
      id="winner-podium-section"
    >
      {/* Glow backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-1/2 h-40 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Podium Title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/5 text-[10px] font-mono text-gray-400 mb-3">
          <Trophy size={12} className="text-yellow-500" />
          <span>OFFICIAL STANDINGS</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-white flex items-center justify-center gap-2">
          {title}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={triggerConfetti}
            className="p-1 rounded bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 transition-colors border border-yellow-500/20 cursor-pointer"
            title="Launch Confetti!"
          >
            <Sparkles size={14} className="animate-spin-slow" />
          </motion.button>
        </h3>
        <p className="text-xs text-gray-500 font-sans mt-1">
          SRM Easwari Engineering College Annual cultural accolades
        </p>
      </div>

      {/* 3D Glass Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end relative min-h-[340px]">
        
        {/* 2nd Place Pedestal (Left) - Medium Height */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="order-2 md:order-1 flex flex-col items-center group"
        >
          {/* Badge */}
          <div className="relative mb-3 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-slate-400/10 border border-slate-400/30 flex items-center justify-center shadow-[0_0_15px_rgba(148,163,184,0.2)]">
              <span className="text-xl">🥈</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-2 font-bold uppercase tracking-wider">
              2nd Place
            </span>
          </div>
          
          {/* Pedestal block */}
          <div className="w-full text-center p-6 rounded-2xl glass-panel border-white/10 group-hover:border-slate-400/20 transition-all duration-300 md:h-[160px] flex flex-col justify-between">
            <span className="text-xs font-mono text-slate-400 mb-2 block uppercase">Department</span>
            <p className="text-sm font-semibold font-display text-gray-100 group-hover:text-slate-300 transition-colors">
              {second}
            </p>
            <div className="w-full h-1.5 rounded bg-slate-400/20 mt-4" />
          </div>
        </motion.div>

        {/* 1st Place Pedestal (Center) - Tallest Height */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="order-1 md:order-2 flex flex-col items-center group relative z-10"
        >
          {/* Badge */}
          <div className="relative mb-3 flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center shadow-[0_0_25px_rgba(234,179,8,0.35)]"
            >
              <Trophy size={28} className="text-yellow-400" />
            </motion.div>
            <span className="text-[11px] font-mono text-yellow-400 mt-2 font-black uppercase tracking-widest">
              🥇 Champion
            </span>
          </div>

          {/* Pedestal block */}
          <div className="w-full text-center p-8 rounded-3xl bg-yellow-500/[0.03] border border-yellow-500/25 group-hover:border-yellow-500/50 backdrop-blur-2xl transition-all duration-300 md:h-[210px] flex flex-col justify-between shadow-2xl">
            <span className="text-xs font-mono text-yellow-400 mb-2 block uppercase">Department</span>
            <p className="text-base font-extrabold font-display text-white group-hover:text-yellow-300 transition-colors">
              {first}
            </p>
            <div className="w-full h-2 rounded bg-gradient-to-r from-yellow-500 to-amber-400 mt-4" />
          </div>
        </motion.div>

        {/* 3rd Place Pedestal (Right) - Lowest Height */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="order-3 flex flex-col items-center group"
        >
          {/* Badge */}
          <div className="relative mb-3 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-amber-700/10 border border-amber-700/30 flex items-center justify-center shadow-[0_0_15px_rgba(180,83,9,0.2)]">
              <span className="text-lg">🥉</span>
            </div>
            <span className="text-[10px] font-mono text-amber-600 mt-2 font-bold uppercase tracking-wider">
              3rd Place
            </span>
          </div>

          {/* Pedestal block */}
          <div className="w-full text-center p-6 rounded-2xl glass-panel border-white/5 group-hover:border-amber-700/20 transition-all duration-300 md:h-[130px] flex flex-col justify-between">
            <span className="text-xs font-mono text-amber-600 mb-2 block uppercase">Department</span>
            <p className="text-xs font-semibold font-display text-gray-200 group-hover:text-amber-500 transition-colors">
              {third}
            </p>
            <div className="w-full h-1 rounded bg-amber-700/20 mt-4" />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
