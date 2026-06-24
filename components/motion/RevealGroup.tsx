"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  as?: React.ElementType;
}

export function RevealGroup({
  children,
  className = "",
  staggerDelay = 0.1,
  as: Component = "div",
}: RevealGroupProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: 0.1,
      },
    },
  };

  const MotionComponent = motion.create(Component as any);

  return (
    <MotionComponent
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

export function RevealGroupItem({
  children,
  className = "",
  as: Component = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: prefersReducedMotion ? 0 : 20,
      filter: prefersReducedMotion ? "none" : "blur(8px)",
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }
    },
  };

  const MotionComponent = motion.create(Component as any);

  return (
    <MotionComponent 
      variants={itemVariants} 
      className={className}
      style={{ willChange: prefersReducedMotion ? "auto" : "transform, opacity, filter" }}
    >
      {children}
    </MotionComponent>
  );
}
