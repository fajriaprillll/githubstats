"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { GitHubUser } from "@/lib/github";
import GlassCard from "../ui/GlassCard";

interface ProfileSectionProps {
  user: GitHubUser;
}

export default function ProfileSection({ user }: ProfileSectionProps) {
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
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 bg-[#111] border border-[#222] text-slate-200 px-4 py-2.5 rounded-lg shadow-lg text-xs font-medium">
          <Check className="w-3.5 h-3.5 text-slate-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <GlassCard className="p-6">
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.avatar_url}
            alt={user.name || user.login}
            className="w-14 h-14 rounded-full object-cover flex-shrink-0"
          />

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-white font-semibold text-lg leading-tight">
                  {user.name || user.login}
                </h1>
                <a 
                  href={user.html_url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-slate-500 hover:text-slate-400 text-sm font-normal mt-0.5 inline-block"
                >
                  @{user.login}
                </a>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-3 text-xs text-slate-500 font-medium">
                <button onClick={copyProfileLink} className="hover:text-slate-300 transition-colors">
                  Copy link
                </button>
                <span>·</span>
                <button onClick={shareVisualizerLink} className="hover:text-slate-300 transition-colors">
                  Share
                </button>
              </div>
            </div>

            {user.bio && (
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                {user.bio}
              </p>
            )}

            {/* Stats row */}
            <div className="flex items-center gap-4 mt-4">
              <div className="text-sm">
                <span className="text-white font-medium">{user.followers}</span>{" "}
                <span className="text-slate-500">followers</span>
              </div>
              <div className="text-sm">
                <span className="text-white font-medium">{user.following}</span>{" "}
                <span className="text-slate-500">following</span>
              </div>
              <div className="text-sm">
                <span className="text-white font-medium">{user.public_repos}</span>{" "}
                <span className="text-slate-500">repos</span>
              </div>
            </div>

            {/* Meta details */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 text-xs mt-3 border-t border-[#1f1f1f] pt-3">
              {user.company && (
                <>
                  <span className="truncate">{user.company}</span>
                  <span>·</span>
                </>
              )}
              {user.location && (
                <>
                  <span className="truncate">{user.location}</span>
                  <span>·</span>
                </>
              )}
              {user.blog && (
                <>
                  <a
                    href={user.blog.startsWith("http") ? user.blog : `https://${user.blog}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-slate-300 transition-colors truncate"
                  >
                    {user.blog.replace(/https?:\/\/(www\.)?/, "")}
                  </a>
                  <span>·</span>
                </>
              )}
              {user.twitter_username && (
                <>
                  <a
                    href={`https://twitter.com/${user.twitter_username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-slate-300 transition-colors truncate"
                  >
                    @{user.twitter_username}
                  </a>
                  <span>·</span>
                </>
              )}
              <span>Joined {formattedDate}</span>
            </div>

          </div>
        </div>
      </GlassCard>
    </div>
  );
}
