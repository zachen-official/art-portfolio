import { ArtworkGallery } from "@/components/ArtworkGallery";
import { getStoreArtworks } from "@/data/artworks";

export const metadata = {
  title: "Store",
};

export default function StorePage() {
  const storeArtworks = getStoreArtworks();
  const available = storeArtworks.filter((item) => item.status === "available");
  const sold = storeArtworks.filter((item) => item.status === "sold");

  return (
    <section className="sky-wash px-6 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-forest/50">Store</p>
        <h1 className="mt-4 font-serif text-5xl md:text-6xl">Available work</h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-forest/70">
          Works currently available for purchase. Open a piece for details and PayPal checkout.
        </p>
        <div className="mt-14">
          {available.length > 0 ? (
            <ArtworkGallery artworks={available} showMeta />
          ) : (
            <p className="text-sm text-forest/60">
              No works are available right now. More pieces will be listed here soon.
            </p>
          )}
        </div>

        {sold.length > 0 ? (
          <div className="mt-24 border-t border-gold/15 pt-16">
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-forest/50">Sold</h2>
            <p className="mt-4 max-w-xl font-serif text-2xl text-forest md:text-3xl">
              Recently collected from the studio.
            </p>
            <div className="mt-10">
              <ArtworkGallery artworks={sold} showMeta />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}