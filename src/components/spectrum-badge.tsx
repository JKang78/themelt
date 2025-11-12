"use client";

import { cn } from "@/lib/utils";

export type Tone = "left" | "center" | "right";

export function SpectrumBadge({ tone }: { tone: Tone }) {
  const toneColors = {
    left: "bg-blue-500 text-blue-100",
    center: "bg-gray-500 text-gray-100",
    right: "bg-red-500 text-red-100",
  };

  return (
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", toneColors[tone])}>
      {tone === "left" && "좌"}
      {tone === "center" && "중도"}
      {tone === "right" && "우"}
    </span>
  );
}
