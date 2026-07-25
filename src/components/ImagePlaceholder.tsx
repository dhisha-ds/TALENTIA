import React, { useState, useRef } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ImagePlaceholderProps {
  className?: string;
  aspectRatio?: string; // e.g. "aspect-video", "aspect-[3/4]", etc.
  label?: string;
  glowColor?: "cyan" | "purple" | "pink";
}

export default function ImagePlaceholder({
  className = "",
  aspectRatio = "aspect-square",
  label = "Event Image",
  glowColor = "cyan",
}: ImagePlaceholderProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const glowStyles = {
    cyan: "border-cyan-500/20 hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    purple: "border-purple-500/20 hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    pink: "border-pink-500/20 hover:border-pink-500/50 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
  };

  const glowAccents = {
    cyan: "text-cyan-400 bg-cyan-500/10",
    purple: "text-purple-400 bg-purple-500/10",
    pink: "text-pink-400 bg-pink-500/10",
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageSrc(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div
      onClick={() => !imageSrc && fileInputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`group relative overflow-hidden rounded-2xl border bg-[#0d0d11]/40 backdrop-blur-md transition-all duration-500 cursor-pointer ${aspectRatio} ${
        isDragOver ? "scale-[0.98] border-dashed border-opacity-80" : "border-solid"
      } ${glowStyles[glowColor]} ${className}`}
      id={`image-uploader-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {imageSrc ? (
          <motion.div
            key="image"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="relative w-full h-full"
          >
            <img
              src={imageSrc}
              alt={label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark overlay for cinema feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            
            {/* Delete button */}
            <button
              onClick={handleRemove}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-black/70 hover:bg-red-500/80 text-gray-300 hover:text-white transition-colors duration-300 backdrop-blur-sm z-10 cursor-pointer"
              title="Remove image"
            >
              <X size={16} />
            </button>
            
            {/* Label Overlay */}
            <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
              <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-black/60 text-gray-300 border border-white/5 backdrop-blur-sm">
                {label}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center p-6 h-full text-center relative"
          >
            {/* Background glowing spot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-radial from-current to-transparent opacity-5 blur-3xl pointer-events-none text-white/40" />

            {/* Dotted target circle */}
            <div className={`p-4 rounded-full mb-3 transition-transform duration-500 group-hover:scale-110 ${glowAccents[glowColor]}`}>
              <Upload size={24} className="animate-pulse" />
            </div>

            <h4 className="text-sm font-semibold font-display tracking-wide text-gray-200 mb-1">
              {label}
            </h4>
            <p className="text-xs text-gray-400 font-sans max-w-[200px] leading-normal mb-1">
              Drag & drop or click to upload
            </p>
            <p className="text-[10px] text-gray-500 font-mono">
              (PNG, JPG up to 10MB)
            </p>

            {/* Subtle corner ticks */}
            <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-white/20" />
            <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-white/20" />
            <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-white/20" />
            <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-white/20" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
