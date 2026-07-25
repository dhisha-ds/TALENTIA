import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Shirt, Award, Users, Camera } from "lucide-react";
import { motion } from "motion/react";
import ImagePlaceholder from "../components/ImagePlaceholder";
import WinnerPodium from "../components/WinnerPodium";
import CardSwap, { Card } from "../components/CardSwap";
import Galaxy from "../components/Galaxy";

export default function CorporateWalk() {
  const participants = [
    { team: "Team Vogue", dept: "Computer Science Engineering", college: "SRM Easwari Engineering College" },
    { team: "Couture Syndicate", dept: "Information Technology", college: "SRM Easwari Engineering College" },
    { team: "Elegance Elite", dept: "Electronics & Communication", college: "SSN College of Engineering" },
    { team: "Apex Walkers", dept: "Artificial Intelligence & Data Science", college: "SRM Easwari Engineering College" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 font-sans"
      id="corporate-walk-details-page"
    >
      {/* Navigation */}
      <div className="mb-10">
        <Link
          to="/march14"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DAY 1 SCHEDULE</span>
        </Link>
      </div>

      {/* Title block */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Shirt size={16} className="text-cyan-400 animate-bounce" />
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
            FLAGSHIP FASHION RUNWAY
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white mb-4 uppercase">
          CORPORATE WALK
        </h1>
        <p className="text-sm md:text-base text-gray-300 max-w-xl font-sans leading-relaxed">
          Theme: "Futuristic Boardroom & Cyber-Tailoring". An avant-garde fashion presentation evaluating presence, design coordination, and stage composure.
        </p>
      </div>

      {/* 1. Large Hero Banner Uploader */}
      <div className="mb-20">
        <h3 className="text-sm font-mono text-gray-500 mb-4 uppercase tracking-widest flex items-center gap-2">
          <Camera size={14} />
          Widescreen Stage Cover
        </h3>
        <ImagePlaceholder
          label="Corporate Walk Stage Cover (Upload 21:9 Widescreen Photo)"
          aspectRatio="aspect-[21/9]"
          glowColor="cyan"
          className="shadow-[0_10px_40px_rgba(6,182,212,0.1)]"
        />
      </div>

      {/* 2. Gallery Section: Interactive CardSwap Stack */}
      <div className="mb-32 relative">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1 text-[10px] font-mono px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-3">
            <Sparkles size={12} />
            <span>EXOTIC RUNWAY STACK</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold font-display text-white tracking-tight">
            RUNWAY ARCHIVE
          </h2>
          <p className="text-sm text-gray-400 max-w-md mt-1">
            Swipe and swap through the premium departments' cyber-tailoring looks. Click to interact or upload your custom stage moments!
          </p>
        </div>

        {/* Desktop Split / Mobile Centered Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md">
              <span className="text-[10px] font-mono text-cyan-400 block mb-2 uppercase tracking-widest">RUNWAY SHOWCASE INFO</span>
              <h3 className="text-xl font-bold font-display text-white mb-2">Interactive Swap-Deck</h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light font-sans">
                The cards below represent the leading contestants of the Corporate Walk. Hover to pause the automatic slide sequence, or click to flip to the next premium custom look.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                <span className="text-xs text-gray-500 font-mono block">ACCENTS</span>
                <span className="text-sm font-semibold text-gray-200">Cyber-Tailoring</span>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                <span className="text-xs text-gray-500 font-mono block">TRANSITIONS</span>
                <span className="text-sm font-semibold text-gray-200 font-sans">GSAP Elastic</span>
              </div>
            </div>
          </div>

          {/* Right stack column */}
          <div className="lg:col-span-7 flex justify-center items-center min-h-[520px] relative overflow-visible pt-12">
            {/* Ambient Galaxy cluster behind the Card Swap */}
            <div className="absolute inset-0 -z-10 w-full h-full pointer-events-none scale-110 opacity-70">
              <Galaxy
                density={1.2}
                speed={0.6}
                glowIntensity={0.5}
                twinkleIntensity={0.4}
                rotationSpeed={0.05}
                hueShift={180} // matching cyan accent of Corporate Walk
                saturation={0.6}
              />
            </div>
            <CardSwap
              width={320}
              height={400}
              cardDistance={40}
              verticalDistance={35}
              delay={4500}
              pauseOnHover={true}
              skewAmount={4}
              easing="elastic"
            >
              <Card className="p-4 bg-white/[0.03] backdrop-blur-2xl border border-white/12 rounded-3xl shadow-2xl flex flex-col justify-between">
                <div className="h-full flex flex-col justify-between">
                  <div className="flex-1 overflow-hidden rounded-xl">
                    <ImagePlaceholder
                      label="Upload Cyber Suit Photo"
                      aspectRatio="aspect-[3/4]"
                      glowColor="cyan"
                    />
                  </div>
                  <div className="mt-4 font-mono text-center pb-2">
                    <span className="text-xs text-cyan-400 font-bold uppercase tracking-widest block">LOOK #01 — THE CYBER SUIT</span>
                    <span className="text-[10px] text-gray-500 block mt-1">Computer Science Department</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white/[0.03] backdrop-blur-2xl border border-white/12 rounded-3xl shadow-2xl flex flex-col justify-between">
                <div className="h-full flex flex-col justify-between">
                  <div className="flex-1 overflow-hidden rounded-xl">
                    <ImagePlaceholder
                      label="Upload Avant-Garde Coat Photo"
                      aspectRatio="aspect-[3/4]"
                      glowColor="purple"
                    />
                  </div>
                  <div className="mt-4 font-mono text-center pb-2">
                    <span className="text-xs text-purple-400 font-bold uppercase tracking-widest block">LOOK #02 — EXECUTIVE COAT</span>
                    <span className="text-[10px] text-gray-500 block mt-1">Information Technology</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-white/[0.03] backdrop-blur-2xl border border-white/12 rounded-3xl shadow-2xl flex flex-col justify-between">
                <div className="h-full flex flex-col justify-between">
                  <div className="flex-1 overflow-hidden rounded-xl">
                    <ImagePlaceholder
                      label="Upload Neo-Tech Gown Photo"
                      aspectRatio="aspect-[3/4]"
                      glowColor="pink"
                    />
                  </div>
                  <div className="mt-4 font-mono text-center pb-2">
                    <span className="text-xs text-pink-400 font-bold uppercase tracking-widest block">LOOK #03 — NEO-GOWN</span>
                    <span className="text-[10px] text-gray-500 block mt-1">Elegance Elite</span>
                  </div>
                </div>
              </Card>
            </CardSwap>
          </div>
        </div>
      </div>

      {/* 3. Participants Section: Creative Horizontal Cards */}
      <div className="mb-24">
        <div className="flex items-center gap-2 mb-10">
          <Users size={18} className="text-cyan-400" />
          <h3 className="text-xl font-bold font-display text-white tracking-tight">
            CONTENDING CADRES
          </h3>
          <div className="h-[1px] bg-white/5 flex-grow ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {participants.map((p, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 6 }}
              className="flex items-center gap-5 p-5 rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-2xl hover:border-cyan-500/30 hover:bg-white/[0.08] transition-all duration-300 shadow-lg"
            >
              {/* Square avatar image placeholder */}
              <div className="w-16 h-16 shrink-0">
                <ImagePlaceholder
                  label="Team Avatar"
                  aspectRatio="aspect-square"
                  glowColor={idx % 2 === 0 ? "cyan" : "purple"}
                />
              </div>

              {/* Text metadata */}
              <div className="flex-grow min-w-0">
                <span className="text-[10px] font-mono text-cyan-400 tracking-wider uppercase block mb-1">
                  {p.team}
                </span>
                <h4 className="text-sm font-semibold font-display text-gray-200 truncate mb-0.5">
                  {p.dept}
                </h4>
                <p className="text-xs text-gray-500 truncate">
                  {p.college}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4. Winner Section: Glass Podium */}
      <div className="mb-12">
        <WinnerPodium
          first="Computer Science Engineering"
          second="Information Technology"
          third="Artificial Intelligence & Data Science"
          title="Runway Walk Champions"
        />
      </div>

    </motion.div>
  );
}
