import type { Artwork } from "@/data/artworks";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ARTWORK_GRID_ROW_CLASS } from "@/lib/gallery";

export function ArtworkGallery({
  artworks,
  showMeta = false,
}: {
  artworks: Artwork[];
  showMeta?: boolean;
}) {
  return (
    <div className={ARTWORK_GRID_ROW_CLASS}>
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.slug} artwork={artwork} showMeta={showMeta} />
      ))}
    </div>
  );
}