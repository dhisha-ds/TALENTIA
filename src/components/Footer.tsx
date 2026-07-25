import React from "react";
import { Link } from "react-router-dom";
import { Flame, Instagram, Youtube, Twitter, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = [
    { icon: <Instagram size={18} />, href: "https://instagram.com", label: "Instagram" },
    { icon: <Youtube size={18} />, href: "https://youtube.com", label: "YouTube" },
    { icon: <Twitter size={18} />, href: "https://twitter.com", label: "Twitter" },
    { icon: <Globe size={18} />, href: "https://srmeaswari.ac.in", label: "Website" },
  ];

  return (
    <footer className="w-full border-t border-white/5 bg-[#050505]/80 backdrop-blur-md py-12 relative overflow-hidden" id="footer">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-[10px] font-mono text-gray-400 tracking-wider">
            SRM EASWARI ENGINEERING COLLEGE
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-white/5 bg-white/5 text-gray-400 hover:text-white hover:border-cyan-500/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300 cursor-pointer"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Copyrights */}
        <div className="text-center md:text-right font-mono text-[10px] text-gray-600 tracking-wide flex flex-col gap-1">
          <span>&copy; {currentYear} TALENTIA Fest. All rights reserved.</span>
          <span>Designed with high-contrast precision.</span>
        </div>
      </div>
    </footer>
  );
}
