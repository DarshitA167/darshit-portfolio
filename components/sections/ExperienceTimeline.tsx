"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/motion/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExperienceNode {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

interface ExperienceTimelineProps {
  label: string;
  items: ExperienceNode[];
}

export function ExperienceTimeline({ label, items }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion && containerRef.current && lineRef.current) {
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
    } else if (lineRef.current) {
       // Fallback if reduced motion
       gsap.set(lineRef.current, { scaleY: 1 });
    }
  }, { scope: containerRef });

  return (
    <section className="px-4 md:px-8 py-24 md:py-32 overflow-hidden" ref={containerRef}>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        <aside className="col-span-full font-mono text-xs text-[#7B838C] uppercase tracking-wider lg:col-span-3 pb-12 lg:pb-0">
          <Reveal>{label}</Reveal>
        </aside>

        <div className="col-span-full lg:col-span-9 relative">
          {/* Vertical Track line */}
          <div className="absolute left-0 top-2 bottom-0 w-[1px] bg-white/5" />
          
          {/* Animated Draw line */}
          <div 
            ref={lineRef}
            className="absolute left-0 top-2 bottom-0 w-[1px] bg-[#8FE8FF] origin-top shadow-[0_0_8px_rgba(143,232,255,0.4)]" 
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-16 md:gap-24 pl-8 md:pl-12">
            {items.map((item, index) => (
              <div key={item.id} className="relative group">
                {/* Node indicator */}
                <div className="absolute -left-[36px] md:-left-[52px] top-1.5 w-[9px] h-[9px] rounded-full border border-[#8FE8FF] bg-[#030405] transition-colors duration-500 group-hover:bg-[#8FE8FF] shadow-[0_0_4px_rgba(143,232,255,0.5)] z-10" />
                
                <Reveal delay={0.1}>
                  <div className="flex flex-col gap-2 mb-4">
                    <p className="font-mono text-xs text-[#AEB6BE]">{item.period}</p>
                    <h3 className="text-2xl md:text-3xl text-[#F4F1E8] font-medium tracking-tight">
                      {item.role}
                    </h3>
                    <p className="text-[#8FE8FF] font-mono text-sm tracking-wide">
                      {item.company}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <p className="text-base text-[#AEB6BE] leading-relaxed max-w-2xl">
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
