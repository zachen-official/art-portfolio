"use client";

import { useEffect, useState } from "react";
import type { Artwork } from "@/data/artworks";
import { assetPath } from "@/lib/paths";
import {
  ARTWORK_CARD_MEDIA_MAX_H,
  ARTWORK_MATTED_FRAME_CLASS,
} from "@/lib/gallery";

export function ArtworkPreview({
  artwork,
  className = "",
  layout = "natural",
}: {
  artwork: Artwork;
  className?: string;
  layout?: "natural" | "grid";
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
  const gridContain = layout === "grid";
  const gridFrame = gridContain
    ? `mx-auto w-auto max-w-full object-contain ${ARTWORK_CARD_MEDIA_MAX_H} ${className}`
    : className;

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
        className={
          gridContain
            ? `${gridFrame} bg-mist`
            : `h-auto w-full bg-mist ${className}`
        }
      />
    );
  }

  if (artwork.category !== "oil") {
    if (gridContain) {
      return (
        <div
          className={`relative mx-auto w-full ${ARTWORK_CARD_MEDIA_MAX_H} ${className}`}
          style={{ aspectRatio: aspect }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(artwork.image)}
            alt={artwork.title}
            className={`h-full w-full ${isBoard ? "object-contain" : "object-contain"} ${reduceMotion ? "" : "digital-loop"}`}
          />
        </div>
      );
    }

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

  const src = assetPath(artwork.image);

  if (artwork.matted) {
    if (gridContain) {
      return (
        <div className={`${ARTWORK_MATTED_FRAME_CLASS} mx-auto w-auto max-w-full`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={artwork.title}
            className={`block w-auto max-w-full object-contain ${ARTWORK_CARD_MEDIA_MAX_H}`}
          />
        </div>
      );
    }

    return (
      <div className={`${ARTWORK_MATTED_FRAME_CLASS} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={artwork.title} className="block h-auto w-full" />
      </div>
    );
  }

  if (gridContain) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={artwork.title} className={gridFrame} />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={artwork.title} className={`h-auto w-full ${className}`} />
  );
}