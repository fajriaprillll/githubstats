import React from "react";

interface SkeletonProps {
  className?: string;
}

export function SkeletonBase({ className = "" }: SkeletonProps) {
  return (
    <div className={`animate-pulse rounded-lg bg-white/[0.05] ${className}`} />
  );
}

export function ProfileSkeleton() {
  return (
    <div className="flex flex-col items-center text-center p-8 border border-white/[0.06] rounded-2xl bg-white/[0.02] backdrop-blur-md">
      {/* Avatar */}
      <SkeletonBase className="w-28 h-28 rounded-full mb-6" />
      {/* Name */}
      <SkeletonBase className="w-48 h-8 rounded-md mb-3" />
      {/* Bio */}
      <SkeletonBase className="w-72 h-4 rounded-md mb-2" />
      <SkeletonBase className="w-56 h-4 rounded-md mb-6" />
      
      {/* Follow stats */}
      <div className="flex justify-center space-x-6 w-full max-w-sm mb-6 border-t border-b border-white/[0.06] py-4">
        <div className="flex flex-col items-center">
          <SkeletonBase className="w-10 h-6 rounded-md mb-1" />
          <SkeletonBase className="w-16 h-3 rounded-md" />
        </div>
        <div className="flex flex-col items-center">
          <SkeletonBase className="w-10 h-6 rounded-md mb-1" />
          <SkeletonBase className="w-16 h-3 rounded-md" />
        </div>
        <div className="flex flex-col items-center">
          <SkeletonBase className="w-10 h-6 rounded-md mb-1" />
          <SkeletonBase className="w-16 h-3 rounded-md" />
        </div>
      </div>
      
      {/* Social details */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <SkeletonBase className="w-full h-8 rounded-md" />
        <SkeletonBase className="w-full h-8 rounded-md" />
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-4 w-full">
      <SkeletonBase className="h-28 rounded-2xl" />
      <SkeletonBase className="h-28 rounded-2xl" />
      <SkeletonBase className="h-28 rounded-2xl" />
    </div>
  );
}

export function LanguageSkeleton() {
  return (
    <div className="p-6 border border-white/[0.06] rounded-2xl bg-white/[0.02] backdrop-blur-md space-y-4">
      <SkeletonBase className="w-36 h-6 rounded-md" />
      <SkeletonBase className="w-full h-4 rounded-full" />
      <div className="flex flex-wrap gap-4 pt-2">
        <SkeletonBase className="w-16 h-5 rounded-full" />
        <SkeletonBase className="w-20 h-5 rounded-full" />
        <SkeletonBase className="w-24 h-5 rounded-full" />
      </div>
    </div>
  );
}

export function ReposSkeleton() {
  return (
    <div className="space-y-4 w-full">
      <SkeletonBase className="w-40 h-6 rounded-md mb-2" />
      <SkeletonBase className="h-24 rounded-2xl" />
      <SkeletonBase className="h-24 rounded-2xl" />
      <SkeletonBase className="h-24 rounded-2xl" />
      <SkeletonBase className="h-24 rounded-2xl" />
      <SkeletonBase className="h-24 rounded-2xl" />
    </div>
  );
}

export default function GitHubStatsSkeleton() {
  return (
    <div className="space-y-8 w-full">
      <ProfileSkeleton />
      <StatsSkeleton />
      <LanguageSkeleton />
      <ReposSkeleton />
    </div>
  );
}
