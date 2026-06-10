"use client";

import React from "react";
import GlassCard from "../ui/GlassCard";

export default function ProfileHeaderSkeleton() {
  return (
    <GlassCard className="w-full">
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-6">
        {/* Avatar circle */}
        <div className="w-20 h-20 rounded-full bg-white/10 animate-pulse flex-shrink-0" />

        {/* Details section */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex flex-col items-center md:items-start space-y-2">
            {/* Name */}
            <div className="h-6 w-48 bg-white/10 rounded animate-pulse" />
            {/* Handle */}
            <div className="h-4 w-32 bg-white/10 rounded animate-pulse" />
          </div>

          {/* Bio */}
          <div className="space-y-1.5 pt-2 flex flex-col items-center md:items-start w-full">
            <div className="h-3.5 w-full max-w-md bg-white/10 rounded animate-pulse" />
            <div className="h-3.5 w-5/6 max-w-sm bg-white/10 rounded animate-pulse" />
          </div>

          {/* Stats Pills row */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
            <div className="h-6 w-20 bg-white/10 rounded-full animate-pulse" />
            <div className="h-6 w-20 bg-white/10 rounded-full animate-pulse" />
            <div className="h-6 w-20 bg-white/10 rounded-full animate-pulse" />
          </div>

          {/* Metadata row */}
          <div className="flex items-center justify-center md:justify-start space-x-2 pt-3 border-t border-white/[0.04] text-xs">
            <div className="h-3 w-24 bg-white/10 rounded animate-pulse" />
            <span className="text-white/10">•</span>
            <div className="h-3 w-28 bg-white/10 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
