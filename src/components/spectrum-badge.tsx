import type { SpectrumScore } from "@/data/mockNews";

const spectrumMap = [
  { range: [1, 3] as const, label: "Progressive", gradient: "from-sky-500 to-indigo-500" },
  { range: [4, 6] as const, label: "Centrist", gradient: "from-emerald-400 to-lime-500" },
  { range: [7, 9] as const, label: "Conservative", gradient: "from-rose-500 to-orange-500" },
] as const;

export function SpectrumBadge({ score }: { score: SpectrumScore }) {
  const entry = spectrumMap.find(({ range: [start, end] }) => score >= start && score <= end);
  const { label, gradient } = entry ?? spectrumMap[1];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${gradient} px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm shadow-black/40`}
    >
      <span>{label}</span>
      <span className="font-mono text-[10px] opacity-75">{score}/9</span>
    </span>
  );
}
