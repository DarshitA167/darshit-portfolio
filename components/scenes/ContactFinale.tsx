"use client";

import { Reveal } from "@/components/motion/Reveal";
import { MagneticTarget } from "@/components/motion/MagneticTarget";

const links = [
  { label: "Email", href: "mailto:djahir167@gmail.com", display: "djahir167@gmail.com" },
  { label: "GitHub", href: "https://github.com/DarshitA167", display: "github.com/DarshitA167" },
  { label: "LinkedIn", href: "https://linkedin.com/in/darshitayar", display: "linkedin.com/in/darshitayar" },
];

export function ContactFinale() {
  return (
    <section
      id="contact"
      className="relative px-6 md:px-12 py-32 md:py-48 bg-[#050505] overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#00FF88]/[0.03] blur-[100px] pointer-events-none"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        <Reveal>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#00FF88] mb-6">
            Get in Touch
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(3rem,8vw,9rem)] font-bold tracking-[-0.05em] leading-[0.85] text-white mb-16 md:mb-24">
            Let&apos;s build
            <br />
            <span className="text-[#A1A1AA]">something.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Links */}
          <div className="flex flex-col gap-10">
            {links.map((link, i) => (
              <Reveal key={link.label} delay={0.15 + i * 0.08}>
                <div className="group flex flex-col gap-1">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#71717A]">
                    {link.label}
                  </span>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-mono text-base md:text-lg text-white group-hover:text-[#00FF88] transition-colors duration-300"
                  >
                    {link.display}
                  </a>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.5}>
              <MagneticTarget>
                <a
                  href="/resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-4 w-max"
                >
                  Download Resume
                </a>
              </MagneticTarget>
            </Reveal>
          </div>

          {/* Right: Statement */}
          <div className="flex flex-col justify-end">
            <Reveal delay={0.3}>
              <div className="p-8 border border-white/[0.06] rounded-md bg-white/[0.02]">
                <p className="text-[#A1A1AA] leading-relaxed">
                  Whether it&apos;s a cybersecurity position, a startup collaboration, research opportunity, or a master&apos;s admissions conversation — I&apos;m ready. My work speaks to precision, ambition, and a relentless drive to build systems that matter.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Footer */}
        <Reveal delay={0.6}>
          <div className="mt-32 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#71717A]">
              © 2026 Darshit Ayar
            </p>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#71717A]">
              Designed & Engineered with precision
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
