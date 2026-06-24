"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { getAllProjects } from "@/lib/data/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

import { ProjectSlideshow } from "@/components/project/ProjectSlideshow";

export function ProjectShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const projects = getAllProjects();
  const prefersReduced = useReducedMotion();

  useGSAP(() => {
    const prefersReducedMotion = prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = gsap.utils.toArray<HTMLElement>(".project-card");

    cards.forEach((card) => {
      const overlay = card.querySelector(".project-overlay");

      if (overlay) {
        gsap.fromTo(
          overlay,
          { 
            opacity: 0, 
            y: prefersReducedMotion ? 0 : 80,
            filter: prefersReducedMotion ? "none" : "blur(15px)"
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.6,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (!prefersReducedMotion) {
        // Parallax translations on mockups/slideshow
        const slideshow = card.querySelector(".project-slideshow-parallax");
        if (slideshow) {
          gsap.fromTo(
            slideshow,
            { y: 35 },
            {
              y: -35,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // Parallax translations on architecture diagrams
        const diagram = card.querySelector(".project-diagram-parallax");
        if (diagram) {
          gsap.fromTo(
            diagram,
            { y: 25 },
            {
              y: -25,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }
    });
  }, { scope: containerRef, dependencies: [prefersReduced] });

  // Custom visual diagram structures matching visual style tokens
  const getArchitectureDiagram = (slug: string) => {
    switch (slug) {
      case "trustgrid":
        return (
          <div className="flex flex-col gap-3 p-6 border border-white/[0.06] rounded-md bg-white/[0.02] text-xs font-mono">
            <h4 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A] mb-2">
              System Architecture Flow
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-[0.7rem]">
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">Target</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">Nmap</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">OWASP ZAP</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">SSLyze</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-[#00FF88] border-[#00FF88]/20">Analysis Engine</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">PDF Report</span>
            </div>
          </div>
        );
      case "chakra-x":
        return (
          <div className="flex flex-col gap-3 p-6 border border-white/[0.06] rounded-md bg-white/[0.02] text-xs font-mono">
            <h4 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A] mb-2">
              System Architecture Flow
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-[0.7rem]">
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">React Frontend</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-[#00FF88] border-[#00FF88]/20">Django API</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">ML Models</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">Security Modules</span>
              <span className="text-[#00FF88]">→</span>
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] rounded text-white">Database</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative bg-[#050505] py-32 md:py-48"
    >
      {/* Section header */}
      <div className="px-6 md:px-12 mb-20 md:mb-32 mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88] mb-4">
            Selected Work
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold tracking-[-0.04em] leading-[0.9] text-white">
            Projects that
            <br />
            <span className="text-[#A1A1AA]">define the craft.</span>
          </h2>
        </Reveal>
      </div>

      {/* Projects */}
      <div className="flex flex-col gap-48 md:gap-72">
        {projects.map((project, i) => {
          const number = (i + 1).toString().padStart(2, "0");
          return (
            <div
              key={project.slug}
              className="project-card relative w-full border-t border-white/[0.06] pt-28 md:pt-40"
            >
              {/* Content Stack */}
              <div 
                className="project-overlay relative z-10 w-full px-6 md:px-12 mx-auto max-w-6xl flex flex-col gap-12 md:gap-16"
                style={{ willChange: prefersReduced ? "auto" : "transform, opacity, filter" }}
              >
                
                {/* 1. Header Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-8 flex flex-col gap-3">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88]">
                      {project.category.replace("-", " ")} / {project.year}
                    </p>
                    <h3 className="text-4xl md:text-5xl font-display font-bold tracking-[-0.04em] text-white leading-[0.9]">
                      <span className="text-[#71717A] mr-4 font-mono text-3xl md:text-4xl">{number}</span>
                      {project.title}
                    </h3>
                    <p className="text-lg md:text-xl text-[#A1A1AA] font-light leading-snug max-w-2xl">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-[0.65rem] font-mono uppercase tracking-wider border border-white/[0.08] rounded-full text-[#A1A1AA] bg-white/[0.01]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 2. Full-Width Showcase (Twice as large!) */}
                <div 
                  className="w-full project-slideshow-parallax rounded-xl overflow-hidden"
                  style={{ willChange: prefersReduced ? "auto" : "transform" }}
                >
                  <ProjectSlideshow project={project} />
                </div>

                {/* 3. Details Row (Two-column details under the showcase) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                  
                  {/* Left Column: Problem, Outcomes, Description */}
                  <div className="lg:col-span-6 flex flex-col gap-8">
                    <div className="flex flex-col gap-3">
                      <h4 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A]">
                        Overview
                      </h4>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2.5 p-5 border border-white/[0.06] rounded-md bg-white/[0.01]">
                        <h4 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A]">
                          The Problem
                        </h4>
                        <p className="text-xs text-[#A1A1AA] leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2.5 p-5 border border-white/[0.06] rounded-md bg-white/[0.01]">
                        <h4 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A]">
                          Key Outcomes
                        </h4>
                        <div className="flex flex-col gap-3">
                          {project.outcomes.map((outcome, idx) => (
                            <div key={idx} className="flex items-baseline gap-2">
                              <span className="font-display text-2xl text-[#00FF88] font-bold shrink-0">
                                {outcome.value}
                              </span>
                              <span className="text-[0.65rem] text-[#A1A1AA] truncate">
                                {outcome.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Approach and Flowchart */}
                  <div className="lg:col-span-6 flex flex-col gap-8">
                    <div className="flex flex-col gap-3 p-6 border border-white/[0.06] rounded-md bg-white/[0.02]">
                      <h4 className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A]">
                        Project Approach
                      </h4>
                      <ul className="flex flex-col gap-3">
                        {project.approach.map((step, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-[#A1A1AA] leading-relaxed">
                            <span className="text-[#00FF88] font-mono text-xs mt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div 
                      className="project-diagram-parallax"
                      style={{ willChange: prefersReduced ? "auto" : "transform" }}
                    >
                      {getArchitectureDiagram(project.slug)}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
