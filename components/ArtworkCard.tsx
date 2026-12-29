import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { ArtworkPreview } from "@/components/ArtworkPreview";
import { ARTWORK_GRID_ITEM_CLASS, statusLabel } from "@/lib/gallery";

export function ArtworkCard({
  artwork,
  showMeta = false,
}: {
  artwork: Artwork;
  showMeta?: boolean;
}) {
  const soldOrArchive = artwork.status !== "available";

  return (
    <article className={`${ARTWORK_GRID_ITEM_CLASS} h-full`}>
      <Link href={`/work/${artwork.slug}`} className="group card h-full">
        <div className="card-img-top overflow-hidden bg-mist">
          <div className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]">
            <ArtworkPreview artwork={artwork} />
          </div>
        </div>
        <div className="card-body flex items-baseline justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="font-serif text-xl text-forest">{artwork.title}</p>
            <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-forest/55">
              {showMeta
                ? `${artwork.year} · ${artwork.medium}`
                : artwork.medium}
            </p>
            {showMeta && artwork.dimensions ? (
              <p className="mt-1 text-[12px] text-forest/45">{artwork.dimensions}</p>
            ) : null}
            {showMeta && artwork.status === "available" && artwork.price ? (
              <p className="mt-1 text-[12px] text-forest/45">{artwork.price}</p>
            ) : null}
          </div>
          {soldOrArchive ? (
            <span
              className={
                artwork.status === "sold"
                  ? "shrink-0 text-[14px] font-bold uppercase tracking-[0.14em] text-white"
                  : "shrink-0 text-[11px] uppercase tracking-[0.16em] text-clay"
              }
            >
              {statusLabel(artwork.status)}
            </span>
          ) : null}
        </div>
      </Link>
    </article>
  );
}