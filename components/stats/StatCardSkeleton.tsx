"use client";

import React from "react";
import GlassCard from "../ui/GlassCard";

export default function StatCardSkeleton() {
  return (
    <GlassCard className="h-full flex flex-col justify-between">
      <div className="flex items-start justify-between w-full">
        {/* Label */}
        <div className="h-3 w-16 bg-white/10 rounded animate-pulse" />
        {/* Icon placeholder */}
        <div className="w-5 h-5 bg-white/10 rounded-full animate-pulse" />
      </div>
      
      {/* Huge number */}
      <div className="h-10 w-24 bg-white/10 rounded-md mt-6 mb-2 animate-pulse" />

      {/* Sublabel / description trend placeholder */}
      <div className="h-3 w-12 bg-white/10 rounded animate-pulse" />
    </GlassCard>
  );
}
