"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProjectMediaHighlight } from "@/data/projects";

interface ProjectMediaGalleryProps {
  items: ProjectMediaHighlight[];
}

export function ProjectMediaGallery({ items }: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div
        className={`mt-4 grid grid-cols-1 gap-6 ${
          items.length > 1 ? "md:grid-cols-2" : "max-w-2xl"
        }`}
      >
        {items.map((media, idx) => (
          <figure
            key={media.src}
            className="group overflow-hidden rounded-sm border border-charcoal/20 bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-charcoal/50"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect ${media.label}: ${media.alt}`}
              className="block w-full text-left focus-visible:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-offwhite">
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  style={
                    media.objectPosition
                      ? { objectPosition: media.objectPosition }
                      : undefined
                  }
                  className={
                    media.label === "Certificate"
                      ? "object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      : "object-cover object-[50%_30%] transition-transform duration-300 group-hover:scale-[1.03]"
                  }
                />
                <span className="absolute top-3 left-3 rounded-sm bg-charcoal px-2.5 py-1 text-[10px] font-bold tracking-wider text-mustard uppercase">
                  {media.label}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-sm bg-charcoal/85 text-offwhite opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <figcaption className="border-t border-charcoal/10 px-4 py-3 text-xs leading-relaxed text-muted">
                {media.caption}
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-offwhite/15 bg-offwhite"
            >
              <div className="flex items-center justify-between border-b border-charcoal/10 px-5 py-3.5">
                <span className="text-xs font-bold tracking-wider text-charcoal uppercase">
                  {activeItem.label} &middot; {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close image preview"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-charcoal/15 text-charcoal transition-colors hover:bg-mustard"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex min-h-[320px] flex-1 items-center justify-center bg-lightgray/50 p-4 sm:min-h-[460px]">
                <div className="relative h-[60vh] w-full max-w-3xl">
                  <Image
                    src={activeItem.src}
                    alt={activeItem.alt}
                    fill
                    sizes="(max-width: 1024px) 95vw, 860px"
                    className="object-contain"
                  />
                </div>

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm bg-charcoal text-offwhite transition-colors hover:bg-mustard hover:text-charcoal"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm bg-charcoal text-offwhite transition-colors hover:bg-mustard hover:text-charcoal"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-charcoal/10 bg-surface px-5 py-3.5 text-sm text-muted">
                {activeItem.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
