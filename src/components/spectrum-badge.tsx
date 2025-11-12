import type { SpectrumScore } from "@/data/mockNews";

type SpectrumBadgeProps = {
  score: SpectrumScore;
  variant?: "default" | "compact";
};

const spectrumMap = [
  {
    range: [1, 3] as const,
    label: "진보 성향",
    dot: "bg-sky-300",
    accent: "text-sky-200",
  },
  {
    range: [4, 6] as const,
    label: "중도 성향",
    dot: "bg-emerald-300",
    accent: "text-emerald-200",
  },
  {
    range: [7, 9] as const,
    label: "보수 성향",
    dot: "bg-rose-300",
    accent: "text-rose-200",
  },
] as const;

export function SpectrumBadge({ score, variant = "default" }: SpectrumBadgeProps) {
  const clamped = Math.min(9, Math.max(1, score));
  const entry = spectrumMap.find(({ range: [start, end] }) => clamped >= start && clamped <= end) ?? spectrumMap[1];
  const progress = ((clamped - 1) / 8) * 100;

  if (variant === "compact") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1 text-[11px] font-medium text-zinc-100">
        <span className={`size-2 rounded-full ${entry.dot}`} aria-hidden="true" />
        <span>{entry.label}</span>
        <span className="font-mono text-[10px] text-zinc-500">{clamped}/9</span>
      </span>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-950/70 p-3 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.85)]">
      <div className="flex items-center justify-between text-[11px] font-medium text-zinc-100">
        <span className="inline-flex items-center gap-2">
          <span className={`size-2 rounded-full ${entry.dot}`} aria-hidden="true" />
          <span className={entry.accent}>{entry.label}</span>
        </span>
        <span className="font-mono text-[10px] text-zinc-500">{clamped}/9</span>
      </div>
      <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full border border-white/5 bg-zinc-900/80">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-400 via-amber-300 to-rose-400 opacity-80" />
        <span
          className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-black/40 bg-white shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
          style={{ left: `calc(${progress}% - 6px)` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
