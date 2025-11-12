import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description: "Open-source experiments and tooling created for The Melt.",
};

const projects = [
  {
    name: "Meltstream",
    description:
      "An ingestion pipeline that normalizes RSS feeds, newsletters, and government releases into a unified vector store.",
    status: "In beta",
    links: [
      { href: "https://github.com/themelt-labs/meltstream", label: "GitHub" },
      { href: "https://themelt.news/docs/meltstream", label: "Docs" },
    ],
  },
  {
    name: "Spectrum Kit",
    description:
      "A React component library that renders political leaning badges, comparators, and timeline charts.",
    status: "Design review",
    links: [{ href: "https://github.com/themelt-labs/spectrum-kit", label: "GitHub" }],
  },
  {
    name: "Signal Studio",
    description:
      "Interactive notebooks that combine civic datasets and newsroom research with promptable AI helpers.",
    status: "Prototype",
    links: [{ href: "https://github.com/themelt-labs/signal-studio", label: "GitHub" }],
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-300/80">Experiments</p>
        <h1 className="text-3xl font-semibold text-zinc-50">Open tooling from The Melt</h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          Our open-source experiments explore ways to make civic information more legible. Contribute on GitHub or remix the components for your newsroom, classroom, or research collective.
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
          Building something similar? Share your work with <a href="mailto:hello@themelt.news" className="font-semibold text-amber-50">hello@themelt.news</a> or drop a note in our
          {" "}
          <Link
            href="https://github.com/themelt-labs"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-50"
          >
            community repos
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
