import { skillCategories } from "@/lib/data/skills";
import { RevealGroup, RevealGroupItem } from "@/components/motion/RevealGroup";
import { SkillNode } from "@/components/ui/SkillNode";
import { Reveal } from "@/components/motion/Reveal";

interface SkillsMatrixProps {
  label: string;
}

export function SkillsMatrix({ label }: SkillsMatrixProps) {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        
        <aside className="col-span-full font-mono text-xs text-[#7B838C] uppercase tracking-wider lg:col-span-3 pb-12 lg:pb-0">
          <Reveal>{label}</Reveal>
        </aside>

        <div className="col-span-full lg:col-span-9 flex flex-col gap-16 md:gap-24">
          {skillCategories.map((category) => (
            <div key={category.id} className="flex flex-col gap-8">
              <Reveal>
                <div className="flex items-center gap-4">
                  <h3 className="text-xl md:text-2xl text-[#F4F1E8] font-medium tracking-tight">
                    {category.title}
                  </h3>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-white/10 to-transparent" />
                </div>
              </Reveal>

              <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" staggerDelay={0.05}>
                {category.skills.map((skill) => (
                  <RevealGroupItem key={skill.name}>
                    <SkillNode skill={skill} />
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
