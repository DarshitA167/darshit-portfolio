"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "framer-motion";

export function CinematicOpening() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (hasAnimated || !containerRef.current) return;
    setHasAnimated(true);

    const prefersReducedMotion = prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.set(".opening-name", { 
        opacity: 0, 
        y: prefersReducedMotion ? 0 : 60,
        filter: prefersReducedMotion ? "none" : "blur(15px)"
      })
        .set(".opening-role", { 
          opacity: 0, 
          y: prefersReducedMotion ? 0 : 30,
          filter: prefersReducedMotion ? "none" : "blur(8px)"
        })
        .set(".opening-scroll", { opacity: 0 })
        .set(".opening-grid", { opacity: 0 })
        .set(".opening-meta", { 
          opacity: 0, 
          y: prefersReducedMotion ? 0 : 20,
          filter: prefersReducedMotion ? "none" : "blur(4px)"
        });

      // Ambient grid fades in
      tl.to(".opening-grid", { opacity: 0.6, duration: 2, ease: "power2.inOut" }, 0.3);

      // Name reveals with cinematic timing
      tl.to(".opening-name", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.6,
        stagger: 0.15,
        ease: "power4.out",
      }, 1.2);

      // Pause — let the name breathe
      tl.to({}, { duration: 0.8 });

      // Roles stagger in
      tl.to(".opening-role", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Meta info
      tl.to(".opening-meta", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.8,
        stagger: 0.1,
      }, "-=0.4");

      // Scroll indicator
      tl.to(".opening-scroll", {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
      }, "-=0.3");

    }, containerRef);

    // Mouse-move parallax handler
    const handleMouseMove = (e: MouseEvent) => {
      const prefersReducedMotion = prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xPercent = (clientX / innerWidth) - 0.5;
      const yPercent = (clientY / innerHeight) - 0.5;

      gsap.to(".opening-grid", {
        x: xPercent * -30,
        y: yPercent * -30,
        duration: 1.5,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(".opening-glow", {
        x: xPercent * -60,
        y: yPercent * -60,
        duration: 2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [hasAnimated, prefersReduced]);

  return (
    <section
      ref={containerRef}
      className="relative h-dvh min-h-[700px] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Ambient grid background */}
      <div 
        className="opening-grid ambient-grid absolute inset-0 opacity-0" 
        style={{ willChange: prefersReduced ? "auto" : "transform" }}
      />

      {/* Subtle radial glow */}
      <div
        aria-hidden
        className="opening-glow absolute w-[800px] h-[800px] rounded-full bg-[#00FF88]/[0.04] blur-[150px] pointer-events-none"
        style={{
          left: "calc(50% - 400px)",
          top: "calc(50% - 400px)",
          willChange: prefersReduced ? "auto" : "transform",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Name */}
        <h1 className="font-display font-bold uppercase leading-[0.85] tracking-[-0.06em]">
          <span 
            className="opening-name block text-[clamp(3.5rem,14vw,14rem)] text-white"
            style={{ willChange: prefersReduced ? "auto" : "transform, opacity, filter" }}
          >
            Darshit
          </span>
          <span 
            className="opening-name block text-[clamp(3.5rem,14vw,14rem)] text-[#A1A1AA]"
            style={{ willChange: prefersReduced ? "auto" : "transform, opacity, filter" }}
          >
            Ayar
          </span>
        </h1>

        {/* Roles */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 border-y border-white/[0.08] py-5 max-w-2xl">
          {["Cybersecurity Engineer", "AI Builder", "Founder"].map(
            (role, i) => (
              <p
                key={role}
                className="opening-role font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#A1A1AA]"
                style={{ willChange: prefersReduced ? "auto" : "transform, opacity, filter" }}
              >
                <span className="mr-2 text-[#71717A]">0{i + 1}</span>
                {role}
              </p>
            )
          )}
        </div>

        {/* Meta */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a 
            href="#projects" 
            className="opening-meta btn-primary"
            style={{ willChange: prefersReduced ? "auto" : "transform, opacity, filter" }}
          >
            <span>View Work</span>
          </a>
          <a
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="opening-meta btn-secondary"
            style={{ willChange: prefersReduced ? "auto" : "transform, opacity, filter" }}
          >
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="opening-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#71717A]">
          Scroll to Begin
        </span>
        <div className="scroll-indicator w-[1px] h-8 bg-gradient-to-b from-[#00FF88]/60 to-transparent" />
      </div>
    </section>
  );
}
