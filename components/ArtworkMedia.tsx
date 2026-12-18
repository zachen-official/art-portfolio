"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Artwork } from "@/data/artworks";
import { ArtworkPreview } from "@/components/ArtworkPreview";

const PANEL_CLASS =
  "h-[min(58dvh,32rem)] md:h-[calc(100dvh-9rem)]";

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
  const [slideOpacities, setSlideOpacities] = useState<number[]>([]);
  const [trackHeight, setTrackHeight] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const lastDominantRef = useRef(0);

  const slides = useMemo(() => {
    if (artwork.gallery?.length) return artwork.gallery;
    return [artwork.image];
  }, [artwork.gallery, artwork.image]);

  const isScrollGallery = expandable && slides.length > 1;

  const updateFadeFromScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller || slides.length === 0) return;

    const h = scroller.clientHeight;
    if (h <= 0) return;

    const raw = scroller.scrollTop / h;
    const base = Math.min(Math.floor(raw), slides.length - 1);
    const frac = Math.min(Math.max(raw - base, 0), 1);
    const next = Math.min(base + 1, slides.length - 1);

    const opacities = slides.map((_, index) => {
      if (slides.length === 1) return 1;
      if (index === base) return 1 - frac;
      if (index === next && next !== base) return frac;
      return 0;
    });

    setSlideOpacities(opacities);

    const dominant = frac >= 0.5 ? next : base;
    if (dominant !== lastDominantRef.current) {
      lastDominantRef.current = dominant;
      setActiveIndex(dominant);
      setActiveSrc(slides[dominant]!);
    }
  }, [slides]);

  useEffect(() => {
    setActiveSrc(artwork.image);
    setActiveIndex(0);
    setSlideOpacities(slides.map((_, i) => (i === 0 ? 1 : 0)));
    lastDominantRef.current = 0;
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [artwork.image, slides]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !isScrollGallery) return;

    const measure = () => {
      setTrackHeight(scroller.clientHeight * slides.length);
      updateFadeFromScroll();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [isScrollGallery, slides.length, updateFadeFromScroll]);

  useEffect(() => {
    if (!isScrollGallery) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onScroll = () => updateFadeFromScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [isScrollGallery, updateFadeFromScroll]);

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

  if (isScrollGallery) {
    return (
      <>
        <div className="relative">
          <div
            ref={scrollerRef}
            className={`artwork-scroller artwork-fade-scroller ${PANEL_CLASS} w-full overflow-y-auto overscroll-y-contain border border-gold/15 bg-mist/20`}
            aria-label={`${artwork.title} — scroll for more views`}
          >
            <div className="relative w-full" style={{ height: trackHeight || undefined }}>
              {slides.map((src, index) => {
                const slideArtwork = { ...artwork, image: src };
                const opacity = slideOpacities[index] ?? (index === 0 ? 1 : 0);
                const isActive = opacity > 0.45;

                return (
                  <div
                    key={`${src}-${index}`}
                    className={`artwork-fade-slide ${PANEL_CLASS} sticky top-0 flex w-full items-center justify-center`}
                    style={{
                      opacity,
                      zIndex: isActive ? 2 : 1,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                    aria-hidden={!isActive}
                    aria-label={`${artwork.title}, view ${index + 1} of ${slides.length}`}
                  >
                    <button
                      type="button"
                      className="flex h-full w-full cursor-zoom-in items-center justify-center text-left"
                      onClick={() => {
                        setActiveSrc(src);
                        setActiveIndex(index);
                        setOpen(true);
                      }}
                      aria-label={`View ${artwork.title}, image ${index + 1} larger`}
                    >
                      <ArtworkPreview artwork={slideArtwork} className="max-h-full w-full" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-paper/80 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-paper/80"
            aria-hidden
          />

          {activeIndex < slides.length - 1 ? (
            <p
              className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[10px] uppercase tracking-[0.2em] text-forest/40"
              aria-hidden
            >
              ↓ scroll in this panel
            </p>
          ) : null}
        </div>

        <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-forest/45">
          Scroll images · {activeIndex + 1} / {slides.length} · click to enlarge
        </p>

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

  if (expandable) {
    return (
      <>
        <button
          type="button"
          className="block w-full cursor-zoom-in text-left"
          onClick={() => setOpen(true)}
          aria-label={`View ${artwork.title} larger`}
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