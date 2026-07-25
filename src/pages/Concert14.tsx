import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Music, ChevronLeft, ChevronRight, Zap, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";

export default function Concert14() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "The Main Stage Flare",
      description: "Over 120 custom lasers firing in synchrony with massive sub-frequency audio arrays.",
      label: "Main Stage Lightshow",
    },
    {
      title: "Metal Core Arena",
      description: "Guest heavy rock orchestrators tearing through traditional metal standards with heavy feedback.",
      label: "Artist Performance Spot",
    },
    {
      title: "The Soundwave Storm",
      description: "A continuous, 3-hour electronic dance set to close Day 1 in stadium-scale euphoria.",
      label: "DJ Consol Deck View",
    },
  ];

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24"
      id="concert-14-details-page"
    >
      {/* Navigation */}
      <div className="mb-10">
        <Link
          to="/march14"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-purple-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 1 SCHEDULE</span>
        </Link>
      </div>

      {/* Header Block */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Music size={16} className="text-purple-400 animate-spin-slow" />
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">
            DAY 1 MEGA FINALE
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          CONCERT NIGHT
        </h1>
        <p className="text-base text-gray-300 max-w-xl font-sans font-normal leading-relaxed">
          The ultimate sensory overload. SRM Easwari's open arena turns into a massive dome of high-power illumination, live instrumentation, and guest electronic artists.
        </p>
      </div>

      {/* Hero Banner Image Placeholder */}
      <div className="mb-20">
        <h3 className="text-xs font-mono text-gray-500 mb-4 uppercase tracking-widest flex items-center gap-2">
          <Zap size={14} className="text-purple-400" />
          Stadium Arena Cover
        </h3>
        <ImagePlaceholder
          label="Live Concert stage (Upload Widescreen Banner Image)"
          aspectRatio="aspect-[21/9]"
          glowColor="purple"
          className="shadow-[0_10px_40px_rgba(168,85,247,0.15)]"
        />
      </div>

      {/* Gallery Style: Cinematic Full Width Slider */}
      <div className="mb-24">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-3">
            <Sparkles size={12} />
            <span>INTERACTIVE SCREEN SLIDER</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold font-display text-white tracking-tight">
            STAGE SPOTLIGHT VISUALS
          </h2>
          <p className="text-sm text-gray-400 max-w-md mt-1">
            Browse through the different spotlight perspectives and high-intensity setups.
          </p>
        </div>

        {/* The Cinematic Slider Container */}
        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl p-4 md:p-8 shadow-2xl">
          {/* Spotlight laser beam effects (visual decor) */}
          <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-purple-500/15 via-purple-500/5 to-transparent rotate-12 blur-[1px] pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-cyan-500/15 via-cyan-500/5 to-transparent -rotate-12 blur-[1px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[90px] pointer-events-none" />

          {/* Active Image and Slider Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* The Image (occupies 8 columns) */}
            <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-white/10 shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: 20, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="w-full"
                >
                  <ImagePlaceholder
                    label={slides[activeSlide].label}
                    aspectRatio="aspect-video"
                    glowColor="purple"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Content & Nav Controls (occupies 4 columns) */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full py-4 min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-[10px] font-mono text-purple-400 block mb-2 uppercase tracking-widest">
                    Perspective 0{activeSlide + 1} // stage
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-3">
                    {slides[activeSlide].title}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {slides[activeSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="flex items-center gap-4 mt-8">
                {/* Prev Button */}
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-xl border border-white/5 bg-white/5 text-gray-300 hover:text-white hover:border-purple-500/30 transition-all duration-300 cursor-pointer shadow-md"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Progress Indicators */}
                <div className="flex gap-1.5 flex-grow justify-center">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1 rounded-full transition-all duration-500 cursor-pointer ${
                        idx === activeSlide ? "w-8 bg-purple-500" : "w-2 bg-white/10"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  className="p-3 rounded-xl border border-white/5 bg-white/5 text-gray-300 hover:text-white hover:border-purple-500/30 transition-all duration-300 cursor-pointer shadow-md"
                  aria-label="Next Slide"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Concert Lineup Info Block */}
      <div className="p-8 rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl max-w-3xl mx-auto text-center shadow-2xl">
        <Star size={24} className="text-purple-400 mx-auto mb-4 animate-pulse" />
        <h3 className="text-lg font-bold font-display text-white mb-2 uppercase tracking-wide">
          Guest Artists & Lineup
        </h3>
        <p className="text-xs text-gray-500 font-mono leading-relaxed max-w-md mx-auto">
          The official lineup is classified for surprise metrics. Announcements regarding headliners will stream through the college's social credentials.
        </p>
      </div>

    </motion.div>
  );
}
