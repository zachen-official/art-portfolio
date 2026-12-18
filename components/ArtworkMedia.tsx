"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Artwork } from "@/data/artworks";
import { ArtworkPreview } from "@/components/ArtworkPreview";

function useScrollSnap(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("artwork-scroll-snap");
    return () => document.documentElement.classList.remove("artwork-scroll-snap");
  }, [enabled]);
}

export function ArtworkMedia({
  artwork,
  expandable = false,
}: {
  artwork: Artwork;
  expandable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeSrc, setActiveSrc] = useState(artwork.image);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const slides = useMemo(() => {
    if (artwork.gallery?.length) return artwork.gallery;
    return [artwork.image];
  }, [artwork.gallery, artwork.image]);

  useScrollSnap(expandable && slides.length > 1);

  useEffect(() => {
    setActiveSrc(artwork.image);
    setActiveIndex(0);
  }, [artwork.image, slides]);

  useEffect(() => {
    if (!expandable || slides.length <= 1) return;

    const nodes = sectionRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = nodes.indexOf(visible.target as HTMLElement);
        if (index >= 0) {
          setActiveIndex(index);
          setActiveSrc(slides[index]!);
        }
      },
      { root: null, threshold: [0.35, 0.5, 0.65], rootMargin: "-12% 0px -12% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [expandable, slides]);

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

  const previewArtwork = slides.length > 1 ? { ...artwork, image: activeSrc } : artwork;

  if (expandable && slides.length > 0) {
    return (
      <>
        <div className="artwork-scroll-gallery">
          {slides.map((src, index) => {
            const slideArtwork = { ...artwork, image: src };
            return (
              <section
                key={`${src}-${index}`}
                ref={(node) => {
                  sectionRefs.current[index] = node;
                }}
                className="artwork-snap-section flex min-h-[calc(100dvh-6.5rem)] items-center justify-center py-6 md:min-h-[calc(100dvh-7.5rem)] md:py-10"
                aria-label={`${artwork.title}, view ${index + 1} of ${slides.length}`}
              >
                <button
                  type="button"
                  className="block w-full max-w-full cursor-zoom-in text-left"
                  onClick={() => {
                    setActiveSrc(src);
                    setActiveIndex(index);
                    setOpen(true);
                  }}
                  aria-label={`View ${artwork.title}, image ${index + 1} larger`}
                >
                  <ArtworkPreview artwork={slideArtwork} />
                </button>
              </section>
            );
          })}
        </div>

        {slides.length > 1 ? (
          <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-forest/45">
            Scroll to move through views · {activeIndex + 1} / {slides.length} · click to enlarge
          </p>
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