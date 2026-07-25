import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Navigation, Star, Eye } from "lucide-react";
import { motion } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";

export default function DroneShow() {
  const constellationNodes = [
    { id: 1, label: "SRM Logo Formation", desc: "150 drones aligning to draw the prestigious SRM Easwari crest.", top: "top-[-4%] md:top-[-8%]", left: "left-[50%] -translate-x-1/2", color: "cyan" as const },
    { id: 2, label: "DNA Helix Twirl", desc: "Dual vertical spiral orbits testing speed and collision avoidance.", top: "top-[25%] md:top-[22%]", left: "left-[2%] md:left-[8%]", color: "purple" as const },
    { id: 3, label: "The Cosmic Heartbeat", desc: "A giant pulsing heart coordinate pattern with custom laser flashings.", top: "top-[25%] md:top-[22%]", left: "right-[2%] md:right-[8%]", color: "pink" as const },
    { id: 4, label: "The Phoenix Descent", desc: "A giant winged avian swooping down over SRM Easwari open arena.", bottom: "bottom-[-4%] md:bottom-[-8%]", left: "left-[50%] -translate-x-1/2", color: "cyan" as const },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans overflow-hidden"
      id="drone-show-page"
    >
      {/* Immersive Space Stars Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#020205]" id="drone-sky-canvas">
        {/* Sparkly Starry Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:24px_24px] opacity-15" />
        
        {/* Pulsing Drone Dots (Magical glow points scattered in background) */}
        <span className="absolute top-[15%] left-[20%] w-2 h-2 rounded-full bg-cyan-400 blur-[2px] animate-ping" />
        <span className="absolute top-[45%] left-[85%] w-2.5 h-2.5 rounded-full bg-purple-400 blur-[2px] animate-pulse" />
        <span className="absolute top-[75%] left-[12%] w-1.5 h-1.5 rounded-full bg-pink-400 blur-[2px] animate-ping" />
        <span className="absolute top-[30%] right-[30%] w-2 h-2 rounded-full bg-cyan-300 blur-[2px] animate-pulse" />
      </div>

      {/* Navigation */}
      <div className="mb-10 relative z-10">
        <Link
          to="/march15"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 2 SCHEDULE</span>
        </Link>
      </div>

      {/* Header Block */}
      <div className="mb-16 relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <Navigation size={16} className="text-cyan-400 rotate-45 animate-pulse" />
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
            AERO-LIGHT MARVEL
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          DRONE ALIGNMENT SHOW
        </h1>
        <p className="text-base text-gray-300 max-w-xl font-sans font-normal leading-relaxed">
          A high-altitude swarm drone showcase coordinating 200 light-emitting nodes. Seamless celestial alignment mapping futuristic geometries and crests 500 feet in the dark sky.
        </p>
      </div>

      {/* Floating Constellation Gallery */}
      <div className="mb-32 relative flex flex-col items-center">
        <div className="text-center mb-16 relative z-10">
          <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-3">
            <Sparkles size={12} />
            <span>MAGICAL CONSTELLATION ORBITS</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight">
            COSMIC GRAPHICS ARCHIVE
          </h2>
        </div>

        {/* The Constellation Map Orbit Ring */}
        <div className="relative w-full max-w-[900px] h-[550px] md:h-[700px] flex items-center justify-center border border-dashed border-white/5 rounded-full bg-radial from-transparent via-cyan-500/[0.01] to-transparent">
          
          {/* Custom SVG linking lines (Constellation bones) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
            <line x1="50%" y1="50%" x2="50%" y2="8%" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="15%" y2="35%" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="85%" y2="35%" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="50%" y2="92%" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
            
            {/* Direct outer linking loop */}
            <circle cx="50%" cy="50%" r="42%" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
          </svg>

          {/* Central Shining Core Star (Representing Drone Swarm Base) */}
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 p-[1px] shadow-[0_0_50px_rgba(6,182,212,0.4)] flex items-center justify-center relative z-10"
          >
            <div className="w-full h-full rounded-full bg-[#05050a] flex flex-col items-center justify-center">
              <Star size={20} className="text-cyan-400 animate-spin-slow" />
              <span className="text-[7px] font-mono text-gray-500 uppercase mt-1 tracking-widest">SWARM</span>
            </div>
          </motion.div>

          {/* Orbiting Constellation Nodes (Image Placeholders distributed on circle) */}
          {constellationNodes.map((node) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: node.id * 0.15 }}
              className={`absolute w-[180px] md:w-[260px] p-3 rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl shadow-2xl hover:border-cyan-500/30 hover:bg-white/[0.08] transition-colors z-20 ${
                node.top || ""
              } ${node.bottom || ""} ${node.left || ""}`}
            >
              <ImagePlaceholder
                label={node.label}
                aspectRatio="aspect-video"
                glowColor={node.color}
              />
              <div className="mt-3 font-sans">
                <h4 className="text-xs font-bold font-display text-gray-200 truncate">
                  {node.label}
                </h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed hidden md:block">
                  {node.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Flight Timeline Sequence */}
      <div className="max-w-xl mx-auto">
        <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest text-center mb-8 flex items-center justify-center gap-2">
          <Eye size={14} className="text-cyan-400" />
          Sequence Of Flights
        </h3>
        <div className="space-y-6 border-l border-white/5 pl-6 ml-4 relative">
          <div className="relative">
            <span className="absolute left-[-29px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-xs font-mono text-cyan-400 uppercase">Phase 01: Vertical Lift-Off</h4>
            <p className="text-xs text-gray-400 leading-relaxed">Continuous coordinate diagnostics run as nodes lift sequentially from the sports field turf.</p>
          </div>
          <div className="relative">
            <span className="absolute left-[-29px] top-1.5 w-2 h-2 rounded-full bg-purple-400" />
            <h4 className="text-xs font-mono text-purple-400 uppercase">Phase 02: Helix Alignment</h4>
            <p className="text-xs text-gray-400 leading-relaxed">Rotational collision diagnostics mapping helical geometry directly against wind vectors.</p>
          </div>
          <div className="relative">
            <span className="absolute left-[-29px] top-1.5 w-2 h-2 rounded-full bg-pink-400" />
            <h4 className="text-xs font-mono text-pink-400 uppercase">Phase 03: SRM Easwari Crest</h4>
            <p className="text-xs text-gray-400 leading-relaxed">Laid in stationary lock mode forming the complete 200-node light crest in heavy chromatic luminescence.</p>
          </div>
        </div>
      </div>

    </motion.div>
  );
}
