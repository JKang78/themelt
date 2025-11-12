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
  "Inflation Relief",
  "AI Regulation",
  "Climate Action",
  "Border Policy",
  "Election 2026",
  "Clean Energy",
  "Labor Rights",
  "Tech Antitrust",
];

const now = new Date();
const iso = (offset: number) => new Date(now.getTime() - offset * 60 * 60 * 1000).toISOString();
const display = (offset: number) =>
  new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(
    new Date(now.getTime() - offset * 60 * 60 * 1000)
  );

export const pairedStories: PairedStory[] = [
  {
    topic: "Climate Transition",
    summary:
      "Historic legislation seeks to accelerate the clean energy build-out while balancing regional economic pressures.",
    left: {
      id: "climate-left",
      title: "Progressives hail climate jobs act as a just transition milestone",
      excerpt:
        "Advocates say the new bill prioritizes union labor and frontline communities while speeding the shift away from fossil fuels.",
      url: "https://example.com/progressive-climate-jobs",
      source: "Liberty Journal",
      topic: "Climate Transition",
      tags: ["Climate", "Labor", "Energy"],
      spectrum: 2,
      publishedAt: iso(4),
      displayDate: display(4),
    },
    right: {
      id: "climate-right",
      title: "Skeptics warn of higher energy costs under rapid transition plan",
      excerpt:
        "Conservative policy groups caution that aggressive emissions caps could raise utility bills for rural and working-class families.",
      url: "https://example.com/conservative-energy-prices",
      source: "Heritage Wire",
      topic: "Climate Transition",
      tags: ["Climate", "Economy", "Energy"],
      spectrum: 8,
      publishedAt: iso(5),
      displayDate: display(5),
    },
  },
  {
    topic: "AI Governance",
    summary:
      "Rival bills outline different guardrails for generative AI and data privacy as regulators race to catch up with industry.",
    left: {
      id: "ai-left",
      title: "Senate coalition pushes algorithmic accountability for AI firms",
      excerpt:
        "The proposal would mandate transparency audits and whistleblower protections for workers inside major AI labs.",
      url: "https://example.com/algorithmic-accountability",
      source: "Civic Ledger",
      topic: "AI Governance",
      tags: ["Technology", "Regulation"],
      spectrum: 3,
      publishedAt: iso(10),
      displayDate: display(10),
    },
    right: {
      id: "ai-right",
      title: "Industry-backed framework favors innovation-friendly AI standards",
      excerpt:
        "Proponents argue light-touch oversight keeps American AI labs competitive against rapid investment from abroad.",
      url: "https://example.com/innovation-standards",
      source: "Liberty Capital",
      topic: "AI Governance",
      tags: ["Technology", "Economy"],
      spectrum: 7,
      publishedAt: iso(12),
      displayDate: display(12),
    },
  },
  {
    topic: "Immigration Reform",
    summary:
      "Negotiators seek a bipartisan compromise on asylum processing and border infrastructure funding.",
    left: {
      id: "immigration-left",
      title: "Rights groups call for humane asylum pathways in border talks",
      excerpt:
        "Coalitions emphasize due process and humanitarian aid as core prerequisites for any long-term agreement.",
      url: "https://example.com/humane-asylum",
      source: "People’s Voice",
      topic: "Immigration Reform",
      tags: ["Immigration", "Human Rights"],
      spectrum: 1,
      publishedAt: iso(20),
      displayDate: display(20),
    },
    right: {
      id: "immigration-right",
      title: "Border security caucus demands mandatory e-verify expansion",
      excerpt:
        "Supporters say worksite enforcement and new infrastructure are essential to reducing unlawful crossings.",
      url: "https://example.com/border-security",
      source: "Frontier Dispatch",
      topic: "Immigration Reform",
      tags: ["Immigration", "Security"],
      spectrum: 9,
      publishedAt: iso(22),
      displayDate: display(22),
    },
  },
];

export const additionalArticles: NewsArticle[] = [
  {
    id: "economy-center",
    title: "Economists split on timing of next interest rate move",
    excerpt:
      "Policy watchers weigh the risk of persistent inflation against slowing job growth across regions.",
    url: "https://example.com/rate-debate",
    source: "Market Desk",
    topic: "Economy",
    tags: ["Economy", "Inflation"],
    spectrum: 5,
    publishedAt: iso(8),
    displayDate: display(8),
  },
  {
    id: "housing-left",
    title: "Cities test social housing pilots to stabilize rents",
    excerpt:
      "Public developers partner with unions to deliver permanently affordable homes in transit-rich corridors.",
    url: "https://example.com/social-housing",
    source: "Urban Futures",
    topic: "Housing",
    tags: ["Housing", "Urban Policy"],
    spectrum: 2,
    publishedAt: iso(15),
    displayDate: display(15),
  },
  {
    id: "housing-right",
    title: "Zoning overhaul aims to fast-track private investment",
    excerpt:
      "Free-market advocates say cutting red tape and permitting delays will unlock new housing supply.",
    url: "https://example.com/zoning-overhaul",
    source: "Enterprise Daily",
    topic: "Housing",
    tags: ["Housing", "Regulation"],
    spectrum: 7,
    publishedAt: iso(16),
    displayDate: display(16),
  },
];

export const allArticles: NewsArticle[] = [
  ...pairedStories.flatMap((story) => [story.left, story.right]),
  ...additionalArticles,
];
