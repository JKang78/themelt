import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";
import type { NewsArticle } from "@/data/mockNews";
import { SpectrumBadge } from "./spectrum-badge";

function toneFromScore(score: number) {
  if (score <= 3) {
    return {
      label: "좌 시각",
      badgeBg: "bg-sky-500/20 text-sky-100",
      dot: "bg-sky-300",
      card: "border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-zinc-950/60 to-black/70",
      chipBorder: "border-sky-400/40",
      chipBg: "bg-sky-400/10",
      chipText: "text-sky-100/80",
    } as const;
  }
  if (score >= 7) {
    return {
      label: "우 시각",
      badgeBg: "bg-rose-500/20 text-rose-100",
      dot: "bg-rose-300",
      card: "border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-zinc-950/60 to-black/70",
      chipBorder: "border-rose-400/40",
      chipBg: "bg-rose-400/10",
      chipText: "text-rose-100/80",
    } as const;
  }
  return {
    label: "중도",
    badgeBg: "bg-emerald-500/20 text-emerald-100",
    dot: "bg-emerald-300",
    card: "border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-zinc-950/60 to-black/70",
    chipBorder: "border-emerald-400/40",
    chipBg: "bg-emerald-400/10",
    chipText: "text-emerald-100/80",
  } as const;
}

export function NewsCard({ article }: { article: NewsArticle }) {
  const tone = toneFromScore(article.spectrum);

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-3xl border p-6 shadow-lg shadow-black/40 transition hover:-translate-y-1 hover:shadow-2xl ${tone.card}`}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs text-zinc-300">
          <span className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${tone.badgeBg}`}>
              <span className={`size-2 rounded-full ${tone.dot}`} aria-hidden="true" />
              {tone.label}
            </span>
          </span>
          <time dateTime={article.publishedAt} className="text-[11px] uppercase tracking-widest text-zinc-400">
            {article.displayDate}
          </time>
        </div>
        <div className="flex items-center gap-2 text-[13px] text-zinc-400">
          <Newspaper className="size-4 text-zinc-300" />
          <span className="font-semibold text-zinc-200">{article.source}</span>
          <span className="text-zinc-500" aria-hidden="true">
            •
          </span>
          <span className="text-zinc-400">{article.topic}</span>
        </div>
        <SpectrumBadge score={article.spectrum} />
        <div className="space-y-3">
          <h3 className="text-xl font-semibold leading-tight text-zinc-50">
            <Link
              href={article.url}
              className="inline-flex items-start gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{article.title}</span>
              <ArrowUpRight className="size-5 shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-zinc-300">{article.excerpt}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-medium">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-full px-3 py-1 ${tone.chipBorder} ${tone.chipBg} ${tone.chipText}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
