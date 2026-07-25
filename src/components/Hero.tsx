import React from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Flame, Sparkles, Calendar } from "lucide-react";
import { motion } from "motion/react";
import GlitchText from "./GlitchText";

export default function Hero() {
  const scrollToTimeline = () => {
    const section = document.getElementById("timeline-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20" id="hero">
      {/* Central ambient glowing orbs removed to keep styling clean & un-glowing */}

      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Sparkle Fest Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/12 bg-white/[0.03] backdrop-blur-md mb-8"
        >
          <Sparkles size={14} className="text-cyan-400" />
          <span className="text-[10px] md:text-xs font-mono font-bold uppercase tracking-[0.3em] text-white/80">
            SRM Easwari Engineering College Presents
          </span>
        </motion.div>

        {/* Annual cultural title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mb-4"
        >
          <p className="text-xs md:text-sm font-mono uppercase tracking-[0.4em] text-cyan-400 font-semibold mb-2">
            ANNUAL CULTURAL FEST
          </p>
          <div className="flex justify-center select-none">
            <GlitchText
              speed={1}
              enableShadows={true}
              enableOnHover={true}
              className="font-display tracking-[0.12em]"
            >
              TALENTIA
            </GlitchText>
          </div>
        </motion.div>

        {/* Dual Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-5 w-full justify-center px-4 mt-12"
        >
          {/* Day 1 CTA */}
          <Link
            to="/march14"
            className="group w-full sm:w-auto relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/[0.04] border border-white/12 hover:border-cyan-500/40 text-cyan-300 hover:text-white text-sm font-semibold font-display tracking-wider transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Calendar size={15} />
              Explore March 14
            </span>
          </Link>

          {/* Day 2 CTA */}
          <Link
            to="/march15"
            className="group w-full sm:w-auto relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/[0.04] border border-white/12 hover:border-pink-500/40 text-pink-300 hover:text-white text-sm font-semibold font-display tracking-wider transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Flame size={15} />
              Explore March 15
            </span>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1, duration: 0.8 }}
          onClick={scrollToTimeline}
          className="absolute bottom-[-15vh] md:bottom-[-20vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group hover:opacity-100 transition-opacity duration-300"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-gray-500">
            Scroll to Fest
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-cyan-500/30"
          >
            <ArrowDown size={14} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
          </motion.div>
        </motion.div>

      </div>

      {/* Frame corners styling */}
      <div className="absolute top-24 left-8 w-8 h-8 border-t border-l border-white/5" />
      <div className="absolute top-24 right-8 w-8 h-8 border-t border-r border-white/5" />
    </section>
  );
}
