"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { personalData } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import { ArrowRight, Mail, Medal } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useHasHydrated } from "../hooks/useHasHydrated";
import { useLanguage } from "../hooks/useLanguage";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [typedTitle, setTypedTitle] = useState("");
  const hasHydrated = useHasHydrated();
  const { t } = useLanguage();
  const useStaticTitle = hasHydrated && prefersReducedMotion === true;

  useEffect(() => {
    if (!hasHydrated) return;
    if (prefersReducedMotion === true) return;

    let characterIndex = 0;
    const typingInterval = window.setInterval(() => {
      characterIndex += 1;
      setTypedTitle(personalData.title.slice(0, characterIndex));

      if (characterIndex >= personalData.title.length) {
        window.clearInterval(typingInterval);
      }
    }, 85);

    return () => window.clearInterval(typingInterval);
  }, [hasHydrated, prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[90svh] items-center overflow-hidden bg-[var(--theme-background)] pb-14 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[var(--theme-accent-soft)] blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[var(--theme-pink-soft)] blur-[100px]" />
        <div className="absolute inset-x-8 bottom-8 h-px bg-[var(--theme-border)] sm:inset-x-12" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-7 relative z-10">
          <div className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-[var(--theme-accent-foreground)] uppercase sm:text-xs">
            <span className="h-px w-8 bg-[var(--theme-accent)]" />
            {t.hero.eyebrow}
          </div>

          <div className="space-y-4">
            <h1 className="max-w-none text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-[var(--theme-text)] lg:whitespace-nowrap">
              {personalData.name}
            </h1>
            <p
              aria-label={personalData.title}
              className="pt-2 text-[0.68rem] font-medium tracking-[0.12em] text-[var(--theme-muted)] uppercase sm:text-sm sm:tracking-[0.22em]"
            >
              <span aria-hidden="true">
                {useStaticTitle ? personalData.title : typedTitle}
              </span>
              {hasHydrated &&
                !useStaticTitle &&
                typedTitle.length < personalData.title.length && (
                  <span className="typing-cursor ml-1" aria-hidden="true">
                    |
                  </span>
                )}
            </p>
          </div>

          <p className="max-w-2xl text-sm leading-7 text-[var(--theme-muted)] sm:text-base">
            {t.hero.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#projects"
              onClick={(event) => {
                if (window.location.hash !== "#projects") return;
                event.preventDefault();
                const reducedMotion = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches;
                document
                  .getElementById("projects")
                  ?.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                  });
              }}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--theme-accent)] px-5 py-3 text-sm font-semibold text-[var(--theme-on-accent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--theme-pink)]"
            >
              {t.hero.ctaProjects}
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-full px-5 py-3 text-sm font-medium text-[var(--theme-muted)] transition-colors hover:text-[var(--theme-text)]"
            >
              {t.hero.ctaContact}
            </Link>
          </div>

          <motion.div
            role="group"
            aria-label={t.hero.award.ariaLabel(
              personalData.education.gpa,
              personalData.education.year,
            )}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="flex max-w-xl items-center gap-3 rounded-2xl border border-[var(--theme-award-border)] bg-[var(--theme-award-soft)] px-4 py-3"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--theme-award-border)] bg-[var(--theme-surface)] text-[var(--theme-award)]">
              <Medal size={21} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[var(--theme-text)]">
                {t.hero.award.title} · {personalData.education.year}
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-[var(--theme-muted)]">
                {t.hero.award.faculty} · {personalData.education.institution}
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-[var(--theme-award)]">
                {t.hero.award.gpaLabel} {personalData.education.gpa}
              </span>
            </span>
          </motion.div>

          <div className="flex w-full max-w-xl items-center gap-4 border-t border-[var(--theme-border)] pt-5">
            <span className="text-[10px] tracking-[0.18em] text-[var(--theme-muted)] uppercase">{t.hero.findMe}</span>
            <div className="flex items-center gap-3">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-muted)] transition-all duration-300 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] hover:text-[var(--theme-text)]"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-muted)] transition-all duration-300 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] hover:text-[var(--theme-text)]"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={personalData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-muted)] transition-all duration-300 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] hover:text-[var(--theme-text)]"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={`mailto:${personalData.socials.email}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-muted)] transition-all duration-300 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] hover:text-[var(--theme-text)]"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end relative min-w-0">
          <div className="hero-orbit absolute right-[12%] top-[18%] hidden h-36 w-36 rounded-full border border-[var(--theme-accent-soft)] sm:block" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--secondary absolute bottom-[16%] left-[10%] hidden h-24 w-24 rounded-full border border-[var(--theme-pink-soft)] sm:block" aria-hidden="true" />
          <div className="profile-ambient-glow pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--theme-accent-soft)] opacity-70 blur-[100px] sm:h-[440px] sm:w-[440px]" />
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative z-10 flex h-[360px] w-full max-w-[360px] items-end justify-center sm:h-[460px] sm:max-w-[400px] lg:h-[540px] lg:max-w-[420px]"
          >
            <Image
              src="/profile-transparent-v2.png"
              alt={personalData.name}
              fill
              className="profile-gentle-float -translate-y-5 object-contain object-bottom drop-shadow-[0_25px_35px_var(--theme-shadow)] sm:-translate-y-6 lg:-translate-y-8"
              style={{
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
              }}
              priority
            />
          </motion.div>

          <div className="absolute bottom-7 right-0 z-20 flex items-center gap-3 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-3 shadow-lg shadow-[var(--theme-shadow)] backdrop-blur-md sm:right-4 lg:right-0">
            <div className="h-2 w-2 rounded-full bg-[var(--theme-accent)]" />
            <div>
              <p className="text-xs font-semibold text-[var(--theme-text)]">{t.hero.openToWork}</p>
              <p className="text-[10px] text-[var(--theme-muted)]">FULL STACK · AI ENGINEER</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
