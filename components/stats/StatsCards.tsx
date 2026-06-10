"use client";

import React, { useEffect, useState } from "react";
import { Star, GitFork, Book } from "lucide-react";
import GlassCard from "../ui/GlassCard";

interface StatsCardsProps {
  totalStars: number;
  totalForks: number;
  publicRepos: number;
}

function AnimatedNumber({ value }: { value: number }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const start = 0;
    const end = value;
    if (start === end) {
      setCurrent(end);
      return;
    }

    const duration = 800; // slightly faster animation
    const startTime = performance.now();
    let animationFrameId: number;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress * (2 - progress);
      
      const currentVal = Math.floor(start + (end - start) * ease);
      setCurrent(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCurrent(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [value]);

  return <>{current.toLocaleString()}</>;
}

export default function StatsCards({ totalStars, totalForks, publicRepos }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Stars",
      value: totalStars,
      icon: Star,
      delay: 0.05,
    },
    {
      title: "Total Forks",
      value: totalForks,
      icon: GitFork,
      delay: 0.1,
    },
    {
      title: "Public Repos",
      value: publicRepos,
      icon: Book,
      delay: 0.15,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 w-full">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <GlassCard
            key={idx}
            delay={card.delay}
            className="p-5 relative"
          >
            <div className="flex flex-col justify-between h-full">
              <div className="flex items-start justify-between">
                <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                  {card.title}
                </p>
                <IconComponent className="w-4 h-4 text-slate-600 flex-shrink-0" />
              </div>
              
              <h3 className="text-3xl font-semibold font-mono tracking-tight text-white mt-2">
                <AnimatedNumber value={card.value} />
              </h3>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
