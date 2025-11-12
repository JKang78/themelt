"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { toneFromScore } from "@/components/news-card";
import { SpectrumBadge } from "@/components/spectrum-badge";

export type News = {
  title: string;
  url: string;
  imageUrl: string;
  score: number;
  source: string;
};

export function NewsCard({ news }: { news: News }) {
  const tone = toneFromScore(news.score);
  return (
    <Link href={news.url} className="block rounded-xl border border-white/10 bg-zinc-900 p-4 transition hover:bg-zinc-800">
      <div className="relative h-40 w-full overflow-hidden rounded-lg">
        <Image src={news.imageUrl} alt={news.title} fill className="object-cover" />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-100">{news.title}</h3>
        <ArrowUpRight className="h-4 w-4 text-zinc-400" />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-zinc-400">
        <SpectrumBadge tone={tone} />
        <span>{news.source}</span>
      </div>
    </Link>
  );
}
