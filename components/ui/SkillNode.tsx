"use client";

import { motion } from "framer-motion";
import { Skill } from "@/lib/data/skills";

interface SkillNodeProps {
  skill: Skill;
}

export function SkillNode({ skill }: SkillNodeProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col p-4 rounded-md border border-white/10 bg-[#07090B] transition-colors hover:border-[#8FE8FF]/40 cursor-default overflow-hidden"
    >
      {/* Background glow effect on hover */}
      <div className="absolute inset-0 bg-[#8FE8FF]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#8FE8FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <h4 className="relative z-10 font-mono text-sm text-[#F4F1E8] mb-2 group-hover:text-[#8FE8FF] transition-colors duration-300">
        {skill.name}
      </h4>
      
      <p className="relative z-10 text-xs text-[#7B838C] leading-snug group-hover:text-[#AEB6BE] transition-colors duration-300">
        {skill.context}
      </p>
    </motion.div>
  );
}
