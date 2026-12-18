import type { Artwork, ArtworkCategory } from "@/data/artworks";

export type WorkFilter = "digital" | "traditional";

export const WORK_FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "digital", label: "Digital & 3D Concept Game Art" },
  { id: "traditional", label: "Traditional Mediums" },
];

/** Reads `?category=` with legacy `oil` / `game` values supported. */
export function parseWorkFilter(value: string | null): WorkFilter {
  if (value === "oil" || value === "traditional") return "traditional";
  return "digital";
}

export function workFilterFromArtworkCategory(category: ArtworkCategory): WorkFilter {
  return category === "oil" ? "traditional" : "digital";
}

export function artworkMatchesFilter(artwork: Artwork, filter: WorkFilter): boolean {
  if (filter === "traditional") return artwork.category === "oil";
  return artwork.category === "digital" || artwork.category === "game";
}