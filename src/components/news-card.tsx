import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";

import type { NewsArticle } from "@/data/mockNews";

import { SpectrumBadge } from "./spectrum-badge";

export function toneFromScore(score: number) {
  if (score <= 3) {
    return {
      label: "진보 시각",
      accent: "from-sky-400/80 via-sky-500/40 to-transparent",
      badgeBg: "bg-sky-400/15",
      badgeBorder: "border-sky-400/40",
      dot: "bg-sky-300",
      chipBorder: "border-sky-400/30",
      chipBg: "bg-sky-400/5",
      chipText: "text-sky-100/80",
    } as const;
  }
  if (score >= 7) {
    return {
      label: "보수 시각",
      accent: "from-rose-400/80 via-rose-500/40 to-transparent",
      badgeBg: "bg-rose-400/15",
      badgeBorder: "border-rose-400/40",
      dot: "bg-rose-300",
      chipBorder: "border-rose-400/30",
      chipBg: "bg-rose-400/5",
      chipText: "text-rose-100/80",
    } as const;
  }
  return {
    label: "중도 시각",
    accent: "from-emerald-400/80 via-emerald-500/40 to-transparent",
    badgeBg: "bg-emerald-400/15",
    badgeBorder: "border-emerald-400/40",
    dot: "bg-emerald-300",
    chipBorder: "border-emerald-400/30",
    chipBg: "bg-emerald-400/5",
    chipText: "text-emerald-100/80",
  } as const;
}

export function NewsCard({ article }: { article: NewsArticle }) {
  const tone = toneFromScore(article.spectrum);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-zinc-950/60 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-white/15 hover:shadow-[0_26px_60px_-28px_rgba(0,0,0,0.85)]">
      <span className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone.accent}`} aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SpectrumBadge score={article.spectrum} variant="compact" />
          <time dateTime={article.publishedAt} className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">
            {article.displayDate}
          </time>
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.25em] text-zinc-500">
            <span className="inline-flex items-center gap-2 text-zinc-400">
              <Newspaper className="size-4 text-zinc-300" />
              <span className="font-semibold tracking-normal text-zinc-200">{article.source}</span>
            </span>
            <span className="text-zinc-600" aria-hidden="true">
              •
            </span>
            <span className="tracking-normal text-zinc-400">{article.topic}</span>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold leading-tight text-zinc-50">
              <Link
                href={article.url}
                className="inline-flex items-start gap-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{article.title}</span>
                <ArrowUpRight className="size-5 shrink-0 opacity-0 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
              </Link>
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300/90">{article.excerpt}</p>
          </div>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-2 text-zinc-400">
            <span className={`size-2 rounded-full ${tone.dot}`} aria-hidden="true" />
            <span className="font-semibold text-zinc-200">{tone.label}</span>
          </span>
          <Link
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-amber-300 hover:text-amber-100"
          >
            원문 보기
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/5 bg-black/30 px-6 py-4">
        <div className="flex flex-wrap gap-2 text-[11px] font-medium">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1 text-zinc-200/80 ${tone.chipBorder} ${tone.chipBg} ${tone.chipText}`}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
