import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { assetPath } from "@/lib/paths";

export function Hero({
  featured,
  tagline,
  title,
  lede,
  exploreHref = "#selected-work",
}: {
  featured: Artwork;
  tagline: string;
  title: string;
  lede: string;
  exploreHref?: string;
}) {
  return (
    <section className="sky-wash px-6 pb-8 pt-32 md:px-10 md:pb-10 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <p className="hero-enter sd-kicker">{tagline}</p>
        <h1 className="hero-enter-delay sd-text-shadow mt-6 max-w-4xl font-serif text-4xl leading-[1.15] text-forest md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="hero-enter-delay sd-panel mt-8 max-w-xl px-5 py-4 text-lg leading-8 text-forest md:text-xl">
          {lede}
        </p>

        <div className="hero-enter-media sd-panel mt-14 overflow-hidden p-3 md:p-4">
          <Link href={`/work/${featured.slug}`} className="group block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(featured.image)}
              alt={featured.title}
              className="sd-panel-inset h-auto w-full transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-[1.01]"
            />
            <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-forest/50">
              Featured — {featured.title}
            </p>
          </Link>
        </div>

        <p className="mt-8 text-center text-[10px] uppercase tracking-[0.32em] text-forest/45">
          <a href={exploreHref}>Scroll to explore</a>
        </p>
      </div>
    </section>
  );
}
