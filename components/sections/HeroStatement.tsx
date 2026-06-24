import { Reveal } from "@/components/motion/Reveal";

interface HeroStatementProps {
  label: string;
  headline: string;
  lede: string;
}

export function HeroStatement({ label, headline, lede }: HeroStatementProps) {
  return (
    <section className="min-h-screen px-4 md:px-8 py-32 flex items-end">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-full lg:col-span-10 lg:col-start-2 flex flex-col gap-8">
          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-widest text-[#8FE8FF]">
              {label}
            </p>
          </Reveal>
          
          <Reveal delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-[#F4F1E8] leading-[0.88]">
              {headline}
            </h1>
          </Reveal>
          
          <Reveal delay={0.3}>
            <p className="max-w-2xl text-lg md:text-xl text-[#AEB6BE] leading-relaxed">
              {lede}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
