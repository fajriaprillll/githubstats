"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, GitFork, Book, Github } from "lucide-react";
import { fetchGitHubStats, GitHubStatsData, GitHubAPIError } from "@/lib/github";

// Component imports
import SearchForm from "@/components/stats/SearchForm";
import ProfileHeader from "@/components/stats/ProfileHeader";
import StatCard from "@/components/stats/StatCard";
import LanguageBar from "@/components/stats/LanguageBar";
import RepoCard from "@/components/stats/RepoCard";
import GlassCard from "@/components/ui/GlassCard";

// Skeletons
import ProfileHeaderSkeleton from "@/components/stats/ProfileHeaderSkeleton";
import StatCardSkeleton from "@/components/stats/StatCardSkeleton";
import RepoCardSkeleton from "@/components/stats/RepoCardSkeleton";

// Animations
import { containerVariants, itemVariants } from "@/components/stats/animations";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [data, setData] = useState<GitHubStatsData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // In-memory cache to avoid duplicate API calls and reduce rate limit hits
  const [cache, setCache] = useState<Record<string, { timestamp: number; data: GitHubStatsData }>>({});

  const handleSearch = async (username: string) => {
    if (!username.trim()) return;
    
    const targetUser = username.trim().toLowerCase();
    setStatus("loading");
    setErrorMsg(null);

    // Update query param in address bar without reloading
    window.history.pushState(null, "", `?user=${username.trim()}`);

    // Check Cache first (cache for 5 minutes)
    const now = Date.now();
    if (cache[targetUser] && now - cache[targetUser].timestamp < 5 * 60 * 1000) {
      setData(cache[targetUser].data);
      setStatus("success");
      return;
    }

    try {
      const statsResult = await fetchGitHubStats(username);
      
      // Save to cache
      setCache((prev) => ({
        ...prev,
        [targetUser]: {
          timestamp: Date.now(),
          data: statsResult,
        },
      }));

      setData(statsResult);
      setStatus("success");
    } catch (err) {
      console.error(err);
      if (err instanceof GitHubAPIError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("An unexpected network error occurred. Please verify your connection.");
      }
      setStatus("error");
    }
  };

  // Run on mount to check if username is provided in query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const userParam = params.get("user");
    if (userParam) {
      handleSearch(userParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const popularUsers = ["torvalds", "gaearon", "sindresorhus"];

  return (
    <main className="min-h-screen relative flex flex-col items-center px-4 py-16 md:py-24 bg-[#06060a]">
      {/* Background Hero Glowing Spot */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[450px] pointer-events-none -z-10"
        style={{
          backgroundImage: "radial-gradient(ellipse at center, rgba(6, 182, 212, 0.07) 0%, transparent 70%)",
          backgroundPosition: "center 20%",
        }}
      />

      <div className="w-full max-w-4xl mx-auto flex flex-col flex-grow z-10">
        
        {/* Header Title Section */}
        <div className="text-center mb-10 flex flex-col items-center justify-center">
          <span className="inline-block border border-accent-border bg-accent-muted text-accent text-[11px] font-semibold tracking-widest uppercase py-1 px-3 rounded-full mb-3 select-none">
            GitHub Profile Analytics
          </span>

          <h1 className="text-5xl font-bold tracking-tight text-white mb-2 font-sans shimmer-text select-none cursor-default">
            GitStats
          </h1>

          <p className="text-white/50 text-sm max-w-md mx-auto leading-relaxed">
            Discover language shares, star tallies, and top repositories formatted into a developer dashboard.
          </p>
        </div>

        {/* Search Input bar */}
        <SearchForm 
          onSearch={handleSearch} 
          isLoading={status === "loading"} 
          errorMsg={status === "error" ? errorMsg : null} 
        />

        {/* Dynamic Layout Sections */}
        <div className="flex-grow flex flex-col justify-start w-full">
          <AnimatePresence mode="wait">
            
            {/* IDLE VIEW */}
            {status === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full text-center py-16 flex flex-col items-center justify-center"
              >
                <GlassCard className="max-w-md w-full p-8 border border-white/[0.06] bg-white/[0.01]">
                  <h3 className="text-sm font-semibold text-white mb-1.5">Ready to explore?</h3>
                  <p className="text-white/45 text-xs mb-6 leading-relaxed">
                    Enter any GitHub username above to instantly inspect their developer statistics.
                  </p>

                  {/* Suggestion Chips */}
                  <div className="space-y-3">
                    <div className="text-[10px] font-semibold text-white/30 uppercase tracking-widest">
                      Try exploring:
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {popularUsers.map((user) => (
                        <button
                          key={user}
                          onClick={() => handleSearch(user)}
                          className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-accent-border/50 hover:bg-accent-muted text-white/70 hover:text-accent text-xs font-mono transition-all duration-200"
                        >
                          {user}
                        </button>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* LOADING VIEW (Redesigned Bento Loading Skeleton) */}
            {status === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full space-y-6"
              >
                {/* Bento Loading Grid */}
                <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-4 w-full">
                  {/* Profile Header skeleton */}
                  <div className="col-span-1 md:col-span-2">
                    <ProfileHeaderSkeleton />
                  </div>
                  
                  {/* Stars skeleton */}
                  <div className="col-span-1">
                    <StatCardSkeleton />
                  </div>

                  {/* Forks skeleton */}
                  <div className="col-span-1">
                    <StatCardSkeleton />
                  </div>

                  {/* Language bar skeleton (with matching structure) */}
                  <div className="col-span-1">
                    <GlassCard className="p-6 h-full flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="h-3 w-36 bg-white/10 rounded animate-pulse" />
                        <div className="h-3 w-full bg-white/5 rounded-full animate-pulse mt-6" />
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-6">
                        <div className="h-3.5 w-16 bg-white/5 rounded animate-pulse" />
                        <div className="h-3.5 w-20 bg-white/5 rounded animate-pulse" />
                        <div className="h-3.5 w-14 bg-white/5 rounded animate-pulse" />
                        <div className="h-3.5 w-18 bg-white/5 rounded animate-pulse" />
                      </div>
                    </GlassCard>
                  </div>

                  {/* Repos skeleton */}
                  <div className="col-span-1">
                    <StatCardSkeleton />
                  </div>
                </div>

                {/* Repositories Loading Skeleton */}
                <div className="pt-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="h-5 w-36 bg-white/10 rounded animate-pulse" />
                    <div className="h-4 w-8 bg-white/10 rounded-full animate-pulse" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    <RepoCardSkeleton />
                    <RepoCardSkeleton />
                    <RepoCardSkeleton />
                    <RepoCardSkeleton />
                  </div>
                </div>
              </motion.div>
            )}

            {/* ERROR VIEW */}
            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full text-center py-16 flex flex-col items-center justify-center"
              >
                <GlassCard className="max-w-md w-full p-8 border border-red-500/20 bg-red-950/5">
                  <h3 className="text-sm font-semibold text-red-400 mb-1.5">Search Failed</h3>
                  <p className="text-white/60 text-xs mb-6 leading-relaxed">
                    {errorMsg || "We couldn't retrieve information for this user. Please confirm the username is correct."}
                  </p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setErrorMsg(null);
                      window.history.pushState(null, "", window.location.pathname);
                    }}
                    className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-border/50 text-white/90 text-xs font-semibold transition-all duration-200"
                  >
                    Clear search and retry
                  </button>
                </GlassCard>
              </motion.div>
            )}

            {/* SUCCESS VIEW (Bento Grid Dashboard) */}
            {status === "success" && data && (
              <motion.div
                key="success"
                initial="hidden"
                animate="show"
                variants={containerVariants}
                className="space-y-6 w-full"
              >
                {/* 1. Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-4 w-full">
                  
                  {/* Row 1: ProfileHeader (col-span-2) */}
                  <motion.div 
                    variants={itemVariants} 
                    className="col-span-1 md:col-span-2 md:col-start-1 md:row-start-1"
                  >
                    <ProfileHeader user={data.user} />
                  </motion.div>

                  {/* Row 2, Col 1: Stars StatCard (larger) */}
                  <motion.div 
                    variants={itemVariants} 
                    className="col-span-1 md:col-start-1 md:row-start-2"
                  >
                    <StatCard
                      label="Total Stars"
                      value={data.stats.totalStars}
                      icon={Star}
                      description="Accumulated stars across all public repositories"
                    />
                  </motion.div>

                  {/* Row 2, Col 2: Forks StatCard */}
                  <motion.div 
                    variants={itemVariants} 
                    className="col-span-1 md:col-start-2 md:row-start-2"
                  >
                    <StatCard
                      label="Forks"
                      value={data.stats.totalForks}
                      icon={GitFork}
                      description="Forks of public projects"
                    />
                  </motion.div>

                  {/* Row 3, Col 1: LanguageBar */}
                  <motion.div 
                    variants={itemVariants} 
                    className="col-span-1 md:col-start-1 md:row-start-3"
                  >
                    <LanguageBar languages={data.stats.topLanguages} />
                  </motion.div>

                  {/* Row 3, Col 2: Repos StatCard */}
                  <motion.div 
                    variants={itemVariants} 
                    className="col-span-1 md:col-start-2 md:row-start-3"
                  >
                    <StatCard
                      label="Public Repositories"
                      value={data.user.public_repos}
                      icon={Book}
                      description="Total public code repositories"
                    />
                  </motion.div>
                </div>

                {/* 2. Repositories Section */}
                <motion.div variants={itemVariants} className="pt-6 w-full">
                  <div className="flex items-center space-x-2.5 mb-4">
                    <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
                      Top Repositories
                    </h3>
                    <span className="text-[10px] bg-white/10 text-white/70 rounded-full px-2 py-0.5 font-mono select-none">
                      {data.stats.topRepos.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {data.stats.topRepos.map((repo) => (
                      <motion.div key={repo.id} variants={itemVariants}>
                        <RepoCard repo={repo} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="mt-24 mb-8 text-center text-xs text-white/25 flex flex-col items-center gap-3 select-none">
          <span>GitStats · Built with Next.js 14 & Tailwind CSS</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-white/25 hover:text-white/60 transition-colors"
            title="GitHub"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
        </footer>
      </div>
    </main>
  );
}
