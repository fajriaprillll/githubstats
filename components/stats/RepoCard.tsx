"use client";

import React, { useState, useEffect } from "react";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GitHubRepo } from "@/lib/github";
import { getLanguageColor } from "@/lib/languageColors";
import GlassCard from "../ui/GlassCard";

interface RepoCardProps {
  repo: GitHubRepo;
}

// Helper to format ISO dates to simple relative time phrases
function getRelativeTime(dateString?: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  
  // Calculate difference
  const diffMs = now.getTime() - date.getTime();
  if (isNaN(diffMs) || diffMs < 0) return "recently";

  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  const diffMonths = Math.floor(diffMs / 2592000000);
  const diffYears = Math.floor(diffMs / 31536000000);

  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hr${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 30) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  if (diffMonths < 12) return `${diffMonths} mo${diffMonths > 1 ? "s" : ""} ago`;
  return `${diffYears} yr${diffYears > 1 ? "s" : ""} ago`;
}

export default function RepoCard({ repo }: RepoCardProps) {
  const [langColor, setLangColor] = useState("#8b8b8b");
  
  useEffect(() => {
    let active = true;
    if (repo.language) {
      getLanguageColor(repo.language).then((color) => {
        if (active) setLangColor(color);
      });
    }
    return () => {
      active = false;
    };
  }, [repo.language]);

  // Read pushed_at or updated_at from the untyped API response
  const rawDate = (repo as any).pushed_at || (repo as any).updated_at;
  const relativeTime = getRelativeTime(rawDate);

  return (
    <GlassCard
      hoverGlow={true}
      className="flex flex-col justify-between h-full group select-none"
    >
      {/* Header & Description */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm font-medium text-white group-hover:text-accent transition-colors flex items-center gap-1.5 truncate"
          >
            <span>{repo.name}</span>
          </a>
          
          {/* External Link Icon: Fades/glows on hover */}
          <ExternalLink className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-all duration-200 flex-shrink-0" />
        </div>

        {/* Repository Description (Clamped to 2 lines with ellipsis) */}
        <div className="mt-2.5">
          {repo.description ? (
            <p className="text-xs text-white/50 line-clamp-2 overflow-hidden leading-relaxed">
              {repo.description}
            </p>
          ) : (
            <p className="text-xs text-white/20 italic">
              No description provided
            </p>
          )}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-grow min-h-[1.5rem]" />

      {/* Footer statistics (Language, Stars, Forks, Updated stamp) */}
      <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between w-full text-xs">
        
        {/* Left Stats Row */}
        <div className="flex items-center space-x-3.5 text-white/40">
          {/* Stars */}
          <div className="flex items-center space-x-1 hover:text-white/60 transition-colors">
            <Star className="w-3.5 h-3.5 text-white/30" />
            <span>{repo.stargazers_count.toLocaleString()}</span>
          </div>

          {/* Forks */}
          <div className="flex items-center space-x-1 hover:text-white/60 transition-colors">
            <GitFork className="w-3.5 h-3.5 text-white/30" />
            <span>{repo.forks_count.toLocaleString()}</span>
          </div>
        </div>

        {/* Right Details Row (Language and Relative Time) */}
        <div className="flex items-center space-x-3 text-right">
          {/* Language badge */}
          {repo.language && (
            <div className="flex items-center space-x-1.5">
              <span
                className="w-2 h-2 rounded-full inline-block flex-shrink-0"
                style={{ backgroundColor: langColor }}
              />
              <span className="text-white/60 font-mono text-[10px]">{repo.language}</span>
            </div>
          )}

          {/* Relative update stamp */}
          {relativeTime && (
            <span className="text-white/30 text-[10px]">
              {relativeTime}
            </span>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
