import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { NewsCard } from "@/components/news-card";
import { pairedStories, trendingKeywords } from "@/data/mockNews";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-950/80 via-zinc-950 to-black/90 p-10 shadow-2xl shadow-black/40 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
            <Sparkles className="size-4" />
            Daily Melt Briefing
          </span>
          <h1 className="text-4xl font-semibold text-zinc-50 sm:text-5xl">
            좌우 시각을 한 화면에서 읽는 한국 뉴스 레이더
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            The Melt Korea는 한국 언론의 주요 이슈를 실시간으로 모니터링해 진보·중도·보수 시각을 나란히 배치합니다. Ground News에서 영감을 받은 비교형 카드로, 헤드라인과 리드를 즉시 대조하며 균형 잡힌 판단을 돕습니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400/90 px-6 py-3 text-sm font-semibold text-zinc-900 shadow-lg shadow-amber-400/30 transition hover:bg-amber-300"
            >
              오늘의 뉴스 비교
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-amber-300 hover:text-amber-200"
            >
              실험 도구 살펴보기
            </Link>
          </div>
          <dl className="grid gap-6 text-sm text-zinc-400 sm:grid-cols-3">
            <div>
              <dt className="uppercase tracking-wide text-zinc-500">모니터링 매체</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-50">60+</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-zinc-500">스펙트럼 지수</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-50">9 단계</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-zinc-500">업데이트</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-50">매시</dd>
            </div>
          </dl>
        </div>
        <div className="space-y-6 rounded-2xl border border-white/10 bg-zinc-900/40 p-8">
          <h2 className="text-xl font-semibold text-zinc-50">The Melt Korea가 비교하는 방식</h2>
          <ul className="space-y-4 text-sm text-zinc-300">
            <li>
              <span className="font-semibold text-amber-200">수집:</span> RSS·API·브리핑을 연결해 한국 주요 매체의 헤드라인과 리드를 표준화합니다.
            </li>
            <li>
              <span className="font-semibold text-amber-200">분류:</span> 미디어 바이어스 데이터와 내부 지표를 기반으로 1~9 스펙트럼 점수를 부여합니다.
            </li>
            <li>
              <span className="font-semibold text-amber-200">대조:</span> Ground News처럼 같은 이슈의 좌·우 카드가 동시에 보이도록 매칭해 즉시 비교할 수 있게 합니다.
            </li>
          </ul>
          <p className="text-sm text-zinc-400">
            데이터 자동화 파이프라인과 인터랙티브 툴은 프로젝트 페이지에서 오픈소스로 공유합니다.
          </p>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-50">오늘의 Melt</h2>
            <p className="text-sm text-zinc-400">
              좌우 주요 매체가 같은 이슈를 어떻게 다루는지, Ground News 스타일 카드로 빠르게 비교하세요.
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 transition hover:text-amber-100"
          >
            전체 피드 보기
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="space-y-10">
          {pairedStories.map((story) => (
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

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-50">트렌딩 키워드</h2>
        <div className="flex flex-wrap gap-3">
          {trendingKeywords.map((keyword) => (
            <span
              key={keyword}
              className="rounded-full border border-white/10 bg-zinc-900/60 px-4 py-2 text-sm font-medium text-zinc-200 shadow-sm shadow-black/30"
            >
              #{keyword}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-amber-400/40 bg-amber-500/10 p-8 text-center shadow-lg shadow-amber-400/30">
        <h2 className="text-2xl font-semibold text-amber-50">독립 뉴스 비교 실험을 이어가요</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-amber-100/80">
          The Melt Korea는 광고 없이 운영되며, 기사 전문을 복제하지 않고 출처로 직접 연결합니다. API·인프라 비용과 오픈소스 유지보수를 위한 후원이 큰 힘이 됩니다.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="https://opencollective.com/themelt"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-amber-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            후원 참여하기
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 px-6 py-3 text-sm font-semibold text-amber-100 transition hover:border-amber-100 hover:text-amber-50"
          >
            서비스 철학 읽기
          </Link>
        </div>
      </section>
    </div>
  );
}
