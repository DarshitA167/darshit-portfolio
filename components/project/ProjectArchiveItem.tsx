import Link from "next/link";
import { Project } from "@/types/project";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";

interface ProjectArchiveItemProps {
  project: Project;
  index: number;
}

export function ProjectArchiveItem({ project, index }: ProjectArchiveItemProps) {
  const number = (index + 1).toString().padStart(2, '0');

  return (
    <article className="group grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6 lg:gap-8 border-t border-white/10 py-12 md:py-24">
      {/* Meta side (Desktop: Left) */}
      <div className="col-span-full lg:col-span-4 flex flex-col justify-between">
        <div className="flex flex-col gap-6">
          <Reveal delay={0.1}>
            <p className="font-display text-4xl text-[#7B838C] font-light">{number}.</p>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="flex flex-col gap-2">
              <h3 className="text-3xl md:text-4xl text-[#F4F1E8] font-medium tracking-tight">
                <Link href={`/projects/${project.slug}`} className="hover:text-[#8FE8FF] transition-colors duration-300">
                  {project.title}
                </Link>
              </h3>
              <p className="font-mono text-sm text-[#8FE8FF] tracking-wide">
                {project.category.replace("-", " ").toUpperCase()}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="hidden lg:flex flex-col gap-4 mt-12">
            <p className="text-[#AEB6BE] leading-relaxed max-w-sm">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.disciplines.map(d => (
                <span key={d} className="px-3 py-1 text-xs font-mono border border-white/10 rounded-full text-[#AEB6BE]">
                  {d}
                </span>
              ))}
            </div>
            
            <Link 
              href={`/projects/${project.slug}`}
              className="inline-flex mt-6 items-center w-max h-11 rounded-full border border-white/15 bg-white/[0.04] px-6 font-mono text-xs uppercase tracking-widest text-[#F4F1E8] transition duration-300 ease-in-out hover:bg-white/[0.08] hover:border-white/30"
            >
              Explore Project
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Image Side (Desktop: Right) */}
      <div className="col-span-full lg:col-span-8 lg:col-start-5 h-[400px] md:h-[500px] lg:h-[650px] relative overflow-hidden rounded-md group-hover:shadow-[0_0_40px_rgba(143,232,255,0.1)] transition-shadow duration-700">
        <Link href={`/projects/${project.slug}`} className="block w-full h-full cursor-pointer">
          <div className="absolute inset-0 bg-[#030405]/20 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
          
          {project.media[0] && (
            <ParallaxImage 
              src={project.media[0].src} 
              alt={project.media[0].alt} 
              priority={index === 0}
              className="transform group-hover:scale-[1.02] transition-transform duration-[1.2s] ease-[cubic-bezier(0.21,0.47,0.32,0.98)]"
            />
          )}
        </Link>
      </div>
      
      {/* Mobile Meta (bottom) */}
      <div className="col-span-full lg:hidden flex flex-col gap-4 mt-2">
        <p className="text-[#AEB6BE] leading-relaxed">
          {project.summary}
        </p>
        <Link 
          href={`/projects/${project.slug}`}
          className="inline-flex items-center justify-center h-11 w-full rounded-full border border-white/15 bg-white/[0.04] font-mono text-xs uppercase tracking-widest text-[#F4F1E8]"
        >
          Explore Project
        </Link>
      </div>
    </article>
  );
}
