import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "프로젝트",
  description: "The Melt Korea가 운영하는 오픈소스 실험과 자동화 도구",
};

const projects = [
  {
    name: "Meltstream",
    description:
      "국내 주요 언론 RSS·브리핑·정부 발표문을 수집해 하나의 벡터 스토어로 정규화하는 데이터 파이프라인",
    status: "베타",
    links: [
      { href: "https://github.com/themelt-labs/meltstream", label: "GitHub" },
      { href: "https://themelt.news/docs/meltstream", label: "Docs" },
    ],
  },
  {
    name: "Spectrum Kit",
    description:
      "Ground News 스타일 비교 카드, 스펙트럼 배지, 타임라인 차트를 제공하는 React UI 패키지",
    status: "디자인 검토",
    links: [{ href: "https://github.com/themelt-labs/spectrum-kit", label: "GitHub" }],
  },
  {
    name: "Signal Studio",
    description:
      "언론 조사·공공데이터를 결합해 AI 보조와 함께 분석할 수 있는 인터랙티브 노트북 환경",
    status: "프로토타입",
    links: [{ href: "https://github.com/themelt-labs/signal-studio", label: "GitHub" }],
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="text-xs tracking-[0.35em] text-amber-300/80">실험 노트</p>
        <h1 className="text-3xl font-semibold text-zinc-50">The Melt Korea의 오픈 실험</h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          우리는 Ground News식 비교 경험을 한국 뉴스에 맞게 재해석하기 위해 다양한 오픈소스 도구를 제작합니다. 깃허브에서 기여하거나, 여러분의 뉴스룸과 시민단체 프로젝트에 맞게 변형해 사용해 보세요.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex h-full flex-col justify-between rounded-2xl border border-white/5 bg-zinc-900/40 p-6 shadow-lg shadow-black/40"
          >
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-wide text-amber-300/80">{project.status}</span>
              <h2 className="text-xl font-semibold text-zinc-100">{project.name}</h2>
              <p className="text-sm text-zinc-400">{project.description}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-amber-200">
              {project.links.map((link) => (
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
      </section>

      <section className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-6 text-sm text-amber-100/80">
        <p>
          비슷한 실험을 하고 계신가요? <a href="mailto:hello@themelt.news" className="font-semibold text-amber-50">hello@themelt.news</a>로 사례를 공유하거나
          {" "}
          <Link
            href="https://github.com/themelt-labs"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-50"
          >
            GitHub 커뮤니티
          </Link>
          에 이슈를 남겨 주세요.
        </p>
      </section>
    </div>
  );
}
