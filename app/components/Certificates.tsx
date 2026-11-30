"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { certificatesData, type Certificate } from "../data/certificates";

const loopedCertificates = [
  ...certificatesData,
  ...certificatesData,
  ...certificatesData,
];

const getCertificateUrl = (file?: string) =>
  file ? file.split("/").map(encodeURIComponent).join("/") : "";

const getNextIndex = (
  index: number,
  direction: -1 | 1,
  visibleCount: number,
  wrapImmediately: boolean,
) => {
  const nextIndex = index + direction * visibleCount;
  const certificateCount = certificatesData.length;
  const outsideCenterCopy =
    nextIndex >= certificateCount * 2 || nextIndex < certificateCount;
  const outsideTrack =
    nextIndex < 0 || nextIndex + visibleCount > loopedCertificates.length;

  if ((!wrapImmediately && !outsideTrack) || !outsideCenterCopy) {
    return nextIndex;
  }

  const offset =
    (((nextIndex - certificateCount) % certificateCount) + certificateCount) %
    certificateCount;
  return certificateCount + offset;
};

export default function Certificates() {
  const prefersReducedMotion = useReducedMotion();
  const transitionDuration = prefersReducedMotion ? 0 : 1200;
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(certificatesData.length);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [previewCertificate, setPreviewCertificate] = useState<Certificate | null>(
    null,
  );
  const [previewError, setPreviewError] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const dialogCloseRef = useRef<HTMLButtonElement | null>(null);
  const resetFrame = useRef<number | null>(null);
  const visibleCount = isMobile ? 1 : 2;
  const previewUrl = previewCertificate
    ? getCertificateUrl(previewCertificate.file)
    : null;
  const pageCount = Math.ceil(certificatesData.length / visibleCount);
  const currentPage =
    Math.floor(
      ((((currentIndex - certificatesData.length) % certificatesData.length) +
        certificatesData.length) %
        certificatesData.length) /
        visibleCount,
    ) + 1;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateLayout = () => {
      setIsMobile(mediaQuery.matches);
      setTransitionEnabled(false);
      setCurrentIndex(certificatesData.length);
      resetFrame.current = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    };

    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);

    return () => {
      mediaQuery.removeEventListener("change", updateLayout);
      if (resetFrame.current !== null) {
        window.cancelAnimationFrame(resetFrame.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPaused || previewCertificate || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setCurrentIndex((index) =>
        getNextIndex(index, 1, visibleCount, Boolean(prefersReducedMotion)),
      );
    }, transitionDuration > 0 ? transitionDuration * 2 : 1000);

    return () => window.clearInterval(intervalId);
  }, [
    isPaused,
    prefersReducedMotion,
    previewCertificate,
    transitionDuration,
    visibleCount,
  ]);

  useEffect(() => {
    if (!previewCertificate) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    dialogCloseRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [previewCertificate]);

  const move = (direction: -1 | 1) => {
    setCurrentIndex((index) =>
      getNextIndex(index, direction, visibleCount, Boolean(prefersReducedMotion)),
    );
  };

  const openPreview = (certificate: Certificate) => {
    setPreviewError(false);
    setIsPaused(true);
    setPreviewCertificate(certificate);
  };

  const closePreview = () => {
    setPreviewCertificate(null);
    setIsPaused(false);
  };

  const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    const certificateCount = certificatesData.length;
    if (currentIndex >= certificateCount * 2 || currentIndex < certificateCount) {
      const offset =
        (((currentIndex - certificateCount) % certificateCount) + certificateCount) %
        certificateCount;
      setTransitionEnabled(false);
      setCurrentIndex(certificateCount + offset);
      resetFrame.current = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    }
  };

  return (
    <section
      id="certifications"
      className="relative border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl space-y-8"
        >
          <div className="space-y-3">
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[var(--theme-accent-foreground)] uppercase">
              Certificates &amp; training
            </span>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--theme-text)] sm:text-3xl">
              Sertifikat & Pelatihan
            </h2>
          </div>

          <div
            className="space-y-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={(event) =>
              setIsPaused(event.currentTarget.contains(document.activeElement))
            }
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsPaused(false);
              }
            }}
          >
            <div
              className="-mx-3 overflow-hidden"
              role="region"
              aria-label="Carousel sertifikat dan pelatihan"
              aria-roledescription="carousel"
            >
              <div
                className="flex items-stretch"
                onTransitionEnd={handleTransitionEnd}
                style={{
                  width: `${(loopedCertificates.length / visibleCount) * 100}%`,
                  transform: `translateX(-${(currentIndex / loopedCertificates.length) * 100}%)`,
                  transition: transitionEnabled
                    ? `transform ${transitionDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`
                    : "none",
                }}
              >
                {loopedCertificates.map((certificate, idx) => {
                  const isCertification = certificate.category === "certification";
                  const certificateUrl = getCertificateUrl(certificate.file);
                  const isVisible =
                    idx >= currentIndex && idx < currentIndex + visibleCount;

                  return (
                    <div
                      key={`${certificate.file}-${idx}`}
                      className="min-w-0"
                      aria-hidden={!isVisible || undefined}
                      inert={!isVisible}
                      style={{
                        flex: `0 0 ${100 / loopedCertificates.length}%`,
                        opacity: isVisible ? 1 : 0.72,
                        transition:
                          transitionEnabled && transitionDuration > 0
                            ? `opacity ${transitionDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`
                            : "none",
                      }}
                    >
                      <motion.article
                        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                        className={`mx-3 flex h-[310px] flex-col rounded-2xl border bg-[var(--theme-surface)] p-3 shadow-[0_12px_32px_var(--theme-shadow)] transition-colors sm:p-4 md:h-[270px] ${
                          isCertification
                            ? "border-[var(--theme-accent)] hover:border-[var(--theme-accent-foreground)]"
                            : "border-[var(--theme-border)] hover:border-[var(--theme-accent)]"
                        }`}
                      >
                        <div className="flex min-h-[122px] items-start gap-3 md:min-h-[100px]">
                          <div
                            className={`shrink-0 rounded-xl p-2 ${
                              isCertification
                                ? "bg-[var(--theme-accent-soft)] text-[var(--theme-accent-foreground)]"
                                : "bg-[var(--theme-soft-surface)] text-[var(--theme-muted)]"
                            }`}
                          >
                            {isCertification ? (
                              <BadgeCheck size={18} />
                            ) : (
                              <BookOpenCheck size={18} />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className={`mb-2 inline-flex rounded-full border px-2.5 py-1 text-[9px] font-bold tracking-wider ${
                                isCertification
                                  ? "border-[var(--theme-accent)] bg-[var(--theme-accent-soft)] text-[var(--theme-text)]"
                                  : "border-[var(--theme-border)] bg-[var(--theme-soft-surface)] text-[var(--theme-muted)]"
                              }`}
                            >
                              {isCertification ? "SERTIFIKASI" : "PELATIHAN"}
                            </span>
                            <h3 className="text-sm font-bold leading-snug text-[var(--theme-text)] sm:text-base">
                              {certificate.name}
                            </h3>
                          </div>
                        </div>

                        <div className="mt-1 flex min-h-[64px] flex-col items-start md:min-h-[50px]">
                          <p className="text-xs leading-relaxed text-[var(--theme-muted)] sm:text-sm">
                            {certificate.organization}
                          </p>
                          <span
                            className="mt-2 inline-flex rounded-full bg-[var(--theme-soft-surface)] px-2.5 py-1 text-[10px] font-medium text-[var(--theme-text)]"
                          >
                            {certificate.year}
                          </span>
                        </div>

                        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--theme-border)] pt-3">
                          <button
                            type="button"
                            onClick={() => openPreview(certificate)}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[var(--theme-accent)] px-3 text-xs font-semibold text-[var(--theme-on-accent)] transition-colors hover:bg-[var(--theme-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                          >
                            <Eye size={14} aria-hidden="true" />
                            Preview
                          </button>
                          <a
                            href={certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Buka sertifikat ${certificate.name} di tab baru`}
                            className="inline-flex min-h-10 w-10 items-center justify-center rounded-lg border border-[var(--theme-border-strong)] text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                          >
                            <ExternalLink size={15} aria-hidden="true" />
                          </a>
                          <a
                            href={certificateUrl}
                            download
                            aria-label={`Unduh sertifikat ${certificate.name}`}
                            className="inline-flex min-h-10 w-10 items-center justify-center rounded-lg border border-[var(--theme-border-strong)] text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                          >
                            <Download size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </motion.article>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p
                className="text-xs tabular-nums text-[var(--theme-muted)]"
                aria-live="polite"
                aria-atomic="true"
              >
                {currentPage} / {pageCount}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Sertifikat sebelumnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] text-[var(--theme-accent-foreground)] transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Sertifikat berikutnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] text-[var(--theme-accent-foreground)] transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      {previewCertificate && (
        <dialog
          ref={dialogRef}
          aria-labelledby="certificate-preview-title"
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            closePreview();
          }}
          onCancel={(event) => {
            event.preventDefault();
            closePreview();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview();
          }}
          className="fixed inset-0 m-0 h-[100svh] max-h-none w-screen max-w-none border-0 bg-transparent p-3 backdrop:bg-black/60 sm:p-6"
        >
          <div className="mx-auto flex h-full max-h-[58rem] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--theme-border)] px-4 py-3 sm:px-6">
              <h2
                id="certificate-preview-title"
                className="min-w-0 text-sm font-semibold text-[var(--theme-text)] sm:text-base"
              >
                {previewCertificate.name}
              </h2>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={previewUrl ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--theme-border-strong)] px-3 text-xs font-medium text-[var(--theme-text)] hover:bg-[var(--theme-soft-surface)]"
                >
                  Buka PDF
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={previewUrl ?? undefined}
                  download
                  aria-label={`Unduh sertifikat ${previewCertificate.name}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--theme-border-strong)] text-[var(--theme-text)] hover:bg-[var(--theme-soft-surface)]"
                >
                  <Download size={16} aria-hidden="true" />
                </a>
                <button
                  ref={dialogCloseRef}
                  type="button"
                  onClick={closePreview}
                  aria-label="Tutup preview sertifikat"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--theme-text)] hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1 bg-[var(--theme-soft-surface)]">
              {previewError ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <p className="text-sm text-[var(--theme-muted)]">
                    Preview PDF tidak dapat dimuat. Buka dokumen asli untuk melihat sertifikat.
                  </p>
                  <a
                    href={previewUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--theme-accent)] px-4 text-sm font-semibold text-[var(--theme-on-accent)]"
                  >
                    Buka sertifikat
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <iframe
                  key={previewCertificate.file}
                  src={previewUrl ?? undefined}
                  title={`Preview ${previewCertificate.name}`}
                  className="h-full w-full border-0"
                  onError={() => setPreviewError(true)}
                />
              )}
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
