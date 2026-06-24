"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const statements = [
  "I build secure systems.",
  "I design intelligent solutions.",
  "I turn ideas into products.",
];

export function IntroStatements() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const panels = gsap.utils.toArray<HTMLElement>(".intro-statement");

    panels.forEach((panel, i) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          start: "top center",
          end: "bottom center",
          scrub: 0.8,
        },
      });

      tl.fromTo(
        panel.querySelector(".statement-text"),
        { opacity: 0, y: 80, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1 }
      );

      // Fade out if not the last statement
      if (i < panels.length - 1) {
        tl.to(
          panel.querySelector(".statement-text"),
          { opacity: 0, y: -40, duration: 0.5 },
          0.7
        );
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative bg-[#050505]">
      {statements.map((text, i) => (
        <div
          key={i}
          className="intro-statement h-screen flex items-center justify-center px-6 md:px-12"
        >
          <div className="statement-text max-w-5xl text-center">
            <p className="font-display text-[clamp(2rem,6vw,6rem)] font-bold tracking-[-0.04em] leading-[0.95] text-white">
              {text}
            </p>
            <div className="mt-6 mx-auto w-12 h-[1px] bg-gradient-to-r from-transparent via-[#00FF88]/50 to-transparent" />
          </div>
        </div>
      ))}
    </section>
  );
}
