"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { NewsCard, toneFromScore } from "@/components/news-card";
import { SpectrumBadge } from "@/components/spectrum-badge";
import type { PairedStory } from "@/data/mockNews";
import { pairedStories, trendingKeywords } from "@/data/mockNews";

const coveragePartners = ["연합뉴스", "JTBC", "한겨레", "조선일보", "뉴시스", "YTN"];
const coverageMetrics = [
  { label: "좌 커버리지", value: "46%", hint: "전일 대비 +4.2%" },
  { label: "중도 커버리지", value: "22%", hint: "유지" },
  { label: "우 커버리지", value: "32%", hint: "전일 대비 -2.1%" },
];

export default function HomePage() {
  const [leadStory, ...restStories] = pairedStories;
  const comparisonStories = restStories.length > 0 ? restStories : pairedStories;

  return (
    <div className="space-y-16 pb-24">
      <HeroSection story={leadStory ?? pairedStories[0]} partners={coveragePartners} />
      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <DailyBriefing stories={pairedStories.slice(0, 3)} />
        <CoveragePanel metrics={coverageMetrics} keywords={trendingKeywords} />
      </section>
      <ComparisonDeck stories={comparisonStories} />
      <SupportSection />
    </div>
  );
}

type HeroSectionProps = {
  story: PairedStory;
  partners: string[];
};

function HeroSection({ story, partners }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#121214]/90 px-8 py-12 shadow-[0_45px_120px_-60px_rgba(0,0,0,0.9)] sm:px-10 lg:grid lg:grid-cols-[1.05fr,0.95fr] lg:gap-12 lg:px-14">
      <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(244,244,245,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(250,204,21,0.12)_0%,_rgba(14,165,233,0.08)_35%,_transparent_75%)]" />
      </div>
      <div className="relative space-y-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-zinc-200/80">
          <Sparkles className="size-4 text-amber-300" />
          Bias Monitor
        </span>
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold text-zinc-50 sm:text-5xl lg:text-6xl">
            Ground News 감성을 담은 한국 뉴스 좌·우 비교 리포트
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            The Melt Korea는 한국 주요 매체의 헤드라인을 실시간으로 수집해 동일 이슈를 진보·중도·보수 시각으로 나란히 제공합니다.
            정치 편향 지수와 비교형 카드 UI로 Ground News와 유사한 균형 잡힌 인사이트를 전달합니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-zinc-900 shadow-[0_20px_40px_-20px_rgba(253,230,138,0.65)] transition hover:bg-amber-200"
            >
              오늘의 좌·우 비교 보기
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-amber-300 hover:text-amber-200"
            >
              실험 도구 살펴보기
            </Link>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 text-[11px] uppercase tracking-[0.35em] text-zinc-500">
        <span className="text-zinc-400">커버리지</span>
        {partners.map((p) => (
          <span key={p} className="text-zinc-300">
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}

/* --- keep the existing DailyBriefing, CoveragePanel, ComparisonDeck, and SupportSection from the main branch --- */
