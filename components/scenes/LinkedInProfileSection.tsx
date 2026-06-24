"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticTarget } from "@/components/motion/MagneticTarget";
import { LinkedInBadge } from "@/components/ui/LinkedInBadge";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function LinkedInProfileSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(() => {
    const prefersReducedMotion = prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (containerRef.current) {
      // Reveal items
      gsap.fromTo(
        containerRef.current.querySelectorAll(".linkedin-reveal"),
        {
          opacity: 0,
          y: prefersReducedMotion ? 0 : 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      if (!prefersReducedMotion) {
        // Organic slow float for the glassmorphic card
        gsap.to(".linkedin-floating-card", {
          y: -12,
          rotation: 0.8,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Background parallax scroll
        gsap.fromTo(
          ".linkedin-glow",
          { y: -60 },
          {
            y: 60,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }
  }, { scope: containerRef, dependencies: [prefersReduced] });

  return (
    <section
      ref={containerRef}
      id="presence"
      className="relative px-6 md:px-12 py-32 md:py-48 bg-[#0D0D0D] border-t border-white/[0.04] overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="linkedin-glow absolute w-[500px] h-[500px] rounded-full bg-[#00FF88]/[0.02] blur-[120px] pointer-events-none"
        style={{
          left: "calc(25% - 250px)",
          top: "calc(50% - 250px)",
          willChange: prefersReduced ? "auto" : "transform",
        }}
      />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Descriptive Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="linkedin-reveal font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88]">
              08 / Professional Presence
            </p>
            
            <h2 className="linkedin-reveal font-display text-[clamp(2.5rem,5vw,5rem)] font-bold tracking-[-0.04em] leading-[0.9] text-white">
              PROFESSIONAL
              <br />
              <span className="text-[#A1A1AA]">PROFILE</span>
            </h2>

            <p className="linkedin-reveal text-[#A1A1AA] text-lg leading-relaxed max-w-xl">
              Connect with me on LinkedIn to explore my experience, projects, achievements, certifications, and professional journey.
            </p>

            <div className="linkedin-reveal mt-4">
              <MagneticTarget>
                <a
                  href="https://in.linkedin.com/in/darshitayar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                >
                  <span>View Full LinkedIn Profile</span>
                </a>
              </MagneticTarget>
            </div>
          </div>

          {/* Right Column: Glassmorphic Badge Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="linkedin-reveal w-full max-w-[380px]">
              <div 
                className="linkedin-floating-card w-full p-6 rounded-2xl bg-white/[0.01] backdrop-blur-md border border-white/[0.06] shadow-[0_24px_80px_rgba(0,0,0,0.8)] flex items-center justify-center min-h-[350px]"
                style={{ willChange: prefersReduced ? "auto" : "transform" }}
              >
                <LinkedInBadge />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
