"use client";

import { skillCategories } from "@/lib/data/skills";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealGroupItem } from "@/components/motion/RevealGroup";

export function SkillsScene() {
  return (
    <section id="skills" className="relative px-6 md:px-12 py-32 md:py-48 bg-[#050505]">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88] mb-4">
            Technical Arsenal
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-bold tracking-[-0.04em] leading-[0.9] text-white mb-20 md:mb-32">
            Tools of
            <br />
            <span className="text-[#A1A1AA]">the trade.</span>
          </h2>
        </Reveal>

        <div className="flex flex-col gap-20 md:gap-28">
          {skillCategories.map((category) => (
            <div key={category.id}>
              <Reveal>
                <div className="flex items-center gap-6 mb-10">
                  <h3 className="text-xl md:text-2xl text-white font-semibold tracking-tight whitespace-nowrap">
                    {category.title}
                  </h3>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-white/[0.08] to-transparent" />
                </div>
              </Reveal>

              <RevealGroup
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                staggerDelay={0.05}
              >
                {category.skills.map((skill) => (
                  <RevealGroupItem key={skill.name}>
                    <div className="group relative flex flex-col p-5 border border-white/[0.06] bg-[#0D0D0D] rounded-md transition-all duration-300 hover:border-[#00FF88]/30 hover:bg-[#00FF88]/[0.03] cursor-default overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#00FF88] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <h4 className="font-mono text-sm text-white mb-2 group-hover:text-[#00FF88] transition-colors duration-300">
                        {skill.name}
                      </h4>
                      <p className="text-xs text-[#71717A] leading-snug group-hover:text-[#A1A1AA] transition-colors duration-300">
                        {skill.context}
                      </p>
                    </div>
                  </RevealGroupItem>
                ))}
              </RevealGroup>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
