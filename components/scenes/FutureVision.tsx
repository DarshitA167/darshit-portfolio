"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const visionStatements = [
  "Building secure systems.",
  "Exploring intelligent technologies.",
  "Creating meaningful products.",
];

export function FutureVision() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const texts = gsap.utils.toArray<HTMLElement>(".vision-text");

    texts.forEach((text, i) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: text,
          start: "top center",
          end: "bottom center",
          scrub: 0.6,
        },
      });

      tl.fromTo(
        text.querySelector(".vision-content"),
        { opacity: 0, y: 60, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1 }
      );

      if (i < texts.length - 1) {
        tl.to(
          text.querySelector(".vision-content"),
          { opacity: 0, y: -30, duration: 0.5 },
          0.7
        );
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative bg-[#050505]">
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00FF88]/[0.03] blur-[120px] pointer-events-none"
      />

      {visionStatements.map((text, i) => (
        <div
          key={i}
          className="vision-text h-[80vh] min-h-[500px] flex items-center justify-center px-6 md:px-12"
        >
          <div className="vision-content max-w-5xl text-center">
            <p className="font-display text-[clamp(2.2rem,5.5vw,5.5rem)] font-bold tracking-[-0.04em] leading-[0.95] text-white">
              {text}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
