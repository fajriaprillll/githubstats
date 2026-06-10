"use client";

import React, { useState } from "react";
import { Search, Github } from "lucide-react";

interface SearchFormProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
  errorMsg: string | null;
}

export default function SearchForm({ onSearch, isLoading, errorMsg }: SearchFormProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-10">
      <form onSubmit={handleSubmit}>
        <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-1.5 focus-within:border-accent-border/60 focus-within:ring-1 focus-within:ring-accent-border/30 transition-all duration-300">
          
          {/* Logo */}
          <div className="pl-4 text-white/35 flex-shrink-0">
            <Github className="w-4 h-4" />
          </div>
          
          {/* Text Input */}
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Search GitHub profile..."
            disabled={isLoading}
            className="w-full bg-transparent py-2.5 px-3 text-white placeholder:text-white/20 outline-none text-sm disabled:opacity-50 font-sans"
          />

          {/* Explore Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !username.trim()}
            className="px-5 py-2 bg-white text-black hover:bg-slate-200 active:bg-slate-350 text-xs font-semibold rounded-full disabled:opacity-50 disabled:hover:bg-white transition-all flex items-center space-x-1.5 flex-shrink-0"
          >
            {isLoading ? (
              <span className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <Search className="w-3 h-3" />
            )}
            <span>{isLoading ? "Fetching" : "Explore"}</span>
          </button>
        </div>
      </form>
      
      {errorMsg && (
        <div className="mt-4 text-center text-red-400 text-xs font-medium tracking-wide animate-pulse">
          ⚠️ {errorMsg}
        </div>
      )}
    </div>
  );
}
