"use client";

import { StatsResponse } from "@/lib/api";

interface Props {
  stats: StatsResponse | null;
}

const COLORS: Record<string, string> = {
  AccountNotes: "text-blue-700",
  ProductPromos: "text-green-700",
  Contracts: "text-purple-700",
};

export function StatsBar({ stats }: Props) {
  if (!stats) return null;

  return (
    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
      {Object.entries(stats.collections).map(([col, count]) => (
        <span key={col} className={`font-medium ${COLORS[col] ?? "text-gray-700"}`}>
          {col}: {count}
        </span>
      ))}
      <span className="text-gray-400">|</span>
      <span className="text-gray-600">Total: {stats.total}</span>
    </div>
  );
}
