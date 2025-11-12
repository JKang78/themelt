"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { trendingKeywords } from "@/data/mockNews";

const links = [
  { href: "/", label: "홈" },
  { href: "/news", label: "뉴스" },
  { href: "/projects", label: "프로젝트" },
  { href: "/about", label: "소개" },
];

const tickerKeywords = trendingKeywords.slice(0, 6);

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-sm">
      <BiasTicker />
      <div className="border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-amber-200">
            <Sparkles className="size-5 text-amber-400" />
            The Melt Korea
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition hover:text-amber-300 ${isActive ? "text-amber-200" : ""}`}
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
      </div>
    </header>
  );
}

function BiasTicker() {
  return (
    <div className="hidden border-b border-white/5 bg-black/40 px-6 py-2 text-[11px] uppercase tracking-[0.35em] text-zinc-500 backdrop-blur-xl md:block">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 overflow-hidden">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-zinc-400">
            <Sparkles className="size-4 text-amber-300" />
            오늘의 트렌드
          </span>
          <div className="flex flex-wrap gap-4">
            {tickerKeywords.map((keyword) => (
              <span key={keyword} className="inline-flex items-center gap-2 text-zinc-500">
                <span className="size-1.5 rounded-full bg-zinc-500/40" aria-hidden="true" />
                #{keyword}
              </span>
            ))}
          </div>
        </div>
        <span className="hidden items-center gap-2 text-zinc-500 lg:inline-flex">
          Bias Monitor · KST 15:00 업데이트
        </span>
      </div>
    </div>
  );
}

function DonateButton() {
  return (
    <Link
      href="https://opencollective.com/themelt"
      target="_blank"
      rel="noopener noreferrer"
      className="hidden rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:border-amber-300 hover:bg-amber-400/20 md:inline-flex"
    >
      후원하기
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
