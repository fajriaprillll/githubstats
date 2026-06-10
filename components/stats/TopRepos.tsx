"use client";

import React from "react";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GitHubRepo } from "@/lib/github";
import GlassCard from "../ui/GlassCard";

interface TopReposProps {
  repos: GitHubRepo[];
}

export default function TopRepos({ repos }: TopReposProps) {
  if (repos.length === 0) {
    return (
      <GlassCard className="p-6 text-center text-slate-550">
        No public repositories found.
      </GlassCard>
    );
  }

  return (
    <div className="w-full space-y-3">
      <h3 className="text-white font-medium text-sm mb-3">
        Top Repositories
      </h3>

      <div className="space-y-3">
        {repos.map((repo, idx) => (
          <GlassCard
            key={repo.id}
            delay={0.05 + idx * 0.05}
            className="p-5 hover:border-[#2f2f2f] transition-colors duration-200"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-white">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-indigo-400 transition-colors flex items-center space-x-1"
                    >
                      <span>{repo.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-40" />
                    </a>
                  </h4>
                </div>
                
                {repo.description ? (
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    {repo.description}
                  </p>
                ) : (
                  <p className="text-slate-700 text-xs mt-1 italic">No description provided</p>
                )}
              </div>

              <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#1f1f1f]/50">
                {/* Left: Stats */}
                <div className="text-slate-600 text-xs flex gap-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5" />
                    <span>{repo.stargazers_count}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <GitFork className="w-3.5 h-3.5" />
                    <span>{repo.forks_count}</span>
                  </div>
                </div>

                {/* Right: Language */}
                {repo.language && (
                  <span className="text-slate-500 text-xs bg-[#1a1a1a] px-2 py-0.5 rounded border border-[#2a2a2a] font-mono">
                    {repo.language}
                  </span>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
