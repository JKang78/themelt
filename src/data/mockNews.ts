export type SpectrumScore =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9;

export type NewsArticle = {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  source: string;
  topic: string;
  tags: string[];
  spectrum: SpectrumScore;
  publishedAt: string;
  displayDate: string;
};

export type PairedStory = {
  topic: string;
  summary: string;
  left: NewsArticle;
  right: NewsArticle;
};

export const trendingKeywords = [
  "총선 공천",
  "한일 정상회담",
  "전세 사기",
  "반도체 공급망",
  "기후위기 기금",
  "노동 개혁",
  "K-방산 수출",
  "AI 윤리",
];

const now = new Date();
const iso = (offset: number) => new Date(now.getTime() - offset * 60 * 60 * 1000).toISOString();
const display = (offset: number) =>
  new Intl.DateTimeFormat("ko", { month: "short", day: "numeric" }).format(
    new Date(now.getTime() - offset * 60 * 60 * 1000)
  );

export const pairedStories: PairedStory[] = [
  {
    topic: "총선 공천 갈등",
    summary:
      "여야가 수도권 전략 공천을 두고 충돌하면서 당내 쇄신 요구와 계파 갈등이 동시에 불거졌습니다.",
    left: {
      id: "nomination-left",
      title: "혁신공천 요구 커지는 민주당…청년·여성 전면 배치 주장",
      excerpt:
        "수도권 위기론을 강조한 당 지도부가 청년과 여성 인재를 전략 공천해 세대 교체를 이루겠다고 밝혔습니다.",
      url: "https://www.hani.co.kr/arti/politics/assembly/",
      source: "한겨레",
      topic: "총선 공천 갈등",
      tags: ["선거", "민주당", "청년정치"],
      spectrum: 2,
      publishedAt: iso(4),
      displayDate: display(4),
    },
    right: {
      id: "nomination-right",
      title: `여당 공천관리위 출범…"중도 확장형 인재 영입" 강조`,
      excerpt:
        "국민의힘 공천관리위원회가 출범하며 야권 성향 전문가까지 폭넓게 영입해 수도권 승부수를 띄운다고 밝혔습니다.",
      url: "https://www.chosun.com/politics/assembly/",
      source: "조선일보",
      topic: "총선 공천 갈등",
      tags: ["선거", "국민의힘", "인재영입"],
      spectrum: 8,
      publishedAt: iso(5),
      displayDate: display(5),
    },
  },
  {
    topic: "AI 기본법 논쟁",
    summary:
      "국회 과방위에서 인공지능 기본법을 두고 혁신 촉진과 개인정보 보호 사이의 균형점을 찾기 위한 공방이 이어지고 있습니다.",
    left: {
      id: "ai-law-left",
      title: `시민단체 "AI 기본법, 감시 장치 빠져…권리보호 장치 보강해야"`,
      excerpt:
        "개인정보 보호 단체들은 알고리즘 책임성과 이용자 구제 절차를 명시해야 한다며 법안 수정을 촉구했습니다.",
      url: "https://www.khan.co.kr/national/science/",
      source: "경향신문",
      topic: "AI 기본법 논쟁",
      tags: ["과학기술", "개인정보", "국회"],
      spectrum: 3,
      publishedAt: iso(10),
      displayDate: display(10),
    },
    right: {
      id: "ai-law-right",
      title: `재계 "AI 규제 과하면 스타트업 성장 막힌다"`,
      excerpt:
        "경제단체들은 과도한 규제가 산업 경쟁력을 떨어뜨릴 수 있다며 자율 규제 중심의 법안을 주문했습니다.",
      url: "https://www.donga.com/news/Economy/",
      source: "동아일보",
      topic: "AI 기본법 논쟁",
      tags: ["과학기술", "산업정책"],
      spectrum: 7,
      publishedAt: iso(12),
      displayDate: display(12),
    },
  },
  {
    topic: "후쿠시마 오염수 공방",
    summary:
      "일본 후쿠시마 원전 오염수 방류를 둘러싸고 정부와 시민단체가 안전성 검증과 대응 방안을 놓고 대립하고 있습니다.",
    left: {
      id: "fukushima-left",
      title: `시민단체 "오염수 방류 중단" 촉구…정부 자료 전면 공개 요구`,
      excerpt:
        "환경단체들은 방사능 수치와 해양 모니터링 데이터를 투명하게 공개하라며 공동 행동에 나섰습니다.",
      url: "https://www.hani.co.kr/arti/society/environment/",
      source: "한겨레",
      topic: "후쿠시마 오염수 공방",
      tags: ["환경", "해양", "시민사회"],
      spectrum: 2,
      publishedAt: iso(20),
      displayDate: display(20),
    },
    right: {
      id: "fukushima-right",
      title: `정부 "IAEA 기준 충족…과학적 모니터링 강화"`,
      excerpt:
        "정부는 국제 기준에 따라 방류가 이뤄지고 있다며 자체 감시망을 보강하고 실시간 데이터를 공개하겠다고 했습니다.",
      url: "https://www.hankyung.com/politics/",
      source: "한국경제",
      topic: "후쿠시마 오염수 공방",
      tags: ["환경", "정부", "외교"],
      spectrum: 8,
      publishedAt: iso(22),
      displayDate: display(22),
    },
  },
];

export const additionalArticles: NewsArticle[] = [
  {
    id: "economy-center",
    title: "한국은행, 기준금리 동결 속 물가 하방 요인 점검",
    excerpt:
      "한국은행 금융통화위원회가 기준금리를 유지하며 가계부채와 물가 압력을 면밀히 살피겠다고 설명했습니다.",
    url: "https://www.yonhapnewstv.co.kr/news/MYH2024/",
    source: "연합뉴스TV",
    topic: "금융정책",
    tags: ["금융", "물가"],
    spectrum: 5,
    publishedAt: iso(8),
    displayDate: display(8),
  },
  {
    id: "housing-left",
    title: `서울시, 공공매입주택 확대…"청년 주거안전망 강화"`,
    excerpt:
      "서울시가 역세권 청년주택을 포함한 공공임대 물량을 늘려 전세 시장 안정을 유도하겠다고 밝혔습니다.",
    url: "https://www.seoul.co.kr/news/newsView.php?id=2024",
    source: "서울신문",
    topic: "주거정책",
    tags: ["주택", "청년", "지방정부"],
    spectrum: 3,
    publishedAt: iso(15),
    displayDate: display(15),
  },
  {
    id: "housing-right",
    title: `민간 재건축 규제 완화 검토…"공급 확대 시급"`,
    excerpt:
      "정부가 안전진단 기준을 완화해 민간 재건축 사업을 촉진하는 방안을 검토 중이라는 관측이 나옵니다.",
    url: "https://www.mk.co.kr/news/realestate/",
    source: "매일경제",
    topic: "주거정책",
    tags: ["주택", "규제완화"],
    spectrum: 7,
    publishedAt: iso(16),
    displayDate: display(16),
  },
  {
    id: "defense-export",
    title: "K-방산 수출 200억 달러 눈앞…정부, 후속 지원책 발표",
    excerpt:
      "정부가 중동과 동유럽을 중심으로 늘어나는 방산 계약을 지원하기 위해 금융·정비 패키지를 마련했습니다.",
    url: "https://www.sedaily.com/NewsView/",
    source: "서울경제",
    topic: "산업정책",
    tags: ["방위산업", "수출"],
    spectrum: 6,
    publishedAt: iso(18),
    displayDate: display(18),
  },
];

export const allArticles: NewsArticle[] = [
  ...pairedStories.flatMap((story) => [story.left, story.right]),
  ...additionalArticles,
];
