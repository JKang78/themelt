# The Melt

The Melt is a dual-perspective news dashboard that curates trending stories from across the political spectrum. Each topic pairs reporting from progressive and conservative outlets, annotates the leaning on a nine-point scale, and links directly to the original source.

## ✨ Highlights

- **Real-time Melt dashboard** – Home page summarises the day’s focus topics, paired news cards, and trending keywords.
- **Full-spectrum feed** – Filterable `/news` page lets readers browse all curated articles by leaning (left/center/right) and topical tags.
- **Project showcase** – `/projects` highlights open tooling and experiments that power the platform.
- **Mission driven** – `/about` documents the editorial philosophy, workflow, and ways to contribute.
- **Dark mode by default** – Class-based theming with a persistent toggle.
- **API ready** – `/api/news` serves the current curated payload for integrations.

## 🧱 Tech stack

| Layer            | Tools |
| ---------------- | ----- |
| Framework        | [Next.js 16](https://nextjs.org) with the App Router and TypeScript |
| Styling          | [Tailwind CSS 4](https://tailwindcss.com) (class-based dark mode) |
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
      "id": "climate-left",
      "title": "Progressives hail climate jobs act as a just transition milestone",
      "spectrum": 2,
      "tags": ["Climate", "Labor", "Energy"],
      "url": "https://example.com/progressive-climate-jobs"
    }
    // ...
  ],
  "pairedStories": [/* grouped left/right pairs */],
  "trendingKeywords": ["Inflation Relief", "AI Regulation", "Climate Action"]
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
