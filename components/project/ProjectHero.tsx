"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/motion/Reveal";
import { Project } from "@/types/project";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion && containerRef.current && imageRef.current) {
       gsap.to(imageRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-screen min-h-[800px] w-full overflow-hidden flex flex-col justify-end pb-16 md:pb-24 px-4 md:px-8">
      {/* Background Parallax Image */}
      <div className="absolute inset-0 z-0 bg-[#07090B]">
        {project.media[0] && (
          <Image
            ref={imageRef}
            src={project.media[0].src}
            alt={project.media[0].alt}
            fill
            priority
            className="object-cover opacity-40 mix-blend-screen scale-110"
            sizes="100vw"
          />
        )}
        {/* Gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030405] via-[#030405]/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6">
        <div className="col-span-full lg:col-span-10 lg:col-start-2 flex flex-col gap-8">
          <Reveal delay={0.1}>
             <p className="font-mono text-xs uppercase tracking-widest text-[#8FE8FF]">
              {project.category.replace("-", " ")} / {project.year}
            </p>
          </Reveal>
          
          <Reveal delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-[10rem] font-medium tracking-tight text-[#F4F1E8] leading-[0.85] -ml-1 md:-ml-2">
              {project.title}
            </h1>
          </Reveal>
          
          <Reveal delay={0.3}>
            <p className="max-w-2xl text-xl md:text-2xl text-[#AEB6BE] font-light leading-snug">
              {project.subtitle}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
