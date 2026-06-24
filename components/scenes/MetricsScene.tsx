"use client";

import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";

const metrics = [
  { id: "m1", value: 10, suffix: "+", label: "PortSwigger Labs" },
  { id: "m2", value: 8, suffix: "+", label: "Months Internship" },
  { id: "m3", value: 5, suffix: "+", label: "Major Projects" },
  { id: "m4", value: 10, suffix: "+", label: "Security Tools" },
];

export function MetricsScene() {
  return (
    <section className="relative px-6 md:px-12 py-32 md:py-48 bg-[#0D0D0D] border-y border-white/[0.04]">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88] mb-4 text-center">
            Impact
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mt-16">
          {metrics.map((metric, i) => (
            <Reveal key={metric.id} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="flex items-baseline gap-1">
                  <AnimatedCounter
                    value={metric.value}
                    className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter text-white font-bold"
                  />
                  <span className="font-display text-3xl md:text-5xl text-[#00FF88] font-bold">
                    {metric.suffix}
                  </span>
                </div>
                <p className="font-mono text-[0.65rem] tracking-[0.16em] text-[#71717A] uppercase">
                  {metric.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
