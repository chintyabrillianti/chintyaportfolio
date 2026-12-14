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
import { useLanguage } from "../hooks/useLanguage";

const loopedCertificates = [
  ...certificatesData,
  ...certificatesData,
  ...certificatesData,
];

const getCertificateUrl = (file?: string): string | null => {
  const trimmed = file?.trim();
  if (!trimmed) return null;
  const encoded = trimmed
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return encoded && encoded !== "/" ? encoded : null;
};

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
  const { t } = useLanguage();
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
    if (!getCertificateUrl(certificate.file)) return;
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
              {t.certificates.eyebrow}
            </span>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--theme-text)] sm:text-3xl">
              {t.certificates.heading}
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
              className="-mx-2 overflow-hidden py-1.5"
              role="region"
              aria-label={t.certificates.carouselAria}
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
                      key={`${certificate.file ?? certificate.name}-${idx}`}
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
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        className={`mx-2 flex h-full min-h-[168px] flex-col justify-between rounded-2xl border bg-[var(--theme-surface)] p-3.5 shadow-[0_10px_26px_var(--theme-shadow)] transition-colors sm:p-4 ${
                          isCertification
                            ? "border-[var(--theme-accent)] hover:border-[var(--theme-accent-foreground)]"
                            : "border-[var(--theme-border)] hover:border-[var(--theme-accent)]"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${
                              isCertification
                                ? "border-[var(--theme-border)] bg-[var(--theme-accent-soft)] text-[var(--theme-accent-foreground)]"
                                : "border-[var(--theme-border)] bg-[var(--theme-soft-surface)] text-[var(--theme-muted)]"
                            }`}
                          >
                            {isCertification ? (
                              <BadgeCheck size={17} aria-hidden="true" />
                            ) : (
                              <BookOpenCheck size={17} aria-hidden="true" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] uppercase ${
                                  isCertification
                                    ? "border-[var(--theme-accent)] bg-[var(--theme-accent-soft)] text-[var(--theme-text)]"
                                    : "border-[var(--theme-border)] bg-[var(--theme-soft-surface)] text-[var(--theme-muted)]"
                                }`}
                              >
                                {isCertification
                                  ? t.certificates.badgeCertification
                                  : t.certificates.badgeTraining}
                              </span>
                              <span className="inline-flex items-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-soft-surface)] px-2 py-0.5 text-[10px] font-semibold leading-none text-[var(--theme-text)]">
                                {certificate.year}
                              </span>
                            </div>
                            <h3 className="mt-1.5 text-sm font-semibold leading-snug tracking-[-0.02em] text-[var(--theme-text)] sm:text-[0.95rem]">
                              {certificate.name}
                            </h3>
                            <p className="mt-1 text-xs leading-snug text-[var(--theme-muted)]">
                              {certificate.organization}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--theme-border)] pt-2.5">
                          {certificateUrl ? (
                            <>
                              <button
                                type="button"
                                onClick={() => openPreview(certificate)}
                                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--theme-accent)] px-3 text-[11px] font-semibold text-[var(--theme-on-accent)] transition-colors hover:bg-[var(--theme-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                              >
                                <Eye size={13} aria-hidden="true" />
                                {t.certificates.previewButton}
                              </button>
                              <a
                                href={certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t.certificates.openNewTabAria(
                                  certificate.name,
                                )}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--theme-border-strong)] text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                              >
                                <ExternalLink size={14} aria-hidden="true" />
                              </a>
                              <a
                                href={certificateUrl}
                                download
                                aria-label={t.certificates.downloadAria(
                                  certificate.name,
                                )}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--theme-border-strong)] text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                              >
                                <Download size={14} aria-hidden="true" />
                              </a>
                            </>
                          ) : (
                            <span className="inline-flex h-8 items-center text-[11px] text-[var(--theme-muted)]">
                              {t.certificates.unavailableLabel}
                            </span>
                          )}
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
                  aria-label={t.certificates.prevAria}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] text-[var(--theme-accent-foreground)] transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label={t.certificates.nextAria}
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
                {previewUrl && (
                  <>
                    <a
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--theme-border-strong)] px-3 text-xs font-medium text-[var(--theme-text)] hover:bg-[var(--theme-soft-surface)]"
                    >
                      {t.certificates.dialog.openPdf}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={previewUrl}
                      download
                      aria-label={t.certificates.downloadAria(
                        previewCertificate.name,
                      )}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--theme-border-strong)] text-[var(--theme-text)] hover:bg-[var(--theme-soft-surface)]"
                    >
                      <Download size={16} aria-hidden="true" />
                    </a>
                  </>
                )}
                <button
                  ref={dialogCloseRef}
                  type="button"
                  onClick={closePreview}
                  aria-label={t.certificates.dialog.closeAria}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--theme-text)] hover:bg-[var(--theme-soft-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1 bg-[var(--theme-soft-surface)]">
              {previewError || !previewUrl ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <p className="text-sm text-[var(--theme-muted)]">
                    {t.certificates.dialog.errorText}
                  </p>
                  {previewUrl && (
                    <a
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--theme-accent)] px-4 text-sm font-semibold text-[var(--theme-on-accent)]"
                    >
                      {t.certificates.dialog.openCertificate}
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ) : (
                <iframe
                  key={previewUrl}
                  src={previewUrl}
                  title={t.certificates.dialog.iframeTitle(
                    previewCertificate.name,
                  )}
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
