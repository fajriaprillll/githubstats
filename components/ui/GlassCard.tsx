"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { hoverCard } from "@/components/stats/animations";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
  delay?: number;
}

export default function GlassCard({
  children,
  className = "",
  hoverGlow = false,
  delay,
  ...props
}: GlassCardProps) {
  // If hoverGlow is active, merge or set the rest/hover variants
  const combinedVariants = hoverGlow
    ? {
        rest: hoverCard.rest,
        hover: hoverCard.hover,
        ...props.variants,
      }
    : props.variants;

  const transitionProp = props.transition || (delay !== undefined ? { delay } : undefined);

  return (
    <motion.div
      initial={props.initial || (hoverGlow ? "rest" : undefined)}
      animate={props.animate || (hoverGlow ? "rest" : undefined)}
      whileHover={hoverGlow ? "hover" : undefined}
      variants={combinedVariants}
      transition={transitionProp}
      className={`
        glass-card
        overflow-hidden rounded-2xl p-6
        bg-surface border border-surface-border
        backdrop-blur-[12px]
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
