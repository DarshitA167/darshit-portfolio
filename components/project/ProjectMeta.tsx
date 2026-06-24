import { Project } from "@/types/project";
import { RevealGroup, RevealGroupItem } from "@/components/motion/RevealGroup";

interface ProjectMetaProps {
  project: Project;
}

export function ProjectMeta({ project }: ProjectMetaProps) {
  return (
    <section className="px-4 md:px-8 py-24 border-t border-white/5 bg-[#07090B]">
      <div className="mx-auto w-full max-w-7xl">
        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          <RevealGroupItem className="flex flex-col gap-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#7B838C]">Disciplines</h4>
            <ul className="flex flex-col gap-2">
              {project.disciplines.map(d => (
                <li key={d} className="text-[#F4F1E8] text-sm md:text-base">{d}</li>
              ))}
            </ul>
          </RevealGroupItem>

          <RevealGroupItem className="flex flex-col gap-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#7B838C]">Stack</h4>
            <ul className="flex flex-col gap-2">
              {project.stack.map(s => (
                <li key={s} className="text-[#F4F1E8] text-sm md:text-base">{s}</li>
              ))}
            </ul>
          </RevealGroupItem>

          <RevealGroupItem className="flex flex-col gap-4 lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#7B838C]">Key Outcomes</h4>
            <div className="grid grid-cols-2 gap-8">
               {project.outcomes.map((outcome, idx) => (
                 <div key={idx} className="flex flex-col gap-2">
                    <span className="font-display text-4xl text-[#C7A46A]">{outcome.value}</span>
                    <span className="text-[#F4F1E8] font-medium">{outcome.label}</span>
                    {outcome.context && (
                      <span className="text-[#7B838C] text-sm leading-snug">{outcome.context}</span>
                    )}
                 </div>
               ))}
            </div>
          </RevealGroupItem>
          
        </RevealGroup>
      </div>
    </section>
  );
}
