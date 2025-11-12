# The Melt Korea

The Melt Korea is a dual-perspective news dashboard focused on **Korean politics, economy, and society**. Inspired by Ground News, it pairs the same topic from progressive, centrist, and conservative outlets, annotates each card with a nine-point leaning score, and links straight to the original reporting.

## ✨ Highlights

- **한국 이슈 비교 대시보드** – 홈 화면에서 오늘의 쟁점, 좌·우 카드, 트렌딩 키워드를 Ground News 스타일로 제공합니다.
- **Full-spectrum feed** – `/news` 페이지에서 스펙트럼(진보/중도/보수)과 태그별 필터링이 가능합니다.
- **Project showcase** – `/projects`에서 데이터 파이프라인, UI 키트 등 오픈소스 실험을 소개합니다.
- **Mission driven** – `/about`에 서비스 철학, 큐레이션 워크플로, 기여 방법을 정리했습니다.
- **Dark mode by default** – Class-based theming with a persistent toggle.
- **API ready** – `/api/news` serves the current curated payload for integrations.

## 🧱 Tech stack

| Layer            | Tools |
| ---------------- | ----- |
| Framework        | [Next.js 16](https://nextjs.org) with the App Router and TypeScript |
| Styling          | [Tailwind CSS 4](https://tailwindcss.com) (class-based dark mode, Ground News inspired cards) |
| Theming          | Lightweight clone of [`next-themes`](https://github.com/pacocoursey/next-themes) for client-side theme persistence |
| Icons            | Inline React exports of [Lucide](https://lucide.dev) icons (MIT licensed) |
| Deployment       | [Vercel](https://vercel.com) |
| CI/CD            | GitHub Actions (lint + build) |

> **Note:** The environment used to produce this repository does not have direct npm access to `next-themes` and `lucide-react`. To keep the developer experience consistent, a minimal, fully-typed implementation of those packages lives in `src/vendor/` and is aliased via `tsconfig.json`.

## 🚀 Getting started

```bash
npm install
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command        | Description |
| -------------- | ----------- |
| `npm run dev`  | Start the Next.js development server |
| `npm run build`| Build the production bundle |
| `npm run start`| Launch the production server |
| `npm run lint` | Run ESLint with Next.js defaults |

## 📦 Project structure

```
src/
├─ app/
│  ├─ api/news/route.ts      # JSON feed for curated news
│  ├─ about/page.tsx         # Mission, workflow, contributors
│  ├─ news/page.tsx          # Filterable news feed
│  ├─ projects/page.tsx      # Open tooling showcase
│  ├─ providers.tsx          # Global theme provider
│  ├─ layout.tsx             # Root layout and metadata
│  └─ page.tsx               # Home dashboard
├─ components/
│  ├─ navbar.tsx             # Sticky navigation with theme toggle
│  ├─ news-card.tsx          # Article presentation card
│  ├─ news-feed.tsx          # Client filter logic for /news
│  └─ spectrum-badge.tsx     # 1–9 leaning badge
├─ data/
│  └─ mockNews.ts            # Mock data powering the MVP
└─ vendor/                   # Local shims for next-themes & lucide-react
```

## 📡 API shape

`GET /api/news`

```json
{
  "generatedAt": "2025-11-12T00:00:00.000Z",
  "articles": [
    {
      "id": "nomination-left",
      "title": "혁신공천 요구 커지는 민주당…청년·여성 전면 배치 주장",
      "spectrum": 2,
      "tags": ["선거", "민주당", "청년정치"],
      "url": "https://www.hani.co.kr/arti/politics/assembly/"
    }
    // ...
  ],
  "pairedStories": [/* grouped left/right pairs */],
  "trendingKeywords": ["총선 공천", "한일 정상회담", "전세 사기"]
}
```

## 🔄 Continuous integration

GitHub Actions runs on pushes to `main` and every pull request:

1. Install dependencies
2. Run ESLint
3. Build the production bundle

Workflow definition lives at `.github/workflows/ci.yml`.

## ☁️ Deployment

1. Push the repository to GitHub.
2. Create a new Vercel project linked to the repo.
3. Use the default build command (`npm run build`) and output (`.next`).
4. Configure environment variables when replacing the mock data with a live news API.

Production URL: `https://themelt.vercel.app` (placeholder). The initial deployment can run entirely on the static mock data shipped in this repository.

## 📝 License

This project is licensed under the [MIT License](./LICENSE).

---

Questions, suggestions, or corrections? Open an issue or email [hello@themelt.news](mailto:hello@themelt.news).
