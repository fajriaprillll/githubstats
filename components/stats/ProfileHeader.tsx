"use client";

import React, { useState } from "react";
import { Check, Link as LinkIcon, Share2, ExternalLink, Calendar, MapPin, Building2 } from "lucide-react";
import { GitHubUser } from "@/lib/github";
import GlassCard from "../ui/GlassCard";

interface ProfileHeaderProps {
  user: GitHubUser;
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const copyProfileLink = async () => {
    try {
      await navigator.clipboard.writeText(user.html_url);
      showToast("Profile link copied!");
    } catch {
      showToast("Failed to copy link.");
    }
  };

  const shareVisualizerLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}?user=${user.login}`;
      await navigator.clipboard.writeText(shareUrl);
      showToast("Shareable link copied!");
    } catch {
      showToast("Failed to copy link.");
    }
  };

  const formattedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="w-full relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 bg-[#111115] border border-white/10 text-slate-200 px-4 py-2.5 rounded-lg shadow-lg text-xs font-medium backdrop-blur-md">
          <Check className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      <GlassCard className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8 text-center md:text-left">
          
          {/* Avatar Area with Pulsing Glowing Ring */}
          <div className="flex-shrink-0 mb-6 md:mb-0 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.avatar_url}
              alt={user.name || user.login}
              className="w-20 h-20 rounded-full object-cover avatar-glow-ring select-none"
            />
          </div>

          {/* Details & Info Block */}
          <div className="flex-grow min-w-0 w-full">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white tracking-tight">
                  {user.name || user.login}
                </h2>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-white/50 hover:text-accent font-normal mt-0.5 inline-block transition-colors"
                >
                  @{user.login}
                </a>
              </div>

              {/* Actions Area (Top-Right on Desktop, Centered/Stacked on Mobile) */}
              <div className="flex items-center justify-center space-x-2 mt-1 md:mt-0">
                {/* Open GitHub Profile */}
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  title="Open GitHub Profile"
                  className="p-2 bg-white/5 border border-white/10 hover:border-accent-border hover:bg-accent-muted text-white/70 hover:text-accent rounded-lg transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                {/* Copy Link */}
                <button
                  onClick={copyProfileLink}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 hover:border-accent-border hover:bg-accent-muted text-white/80 hover:text-accent rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5"
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </button>

                {/* Share */}
                <button
                  onClick={shareVisualizerLink}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 hover:border-accent-border hover:bg-accent-muted text-white/80 hover:text-accent rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Biography */}
            {user.bio && (
              <p className="text-white/70 text-sm mt-3 leading-relaxed max-w-xl mx-auto md:mx-0">
                {user.bio}
              </p>
            )}

            {/* Statistics Row: followers, following, repos in inline pills */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-4">
              <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white/80 flex items-center gap-1.5">
                <span className="font-semibold text-white">{user.followers.toLocaleString()}</span> followers
              </span>
              <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white/80 flex items-center gap-1.5">
                <span className="font-semibold text-white">{user.following.toLocaleString()}</span> following
              </span>
              <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white/80 flex items-center gap-1.5">
                <span className="font-semibold text-white">{user.public_repos.toLocaleString()}</span> repos
              </span>
            </div>

            {/* Metadata Footer: website, location, company, joined date */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-white/40 text-xs mt-5 pt-4 border-t border-white/[0.06] w-full">
              {user.company && (
                <div className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-white/30" />
                  <span className="truncate max-w-[150px]">{user.company}</span>
                </div>
              )}
              {user.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-white/30" />
                  <span className="truncate max-w-[150px]">{user.location}</span>
                </div>
              )}
              {user.blog && (
                <div className="flex items-center gap-1">
                  <LinkIcon className="w-3.5 h-3.5 text-white/30" />
                  <a
                    href={user.blog.startsWith("http") ? user.blog : `https://${user.blog}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent transition-colors truncate max-w-[180px]"
                  >
                    {user.blog.replace(/https?:\/\/(www\.)?/, "")}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-white/30" />
                <span>Joined {formattedDate}</span>
              </div>
            </div>

          </div>
        </div>
      </GlassCard>
    </div>
  );
}
