import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Flame, Calendar, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "March 14", path: "/march14", label: "Day 1" },
    { name: "March 15", path: "/march15", label: "Day 2" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/[0.04] backdrop-blur-2xl border-b border-white/12 py-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
          : "bg-transparent py-6"
      }`}
      id="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Spacer to keep right-side alignment of nav items */}
        <div />

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className="relative py-2 text-sm font-medium transition-colors duration-300 tracking-wider font-display cursor-pointer"
              >
                <span className={isActive ? "text-cyan-400" : "text-gray-400 hover:text-white"}>
                  {link.name}
                </span>
                
                {/* Visual Indicators */}
                {link.label && (
                  <span className={`absolute -top-1.5 -right-6 text-[8px] font-mono px-1 rounded border uppercase ${
                    isActive 
                      ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" 
                      : "bg-white/5 border-white/10 text-gray-500"
                  }`}>
                    {link.label}
                  </span>
                )}

                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Quick Info Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm text-[10px] font-mono text-gray-400">
            <Calendar size={11} className="text-purple-400" />
            <span>March 14 - 15, 2026</span>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-300 text-gray-300 hover:text-white cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#07070a]/95 border-b border-white/5 shadow-2xl backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="flex items-center justify-between py-2 text-base font-semibold tracking-wide border-b border-white/5"
                  >
                    <span className={isActive ? "text-cyan-400" : "text-gray-300"}>
                      {link.name}
                    </span>
                    {link.label && (
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded border uppercase ${
                        isActive 
                          ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" 
                          : "bg-white/5 border-white/10 text-gray-500"
                      }`}>
                        {link.label}
                      </span>
                    )}
                  </Link>
                );
              })}
              <div className="flex items-center gap-3 py-2 mt-2 text-xs font-mono text-gray-400">
                <Sparkles size={14} className="text-pink-400" />
                <span>SRM Easwari Cultural Fest 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
