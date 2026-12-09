"use client";

import { useState } from "react";
import { ProgramCard } from "@/components/ProgramCard";
import { categories, programs, type ProgramCategory } from "@/content/programs";

export function ProgramsList() {
  const [filter, setFilter] = useState<ProgramCategory | "All">("All");
  const shown = filter === "All" ? programs : programs.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col gap-5">
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0" role="group" aria-label="Filter programs">
        {(["All", ...categories] as const).map((c) => {
          const active = c === filter;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={active}
              className={`h-9 shrink-0 rounded-full px-4 text-sm transition ${
                active ? "bg-plum font-semibold text-white" : "border border-field bg-white text-plum hover:bg-tint"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
        {shown.map((p) => (
          <ProgramCard key={p.slug} program={p} />
        ))}
      </div>
      {shown.length === 0 && <p className="text-muted">No programs in this group yet. Check back soon.</p>}
    </div>
  );
}
