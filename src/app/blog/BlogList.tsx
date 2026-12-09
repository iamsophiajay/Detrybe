"use client";

import Link from "next/link";
import { useState } from "react";
import { SearchIcon } from "@/components/icons";
import { formatDate, posts, topics, type PostTopic } from "@/content/posts";

const topicTint: Record<PostTopic, string> = {
  Careers: "bg-chip text-plum",
  Confidence: "bg-blush text-blush-ink",
  Money: "bg-sky-tint text-sky-ink",
};

export function BlogList() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<PostTopic | "All">("All");

  const q = query.trim().toLowerCase();
  const shown = posts.filter(
    (p) => (topic === "All" || p.topic === topic) && (!q || `${p.title} ${p.excerpt}`.toLowerCase().includes(q)),
  );
  const featured = shown.find((p) => p.featured) ?? shown[0];
  const rest = shown.filter((p) => p !== featured);

  if (posts.length === 0) return <p className="rounded-2xl bg-tint p-5 text-plum">Articles are coming soon.</p>;

  return (
    <div className="flex flex-col gap-5">
      <label className="flex h-11 items-center gap-2 rounded-[10px] border border-field px-3 text-muted focus-within:border-purple md:max-w-md">
        <SearchIcon className="size-[18px]" />
        <span className="sr-only">Search articles</span>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none" />
      </label>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
        {(["All", ...topics] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
            className={`h-9 rounded-full px-4 text-sm ${topic === t ? "bg-plum font-semibold text-white" : "bg-chip text-plum hover:bg-lavender"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {featured && (
        <Link href={`/blog/${featured.slug}`} className="group grid gap-3 md:grid-cols-2 md:gap-8">
          <div className={`flex h-[140px] items-center justify-center rounded-2xl text-sm md:h-[300px] ${topicTint[featured.topic]}`} aria-hidden="true">
            {featured.topic}
          </div>
          <div className="flex flex-col justify-center gap-1.5">
            <h2 className="text-lg text-ink group-hover:text-purple md:text-3xl">{featured.title}</h2>
            <p className="text-[15px] text-muted">{featured.excerpt}</p>
            <p className="text-[13px] text-muted">
              {formatDate(featured.date)} · {featured.readMinutes} min read
            </p>
          </div>
        </Link>
      )}

      <ul className="grid md:grid-cols-2 md:gap-x-8">
        {rest.map((p) => (
          <li key={p.slug} className="border-t border-[#EEE9F7] py-3">
            <Link href={`/blog/${p.slug}`} className="group flex gap-3">
              <span className={`flex h-14 w-[72px] shrink-0 items-center justify-center rounded-[10px] text-[10px] ${topicTint[p.topic]}`} aria-hidden="true">
                {p.topic}
              </span>
              <span>
                <span className="block text-[15px] font-semibold group-hover:text-purple">{p.title}</span>
                <span className="mt-0.5 block text-[13px] text-muted">
                  {formatDate(p.date)} · {p.readMinutes} min
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="text-muted">No articles match that search.</p>}
    </div>
  );
}
