"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/motion/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const milestones = [
  {
    id: "edu",
    period: "2023 — 2027",
    title: "LJ University",
    subtitle: "Computer Engineering",
    description:
      "Building a strong foundation in systems architecture, data structures, and network security while pursuing independent research in AI-driven defense systems.",
  },
  {
    id: "club",
    period: "Apr 2026 — Present",
    title: "Founder & President",
    subtitle: "Chakra Cyber Club · Ahmedabad, India",
    description:
      "Founded and currently lead Chakra Cyber Club, a student-driven cybersecurity community. Organized hands-on workshops and training sessions, mentored members, and managed club operations and strategy to create collaborative opportunities for skill development.",
  },
  {
    id: "intern-1",
    period: "Jan 2026 — Apr 2026",
    title: "Cybersecurity Intern",
    subtitle: "Orange Technolab Pvt Ltd",
    description:
      "Conducted vulnerability assessments and penetration testing across web applications. Developed custom automation scripts to accelerate the discovery of security misconfigurations and reinforced defensive architectures.",
  },
  {
    id: "intern-2",
    period: "Sep 2025 — Dec 2025",
    title: "Full Stack Development Internship",
    subtitle: "Orange Technolab Pvt Ltd",
    description:
      "Architected and deployed highly responsive web applications. Merged complex backend infrastructure with polished, user-centric frontend experiences, ensuring performance, scalability, and security from the ground up.",
  },
  {
    id: "projects",
    period: "Ongoing",
    title: "Technical Projects & Research",
    subtitle: "TrustGrid · Chakra X · PortSwigger Labs",
    description:
      "Building zero-trust architectures, autonomous threat-hunting agents, and systematically proving offensive capability through elite web security challenges.",
  },
];

export function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      if (lineRef.current) gsap.set(lineRef.current, { scaleY: 1 });
      return;
    }

    if (containerRef.current && lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative px-6 md:px-12 py-32 md:py-48 bg-[#050505]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <Reveal>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88] mb-4">
            My Journey
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold tracking-[-0.04em] leading-[0.9] text-white mb-20 md:mb-32">
            Education. Experience.
            <br />
            <span className="text-[#A1A1AA]">Growth.</span>
          </h2>
        </Reveal>

        <div className="relative">
          {/* Track */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[1px] bg-white/[0.06]" />
          {/* Animated draw line */}
          <div
            ref={lineRef}
            className="absolute left-0 md:left-8 top-0 bottom-0 w-[1px] bg-[#00FF88] origin-top shadow-[0_0_8px_rgba(0,255,136,0.4)]"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-20 md:gap-28 pl-8 md:pl-20">
            {milestones.map((item) => (
              <div key={item.id} className="relative group">
                {/* Node */}
                <div className="absolute -left-[36px] md:-left-[52px] top-1.5 w-3 h-3 rounded-full border-2 border-[#00FF88] bg-[#050505] transition-colors duration-500 group-hover:bg-[#00FF88] shadow-[0_0_6px_rgba(0,255,136,0.5)] z-10" />

                <Reveal delay={0.1}>
                  <div className="flex flex-col gap-2 mb-4">
                    <p className="font-mono text-xs text-[#71717A]">{item.period}</p>
                    <h3 className="text-2xl md:text-3xl text-white font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[#00FF88] font-mono text-sm tracking-wide">
                      {item.subtitle}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <p className="text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
