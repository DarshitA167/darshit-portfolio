import { Reveal } from "@/components/motion/Reveal";

interface AboutNarrativeProps {
  label: string;
  content: string[];
}

export function AboutNarrative({ label, content }: AboutNarrativeProps) {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        <aside className="col-span-full font-mono text-xs text-[#7B838C] uppercase tracking-wider lg:col-span-3 pb-8 lg:pb-0">
          <Reveal>
            {label}
          </Reveal>
        </aside>
        <div className="col-span-full lg:col-span-7 lg:col-start-5 space-y-8">
          {content.map((paragraph, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <p className="text-base md:text-lg text-[#AEB6BE] leading-relaxed">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
