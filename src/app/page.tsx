import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { NewsCard } from "@/components/news-card";
import { pairedStories, trendingKeywords } from "@/data/mockNews";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/70 via-zinc-950 to-black/90 p-10 shadow-xl shadow-amber-500/10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
            <Sparkles className="size-4" />
            Real-time vantage points
          </span>
          <h1 className="text-4xl font-semibold text-zinc-50 sm:text-5xl">
            Where left and right perspectives melt into clarity
          </h1>
          <p className="max-w-xl text-lg text-zinc-300">
            The Melt gathers trending topics, maps their political spectrum, and places opposing angles shoulder-to-shoulder so you can read without the noise.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400/90 px-6 py-3 text-sm font-semibold text-zinc-900 shadow-lg shadow-amber-400/30 transition hover:bg-amber-300"
            >
              Browse today’s Melt
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-amber-300 hover:text-amber-200"
            >
              Why it matters
            </Link>
          </div>
          <dl className="grid gap-6 text-sm text-zinc-400 sm:grid-cols-3">
            <div>
              <dt className="uppercase tracking-wide text-zinc-500">Sources scanned</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-50">60+</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-zinc-500">Spectrum index</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-50">9-point</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-zinc-500">Updated</dt>
              <dd className="mt-1 text-2xl font-semibold text-zinc-50">Hourly</dd>
            </div>
          </dl>
        </div>
        <div className="space-y-6 rounded-2xl border border-white/10 bg-zinc-900/40 p-8">
          <h2 className="text-xl font-semibold text-zinc-50">How The Melt works</h2>
          <ul className="space-y-4 text-sm text-zinc-300">
            <li>
              <span className="font-semibold text-amber-200">Curate:</span> Our ingestion jobs track verified outlets across the spectrum and score each article on a 1–9 leaning scale.
            </li>
            <li>
              <span className="font-semibold text-amber-200">Pair:</span> Related stories are matched so opposing viewpoints appear together.
            </li>
            <li>
              <span className="font-semibold text-amber-200">Respect:</span> We share headlines, leads, and direct links—never the full article—to honor journalism copyrights.
            </li>
          </ul>
          <p className="text-sm text-zinc-400">
            Want to automate your newsroom or civic project? Check the experimental tools on our Projects page.
          </p>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-50">Today’s Melt</h2>
            <p className="text-sm text-zinc-400">
              Explore matched stories showing progressive and conservative framing side by side.
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 transition hover:text-amber-100"
          >
            View full feed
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
        <h2 className="text-2xl font-semibold text-zinc-50">Trending keywords</h2>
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
        <h2 className="text-2xl font-semibold text-amber-50">Keep independent analysis alive</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-amber-100/80">
          The Melt runs free of ads and tracking. Your support covers API access, infrastructure, and the open tooling that powers public-interest journalism.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="https://opencollective.com/themelt"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-amber-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            Become a supporter
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 px-6 py-3 text-sm font-semibold text-amber-100 transition hover:border-amber-100 hover:text-amber-50"
          >
            Explore projects
          </Link>
        </div>
      </section>
    </div>
  );
}
