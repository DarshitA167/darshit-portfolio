import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { RevealGroup, RevealGroupItem } from "@/components/motion/RevealGroup";

interface Metric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

interface MetricsGridProps {
  metrics: Metric[];
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32 bg-[#07090B] border-y border-white/5">
      <div className="mx-auto w-full max-w-7xl">
        <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10" staggerDelay={0.15}>
          {metrics.map((metric) => (
            <RevealGroupItem key={metric.id} className="flex flex-col items-center justify-center gap-4 pt-12 md:pt-0 first:pt-0">
              <div className="flex items-baseline gap-1 text-[#F4F1E8]">
                <AnimatedCounter 
                  value={metric.value} 
                  className="font-display text-6xl lg:text-8xl tracking-tighter"
                />
                <span className="font-display text-4xl lg:text-6xl text-[#C7A46A]">
                  {metric.suffix}
                </span>
              </div>
              <p className="font-mono text-sm tracking-widest text-[#7B838C] uppercase text-center max-w-[200px]">
                {metric.label}
              </p>
            </RevealGroupItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
