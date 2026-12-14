"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectPreviewSlide } from "../data/projectDetails";
import { useLanguage } from "../hooks/useLanguage";

type ProjectPreviewGalleryProps = {
  slides: ProjectPreviewSlide[];
  projectTitle: string;
};

export default function ProjectPreviewGallery({
  slides,
  projectTitle,
}: ProjectPreviewGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  if (slides.length === 0) return null;

  const hasMultiple = slides.length > 1;
  const safeIndex = activeIndex % slides.length;
  const currentSlide = slides[safeIndex];

  const goToIndex = (nextIndex: number, nextDirection?: 1 | -1) => {
    if (!hasMultiple) return;
    const wrappedIndex =
      ((nextIndex % slides.length) + slides.length) % slides.length;
    setDirection(
      nextDirection ?? (wrappedIndex >= safeIndex ? 1 : -1),
    );
    setActiveIndex(wrappedIndex);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToIndex(safeIndex - 1, -1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToIndex(safeIndex + 1, 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goToIndex(0, -1);
    } else if (event.key === "End") {
      event.preventDefault();
      goToIndex(slides.length - 1, 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription={t.projectDetail.gallery.roleDescription}
      aria-label={t.projectDetail.gallery.galleryAria(projectTitle)}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
    >
      <figure className="overflow-hidden rounded-3xl border border-[var(--theme-border)] bg-[#0b0b10] p-2 shadow-[0_24px_70px_var(--theme-shadow)] sm:p-3">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#0b0b10]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={currentSlide.src}
              custom={direction}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction * 18 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: -direction * 18 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={currentSlide.src}
                alt={currentSlide.alt}
                fill
                priority={safeIndex === 0}
                sizes="(max-width: 768px) 100vw, 1152px"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => goToIndex(safeIndex - 1, -1)}
            disabled={!hasMultiple}
            aria-label={t.projectDetail.gallery.prevAria}
            className="absolute left-2.5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0b0b10]/70 text-white shadow-md backdrop-blur-md transition hover:border-[var(--theme-accent)] hover:bg-[#0b0b10]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] disabled:cursor-default disabled:opacity-35 sm:left-4"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => goToIndex(safeIndex + 1, 1)}
            disabled={!hasMultiple}
            aria-label={t.projectDetail.gallery.nextAria}
            className="absolute right-2.5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0b0b10]/70 text-white shadow-md backdrop-blur-md transition hover:border-[var(--theme-accent)] hover:bg-[#0b0b10]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] disabled:cursor-default disabled:opacity-35 sm:right-4"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <figcaption className="flex items-center justify-between gap-4 px-3 py-3 text-xs text-[var(--theme-muted)] sm:px-4">
          <span>{currentSlide.caption}</span>
          <span
            className="shrink-0 font-medium tabular-nums tracking-[0.14em] text-[var(--theme-accent)]"
            aria-label={t.projectDetail.gallery.counterAria(
              safeIndex + 1,
              slides.length,
            )}
            aria-live="polite"
            aria-atomic="true"
          >
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
        </figcaption>
      </figure>

      {hasMultiple && (
        <div
          aria-label={t.projectDetail.gallery.selectAria(projectTitle)}
          className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-5"
        >
          {slides.map((slide, index) => {
            const isActive = index === safeIndex;

            return (
              <button
                key={slide.src}
                type="button"
                onClick={() =>
                  goToIndex(index, index >= safeIndex ? 1 : -1)
                }
                aria-label={t.projectDetail.gallery.thumbnailAria(
                  index + 1,
                  slide.caption,
                )}
                aria-current={isActive ? "true" : undefined}
                className={`group relative overflow-hidden rounded-xl border bg-[#0b0b10] p-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)] ${
                  isActive
                    ? "border-[var(--theme-accent)] opacity-100 ring-2 ring-[var(--theme-accent)]/40"
                    : "border-[var(--theme-border)] opacity-65 hover:border-[var(--theme-border-strong)] hover:opacity-100"
                }`}
              >
                <span className="relative block aspect-[16/9] overflow-hidden rounded-lg bg-[#0b0b10]">
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 45vw, 220px"
                    className="object-contain"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-2 left-2 rounded-md px-1.5 py-0.5 text-[10px] font-medium tabular-nums tracking-wider ${
                    isActive
                      ? "bg-[var(--theme-accent)] text-[var(--theme-on-accent)]"
                      : "bg-[#0b0b10]/80 text-white/80"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
