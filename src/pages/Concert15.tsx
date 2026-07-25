import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Music, Flame, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";

export default function Concert15() {
  const [activeCard, setActiveCard] = useState(0);

  const concertPhotos = [
    { label: "The Stadium Horizon", theme: "Dual wide beam projection and high-altitude foggers." },
    { label: "Star Guest Performance", theme: "Spotlight focused on central mic stand with thousands of crowd torches." },
    { label: "Laser Array Storm", theme: "Multicolor green-cyan-purple cross lasers creating mesh lines." },
    { label: "Final Confetti Drop", theme: "300 kilograms of silver reflective squares launched over audience." },
  ];

  const handleNext = () => {
    setActiveCard((prev) => (prev + 1) % concertPhotos.length);
  };

  const handlePrev = () => {
    setActiveCard((prev) => (prev - 1 + concertPhotos.length) % concertPhotos.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans"
      id="concert-15-details-page"
    >
      {/* Navigation */}
      <div className="mb-10">
        <Link
          to="/march15"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-pink-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 2 SCHEDULE</span>
        </Link>
      </div>

      {/* Header Block */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Flame size={16} className="text-pink-400 animate-bounce" />
          <span className="text-xs font-mono text-pink-400 tracking-widest uppercase">
            GRAND FEST FINALE
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          CLOSING CONCERT
        </h1>
        <p className="text-base text-gray-300 max-w-xl font-sans font-normal leading-relaxed">
          The climax of Talentia 2026. A massive open-air musical ritual designed with extreme stadium-vibe backlighting, dual laser trusses, and live-instrumentation arrays.
        </p>
      </div>

      {/* Large Widescreen Hero Cover */}
      <div className="mb-20">
        <h3 className="text-xs font-mono text-gray-500 mb-4 uppercase tracking-widest flex items-center gap-2">
          <Music size={14} className="text-pink-400" />
          Widescreen Stage View
        </h3>
        <ImagePlaceholder
          label="Closing Concert Arena Cover (Upload 21:9 Widescreen Photo)"
          aspectRatio="aspect-[21/9]"
          glowColor="pink"
          className="shadow-[0_10px_40px_rgba(236,72,153,0.15)]"
        />
      </div>

      {/* Creative Gallery Style: Stacked Cinematic Marquee Slider */}
      <div className="mb-24">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-3">
            <Sparkles size={12} />
            <span>OVERLAPPING DECK STACKS</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight">
            STAGE ACCENTS & TRANSITIONS
          </h2>
          <p className="text-sm text-gray-400 max-w-md mt-1">
            Toggle the stacked perspective slides to view stadium acoustics, lighting fixtures, and live assets.
          </p>
        </div>

        {/* Stacked transition gallery deck */}
        <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-center bg-white/[0.04] border border-white/12 p-6 md:p-10 rounded-3xl shadow-2xl backdrop-blur-2xl">
          {/* Neon vertical tube indicator decorations */}
          <div className="absolute top-1/4 left-0 w-[2px] h-[120px] bg-gradient-to-b from-pink-500 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-1/4 right-0 w-[2px] h-[120px] bg-gradient-to-t from-cyan-500 via-transparent to-transparent pointer-events-none" />

          {/* Left Side: Overlapping Card Stack Panel (occupies 2/3 wide on desktop) */}
          <div className="w-full md:w-3/5 h-[280px] md:h-[400px] relative flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {concertPhotos.map((photo, idx) => {
                // Determine order layers
                if (idx !== activeCard) return null;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.94, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.94, x: -30 }}
                    transition={{ type: "spring", stiffness: 260, damping: 25 }}
                    className="absolute inset-0 z-10"
                  >
                    <ImagePlaceholder
                      label={photo.label}
                      aspectRatio="aspect-auto h-full w-full"
                      glowColor="pink"
                      className="h-full w-full border-white/10"
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Side: Metadata Description & Large Controls */}
          <div className="w-full md:w-2/5 flex flex-col justify-between h-full min-h-[240px] pl-0 md:pl-6 relative z-10">
            <div>
              <span className="text-[10px] font-mono text-pink-400 block mb-2 uppercase tracking-widest">
                Stage Fixture 0{activeCard + 1}
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-3">
                {concertPhotos[activeCard].label}
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                {concertPhotos[activeCard].theme}
              </p>
            </div>

            {/* Stage Deck Controls */}
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl border border-white/5 bg-white/5 text-gray-300 hover:text-white hover:border-pink-500/30 transition-all duration-300 cursor-pointer shadow-md"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex-grow text-center">
                <span className="text-[11px] font-mono text-gray-500">
                  {activeCard + 1} / {concertPhotos.length}
                </span>
              </div>

              <button
                onClick={handleNext}
                className="p-3 rounded-xl border border-white/5 bg-white/5 text-gray-300 hover:text-white hover:border-pink-500/30 transition-all duration-300 cursor-pointer shadow-md"
                aria-label="Next Slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Finale Credits Badge */}
      <div className="p-8 rounded-3xl border border-white/12 bg-white/[0.04] text-center max-w-2xl mx-auto backdrop-blur-2xl shadow-2xl">
        <Star size={24} className="text-pink-400 mx-auto mb-4 animate-spin-slow" />
        <h3 className="text-base font-bold font-display text-white mb-1 uppercase tracking-wide">
          End of Day 2 Celebrations
        </h3>
        <p className="text-xs text-gray-500 font-sans">
          Talentia closing ceremonies conclude with the presentation of the overall collegiate championship trophies.
        </p>
      </div>

    </motion.div>
  );
}
