import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Disc, Flame, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";
import WinnerPodium from "../components/WinnerPodium";

export default function BattleOfBands() {
  const scrollItems = [
    { label: "Lead Guitarist Spot", desc: "Searing tube amplification and feedback solos." },
    { label: "Heavy Drum Setups", desc: "Dual bass drum arrays to keep high impact rhythm." },
    { label: "Stage Spotlight Angle", desc: "Backlighting lasers creating high-contrast silhouettes." },
    { label: "Vocalist Pitch Mic", desc: "Fierce performance projection in front of stadium crowd." },
    { label: "Rhythm Section Gear", desc: "Heavy bass and distortion synthesizers." },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans"
      id="battle-of-bands-page"
    >
      {/* Navigation */}
      <div className="mb-10">
        <Link
          to="/march15"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-amber-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 2 SCHEDULE</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Disc size={16} className="text-amber-500 animate-spin-slow" />
          <span className="text-xs font-mono text-amber-500 tracking-widest uppercase">
            LIVE BAND CLASH
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          BATTLE OF BANDS
        </h1>
        <p className="text-base text-gray-300 max-w-xl font-sans font-normal leading-relaxed">
          Heavy metal and progressive rock showdown. Band formations compete under technical acoustic, synchronization, and crowd-vibe metrics to claim the heavy-metal mantle.
        </p>
      </div>

      {/* Stage Cover Widescreen Banner */}
      <div className="mb-20">
        <h3 className="text-xs font-mono text-gray-500 mb-4 uppercase tracking-widest flex items-center gap-2">
          <Flame size={14} className="text-amber-500" />
          Gothic Arena Cover
        </h3>
        <ImagePlaceholder
          label="Rock Arena Stage (Upload 21:9 Widescreen Photo)"
          aspectRatio="aspect-[21/9]"
          glowColor="cyan"
          className="shadow-[0_10px_40px_rgba(245,158,11,0.1)]"
        />
      </div>

      {/* Gallery: Horizontal Scroll Style */}
      <div className="mb-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-3">
              <Sparkles size={12} />
              <span>HORIZONTAL STAGE ARCHIVE</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight">
              PERFORMANCE SNAPSHOTS
            </h2>
          </div>
          <span className="text-xs font-mono text-gray-500 flex items-center gap-2 animate-pulse">
            Swipe or scroll horizontally <ArrowRight size={12} />
          </span>
        </div>

        {/* Outer scrolling container */}
        <div className="flex gap-6 overflow-x-auto pb-6 pt-2 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {scrollItems.map((item, idx) => (
            <div
              key={idx}
              className="w-[280px] md:w-[350px] shrink-0 snap-start group relative bg-white/[0.04] backdrop-blur-2xl rounded-2xl border border-white/12 hover:border-amber-500/30 hover:bg-white/[0.08] transition-all p-4 duration-300 shadow-lg"
            >
              <ImagePlaceholder
                label={item.label}
                aspectRatio="aspect-video"
                glowColor="purple"
              />
              <div className="mt-4 font-sans">
                <h4 className="text-sm font-semibold font-display text-gray-200 group-hover:text-amber-400 transition-colors">
                  {item.label}
                </h4>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Winner Podium */}
      <div className="mb-12">
        <WinnerPodium
          first="Mechanical Engineering"
          second="Computer Science Engineering"
          third="Information Technology"
          title="Battle of Bands Champions"
        />
      </div>

    </motion.div>
  );
}
