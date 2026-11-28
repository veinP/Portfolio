"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import {
  creativeCategories,
  creativeSectionCopy,
  creativeWorks,
  type CreativeCategory,
} from "@/data/creativeWorks";

export function CreativeWorksSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CreativeCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === "All"
      ? creativeWorks
      : creativeWorks.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeWork = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <section
      id="creative-works"
      className="border-b border-charcoal/10 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="h-[2.5px] w-7 bg-mustard" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.22em] text-muted uppercase">
              {creativeSectionCopy.label}
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            {creativeSectionCopy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {creativeSectionCopy.description}
          </p>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={0.08} className="mt-8">
          <div
            role="tablist"
            aria-label="Filter creative works by category"
            className="flex flex-wrap gap-2"
          >
            {creativeCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-mustard text-charcoal"
                      : "border border-charcoal/15 bg-surface text-charcoal/80 hover:border-charcoal/40 hover:text-charcoal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const aspectClass =
              item.aspect === "portrait"
                ? "aspect-[3/4]"
                : item.aspect === "landscape"
                  ? "aspect-[16/10]"
                  : "aspect-square";

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4 }}
                className="group overflow-hidden rounded-sm border border-charcoal/20 bg-offwhite transition-colors hover:border-charcoal/50"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="block w-full text-left focus-visible:outline-none"
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-lightgray ${aspectClass}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-sm bg-charcoal/85 text-offwhite opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <figcaption className="p-4">
                    <span className="text-[11px] font-bold tracking-wider text-muted uppercase">
                      {item.category}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      <AnimatePresence>
        {activeWork && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeWork.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-offwhite/15 bg-offwhite"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between border-b border-charcoal/10 px-5 py-3.5">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-muted uppercase">
                    {activeWork.category} &middot; {activeIndex + 1} /{" "}
                    {visibleItems.length}
                  </span>
                  <h3 className="text-base font-bold text-charcoal">
                    {activeWork.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-charcoal/15 text-charcoal transition-colors hover:bg-mustard"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Lightbox Image */}
              <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-lightgray/60 p-4 sm:min-h-[420px]">
                <div className="relative h-[55vh] w-full max-w-3xl">
                  <Image
                    src={activeWork.image}
                    alt={activeWork.title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 800px"
                    className="object-contain"
                  />
                </div>

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous creative work"
                      className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm bg-charcoal text-offwhite transition-colors hover:bg-mustard hover:text-charcoal"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next creative work"
                      className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm bg-charcoal text-offwhite transition-colors hover:bg-mustard hover:text-charcoal"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Footer */}
              <div className="flex flex-col justify-between gap-2 border-t border-charcoal/10 bg-surface px-5 py-3.5 sm:flex-row sm:items-center">
                <p className="text-sm text-muted">{activeWork.description}</p>
                {activeWork.isPlaceholder && (
                  <span className="shrink-0 rounded-sm bg-mustard/25 px-2.5 py-1 text-[11px] font-semibold text-charcoal">
                    Replace: {activeWork.replaceHint}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
