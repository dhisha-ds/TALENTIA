import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Star, Heart, Trash, RotateCcw, Award } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";
import WinnerPodium from "../components/WinnerPodium";

interface Contender {
  id: number;
  team: string;
  dept: string;
  college: string;
  theme: string;
}

export default function ChoreoWar() {
  const [contenders, setContenders] = useState<Contender[]>([
    { id: 1, team: "Vortex Force", dept: "Mechanical Engineering", college: "SRM Easwari Engineering College", theme: "Cyberpunk Street Rebellion" },
    { id: 2, team: "Neural Synapse", dept: "Artificial Intelligence & Data Science", college: "SRM Easwari Engineering College", theme: "Post-Apocalyptic Electric" },
    { id: 3, team: "Hydra Crew", dept: "Civil Engineering", college: "SRM Easwari Engineering College", theme: "Oceanic Fluid Contortions" },
    { id: 4, team: "Volt Masters", dept: "Electrical & Electronics", college: "SRM Easwari Engineering College", theme: "High-Voltage Tesla Syncs" },
    { id: 5, team: "Flame Walkers", dept: "Computer Science Engineering", college: "SRM Easwari Engineering College", theme: "Infernal Tribal Fire" },
  ]);

  // Keep track of swipe stack index
  const [currentIndex, setCurrentIndex] = useState(contenders.length - 1);
  const [swipedDirections, setSwipedDirections] = useState<{ [key: number]: "left" | "right" }>({});

  const handleSwipe = (direction: "left" | "right") => {
    if (currentIndex >= 0) {
      setSwipedDirections((prev) => ({ ...prev, [contenders[currentIndex].id]: direction }));
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(contenders.length - 1);
    setSwipedDirections({});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans"
      id="choreo-war-page"
    >
      {/* Navigation */}
      <div className="mb-10">
        <Link
          to="/march15"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 2 SCHEDULE</span>
        </Link>
      </div>

      {/* Header Block */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Star size={16} className="text-cyan-400 animate-spin-slow" />
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
            FLAGSHIP CLASH WAR
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          CHOREO WAR
        </h1>
        <p className="text-base text-gray-300 max-w-xl font-sans font-normal leading-relaxed">
          The ultimate battlefield of synchronic dance, physical stunts, and fierce team rivalries. Discover the crews through our bespoke 3D Tinder Swipe Deck.
        </p>
      </div>

      {/* Swipe Gallery Section */}
      <div className="mb-24 flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-3">
            <Sparkles size={12} />
            <span>INTERACTIVE TINDER DECK</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight">
            SWIPE TO EXPLORE CREWS
          </h2>
          <p className="text-sm text-gray-400 max-w-md mt-1">
            Drag cards left/right or use the control console to cycle through the contenders with real 3D perspectives.
          </p>
        </div>

        {/* Swipe Stack Centerpiece */}
        <div className="relative w-full max-w-[320px] h-[480px] flex items-center justify-center">
          {currentIndex < 0 ? (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-6 text-center shadow-2xl"
            >
              <RotateCcw size={40} className="text-cyan-400 mb-4 animate-spin-slow" />
              <h3 className="text-lg font-bold font-display text-white mb-2">Deck Exhausted</h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                You've reviewed all contending cadres. Reset the deck to swipe them again.
              </p>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-semibold font-display tracking-wider transition-all duration-300 cursor-pointer hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                <RotateCcw size={14} />
                Reset Contenders
              </button>
            </motion.div>
          ) : (
            /* Swipe Stack Cards */
            contenders.map((contender, index) => {
              const isTop = index === currentIndex;
              const isBelow = index === currentIndex - 1;
              const isFarBelow = index < currentIndex - 1;

              if (index > currentIndex) return null; // Already swiped away

              return (
                <SwipeCard
                  key={contender.id}
                  contender={contender}
                  isTop={isTop}
                  isBelow={isBelow}
                  isFarBelow={isFarBelow}
                  onSwipe={(dir) => handleSwipe(dir)}
                />
              );
            })
          )}
        </div>

        {/* Card Controllers Console */}
        {currentIndex >= 0 && (
          <div className="flex items-center gap-6 mt-8 z-20">
            {/* Dislike button */}
            <button
              onClick={() => handleSwipe("left")}
              className="p-4 rounded-full border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 hover:text-red-300 transition-all duration-300 cursor-pointer shadow-lg"
              title="Pass Team"
            >
              <Trash size={20} />
            </button>

            {/* Reset helper */}
            <button
              onClick={handleReset}
              className="p-3.5 rounded-full border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-all duration-300 cursor-pointer"
              title="Reset Deck"
            >
              <RotateCcw size={16} />
            </button>

            {/* Like button */}
            <button
              onClick={() => handleSwipe("right")}
              className="p-4 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/40 hover:text-cyan-300 transition-all duration-300 cursor-pointer shadow-lg animate-pulse"
              title="Select / Favorite Team"
            >
              <Heart size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Winner Podium */}
      <div className="mb-12">
        <WinnerPodium
          first="Information Technology"
          second="Computer Science Engineering"
          third="Electronics & Communication"
          title="Choreo War Champions"
        />
      </div>

    </motion.div>
  );
}

/* Highly Isolated Card Component to wrap motion gestures and values */
interface SwipeCardProps {
  key?: React.Key;
  contender: Contender;
  isTop: boolean;
  isBelow: boolean;
  isFarBelow: boolean;
  onSwipe: (direction: "left" | "right") => void;
}

function SwipeCard({ contender, isTop, isBelow, isFarBelow, onSwipe }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 150], [-12, 12]);
  const opacity = useTransform(x, [-150, -100, 0, 100, 150], [0.5, 1, 1, 1, 0.5]);

  const handleDragEnd = (event: any, info: any) => {
    const swipeThreshold = 100;
    if (info.offset.x > swipeThreshold) {
      onSwipe("right");
    } else if (info.offset.x < -swipeThreshold) {
      onSwipe("left");
    }
  };

  // Stack styling constraints (3D depth cascade)
  const zIndex = isTop ? 30 : isBelow ? 20 : 10;
  const scale = isTop ? 1 : isBelow ? 0.94 : 0.88;
  const yOffset = isTop ? 0 : isBelow ? 16 : 32;

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? opacity : isFarBelow ? 0 : 1,
        zIndex,
        y: yOffset,
        scale,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      transition={isTop ? { type: "spring", stiffness: 300, damping: 25 } : { duration: 0.35 }}
      className={`absolute inset-0 rounded-3xl border bg-white/[0.04] backdrop-blur-2xl border-white/12 p-4 shadow-2xl flex flex-col justify-between select-none ${
        isTop ? "cursor-grab active:cursor-grabbing hover:border-cyan-500/30 hover:bg-white/[0.08]" : ""
      }`}
    >
      {/* Participant Image Placeholder */}
      <div className="relative w-full h-[62%] rounded-2xl overflow-hidden bg-black/40">
        <ImagePlaceholder
          label={`${contender.team} Crew Photo`}
          aspectRatio="aspect-auto h-full w-full"
          glowColor={contender.id % 2 === 0 ? "cyan" : "purple"}
          className="h-full border-0 rounded-2xl"
        />
        {/* Glow corners */}
        <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-white/30" />
        <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-white/30" />
      </div>

      {/* Participant Metadata info */}
      <div className="py-2 flex-grow flex flex-col justify-end">
        <span className="text-[10px] font-mono text-cyan-400 block tracking-widest uppercase mb-1">
          {contender.team} // {contender.id % 2 === 0 ? "cyber" : "neo"}
        </span>
        <h3 className="text-base font-bold font-display text-white truncate mb-0.5">
          {contender.dept}
        </h3>
        <p className="text-[11px] text-gray-500 truncate mb-2">
          {contender.college}
        </p>

        {/* Theme tag */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/5 rounded-lg px-2 py-1">
          <span className="text-[9px] font-mono text-gray-400 truncate uppercase">
            Theme: {contender.theme}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
