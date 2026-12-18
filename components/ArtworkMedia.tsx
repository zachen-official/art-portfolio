"use client";

import { useEffect, useState } from "react";
import type { Artwork } from "@/data/artworks";
import { ArtworkPreview } from "@/components/ArtworkPreview";
import { assetPath } from "@/lib/paths";

export function ArtworkMedia({
  artwork,
  expandable = false,
}: {
  artwork: Artwork;
  expandable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeSrc, setActiveSrc] = useState(artwork.image);
  const gallery = artwork.gallery?.length ? artwork.gallery : null;

  useEffect(() => {
    setActiveSrc(artwork.image);
  }, [artwork.image]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const previewArtwork = gallery ? { ...artwork, image: activeSrc } : artwork;

  return (
    <>
      <button
        type="button"
        className={`block w-full text-left ${expandable ? "cursor-zoom-in" : "cursor-default"}`}
        onClick={() => {
          if (expandable) setOpen(true);
        }}
        aria-label={expandable ? `View ${artwork.title} larger` : artwork.title}
      >
        <ArtworkPreview artwork={previewArtwork} />
      </button>

      {gallery ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {gallery.map((src) => {
            const selected = activeSrc === src;
            return (
              <button
                key={src}
                type="button"
                className={`overflow-hidden border transition-opacity ${
                  selected ? "border-gold opacity-100" : "border-transparent opacity-65 hover:opacity-90"
                }`}
                onClick={() => setActiveSrc(src)}
                aria-label={`Show view ${src}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={assetPath(src)} alt="" className="h-16 w-24 object-cover" />
              </button>
            );
          })}
        </div>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={artwork.title}
        >
          <div
            className="max-h-[92vh] max-w-6xl overflow-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <ArtworkPreview artwork={previewArtwork} className="max-h-[92vh]" />
          </div>
        </div>
      ) : null}
    </>
  );
}
