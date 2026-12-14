"use client";

import React, { useState, useEffect } from "react";
import { Share2, Check, Bookmark, Clock } from "lucide-react";

export interface SavedArticleRecord {
  slug: string;
  title: string;
  category: string;
  country: string;
  publishedAt: string;
  savedAt: string;
}

interface ArticleActionBarProps {
  slug: string;
  title: string;
  category: string;
  country: string;
  publishedAt: string;
  readTime: string;
}

const STORAGE_KEY = "mca_saved_articles";

export default function ArticleActionBar({
  slug,
  title,
  category,
  country,
  publishedAt,
  readTime,
}: ArticleActionBarProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const list: SavedArticleRecord[] = JSON.parse(raw);
      setSaved(list.some((item) => item.slug === slug));
    } catch {
      // Ignore storage errors
    }
  }, [slug]);

  const toggleSave = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const list: SavedArticleRecord[] = raw ? JSON.parse(raw) : [];
      const exists = list.some((item) => item.slug === slug);

      const updated = exists
        ? list.filter((item) => item.slug !== slug)
        : [
            {
              slug,
              title,
              category,
              country,
              publishedAt,
              savedAt: new Date().toISOString(),
            },
            ...list,
          ];

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSaved(!exists);
      window.dispatchEvent(new Event("mca-saved-updated"));
    } catch {
      // Ignore storage errors
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="my-7 flex flex-wrap items-center justify-between gap-3 border-y border-[#101D2E]/15 py-3">
      {/* Left: Read Time */}
      <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#101D2E]/65 uppercase">
        <Clock className="h-3.5 w-3.5 text-[#101D2E]/50" />
        <span>{readTime}</span>
      </div>

      {/* Right: Share & LocalStorage Save Pills */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 rounded-full border border-[#101D2E]/25 bg-white/80 px-4 py-1.5 text-xs font-medium text-[#101D2E] hover:border-[#101D2E] hover:bg-white transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#0F4C81]" />
              <span>Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span>Share article</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={toggleSave}
          aria-pressed={saved}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
            saved
              ? "border-[#101D2E] bg-[#101D2E] text-[#F5F1E8]"
              : "border-[#101D2E]/25 bg-white/80 text-[#101D2E] hover:border-[#101D2E] hover:bg-white"
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>
    </div>
  );
}