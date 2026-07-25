import React from "react";
import Hero from "../components/Hero";
import Timeline from "../components/Timeline";
import ScrollReveal from "../components/ScrollReveal";
import { motion } from "motion/react";
import Galaxy from "../components/Galaxy";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full overflow-hidden"
    >
      {/* Galaxy Background layer */}
      <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
        <Galaxy
          className="w-full h-full opacity-65"
          density={1.5}
          speed={0.8}
          glowIntensity={0.3}
          twinkleIntensity={0.4}
          rotationSpeed={0.03}
          hueShift={280} // Beautiful dark space/neon theme
          saturation={0.5}
        />
        {/* Soft overlay vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505] pointer-events-none" />
      </div>

      {/* Landing Hero */}
      <Hero />

      {/* Interactive Timeline */}
      <Timeline />

      {/* College Info Section / Highlights Badge */}
      <section className="relative py-20 px-6 border-t border-white/5 bg-[#050505]/30">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-xl md:text-2xl font-bold font-display tracking-wide text-white mb-8">
            Unleash Your Creative Potential
          </h3>
          <div className="flex justify-center gap-12 flex-wrap text-center font-mono">
            <div>
              <span className="block text-3xl font-extrabold text-cyan-400">15+</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Major Events</span>
            </div>
            <div>
              <span className="block text-3xl font-extrabold text-purple-400">20+</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Colleges Invited</span>
            </div>
            <div>
              <span className="block text-3xl font-extrabold text-pink-400">₹1L+</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Cash Pool</span>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
