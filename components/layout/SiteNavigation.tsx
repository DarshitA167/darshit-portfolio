"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import type { Variants } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { useLenis } from "lenis/react";
import { mainNavigation } from "@/data/navigation/main";

const easeEntrance = [0.16, 1, 0.3, 1] as const;
const easeStandard = [0.2, 0, 0, 1] as const;
const easeEditorial = [0.77, 0, 0.175, 1] as const;

const navVariants: Variants = {
  hidden: { opacity: 0, y: -18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeEntrance, staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.64, ease: easeEntrance } },
};

const menuVariants: Variants = {
  closed: {
    opacity: 0,
    clipPath: "inset(0 0 100% 0)",
    transition: { duration: 0.48, ease: [0.7, 0, 0.84, 0], when: "afterChildren" },
  },
  open: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.72, ease: easeEditorial, staggerChildren: 0.08, delayChildren: 0.18 },
  },
};

const mobileLinkVariants: Variants = {
  closed: { opacity: 0, y: 28 },
  open: { opacity: 1, y: 0, transition: { duration: 0.74, ease: easeEntrance } },
};

export function SiteNavigation() {
  const { scrollY } = useScroll();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (current) => {
    setIsScrolled(current > 18);
    setIsHidden(false);
  });

  // Track active section based on scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3 }
    );

    mainNavigation.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const scrollTo = useCallback((href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el && lenis) {
      lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.6 });
    }
  }, [lenis]);

  return (
    <>
      <motion.header
        animate={{ y: isHidden ? -96 : 0 }}
        className="fixed inset-x-0 top-0 z-50 px-4 md:px-8 pt-5"
        transition={{ duration: 0.42, ease: easeStandard }}
      >
        <motion.nav
          aria-label="Primary navigation"
          className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border px-3 pl-4 font-mono text-[0.6875rem] backdrop-blur-xl transition-colors duration-300 md:px-4 ${
            isScrolled || isMenuOpen
              ? "border-white/[0.12] bg-[#0D0D0D]/80 shadow-lg shadow-black/20"
              : "border-white/[0.06] bg-white/[0.02]"
          }`}
          initial="hidden"
          animate="visible"
          variants={navVariants}
        >
          <motion.div variants={itemVariants}>
            <button
              aria-label="Scroll to top"
              className="group inline-flex items-center gap-3"
              onClick={() => lenis?.scrollTo(0, { duration: 1.6 })}
            >
              <span className="grid size-8 place-items-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[0.65rem] tracking-normal transition duration-300 group-hover:border-[#00FF88]/40 group-hover:text-[#00FF88]">
                DA
              </span>
              <span className="hidden font-viola tracking-[0.14em] text-[#A1A1AA] transition duration-300 group-hover:text-white sm:inline uppercase">
                Darshit Ayar
              </span>
            </button>
          </motion.div>

          <motion.div
            className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-black/10 p-1 md:flex"
            variants={itemVariants}
          >
            {mainNavigation.map((item) => {
              const active = activeSection === item.href;
              return (
                <button
                  className={`relative rounded-full px-4 py-3 transition duration-300 uppercase tracking-[0.14em] font-semibold ${
                    active ? "text-white" : "text-[#71717A] hover:text-white"
                  }`}
                  onClick={() => scrollTo(item.href)}
                  key={item.href}
                >
                  <span className="relative z-10">{item.label}</span>
                  {active && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-[#00FF88]/25 bg-[#00FF88]/[0.07]"
                      layoutId="active-nav-pill"
                      transition={{ duration: 0.42, ease: easeEntrance }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

          <motion.div className="flex items-center gap-2 md:gap-3" variants={itemVariants}>
            {/* GitHub Link */}
            <a
              className="hidden h-10 items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 text-[#A1A1AA] transition duration-300 hover:border-white/20 hover:text-white sm:inline-flex uppercase tracking-[0.14em] font-semibold"
              href="https://github.com/DarshitA167"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {/* LinkedIn Link */}
            <a
              className="hidden h-10 items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 text-[#A1A1AA] transition duration-300 hover:border-[#00FF88]/40 hover:text-[#00FF88] sm:inline-flex uppercase tracking-[0.14em] font-semibold"
              href="https://in.linkedin.com/in/darshitayar"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            {/* Resume Link */}
            <a
              className="inline-flex h-10 items-center rounded-full border border-[#00FF88]/30 bg-[#00FF88]/[0.06] px-4 text-[#00FF88] transition duration-300 hover:border-[#00FF88]/60 hover:bg-[#00FF88]/[0.11] uppercase tracking-[0.14em] font-semibold"
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
            {/* Mobile Hamburger Menu Toggle */}
            <button
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="group relative grid size-10 place-items-center rounded-full border border-white/[0.12] bg-white/[0.035] transition duration-300 hover:border-[#00FF88]/40 md:hidden"
              onClick={() => setIsMenuOpen((o) => !o)}
              type="button"
            >
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                className="absolute h-px w-4 bg-current"
                transition={{ duration: 0.3, ease: easeStandard }}
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                className="absolute h-px w-4 bg-current"
                transition={{ duration: 0.3, ease: easeStandard }}
              />
            </button>
          </motion.div>
        </motion.nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            aria-modal="true"
            className="fixed inset-0 z-40 flex min-h-dvh flex-col overflow-hidden bg-[#050505]/96 px-6 pb-8 pt-28 backdrop-blur-2xl md:hidden"
            exit="closed"
            initial="closed"
            animate="open"
            role="dialog"
            variants={menuVariants}
          >
            <motion.p
              className="mb-8 font-mono text-[0.6875rem] text-[#00FF88] uppercase tracking-[0.14em]"
              variants={mobileLinkVariants}
            >
              Navigation
            </motion.p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {mainNavigation.map((item) => (
                <motion.div key={item.href} variants={mobileLinkVariants}>
                  <button
                    className="group grid w-full grid-cols-[3rem_1fr] items-center py-5 text-left"
                    onClick={() => scrollTo(item.href)}
                  >
                    <span className="font-mono text-xs text-[#71717A] transition duration-300 group-hover:text-[#00FF88]">
                      {item.index}
                    </span>
                    <span className="font-display text-[clamp(2.8rem,15vw,5.6rem)] font-bold uppercase leading-[0.86] tracking-[-0.065em] transition duration-300 group-hover:translate-x-2 group-hover:text-[#00FF88]">
                      {item.label}
                    </span>
                  </button>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="mt-6 flex items-center justify-between font-mono text-xs text-[#71717A]"
              variants={mobileLinkVariants}
            >
              <span>Security / AI / Venture</span>
              <span className="text-[#00FF88]">2026</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
