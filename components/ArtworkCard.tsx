import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { ArtworkPreview } from "@/components/ArtworkPreview";
import {
  ARTWORK_CARD_MEDIA_MAX_H,
  ARTWORK_CARD_MEDIA_MIN_H,
  ARTWORK_GRID_ITEM_CLASS,
  statusLabel,
} from "@/lib/gallery";

export function ArtworkCard({
  artwork,
  showMeta = false,
}: {
  artwork: Artwork;
  showMeta?: boolean;
}) {
  const soldOrArchive = artwork.status !== "available";

  return (
    <article className={`${ARTWORK_GRID_ITEM_CLASS} flex h-full`}>
      <Link href={`/work/${artwork.slug}`} className="group card flex h-full w-full flex-col">
        <div
          className={`card-img-top flex flex-1 items-center justify-center overflow-visible bg-mist px-3 py-4 ${ARTWORK_CARD_MEDIA_MIN_H}`}
        >
          <div
            className={`flex w-full items-center justify-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] ${ARTWORK_CARD_MEDIA_MAX_H}`}
          >
            <ArtworkPreview artwork={artwork} layout="grid" />
          </div>
        </div>
        <div
          className={`card-body mt-auto flex shrink-0 items-start justify-between gap-4 ${
            showMeta ? "min-h-[6.75rem]" : "min-h-[4.5rem]"
          }`}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="font-serif text-xl leading-snug text-forest">{artwork.title}</p>
            <p className="text-[12px] uppercase tracking-[0.16em] text-forest/55">
              {showMeta ? `${artwork.year} · ${artwork.medium}` : artwork.medium}
            </p>
            {showMeta && artwork.dimensions ? (
              <p className="text-[12px] text-forest/45">{artwork.dimensions}</p>
            ) : null}
            {showMeta && artwork.status === "available" && artwork.price ? (
              <p className="text-[12px] text-forest/45">{artwork.price}</p>
            ) : null}
          </div>
          {soldOrArchive ? (
            <span
              className={`shrink-0 ${
                artwork.status === "sold"
                  ? "text-[14px] font-bold uppercase tracking-[0.14em] text-white"
                  : "text-[11px] uppercase tracking-[0.16em] text-clay"
              }`}
            >
              {statusLabel(artwork.status)}
            </span>
          ) : null}
        </div>
      </Link>
    </article>
  );
}