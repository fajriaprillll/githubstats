"use client";

import React, { useState, useEffect } from "react";
import { LucideIcon } from "lucide-react";
import GlassCard from "../ui/GlassCard";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  description?: string;
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  description,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setDisplayValue(value);
      return;
    }

    let startTimestamp: number | null = null;
    const duration = 1200; // 1.2 seconds duration
    const startValue = 0;
    const endValue = value;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuad easing function
      const ease = progress * (2 - progress);
      
      setDisplayValue(Math.floor(startValue + (endValue - startValue) * ease));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    const animFrame = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(animFrame);
    };
  }, [value]);

  return (
    <GlassCard 
      hoverGlow={true} 
      className="relative flex flex-col justify-between h-full group"
      style={{
        backgroundImage: "radial-gradient(circle at top right, var(--accent-muted), transparent 70%)"
      }}
    >
      <div className="flex items-start justify-between">
        {/* Label */}
        <span className="text-xs uppercase tracking-[0.12em] text-white/40">
          {label}
        </span>
        {/* Icon */}
        <Icon className="w-5 h-5 text-white/20 group-hover:text-accent/40 transition-colors duration-200" />
      </div>

      <div className="mt-6">
        {/* Value */}
        <span className="font-mono text-5xl font-bold tracking-tight text-white select-none">
          {displayValue.toLocaleString()}
        </span>

        {/* Optional Description */}
        {description && (
          <p className="mt-1 text-xs text-white/30 font-medium">
            {description}
          </p>
        )}
      </div>
    </GlassCard>
  );
}
