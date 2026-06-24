"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  className?: string;
  as?: React.ElementType;
}

export function Reveal({
  children,
  width = "100%",
  delay = 0,
  className = "",
  as: Component = "div",
}: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const prefersReducedMotion = useReducedMotion();

  const variants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 40,
      filter: prefersReducedMotion ? "none" : "blur(12px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
    },
  };

  const MotionComponent = motion.create(Component as any);

  return (
    <div ref={ref} style={{ width }} className={className}>
      <MotionComponent
        variants={variants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ willChange: prefersReducedMotion ? "auto" : "transform, opacity, filter" }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        {children}
      </MotionComponent>
    </div>
  );
}
