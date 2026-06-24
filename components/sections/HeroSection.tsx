"use client";

import { useEffect, useMemo, useState } from "react";

type PointerState = {
  x: number;
  y: number;
};

const roles = ["Cybersecurity Engineer", "AI Builder", "Founder"];

export function HeroSection() {
  const [pointer, setPointer] = useState<PointerState>({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      setPointer({ x, y });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const motion = useMemo(
    () => ({
      field: {
        transform: `translate3d(${pointer.x * -18}px, ${
          pointer.y * -16 + scrollY * 0.05
        }px, 0)`,
      },
      aura: {
        transform: `translate3d(${pointer.x * 28}px, ${
          pointer.y * 24 + scrollY * 0.08
        }px, 0)`,
      },
      type: {
        transform: `translate3d(${pointer.x * 8}px, ${
          pointer.y * 6 - scrollY * 0.035
        }px, 0)`,
      },
    }),
    [pointer.x, pointer.y, scrollY],
  );

  return (
    <main className="h-dvh min-h-[680px] overflow-hidden bg-surface-page text-copy-primary">
      <section
        aria-label="Hero"
        className="relative isolate flex h-full items-stretch overflow-hidden px-inset py-6"
      >
        <div
          aria-hidden="true"
          className="hero-field absolute inset-[-8%] -z-30 opacity-80 transition-transform duration-slow ease-standard"
          style={motion.field}
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-20 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cipher/10 blur-[130px] transition-transform duration-slow ease-standard"
          style={motion.aura}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-px bg-cipher-line opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gold-line opacity-50"
        />

        <div className="mx-auto grid h-full w-full max-w-wide grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
          <div className="col-span-full flex items-start justify-between pt-2 font-mono text-label text-copy-subtle">
            <span className="hero-load hero-delay-1">Portfolio / 2026</span>
            <span className="hero-load hero-delay-2 hidden text-right sm:block">
              Security / AI / Venture
            </span>
          </div>

          <div
            className="col-span-full flex flex-col justify-end pb-[8vh] pt-[18vh] lg:col-span-11 lg:col-start-1"
            style={motion.type}
          >
            <p className="hero-load hero-delay-3 mb-5 font-mono text-label text-cipher">
              Based in India / Building globally
            </p>

            <h1
              aria-label="Darshit Ayar"
              className="hero-title font-display text-[clamp(4.6rem,15vw,15.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.075em] text-copy-primary"
            >
              <span className="hero-word hero-delay-4 block">Darshit</span>
              {" "}
              <span className="hero-word hero-delay-5 block pl-[0.03em] text-copy-secondary">
                Ayar
              </span>
            </h1>

            <div className="mt-8 grid gap-3 border-y border-white/10 py-5 md:mt-10 md:grid-cols-3 md:gap-6 lg:w-10/12">
              {roles.map((role, index) => (
                <p
                  className="hero-load font-mono text-[0.72rem] uppercase leading-none tracking-[0.14em] text-copy-muted md:text-caption"
                  key={role}
                  style={{ animationDelay: `${980 + index * 120}ms` }}
                >
                  <span className="mr-3 text-copy-subtle">
                    0{index + 1}
                  </span>
                  {role}
                </p>
              ))}
            </div>

            <div className="hero-load hero-delay-8 mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <a className="hero-button hero-button-primary" href="/projects">
                <span>View Work</span>
              </a>
              <a className="hero-button hero-button-secondary" href="/resume.pdf">
                <span>Resume</span>
              </a>
            </div>
          </div>

          <div className="hero-load hero-delay-7 col-span-full self-end pb-4 font-mono text-small text-copy-subtle md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-10">
            <p>
              Calm security systems, AI-native tools, and founder-grade product
              thinking for high-trust environments.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
