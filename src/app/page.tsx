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
  const summary = story.summary;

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
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-amber-300 hover:text-amber-200"
            >
              분석 실험 둘러보기
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-[11px] uppercase tracking-[0.35em] text-zinc-500">
          <span className="text-zinc-400">커버리지</span>
          {partners.map((partner) => (
            <span key={partner} className="text-zinc-300">
              {partner}
            </span>
          ))}
        </div>
      </div>
      <HeroComparison story={story} summary={summary} />
    </section>
  );
}

type HeroComparisonProps = {
  story: PairedStory;
  summary: string;
};

function HeroComparison({ story, summary }: HeroComparisonProps) {
  return (
    <div className="relative mt-10 space-y-5 rounded-3xl border border-white/10 bg-black/55 p-6 shadow-[0_35px_90px_-60px_rgba(0,0,0,0.9)] backdrop-blur-sm lg:mt-0">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.35em] text-zinc-500">
        <span>오늘의 비교</span>
        <span>{story.topic}</span>
      </div>
      <p className="text-sm text-zinc-300/90">{summary}</p>
      <div className="space-y-3">
        {[story.left, story.right].map((article) => {
          const tone = toneFromScore(article.spectrum);
          return (
            <div
              key={`${article.source}-${article.url}`}
              className="space-y-3 rounded-2xl border border-white/10 bg-zinc-950/70 p-4 transition hover:border-white/25"
            >
              <div className="flex items-center justify-between gap-3">
                <SpectrumBadge score={article.spectrum} variant="compact" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">{article.displayDate}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.25em] text-zinc-500">
                <span className="inline-flex items-center gap-2 text-zinc-400">
                  <span className={`size-2 rounded-full ${tone.dot}`} aria-hidden="true" />
                  <span className="font-semibold tracking-normal text-zinc-200">{tone.label}</span>
                </span>
                <span className="text-zinc-600" aria-hidden="true">
                  •
                </span>
                <span className="tracking-normal text-zinc-400">{article.source}</span>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-semibold text-zinc-100">{article.title}</div>
                <p className="text-xs leading-relaxed text-zinc-400">{article.excerpt}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Link
        href="/news"
        className="inline-flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-zinc-100 transition hover:border-amber-300 hover:text-amber-200"
      >
        전체 피드 열기
        <ArrowUpRight className="size-4" />
      </Link>
    </div>
  );
}

type DailyBriefingProps = {
  stories: PairedStory[];
};

function DailyBriefing({ stories }: DailyBriefingProps) {
  return (
    <div className="rounded-3xl border border-white/5 bg-zinc-950/75 p-8 shadow-[0_45px_120px_-65px_rgba(0,0,0,0.85)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-50">Daily Briefing</h2>
          <p className="text-sm text-zinc-400">오늘 주목해야 할 이슈와 좌·우 커버리지 차이 요약.</p>
        </div>
        <span className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">15:00 KST 업데이트</span>
      </div>
      <div className="mt-6 space-y-4">
        {stories.map((story, index) => (
          <div
            key={story.topic}
            className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-black/35 p-5 transition hover:border-white/15 md:flex-row md:items-center md:justify-between"
          >
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">브리핑 {index + 1}</p>
              <h3 className="text-base font-semibold text-zinc-100">{story.topic}</h3>
              <p className="text-sm text-zinc-400">{story.summary}</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-zinc-300 md:text-right">
              <span className="inline-flex items-center gap-2 text-sky-200">
                <span className="size-2 rounded-full bg-sky-300" aria-hidden="true" />
                {story.left.source}
              </span>
              <span className="text-zinc-600" aria-hidden="true">
                ↔
              </span>
              <span className="inline-flex items-center gap-2 text-rose-200">
                <span className="size-2 rounded-full bg-rose-300" aria-hidden="true" />
                {story.right.source}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type CoveragePanelProps = {
  metrics: { label: string; value: string; hint: string }[];
  keywords: string[];
};

function CoveragePanel({ metrics, keywords }: CoveragePanelProps) {
  return (
    <div className="space-y-6 rounded-3xl border border-white/5 bg-gradient-to-br from-zinc-950 via-zinc-900/90 to-black p-8 shadow-[0_45px_120px_-65px_rgba(0,0,0,0.85)]">
      <div>
        <h3 className="text-xl font-semibold text-zinc-50">좌·우 커버리지 지표</h3>
        <p className="mt-2 text-sm text-zinc-400">The Melt Korea의 실험적 편향 지수와 주간 추이입니다.</p>
      </div>
      <dl className="space-y-5">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex items-baseline justify-between border-b border-white/5 pb-4 last:border-none last:pb-0">
            <div>
              <dt className="text-sm text-zinc-400">{metric.label}</dt>
              <dd className="text-xs text-amber-200/70">{metric.hint}</dd>
            </div>
            <dd className="text-2xl font-semibold text-zinc-50">{metric.value}</dd>
          </div>
        ))}
      </dl>
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">트렌딩 키워드</p>
        <div className="flex flex-wrap gap-2">
          {keywords.slice(0, 10).map((keyword) => (
            <span
              key={keyword}
              className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] font-medium text-zinc-200"
            >
              #{keyword}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <SpectrumBadge score={2} />
        <SpectrumBadge score={5} />
        <SpectrumBadge score={8} />
      </div>
    </div>
  );
}

type ComparisonDeckProps = {
  stories: PairedStory[];
};

function ComparisonDeck({ stories }: ComparisonDeckProps) {
  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-50">오늘의 Melt 비교 카드</h2>
          <p className="text-sm text-zinc-400">좌·우 기사 헤드라인을 Ground News 스타일 카드로 빠르게 비교하세요.</p>
        </div>
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 transition hover:text-amber-100"
        >
          전체 피드 보기
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
      <div className="space-y-12">
        {stories.map((story) => (
          <div key={story.topic} className="space-y-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-semibold text-zinc-100">{story.topic}</h3>
              <p className="max-w-2xl text-sm text-zinc-400">{story.summary}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <NewsCard article={story.left} />
              <NewsCard article={story.right} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SupportSection() {
  return (
    <section className="rounded-[32px] border border-amber-200/30 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent px-8 py-10 text-center shadow-[0_50px_140px_-80px_rgba(253,230,138,0.6)]">
      <h2 className="text-2xl font-semibold text-amber-100">독립 뉴스 비교 실험을 함께 키워주세요</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-amber-100/80">
        The Melt Korea는 광고 없이 운영되며 기사 전문을 복제하지 않고 출처로 직접 연결합니다. API·인프라 비용과 오픈소스 유지보수를 위한 후원이 Ground News 스타일 분석을 지속하는 데 큰 힘이 됩니다.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="https://opencollective.com/themelt"
          className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-amber-200"
          target="_blank"
          rel="noopener noreferrer"
        >
          후원 참여하기
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 rounded-full border border-amber-100/60 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:border-amber-100 hover:text-amber-50/80"
        >
          서비스 철학 읽기
        </Link>
      </div>
    </section>
  );
}
