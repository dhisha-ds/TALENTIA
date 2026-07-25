import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Zap, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Timeline() {
  const timelineDays = [
    {
      date: "March 14",
      day: "DAY 01",
      title: "The Genesis & Star Power",
      description: "Step into the corporate runway with style and power, followed by a mind-blowing, high-energy live concert experience featuring surprise star guests.",
      events: ["Corporate Walk", "Concert Night"],
      color: "from-cyan-500 to-purple-600",
      accent: "cyan",
      shadow: "shadow-2xl",
      borderColor: "group-hover:border-cyan-500/40",
      btnGlow: "bg-white/10 text-cyan-300 hover:bg-white/20 border-white/12",
      icon: <Zap size={20} className="text-cyan-400" />,
      path: "/march14",
    },
    {
      date: "March 15",
      day: "DAY 02",
      title: "Battle of the Titans",
      description: "A colossal display of raw talent. Witness the heaviest bands, dramatic choreography warfare, drone alignment shows, and a spectacular visual closing live concert.",
      events: ["Battle of Bands", "Variety Show", "Choreo War", "Drone Show", "Closing Concert"],
      color: "from-purple-600 to-pink-500",
      accent: "pink",
      shadow: "shadow-2xl",
      borderColor: "group-hover:border-pink-500/40",
      btnGlow: "bg-white/10 text-pink-300 hover:bg-white/20 border-white/12",
      icon: <Star size={20} className="text-pink-400" />,
      path: "/march15",
    },
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden" id="timeline-section">
      {/* Background glow spot removed to match modern non-glowing aesthetic */}

      <div className="max-w-6xl mx-auto relative">
        {/* Section Title */}
        <div className="text-center mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-gray-400">
              EXPLORE THE TIMELINE
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold font-display tracking-tight text-white mb-4"
          >
            CHOOSE YOUR DESTINY
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 mx-auto rounded-full" />
        </div>

        {/* Timeline Grid layout (split on large screen) */}
        <div className="relative">
          {/* Animated line down the middle for desktop */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[2px] bg-white/5 -translate-x-1/2">
            <motion.div
              animate={{
                top: ["0%", "100%"],
                height: ["10%", "30%", "10%"],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-0 w-full bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 rounded-full"
            />
          </div>

          {/* Cards */}
          <div className="space-y-16 md:space-y-24 relative z-10">
            {timelineDays.map((day, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={day.day}
                  className={`flex flex-col md:flex-row items-center ${
                    isEven ? "" : "md:flex-row-reverse"
                  } gap-8 md:gap-16`}
                >
                  {/* Left/Right Side Card */}
                  <div className="w-full md:w-1/2 flex justify-center">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, type: "spring", bounce: 0.2 }}
                      className="group w-full max-w-lg"
                    >
                      <Link to={day.path} className="block cursor-pointer">
                        <div className={`relative rounded-3xl border bg-white/[0.04] border-white/12 backdrop-blur-2xl p-8 transition-all duration-500 ${day.borderColor} ${day.shadow} hover:translate-y-[-6px] hover:bg-white/[0.08]`}>
                          {/* Top Tag */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                              {day.day}
                            </span>
                            <div className="p-2 rounded-xl bg-white/5">
                              {day.icon}
                            </div>
                          </div>

                          {/* Large Date Title */}
                          <h3 className="text-2xl font-bold font-display tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300 mb-1">
                            {day.date}
                          </h3>
                          
                          {/* Day Theme */}
                          <p className="text-sm font-medium text-gray-300 font-sans tracking-wide mb-3">
                            {day.title}
                          </p>
                          
                          {/* Paragraph Description */}
                          <p className="text-sm text-gray-300 font-sans leading-relaxed mb-6">
                            {day.description}
                          </p>

                          {/* Quick Highlight Bubbles */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {day.events.map((evt) => (
                              <span
                                key={evt}
                                className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300"
                              >
                                {evt}
                              </span>
                            ))}
                          </div>

                          {/* Large bottom gradient line */}
                          <div className={`absolute bottom-0 left-8 right-8 h-[2px] bg-gradient-to-r ${day.color} opacity-30 group-hover:opacity-100 transition-opacity duration-500`} />
                        </div>
                      </Link>
                    </motion.div>
                  </div>

                  {/* Central Timeline Sphere */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 justify-center items-center">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-12 h-12 rounded-full border border-white/10 bg-[#09090c] flex items-center justify-center z-20 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                    >
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${day.color} animate-pulse`} />
                    </motion.div>
                  </div>

                  {/* Opposite Filler (Invisible on mobile, structural on desktop) */}
                  <div className="hidden md:block w-1/2">
                    <div className="flex flex-col items-center justify-center select-none opacity-20 group-hover:opacity-40 transition-opacity">
                      <span className="text-[8vw] font-black font-display tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white/10 to-transparent">
                        {day.date.split(" ")[1]}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
