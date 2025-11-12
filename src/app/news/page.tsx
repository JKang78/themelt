import type { Metadata } from "next";
import { NewsFeed } from "@/components/news-feed";
import { allArticles } from "@/data/mockNews";

export const metadata: Metadata = {
  title: "News",
  description: "Real-time dual-perspective news feed from The Melt.",
};

export default function NewsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-300/80">Spectrum feed</p>
        <h1 className="text-3xl font-semibold text-zinc-50">All perspectives in one stream</h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          Use the spectrum and topic filters to explore how different outlets frame the same story. Each card links directly to the original reporting.
        </p>
      </header>
      <NewsFeed articles={allArticles} />
    </div>
  );
}
