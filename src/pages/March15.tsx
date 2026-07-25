import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Star, Zap, Disc, Film, Eye, Flame } from "lucide-react";
import { motion } from "motion/react";
import ScrollFloat from "../components/ScrollFloat";
import GhostCursor from "../components/GhostCursor";
import LiquidChrome from "../components/LiquidChrome";

export default function March15() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans"
      id="march-15-page"
    >
      {/* GhostCursor background effects */}
      <GhostCursor
        color="#ec4899"
        brightness={1.2}
        trailLength={45}
        inertia={0.6}
        grainIntensity={0.03}
        bloomStrength={0.2}
        zIndex={1}
      />

      {/* Back Button */}
      <div className="mb-10 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-pink-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MAIN FEST</span>
        </Link>
      </div>

      {/* Header Block & LiquidChrome Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16 relative z-10">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-pink-500/10 text-pink-400 border border-pink-500/20 uppercase tracking-widest">
              DAY 02 SCHEDULE
            </span>
            <span className="text-xs font-mono text-gray-500">
              MARCH 15, 2026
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
            DAY 2
          </ScrollFloat>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl font-sans font-normal leading-relaxed">
            Welcome to Day 2. The intensity multiplies. A colossal showcase of competitive bands, dramatic choreography, magical drone alignments, and the closing concert.
          </p>
        </div>

        <div className="lg:col-span-5 h-[200px] md:h-[240px] relative rounded-3xl overflow-hidden border border-white/10 bg-[#0d0d0d]/40 backdrop-blur-md shadow-2xl group">
          <div className="absolute inset-0 z-0">
            <LiquidChrome
              baseColor={[0.65, 0.1, 0.4]} // Gorgeous deep pink/purple liquid metal
              speed={1.2}
              amplitude={0.5}
              frequencyX={3}
              frequencyY={3}
              interactive={true}
            />
          </div>
          {/* Subtle pink vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-pink-950/20 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Bento Layout of Distinct Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 auto-rows-auto relative z-10">
        
        {/* Card 1: Battle of Bands (Large Wide Card, Left Side, col-span-7) */}
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="md:col-span-7 group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-8 flex flex-col justify-between shadow-xl min-h-[360px]"
        >
          {/* Custom Amber Background light */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/10 transition-colors duration-500" />
          <div className="absolute top-0 right-0 w-48 h-[1px] bg-gradient-to-l from-amber-500/20 to-transparent" />

          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
              Live Rock // Day 2
            </span>
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
              <Disc size={20} className="animate-spin-slow" />
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white mb-2 group-hover:text-amber-400 transition-colors">
              Battle of Bands
            </h2>
            <p className="text-xs text-gray-300 mb-4 font-mono">
              Unleash the heavy frequency.
            </p>
            <p className="text-sm text-gray-300 max-w-md leading-relaxed">
              Vocal distortion, rapid drums, and heavy guitar riffs. Colleges battle it out on stage to see who takes the heavyweight musical title of Easwari.
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-8">
            <span className="text-[10px] font-mono text-gray-500">Amp Settings: Heavy</span>
            <Link
              to="/march15/battle-of-bands"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <span>Arena Standings</span>
              <Zap size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Card 2: Variety Show (Tall vertical Pinterest card, col-span-5) */}
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="md:col-span-5 group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-8 flex flex-col justify-between shadow-xl min-h-[360px]"
        >
          {/* Custom purple light */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/10 transition-colors duration-500" />
          <div className="absolute top-0 right-0 w-48 h-[1px] bg-gradient-to-l from-purple-500/20 to-transparent" />

          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
              Dramatics // Day 2
            </span>
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:rotate-12 transition-transform">
              <Film size={20} />
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white mb-2 group-hover:text-purple-400 transition-colors">
              Variety Show
            </h2>
            <p className="text-xs text-gray-300 mb-4 font-mono">
              Theatrical fusion.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              A rapid succession of comedic drama, mime showcases, spot acts, and magical performances evaluating creative wit.
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-8">
            <span className="text-[10px] font-mono text-gray-500">Acts: Open Format</span>
            <Link
              to="/march15/variety-show"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
            >
              <span>Explore Act-list</span>
              <Eye size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Card 3: Choreo War (High Impact Cyan Highlight Card, col-span-6) */}
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="md:col-span-6 group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-8 flex flex-col justify-between shadow-xl min-h-[340px]"
        >
          {/* Custom Cyan background spot */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors duration-500" />
          <div className="absolute top-0 right-0 w-48 h-[1px] bg-gradient-to-l from-cyan-500/20 to-transparent" />

          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
              Dance Clash // Day 2
            </span>
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-105 transition-transform">
              <Star size={20} className="text-cyan-400 animate-pulse" />
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white mb-2 group-hover:text-cyan-400 transition-colors">
              Choreo War
            </h2>
            <p className="text-xs text-gray-300 mb-4 font-mono">
              The battlefield on stage.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              Easwari's highest-fame dance warfare. Heavy synchronic sets, dynamic acrobatics, and direct dual-dance showdowns.
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-8">
            <span className="text-[10px] font-mono text-gray-500">Battle Mode: Active</span>
            <Link
              to="/march15/choreo-war"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              <span>Swipe Contenders</span>
              <Sparkles size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Card 4: Drone Show (Deep Space Square Card, col-span-6) */}
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="md:col-span-6 group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-8 flex flex-col justify-between shadow-xl min-h-[340px]"
        >
          {/* Deep space blue glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-600/10 transition-colors duration-500" />
          <div className="absolute top-0 right-0 w-48 h-[1px] bg-gradient-to-l from-blue-500/20 to-transparent" />

          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
              Aero Tech // Day 2
            </span>
            <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              {/* Fake drone constellation anim */}
              <div className="w-5 h-5 relative">
                <span className="absolute top-0 left-2 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="absolute bottom-0 left-0 w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span className="absolute bottom-1 right-0 w-1.5 h-1.5 rounded-full bg-pink-400" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white mb-2 group-hover:text-cyan-400 transition-colors">
              Drone Show
            </h2>
            <p className="text-xs text-gray-300 mb-4 font-mono">
              Constellation in the dark sky.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              A highly coordinated spatial aerial formation. Witness hundreds of drone nodes aligning into majestic cosmic patterns directly above SRM Easwari grounds.
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-8">
            <span className="text-[10px] font-mono text-gray-500">Altitude: 500ft</span>
            <Link
              to="/march15/drone-show"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            >
              <span>View Constellation</span>
              <Sparkles size={14} className="text-cyan-400" />
            </Link>
          </div>
        </motion.div>

        {/* Card 5: Concert (closing) (Massive double-column marquee card, col-span-12) */}
        <motion.div
          whileHover={{ y: -6, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="md:col-span-12 group relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-r from-white/[0.06] via-white/[0.03] to-white/[0.05] backdrop-blur-2xl p-8 md:p-10 flex flex-col justify-between shadow-2xl min-h-[280px]"
        >
          {/* Massive pink gradient backlighting */}
          <div className="absolute inset-y-0 right-0 w-1/3 bg-pink-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-pink-500/10 transition-colors duration-500" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20" />

          <div className="flex justify-between items-start mb-8">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400 uppercase tracking-widest">
              Grand Finale Closing // Day 2
            </span>
            <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 group-hover:scale-110 transition-transform">
              <Flame size={20} className="animate-pulse" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8">
              <h2 className="text-3xl md:text-5xl font-black font-display text-white mb-3 group-hover:text-pink-400 transition-colors">
                Closing Concert
              </h2>
              <p className="text-base text-gray-200 font-sans tracking-wide max-w-xl">
                The absolute final stage. Live instrumentation mixed with high-altitude confetti blowers and dual stadium lasers to close Talentia 2026.
              </p>
            </div>
            
            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/march15/concert"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-pink-500/30 text-pink-300 hover:bg-pink-500/10 hover:text-white transition-all duration-300 text-xs font-semibold font-display tracking-wider cursor-pointer"
              >
                <span>Stage Marquee View</span>
                <Sparkles size={14} />
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-8 text-[10px] font-mono text-gray-500">
            <span>Power Level: 100%</span>
            <span>Est. Attendance: 4000+</span>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
