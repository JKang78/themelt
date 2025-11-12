import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "소개",
  description: "The Melt Korea의 철학과 비교 방식, 제작진을 소개합니다",
};

const pillars = [
  {
    title: "투명한 출처",
    description:
      "모든 카드는 원문 기사로 바로 연결되어 번역·재편집 없이 헤드라인과 리드를 비교할 수 있습니다.",
  },
  {
    title: "균형 잡힌 프레임",
    description:
      "진보·중도·보수 언론의 신뢰도 있는 보도를 선별하고, 스펙트럼 점수와 주제 태그를 함께 제공합니다.",
  },
  {
    title: "프라이버시 우선",
    description:
      "광고·추적 스크립트를 사용하지 않으며, 이용 데이터는 익명화해 편집 판단의 독립성을 지킵니다.",
  },
];

const people = [
  {
    name: "J. Lee",
    role: "Founder & Full-stack engineer",
    bio: "정보 회복탄력성과 투명한 AI 파이프라인에 집중해 시민 기술 서비스를 만드는 개발자.",
    links: [
      { href: "https://github.com/themelt-labs", label: "GitHub" },
      { href: "https://twitter.com/themelt", label: "X" },
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <p className="text-xs tracking-[0.35em] text-amber-300/80">서비스 미션</p>
        <h1 className="text-3xl font-semibold text-zinc-50">차분하게 뉴스를 비교하는 법</h1>
        <p className="max-w-3xl text-sm text-zinc-400">
          The Melt Korea는 가벼운 AI 보조 큐레이션으로 한국 정치 스펙트럼 전반의 시각을 엮어 보여 줍니다. 미디어 바이어스 지표, 태그 메타데이터, 커뮤니티 신뢰 신호를 추적해 정보량은 유지하되 소음을 줄인 추천을 목표로 합니다.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="rounded-2xl border border-white/5 bg-zinc-900/40 p-6 shadow-lg shadow-black/40"
          >
            <h2 className="text-xl font-semibold text-zinc-100">{pillar.title}</h2>
            <p className="mt-3 text-sm text-zinc-400">{pillar.description}</p>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-zinc-50">큐레이션 워크플로</h2>
        <ol className="space-y-3 text-sm text-zinc-300">
          <li>
            <span className="font-semibold text-amber-200">1. 시그널 수집:</span> RSS, 검증된 뉴스레터, 공공데이터 API를 모아 떠오르는 이슈를 포착합니다.
          </li>
          <li>
            <span className="font-semibold text-amber-200">2. 스펙트럼 점수화:</span> AllSides, Media Bias/Fact Check 등 공개 지표와 자체 기준을 참고해 1~9 점수를 부여합니다.
          </li>
          <li>
            <span className="font-semibold text-amber-200">3. 편집 매칭:</span> AI 클러스터링으로 좌우 기사를 매칭하고, 사람이 톤과 정확성을 검토해 유료 벽을 침해하지 않도록 점검합니다.
          </li>
        </ol>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-50">팀과 협력자</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {people.map((person) => (
            <article
              key={person.name}
              className="rounded-2xl border border-white/5 bg-zinc-900/40 p-6 shadow-lg shadow-black/40"
            >
              <h3 className="text-xl font-semibold text-zinc-100">{person.name}</h3>
              <p className="text-sm text-zinc-400">{person.role}</p>
              <p className="mt-3 text-sm text-zinc-300">{person.bio}</p>
              <div className="mt-4 flex gap-3 text-sm text-amber-200">
                {person.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-amber-100"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-6 text-sm text-amber-100/80">
        <p>
          연구, 번역, 정책 자문으로 기여하고 싶다면 <a href="mailto:hello@themelt.news" className="font-semibold text-amber-50">hello@themelt.news</a>로 연락하거나
          {" "}
          <Link
            href="https://github.com/themelt-labs/themelt"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-50"
          >
            깃허브 레포지토리
          </Link>
          에 이슈를 남겨 주세요.
        </p>
      </section>
    </div>
  );
}
