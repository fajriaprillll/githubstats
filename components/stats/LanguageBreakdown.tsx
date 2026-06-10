"use client";

import React from "react";
import { LanguageStat } from "@/lib/github";
import GlassCard from "../ui/GlassCard";

interface LanguageBreakdownProps {
  languages: LanguageStat[];
}

// GitHub Official Language Colors (selected popular ones)
const LANGUAGE_COLORS: Record<string, string> = {
  typescript: "#3178c6",
  javascript: "#f1e05a",
  python: "#3572a5",
  html: "#e34c26",
  css: "#563d7c",
  go: "#00add8",
  rust: "#dea584",
  java: "#b07219",
  "c++": "#f34b7d",
  "c#": "#178600",
  php: "#4f5d95",
  ruby: "#701516",
  swift: "#f05138",
  kotlin: "#a97bff",
  shell: "#89e051",
  vue: "#41b883",
  dart: "#00b4ab",
  c: "#555555",
};

export default function LanguageBreakdown({ languages }: LanguageBreakdownProps) {
  if (languages.length === 0) {
    return (
      <GlassCard className="p-6 text-center text-slate-500">
        No language stats available for this user.
      </GlassCard>
    );
  }

  // Display only top 6 languages, aggregate the rest as "Other" if needed
  const displayLanguages = languages.slice(0, 6);
  const topSum = displayLanguages.reduce((sum, lang) => sum + lang.percentage, 0);
  
  if (languages.length > 6 && topSum < 100) {
    displayLanguages.push({
      name: "Other",
      count: languages.slice(6).reduce((sum, lang) => sum + lang.count, 0),
      percentage: Math.max(0, 100 - topSum),
    });
  }

  const getLanguageColor = (name: string) => {
    const key = name.toLowerCase();
    if (name === "Other") return "#6b7280"; // gray-500
    return LANGUAGE_COLORS[key] || "#818cf8"; // indigo-400 default fallback
  };

  return (
    <GlassCard className="p-6">
      <h3 className="text-white font-medium text-sm">
        Languages
      </h3>

      {/* Stacked Progress Bar (Thin h-1.5) */}
      <div className="w-full h-1.5 rounded-full overflow-hidden flex bg-[#1a1a1a] mt-3 mb-4">
        {displayLanguages.map((lang, idx) => {
          const percentage = lang.percentage;
          if (percentage === 0) return null;
          return (
            <div
              key={idx}
              style={{
                width: `${percentage}%`,
                backgroundColor: getLanguageColor(lang.name),
              }}
              title={`${lang.name}: ${percentage}% (${lang.count} repos)`}
              className="h-full first:rounded-l-full last:rounded-r-full"
            />
          );
        })}
      </div>

      {/* Language Legends (Flex Wrap) */}
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {displayLanguages.map((lang, idx) => (
          <div key={idx} className="flex items-center space-x-1.5 text-sm text-slate-400">
            <span 
              className="text-[10px] leading-none" 
              style={{ color: getLanguageColor(lang.name) }}
            >
              ●
            </span>
            <span className="text-slate-300 font-medium">{lang.name}</span>
            <span className="text-slate-500 font-mono text-xs">{lang.percentage}%</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
