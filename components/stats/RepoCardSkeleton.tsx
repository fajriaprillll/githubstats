"use client";

import React from "react";
import GlassCard from "../ui/GlassCard";

export default function RepoCardSkeleton() {
  return (
    <GlassCard className="h-full flex flex-col justify-between p-6">
      <div className="space-y-3">
        {/* Repo Name */}
        <div className="h-4 w-32 bg-white/10 rounded animate-pulse" />
        
        {/* Description line 1 & 2 */}
        <div className="space-y-1.5 pt-2">
          <div className="h-3 w-full bg-white/10 rounded animate-pulse" />
          <div className="h-3 w-3/4 bg-white/10 rounded animate-pulse" />
        </div>
      </div>

      {/* Footer statistics (Language, Stars, Forks) */}
      <div className="flex items-center justify-between mt-6 pt-3 border-t border-white/[0.04]">
        <div className="flex items-center space-x-3">
          {/* Stats icons */}
          <div className="h-3 w-8 bg-white/10 rounded animate-pulse" />
          <div className="h-3 w-8 bg-white/10 rounded animate-pulse" />
        </div>
        {/* Language Pill */}
        <div className="h-4 w-12 bg-white/10 rounded animate-pulse" />
      </div>
    </GlassCard>
  );
}
