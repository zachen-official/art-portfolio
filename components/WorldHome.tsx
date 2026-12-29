import Link from "next/link";
import { About } from "@/components/About";
import { ArtworkGallery } from "@/components/ArtworkGallery";
import { FadeIn } from "@/components/FadeIn";
import { Hero } from "@/components/Hero";
import { getFeaturedArtworks } from "@/data/artworks";
import { SITE } from "@/data/site";

export function WorldHome() {
  const featured = getFeaturedArtworks();
  const heroPiece = featured[0];
  const selectedWork = featured.slice(1);

  return (
    <>
      <Hero
        featured={heroPiece}
        exploreHref={selectedWork.length > 0 ? "#selected-work" : "#about"}
        tagline={SITE.tagline}
        title="An exploration of form, light, and imagination."
        lede="Where traditional mediums meet digital creativity and games art — a studio for canvas and storytelling."
      />

      {selectedWork.length > 0 ? (
        <section
          id="selected-work"
          className="border-t border-gold/15 bg-paper px-6 pb-24 pt-12 md:px-10 md:pt-14"
        >
          <FadeIn className="mx-auto max-w-6xl">
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-forest/50">
              Selected Work
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-3xl leading-snug md:text-4xl">
              Recent paintings, animation, and game art from the studio.
            </p>
            <div className="mt-10">
              <ArtworkGallery artworks={selectedWork} />
            </div>
            <Link
              href="/work"
              className="mt-12 inline-block text-[11px] uppercase tracking-[0.22em] text-iris underline decoration-gold underline-offset-8"
            >
              View all work
            </Link>
          </FadeIn>
        </section>
      ) : null}

      <FadeIn>
        <About body="The studio moves between two temperatures: quiet oil landscapes and storybook illustration, and a darker game-design practice of characters, witches, and cinematic form." />
      </FadeIn>
    </>
  );
}