import type { Metadata } from "next";
import { NewsFeed } from "@/components/news-feed";
import { allArticles } from "@/data/mockNews";

export const metadata: Metadata = {
  title: "뉴스",
  description: "한국 이슈를 좌·우 시각으로 동시에 비교하는 The Melt Korea 피드",
};

export default function NewsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs tracking-[0.35em] text-amber-300/80">스펙트럼 피드</p>
        <h1 className="text-3xl font-semibold text-zinc-50">모든 관점을 한 번에</h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          스펙트럼과 태그 필터를 활용해 매체별 프레이밍 차이를 살펴보세요. 각 카드는 원문 기사로 연결되어 Ground News와 같이 비교 후 더 깊이 읽을 수 있습니다.
        </p>
      </header>
      <NewsFeed articles={allArticles} />
    </div>
  );
}
