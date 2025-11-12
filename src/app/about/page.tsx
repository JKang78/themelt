import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about The Melt’s mission, methodology, and team.",
};

const pillars = [
  {
    title: "Transparency",
    description:
      "Every story links to the originating newsroom, allowing readers to compare language and framing without intermediaries.",
  },
  {
    title: "Balance without false equivalence",
    description:
      "We highlight credible reporting from left, right, and center outlets while annotating spectrum scores and topical tags.",
  },
  {
    title: "Privacy-first infrastructure",
    description:
      "The Melt runs without ads or trackers. Metrics are aggregated and anonymized so editorial decisions stay independent.",
  },
];

const people = [
  {
    name: "J. Lee",
    role: "Founder & Full-stack engineer",
    bio: "Builds civic technology products focused on information resilience and transparent machine learning pipelines.",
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
        <p className="text-xs uppercase tracking-[0.35em] text-amber-300/80">Mission</p>
        <h1 className="text-3xl font-semibold text-zinc-50">A calmer way to read the news</h1>
        <p className="max-w-3xl text-sm text-zinc-400">
          The Melt blends perspectives from across the political spectrum using lightweight AI-assisted curation. We monitor bias ratings, topic metadata, and community trust signals to recommend stories that inform without overwhelming.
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
        <h2 className="text-2xl font-semibold text-zinc-50">Curation workflow</h2>
        <ol className="space-y-3 text-sm text-zinc-300">
          <li>
            <span className="font-semibold text-amber-200">1. Signal gathering:</span> Aggregates RSS, trusted newsletters, and civic data APIs for emerging narratives.
          </li>
          <li>
            <span className="font-semibold text-amber-200">2. Spectrum scoring:</span> Each source is mapped to a 1–9 leaning score referencing AllSides, Media Bias/Fact Check, and internal heuristics.
          </li>
          <li>
            <span className="font-semibold text-amber-200">3. Editorial pairing:</span> AI-assisted clustering surfaces left/right matches. Human review verifies tone, accuracy, and ensures no paywalled content is excerpted.
          </li>
        </ol>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-50">Team & collaborators</h2>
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
          Want to contribute research, language translations, or policy expertise? Email <a href="mailto:hello@themelt.news" className="font-semibold text-amber-50">hello@themelt.news</a> or open an issue on our
          {" "}
          <Link
            href="https://github.com/themelt-labs/themelt"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-50"
          >
            GitHub repository
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
