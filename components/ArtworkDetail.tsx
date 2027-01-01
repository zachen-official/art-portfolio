import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { categoryLabel } from "@/data/artworks";
import { workFilterFromArtworkCategory } from "@/lib/work-filters";
import { inquiryMailto, paypalMeUrl } from "@/data/site";
import {
  ARTWORK_DETAIL_MEDIA_CLASS,
  ARTWORK_DETAIL_META_CLASS,
  statusLabel,
} from "@/lib/gallery";
import { ArtworkMedia } from "@/components/ArtworkMedia";

export function ArtworkDetail({ artwork }: { artwork: Artwork }) {
  const available = artwork.status === "available";
  const backHref = `/work?category=${workFilterFromArtworkCategory(artwork.category)}`;

  return (
    <article className="container artwork-detail mx-auto grid grid-cols-12 gap-4 px-6 pb-24 pt-32 md:items-start md:px-10 md:pt-40 lg:gap-4">
      <div className={`order-2 min-h-0 md:order-none col-span-12 ${ARTWORK_DETAIL_MEDIA_CLASS}`}>
        <ArtworkMedia artwork={artwork} expandable />
        {artwork.gallery?.length ? null : (
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-forest/45">
            {artwork.category === "oil"
              ? "Original proportions preserved — click to view larger"
              : "Click to view larger"}
          </p>
        )}
      </div>

      <aside
        className={`order-1 md:order-none col-span-12 ${ARTWORK_DETAIL_META_CLASS} md:sticky md:top-32 md:self-start md:pt-4`}
      >
        <p className="text-[11px] uppercase tracking-[0.22em] text-forest/50">
          {artwork.year} · {categoryLabel(artwork.category)}
        </p>
        <h1 className="sd-text-shadow mt-4 font-serif text-4xl leading-tight">{artwork.title}</h1>
        <dl className="mt-8 space-y-3 text-sm leading-7 text-forest/75">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-forest/45">Medium</dt>
            <dd>{artwork.medium}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-forest/45">Technique</dt>
            <dd>{artwork.technique}</dd>
          </div>
          {artwork.dimensions ? (
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-forest/45">Dimensions</dt>
              <dd>{artwork.dimensions}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-forest/45">Status</dt>
            <dd
              className={
                available
                  ? ""
                  : artwork.status === "sold"
                    ? "text-[14px] font-bold uppercase tracking-[0.14em] text-white"
                    : "text-clay"
              }
            >
              {statusLabel(artwork.status)}
            </dd>
          </div>
          {available && artwork.price ? (
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-forest/45">Price</dt>
              <dd>{artwork.price}</dd>
            </div>
          ) : null}
          {artwork.collection ? (
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-forest/45">Collection</dt>
              <dd>{artwork.collection}</dd>
            </div>
          ) : null}
        </dl>

        <p className="mt-8 text-base leading-8 text-forest/75">{artwork.description}</p>

        {available ? (
          <div className="mt-10 flex flex-col items-start gap-4">
            <a
              href={paypalMeUrl(artwork.price)}
              className="inline-block border-b border-gold pb-1 text-[11px] uppercase tracking-[0.2em] text-iris transition-opacity hover:opacity-70"
              target="_blank"
              rel="noreferrer"
            >
              Pay with PayPal
            </a>
            <a
              href={inquiryMailto(artwork.title)}
              className="inline-block text-[11px] uppercase tracking-[0.2em] text-forest/70 underline decoration-gold/60 underline-offset-8 transition-opacity hover:opacity-70"
            >
              Inquire about this work
            </a>
            <p className="max-w-xs text-[12px] leading-6 text-forest/45">
              PayPal opens in a new tab. You can adjust the amount before sending.
            </p>
          </div>
        ) : (
          <p
            className={
              artwork.status === "sold"
                ? "mt-10 text-[14px] font-bold uppercase tracking-[0.16em] text-white"
                : "mt-10 text-[11px] uppercase tracking-[0.2em] text-clay"
            }
          >
            {artwork.status === "sold" ? "This work has been sold." : "This work is in the archive."}
          </p>
        )}

        <Link
          href={backHref}
          className="mt-10 block text-[11px] uppercase tracking-[0.2em] text-forest/50 hover:text-forest"
        >
          Back to all work
        </Link>
      </aside>
    </article>
  );
}
