"use client";

import { useEffect, useState } from "react";
import type { Artwork } from "@/data/artworks";
import { assetPath } from "@/lib/paths";

export function ArtworkPreview({
  artwork,
  className = "",
}: {
  artwork: Artwork;
  className?: string;
}) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const isBoard =
    artwork.category === "game" ||
    Boolean(artwork.gallery?.length && artwork.orientation === "landscape");

  const aspect = isBoard
    ? "16 / 9"
    : artwork.orientation === "portrait"
      ? "3 / 4"
      : artwork.orientation === "square"
        ? "1 / 1"
        : "8 / 5";

  const imageFit = isBoard ? "contain" : "cover";

  if (artwork.video) {
    return (
      <video
        src={assetPath(artwork.video)}
        poster={assetPath(artwork.image)}
        muted
        loop
        playsInline
        autoPlay={!reduceMotion}
        controls={false}
        className={`h-auto w-full bg-mist ${className}`}
      />
    );
  }

  if (artwork.category !== "oil") {
    return (
      <div
        className={`relative w-full overflow-hidden ${className}`}
        style={{ aspectRatio: aspect }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath(artwork.image)}
          alt={artwork.title}
          className={`h-full w-full ${imageFit === "contain" ? "object-contain" : "object-cover"} ${reduceMotion || imageFit === "contain" ? "" : "digital-loop"}`}
        />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={assetPath(artwork.image)}
      alt={artwork.title}
      className={`h-auto w-full ${className}`}
    />
  );
}
