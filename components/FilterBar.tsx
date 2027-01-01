"use client";

import { WORK_FILTERS, type WorkFilter } from "@/lib/work-filters";

export type { WorkFilter };

export function FilterBar({
  value,
  onChange,
}: {
  value: WorkFilter;
  onChange: (filter: WorkFilter) => void;
}) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-3" role="tablist" aria-label="Artwork filters">
      {WORK_FILTERS.map((filter) => {
        const active = value === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(filter.id)}
            className={`text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 md:tracking-[0.18em] ${
              active
                ? "text-forest underline decoration-gold underline-offset-8"
                : "text-lilac hover:text-iris"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}