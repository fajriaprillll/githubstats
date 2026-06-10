"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageStat } from "@/lib/github";
import { getLanguageColor } from "@/lib/languageColors";
import { languageBarVariants } from "@/components/stats/animations";
import GlassCard from "../ui/GlassCard";

interface LanguageBarProps {
  languages: LanguageStat[];
}

export default function LanguageBar({ languages }: LanguageBarProps) {
  const [colors, setColors] = useState<Record<string, string>>({});
  const [hoveredLang, setHoveredLang] = useState<LanguageStat | null>(null);

  // Load language colors dynamically
  useEffect(() => {
    let active = true;
    async function loadAllColors() {
      const colorMap: Record<string, string> = {};
      await Promise.all(
        languages.map(async (lang) => {
          const col = await getLanguageColor(lang.name);
          colorMap[lang.name] = col;
        })
      );
      if (active) {
        setColors(colorMap);
      }
    }
    loadAllColors();
    return () => {
      active = false;
    };
  }, [languages]);

  if (languages.length === 0) {
    return (
      <GlassCard className="p-6 text-center text-white/40">
        No language statistics available.
      </GlassCard>
    );
  }

  // Display only top 6 languages, aggregate the rest as "Other"
  const topLanguages = languages.slice(0, 6);
  const topSum = topLanguages.reduce((sum, lang) => sum + lang.percentage, 0);
  
  if (languages.length > 6 && topSum < 100) {
    topLanguages.push({
      name: "Other",
      count: languages.slice(6).reduce((sum, lang) => sum + lang.count, 0),
      percentage: Math.max(0, 100 - topSum),
    });
  }

  // Ensure "Other" has its color mapped
  const getCol = (name: string) => {
    if (name === "Other") return "#6b7280";
    return colors[name] || "#8b8b8b";
  };

  return (
    <GlassCard className="p-6 flex flex-col justify-between h-full relative group">
      <div>
        <h3 className="text-xs uppercase tracking-[0.12em] text-white/40 mb-4">
          Language Distribution
        </h3>

        {/* Stacked Horizontal Bar Container */}
        <div className="relative mb-6">
          
          {/* Tooltip Overlay */}
          <div className="h-6 relative">
            <AnimatePresence>
              {hoveredLang && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: -4 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#111115] border border-white/10 text-white px-2.5 py-1 rounded text-[11px] font-medium tracking-wide shadow-xl whitespace-nowrap flex items-center gap-1.5 z-20 pointer-events-none"
                >
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: getCol(hoveredLang.name) }}
                  />
                  <span>{hoveredLang.name}</span>
                  <span className="text-white/40 font-mono">({hoveredLang.percentage}%)</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-full h-3 rounded-full overflow-hidden flex bg-white/5 relative z-10">
            {topLanguages.map((lang, idx) => {
              const pct = lang.percentage;
              if (pct === 0) return null;
              
              // Ensure thin segments have at least 1% visible space
              const displayWidth = Math.max(pct, 1);

              return (
                <motion.div
                  key={idx}
                  variants={languageBarVariants}
                  initial="hidden"
                  animate="show"
                  style={{
                    width: `${displayWidth}%`,
                    backgroundColor: getCol(lang.name),
                  }}
                  onMouseEnter={() => setHoveredLang(lang)}
                  onMouseLeave={() => setHoveredLang(null)}
                  className="h-full cursor-help transition-opacity duration-150 hover:opacity-90 first:rounded-l-full last:rounded-r-full"
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid Legend Section */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-x-4 gap-y-3 pt-2">
        {topLanguages.map((lang, idx) => (
          <div
            key={idx}
            className="flex items-center space-x-2 text-xs text-white/60 hover:text-white/90 transition-colors"
          >
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: getCol(lang.name) }}
            />
            <span className="font-medium truncate max-w-[80px]">{lang.name}</span>
            <span className="font-mono text-[10px] text-white/30">{lang.percentage}%</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
