"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/types/project";

interface ProjectSlideshowProps {
  project: Project;
}

export function ProjectSlideshow({ project }: ProjectSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % project.media.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + project.media.length) % project.media.length);
  };

  const currentMedia = project.media[currentIndex];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Premium Browser Mockup Container */}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0a0a0a] border border-white/[0.08] shadow-[0_24px_80px_rgba(0,0,0,0.9)] group">
        
        {/* Browser Top Window Bar */}
        <div className="absolute top-0 inset-x-0 h-10 bg-[#0d0d0d] border-b border-white/[0.06] flex items-center px-4 justify-between z-20">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
          </div>
          <div className="bg-white/[0.03] border border-white/[0.04] px-6 py-0.5 rounded-md text-[0.6rem] font-mono text-[#71717A] max-w-[200px] truncate select-none">
            {project.title.toLowerCase()}.local/{currentMedia?.alt.toLowerCase().replace(/\s+/g, "-")}
          </div>
          <div className="w-12" /> {/* Spacer */}
        </div>

        {/* Media Frame Slide Container */}
        <div className="absolute inset-0 pt-10 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full"
            >
              {currentMedia && (
                <Image
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  fill
                  className="object-contain p-2 md:p-4"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={currentIndex === 0}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Vignette Shadow Frame Overlay */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.9)] z-10" />
        </div>

        {/* Slideshow Control Paddles */}
        {project.media.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 size-10 rounded-full border border-white/[0.08] bg-black/40 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-black hover:border-white"
            >
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 size-10 rounded-full border border-white/[0.08] bg-black/40 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-black hover:border-white"
            >
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Media Details & Slide Indicators */}
      <div className="flex items-center justify-between px-2">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#00FF88]">
            Phase 0{currentIndex + 1}
          </p>
          <p className="text-sm font-medium text-white transition-colors duration-300">
            {currentMedia?.alt}
          </p>
        </div>

        {/* Bullet Progress Indicators */}
        <div className="flex items-center gap-1.5">
          {project.media.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-4 bg-[#00FF88]" : "w-1.5 bg-white/[0.12] hover:bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
