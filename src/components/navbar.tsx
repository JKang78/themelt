"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";

const links = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-b border-white/5 bg-zinc-950/70 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-amber-200">
          <Sparkles className="size-5 text-amber-400" />
          The Melt
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition hover:text-amber-300 ${
                  isActive ? "text-amber-200" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <DonateButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function DonateButton() {
  return (
    <Link
      href="https://opencollective.com/themelt"
      target="_blank"
      rel="noopener noreferrer"
      className="hidden rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-amber-200 transition hover:border-amber-300 hover:bg-amber-400/20 md:inline-flex"
    >
      Support
    </Link>
  );
}

function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const isDark = theme === "system" ? resolvedTheme === "dark" : theme === "dark";
  const Icon = isDark ? Sun : Moon;
  const nextTheme = isDark ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-amber-200 transition hover:border-amber-300 hover:text-amber-100"
      aria-label="Toggle theme"
    >
      <Icon className="size-5" />
    </button>
  );
}
