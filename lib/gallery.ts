import type { Artwork } from "@/data/artworks";

/** Bootstrap 12-column grid: col-12 · col-md-6 · col-lg-4 */
export const ARTWORK_GRID_ITEM_CLASS = "col-span-12 md:col-span-6 lg:col-span-4";

/** Bootstrap row: `row g-4` */
export const ARTWORK_GRID_ROW_CLASS =
  "grid grid-cols-12 gap-4 md:gap-4 lg:gap-4";

/** Detail layout: `col-lg-8` / `col-lg-4` */
export const ARTWORK_DETAIL_MEDIA_CLASS = "lg:col-span-8";
export const ARTWORK_DETAIL_META_CLASS = "lg:col-span-4";

export function statusLabel(status: Artwork["status"]) {
  if (status === "sold") return "Sold";
  if (status === "archived") return "Archive";
  return "Available";
}