import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, User, Music, ArrowRight, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";
import ScrollFloat from "../components/ScrollFloat";
import FaultyTerminal from "../components/FaultyTerminal";
import PixelSnow from "../components/PixelSnow";

export default function March14() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 min-h-screen overflow-hidden"
      id="march-14-page"
    >
      {/* Retro PixelSnow Background */}
      <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
        <PixelSnow
          color="#06b6d4" // Cyan theme snow falling
          flakeSize={0.015}
          minFlakeSize={1.5}
          pixelResolution={180}
          speed={1.0}
          density={0.25}
          direction={135}
          brightness={0.4}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/10 via-[#050505]/40 to-[#050505]" />
      </div>

      {/* Back Button */}

      <div className="mb-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MAIN FEST</span>
        </Link>
      </div>

      {/* Header Info & FaultyTerminal Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase tracking-widest">
              DAY 01 SCHEDULE
            </span>
            <span className="text-xs font-mono text-gray-500">
              MARCH 14, 2026
            </span>
          </div>
          <ScrollFloat
            animationDuration={0.8}
            stagger={0.04}
            ease="back.out(1.5)"
            scrollStart="top bottom-=10%"
            scrollEnd="bottom center"
            containerClassName="mb-4"
            textClassName="text-4xl md:text-6xl font-black font-display tracking-tight text-white uppercase block"
          >
            DAY 1
          </ScrollFloat>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl font-sans font-normal leading-relaxed">
            Welcome to Day 1. Today, we merge corporate posture with raw sonic power. Two major flagship events dominate the schedule. Explore below and enter their respective details.
          </p>
        </div>

        <div className="lg:col-span-5 h-[200px] md:h-[240px] relative rounded-3xl overflow-hidden border border-white/10 bg-[#0d0d0d]/40 backdrop-blur-md shadow-2xl group">
          <div className="absolute inset-0 z-0">
            <FaultyTerminal
              scale={1.8}
              gridMul={[3, 1.5]}
              digitSize={1.1}
              timeScale={0.8}
              pause={false}
              scanlineIntensity={0.6}
              glitchAmount={1.2}
              flickerAmount={0.8}
              noiseAmp={0.5}
              chromaticAberration={1.5}
              dither={0.1}
              curvature={0.15}
              tint="#06b6d4" // Beautiful cyan tint matching Corporate Walk
              mouseReact={true}
              mouseStrength={0.4}
              pageLoadAnimation={true}
              brightness={0.85}
            />
          </div>
          {/* Subtle cyan vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/20 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Two Premium Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Card 1: Corporate Walk */}
        <motion.div
          whileHover={{ y: -8, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group relative"
        >
          <Link to="/march14/corporate-walk" className="block cursor-pointer">
            {/* Ambient Background Glow on hover */}
            <div className="absolute inset-0 bg-cyan-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

            <div className="relative rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-8 md:p-10 transition-all duration-500 group-hover:bg-white/[0.08] group-hover:border-cyan-500/40 shadow-2xl h-full flex flex-col justify-between overflow-hidden">
              {/* Corner accent lines */}
              <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-cyan-500/40 to-transparent" />
              <div className="absolute top-0 right-0 w-[1px] h-24 bg-gradient-to-b from-cyan-500/40 to-transparent" />

              <div>
                {/* Event Category Tag */}
                <div className="flex justify-between items-start mb-8">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
                    Fashion Runway
                  </span>
                  
                  {/* Glowing Animated Icon */}
                  <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-300 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <User size={28} />
                    </motion.div>
                  </div>
                </div>

                {/* Event Details */}
                <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  Corporate Walk
                </h2>
                
                <p className="text-base text-gray-200 font-sans tracking-wide mb-4">
                  Where professionalism collides with haute couture.
                </p>

                <p className="text-sm text-gray-300 font-sans leading-relaxed mb-8 max-w-md">
                  Easwari's premier modeling runway. Departments contest to deliver the most creative and elegant display of executive wardrobe, futuristic styling, and theme-based walks.
                </p>
              </div>

              {/* Action Indicator */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                  <Sparkles size={12} className="text-cyan-400" />
                  <span>Interactive Walkways</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors font-display tracking-wider">
                  <span>View Event & Stage</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Card 2: Concert Night */}
        <motion.div
          whileHover={{ y: -8, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group relative"
        >
          <Link to="/march14/concert" className="block cursor-pointer">
            {/* Ambient Background Glow on hover */}
            <div className="absolute inset-0 bg-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

            <div className="relative rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-8 md:p-10 transition-all duration-500 group-hover:bg-white/[0.08] group-hover:border-purple-500/40 shadow-2xl h-full flex flex-col justify-between overflow-hidden">
              {/* Corner accent lines */}
              <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-purple-500/40 to-transparent" />
              <div className="absolute top-0 right-0 w-[1px] h-24 bg-gradient-to-b from-purple-500/40 to-transparent" />

              <div>
                {/* Event Category Tag */}
                <div className="flex justify-between items-start mb-8">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
                    Live Concert
                  </span>
                  
                  {/* Glowing Animated Icon */}
                  <div className="p-4 rounded-2xl bg-purple-500/5 border border-purple-500/20 text-purple-400 group-hover:bg-purple-500/10 group-hover:text-purple-300 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Music size={28} />
                    </motion.div>
                  </div>
                </div>

                {/* Event Details */}
                <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  Concert Night
                </h2>
                
                <p className="text-base text-gray-200 font-sans tracking-wide mb-4">
                  A heavy-frequency sonic ritual to close Day 1.
                </p>

                <p className="text-sm text-gray-300 font-sans leading-relaxed mb-8 max-w-md">
                  Saturate your senses in heavy bass, custom lasers, and stadium-level acoustic waves. Led by prominent star guests to ensure a night SRM Easwari will never forget.
                </p>
              </div>

              {/* Action Indicator */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                  <Star size={12} className="text-purple-400 animate-spin-slow" />
                  <span>Stadium Acoustics</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 group-hover:text-purple-300 transition-colors font-display tracking-wider">
                  <span>Enter Stage View</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

      </div>
    </motion.div>
  );
}
