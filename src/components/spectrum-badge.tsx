import type { SpectrumScore } from "@/data/mockNews";

const spectrumMap = [
  {
    range: [1, 3] as const,
    label: "진보 성향",
    dot: "bg-sky-300",
  },
  {
    range: [4, 6] as const,
    label: "중도 성향",
    dot: "bg-emerald-300",
  },
  {
    range: [7, 9] as const,
    label: "보수 성향",
    dot: "bg-rose-300",
  },
] as const;

export function SpectrumBadge({ score }: { score: SpectrumScore }) {
  const entry = spectrumMap.find(({ range: [start, end] }) => score >= start && score <= end);
  const { label, dot } = entry ?? spectrumMap[1];

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1 text-[11px] font-medium text-zinc-100"
    >
      <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
      <span>{label}</span>
      <span className="font-mono text-[10px] text-zinc-500">{score}/9</span>
    </span>
  );
}
