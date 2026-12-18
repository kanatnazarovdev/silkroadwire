// src/components/news/MyCentralAsiaPromo.tsx
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { McaPost } from "@/lib/mycentralasia";

export default function MyCentralAsiaPromo({
  items,
  ctaLabel,
}: {
  items: McaPost[];
  ctaLabel: string;
}) {
  if (!items.length) return null;

  return (
    <section className="mt-10 border-t-2 border-[#0A0A0A] pt-5">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#26619C]">
            My Central Asia
          </p>
          <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#0A0A0A]">
            {ctaLabel}
          </h3>
        </div>

        <Link
          href="https://mycentralasia.com/news"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 border border-neutral-300 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-800 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
        >
          <span>All Stories</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Horizontal snap slider on mobile, 3-col grid on desktop */}
      <div className="flex sm:grid sm:grid-cols-3 gap-4 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
        {items.map((post) => (
          <a
            key={post.slug}
            href={`https://mycentralasia.com/news/${post.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-[240px] sm:min-w-0 snap-start border border-neutral-200 bg-[#F9F7F1] hover:border-[#0A0A0A] transition-colors flex flex-col"
          >
            {post.imageUrl && (
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-neutral-200">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-3 flex flex-col flex-1 justify-between">
              <div>
                {post.category && (
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#26619C]">
                    {post.category}
                  </span>
                )}
                <h4 className="text-sm font-bold leading-snug text-[#0A0A0A] group-hover:text-[#26619C] mt-1 line-clamp-2 transition-colors">
                  {post.title}
                </h4>
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                <span>{post.readTime || "READ"}</span>
                <ArrowUpRight className="h-3 w-3 group-hover:text-[#26619C]" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}