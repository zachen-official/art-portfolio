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
            className={`font-serif text-[13px] uppercase tracking-[0.12em] transition-all duration-300 md:text-[14px] ${
              active
                ? "sd-tab-active text-forest"
                : "text-lilac hover:text-grove"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}