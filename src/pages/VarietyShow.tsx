import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Film, Eye } from "lucide-react";
import { motion } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";
import WinnerPodium from "../components/WinnerPodium";

export default function VarietyShow() {
  const pinterestItems = [
    { label: "Mime Drama Setup", aspect: "aspect-[3/4]", color: "cyan" as const },
    { label: "Stand-Up Comedy Stage", aspect: "aspect-square", color: "purple" as const },
    { label: "Vocal Impressionists", aspect: "aspect-[9/16]", color: "pink" as const },
    { label: "Fusion Act Props", aspect: "aspect-[4/3]", color: "cyan" as const },
    { label: "Stage Silhouette Pose", aspect: "aspect-[3/4]", color: "purple" as const },
    { label: "Group Comedy Set", aspect: "aspect-video", color: "pink" as const },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans"
      id="variety-show-page"
    >
      {/* Navigation */}
      <div className="mb-10">
        <Link
          to="/march15"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-purple-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 2 SCHEDULE</span>
        </Link>
      </div>

      {/* Header Block */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Film size={16} className="text-purple-400 animate-pulse" />
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">
            THEATRICAL DRAMATICS
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          VARIETY SHOW
        </h1>
        <p className="text-base text-gray-300 max-w-xl font-sans font-normal leading-relaxed">
          Open-format creative theatrics. Departments are given free rein over miming, standup setups, brief sketches, and musical impressions to captivate Easwari's evaluation committee.
        </p>
      </div>

      {/* Hero Cover Widescreen Banner */}
      <div className="mb-20">
        <h3 className="text-xs font-mono text-gray-500 mb-4 uppercase tracking-widest flex items-center gap-2">
          <Eye size={14} className="text-purple-400" />
          Variety Theater Cover
        </h3>
        <ImagePlaceholder
          label="Theater Stage Setup (Upload Widescreen Banner Image)"
          aspectRatio="aspect-[21/9]"
          glowColor="purple"
          className="shadow-[0_10px_40px_rgba(168,85,247,0.1)]"
        />
      </div>

      {/* Gallery Section: Pinterest Layout */}
      <div className="mb-24">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-3">
            <Sparkles size={12} />
            <span>PINTEREST ASYMMETRICAL COLUMN COLLAGE</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight">
            VARIETY ACT VISUALS
          </h2>
          <p className="text-sm text-gray-400 max-w-md mt-1">
            Asymmetric grid matching dramatic mime, spot setups, and prop details.
          </p>
        </div>

        {/* Pinterest Masonry layout using CSS columns */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {pinterestItems.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="break-inside-avoid bg-white/[0.04] backdrop-blur-2xl rounded-2xl border border-white/12 hover:border-purple-500/30 hover:bg-white/[0.08] transition-all duration-300 p-4 shadow-lg"
            >
              <ImagePlaceholder
                label={item.label}
                aspectRatio={item.aspect}
                glowColor={item.color}
              />
              <span className="text-[10px] font-mono text-gray-500 mt-3 block">
                Act-Perspective 0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Winner Podium */}
      <div className="mb-12">
        <WinnerPodium
          first="Artificial Intelligence & Data Science"
          second="Electronics & Communication"
          third="Civil Engineering"
          title="Variety Show Standings"
        />
      </div>

    </motion.div>
  );
}
