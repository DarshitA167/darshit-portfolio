"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticTargetProps {
  children: React.ReactElement;
  stiffness?: number;
  damping?: number;
  mass?: number;
}

export function MagneticTarget({
  children,
  stiffness = 150,
  damping = 15,
  mass = 0.1,
}: MagneticTargetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const boundingRect = ref.current?.getBoundingClientRect();
    if (boundingRect) {
      const { height, width, left, top } = boundingRect;
      const middleX = clientX - (left + width / 2);
      const middleY = clientY - (top + height / 2);
      setPosition({ x: middleX, y: middleY });
    }
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness, damping, mass }}
      className="relative flex items-center justify-center cursor-pointer w-max"
    >
      {children}
    </motion.div>
  );
}
