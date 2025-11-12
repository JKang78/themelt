import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";
import type { NewsArticle } from "@/data/mockNews";
import { SpectrumBadge } from "./spectrum-badge";

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/5 bg-zinc-900/40 p-6 shadow-lg shadow-black/40 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/20">
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <span className="flex items-center gap-1">
            <Newspaper className="size-4" />
            {article.source}
          </span>
          <span aria-hidden="true">•</span>
          <time dateTime={article.publishedAt}>{article.displayDate}</time>
        </div>
        <SpectrumBadge score={article.spectrum} />
        <div className="space-y-2">
          <h3 className="text-lg font-semibold leading-tight text-zinc-100">
            <Link
              href={article.url}
              className="inline-flex items-start gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{article.title}</span>
              <ArrowUpRight className="size-4 shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
            </Link>
          </h3>
          <p className="text-sm text-zinc-400">{article.excerpt}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-amber-300/80">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 uppercase tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
