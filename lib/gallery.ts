import type { Artwork } from "@/data/artworks";

/** Bootstrap 12-column grid: col-12 · col-md-6 · col-lg-4 */
export const ARTWORK_GRID_ITEM_CLASS = "col-span-12 md:col-span-6 lg:col-span-4";

/** Bootstrap row: `row g-4` */
export const ARTWORK_GRID_ROW_CLASS =
  "grid grid-cols-12 items-stretch gap-4 md:gap-4 lg:gap-4";

/** Shared image stage height for aligned captions in the gallery grid */
export const ARTWORK_CARD_MEDIA_MIN_H =
  "min-h-[16rem] md:min-h-[18rem] lg:min-h-[20rem]";

export const ARTWORK_CARD_MEDIA_MAX_H =
  "max-h-[min(20rem,42dvh)] md:max-h-[min(22rem,44dvh)]";

/** White mat around gouache photos — extra padding on the bottom edge */
export const ARTWORK_MATTED_FRAME_CLASS =
  "box-border bg-white px-3 pt-3 pb-5 ring-1 ring-white md:px-4 md:pt-4 md:pb-6";

/** Detail layout: `col-lg-8` / `col-lg-4` */
export const ARTWORK_DETAIL_MEDIA_CLASS = "lg:col-span-8";
export const ARTWORK_DETAIL_META_CLASS = "lg:col-span-4";

export function statusLabel(status: Artwork["status"]) {
  if (status === "sold") return "Sold";
  if (status === "archived") return "Archive";
  return "Available";
}