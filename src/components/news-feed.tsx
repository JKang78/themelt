"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "./news-card";
import type { NewsArticle } from "@/data/mockNews";

const leaningFilters = [
  { id: "all", label: "All" },
  { id: "left", label: "Left" },
  { id: "center", label: "Center" },
  { id: "right", label: "Right" },
] as const;

type LeaningFilter = (typeof leaningFilters)[number]["id"];

type Props = {
  articles: NewsArticle[];
};

export function NewsFeed({ articles }: Props) {
  const [leaning, setLeaning] = useState<LeaningFilter>("all");
  const [topic, setTopic] = useState<string>("all");

  const topics = useMemo(() => {
    const values = new Set<string>();
    articles.forEach((article) => article.tags.forEach((tag) => values.add(tag)));
    return ["all", ...Array.from(values).sort()];
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesTopic = topic === "all" || article.tags.includes(topic);
      const matchesLeaning =
        leaning === "all"
          ? true
          : leaning === "left"
          ? article.spectrum <= 3
          : leaning === "center"
          ? article.spectrum >= 4 && article.spectrum <= 6
          : article.spectrum >= 7;
      return matchesTopic && matchesLeaning;
    });
  }, [articles, leaning, topic]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-zinc-900/30 p-6 shadow-inner shadow-black/40 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-sm font-medium text-zinc-400">
          <span className="hidden text-xs uppercase tracking-wide text-zinc-500 md:block">
            Political spectrum
          </span>
          <div className="flex flex-wrap gap-2">
            {leaningFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setLeaning(filter.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                  leaning === filter.id
                    ? "bg-amber-400/20 text-amber-200"
                    : "bg-zinc-800/60 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex w-full flex-col gap-2 text-xs uppercase tracking-wide text-zinc-500 md:w-auto">
          Topic filter
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-100 focus:border-amber-400 focus:outline-none"
          >
            {topics.map((value) => (
              <option key={value} value={value}>
                {value === "all" ? "All topics" : value}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
