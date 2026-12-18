"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Artwork } from "@/data/artworks";
import { ArtworkPreview } from "@/components/ArtworkPreview";

const PANEL_CLASS =
  "h-[min(70dvh,36rem)] md:h-[calc(100dvh-8.5rem)]";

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
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const slides = useMemo(() => {
    if (artwork.gallery?.length) return artwork.gallery;
    return [artwork.image];
  }, [artwork.gallery, artwork.image]);

  const isScrollGallery = expandable && slides.length > 1;

  useEffect(() => {
    setActiveSrc(artwork.image);
    setActiveIndex(0);
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [artwork.image, slides]);

  useEffect(() => {
    if (!isScrollGallery) return;

    const scroller = scrollerRef.current;
    if (!scroller) return;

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
      { root: scroller, threshold: [0.55, 0.7, 0.85] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [isScrollGallery, slides]);

  useEffect(() => {
    if (!isScrollGallery) return;

    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onWheel = (event: WheelEvent) => {
      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
      if (maxScroll <= 0) return;

      const rect = scroller.getBoundingClientRect();
      const pointerInGallery =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      const galleryDominatesView =
        rect.top <= window.innerHeight * 0.25 && rect.bottom >= window.innerHeight * 0.45;

      if (!pointerInGallery && !galleryDominatesView) return;

      const atTop = scroller.scrollTop <= 1;
      const atBottom = scroller.scrollTop >= maxScroll - 1;

      if (event.deltaY > 0 && !atBottom) {
        event.preventDefault();
        scroller.scrollBy({ top: event.deltaY });
      } else if (event.deltaY < 0 && !atTop) {
        event.preventDefault();
        scroller.scrollBy({ top: event.deltaY });
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [isScrollGallery]);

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
            className={`artwork-scroller ${PANEL_CLASS} w-full snap-y snap-mandatory overflow-y-auto overscroll-y-contain scroll-smooth border border-gold/15 bg-mist/20`}
            aria-label={`${artwork.title} — scroll for more views`}
          >
            {slides.map((src, index) => {
              const slideArtwork = { ...artwork, image: src };
              return (
                <section
                  key={`${src}-${index}`}
                  ref={(node) => {
                    sectionRefs.current[index] = node;
                  }}
                  className={`artwork-snap-section ${PANEL_CLASS} flex shrink-0 snap-start snap-always items-center justify-center`}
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
                </section>
              );
            })}
          </div>

          {activeIndex < slides.length - 1 ? (
            <p
              className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[10px] uppercase tracking-[0.2em] text-forest/40"
              aria-hidden
            >
              ↓ scroll for next view
            </p>
          ) : null}
        </div>

        <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-forest/45">
          Scroll to move through views · {activeIndex + 1} / {slides.length} · click to enlarge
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