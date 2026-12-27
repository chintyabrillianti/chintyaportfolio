"use client";

import { useCallback, useEffect, useState } from "react";
import { personalData } from "../data/portfolioData";
import { technicalSkillGroups } from "../data/technicalSkills";
import Image from "next/image";
import {
  CalendarDays,
  Check,
  Code2,
  Cpu,
  FileCheck2,
  Globe2,
  GraduationCap,
  Layers3,
  Medal,
  Monitor,
  PanelsTopLeft,
  Server,
  Workflow,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../hooks/useLanguage";
import styles from "./TechStack.module.css";

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-20 sm:py-24"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--theme-accent-foreground)] uppercase">
            {t.about.eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--theme-text)] sm:text-4xl">
            {personalData.name}
          </h2>
          <p className="text-xs font-medium tracking-[0.2em] text-[var(--theme-muted)] uppercase">
            {personalData.title}
          </p>
          <p className="max-w-2xl text-base leading-[1.9] text-[var(--theme-muted)]">
            {t.hero.bio}
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[390px] rounded-[2rem] border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 shadow-[0_24px_70px_var(--theme-shadow)]"
        >
          <div className="relative h-[390px] overflow-hidden rounded-[1.5rem] bg-[var(--theme-soft-surface)] sm:h-[470px]">
            <Image
              src="/profile-transparent-v2.png"
              alt={personalData.name}
              fill
              sizes="(max-width: 640px) 90vw, 390px"
              className="object-contain object-bottom"
            />
            <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-3 shadow-sm">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--theme-accent-foreground)]">
                {t.about.beyondCode}
              </span>
              <span className="text-sm text-[var(--theme-muted)]">
                {t.about.majorTag(personalData.education.year)}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const interestAreas = [
    { label: "Full Stack Developer", icon: Code2 },
    { label: "AI Engineer", icon: Workflow },
    { label: "Web Developer", icon: Globe2 },
    { label: "Frontend Developer", icon: Monitor },
    { label: "Backend Developer", icon: Server },
    { label: "UI/UX Designer", icon: PanelsTopLeft },
    { label: "Software Engineer", icon: Cpu },
  ];
  const [gpa, maximumGpa] = personalData.education.gpa.split(" / ");

  return (
    <section
      id="education"
      className="relative border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-6 px-6 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--theme-accent-foreground)] uppercase">
              {t.about.education.eyebrow}
            </p>
            <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--theme-text)] sm:text-[1.8rem]">
              {t.about.education.heading}<span className="text-[var(--theme-accent-foreground)]">.</span>
            </h2>
            <p className="text-sm text-[var(--theme-muted)]">
              {t.about.education.subtitle}
            </p>
          </div>

          <div className={styles.profileCardsGrid}>
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className={`${styles.profileCard} ${styles.educationProfileCard}`}
              aria-labelledby="education-profile-title"
            >
              <div className={styles.profileCardMain}>
                <span className={styles.profileIcon}>
                  <GraduationCap size={21} aria-hidden="true" />
                </span>
                <div className={styles.profileCardCopy}>
                  <div className={styles.profileLabelRow}>
                    <span className={styles.profileLabel}>{t.about.education.cardLabel}</span>
                    <span className={styles.profileYear}>
                      {personalData.education.year}
                    </span>
                  </div>
                  <h3 id="education-profile-title">
                    {t.about.education.degree}
                  </h3>
                  <p>{personalData.education.institution}</p>
                </div>
                <GraduationCap
                  className={styles.educationWatermark}
                  aria-hidden="true"
                />
              </div>
              <div className={styles.educationProfileFooter}>
                <span className={styles.profileMeta}>
                  <CalendarDays size={13} aria-hidden="true" />
                  {t.about.education.classOf(personalData.education.year)}
                </span>
                <span className={styles.completedStatus}>
                  <Check size={13} aria-hidden="true" />
                  {t.about.education.completedStatus}
                </span>
              </div>
            </motion.article>

            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.08 }}
              className={`${styles.profileCard} ${styles.awardProfileCard}`}
              aria-labelledby="award-profile-title"
            >
              <div className={styles.profileCardMain}>
                <span className={styles.profileIcon}>
                  <Medal size={20} aria-hidden="true" />
                </span>
                <div className={styles.profileCardCopy}>
                  <span className={styles.profileLabel}>{t.about.education.awardLabel}</span>
                  <h3 id="award-profile-title">{t.about.education.awardTitle}</h3>
                  <p>
                    {t.about.education.faculty}
                    <span className={styles.supportingDivider}> · </span>
                    {personalData.education.institution}
                  </p>
                  <span className={styles.profileMeta}>
                    {t.about.education.classOf(personalData.education.year)}
                  </span>
                </div>
                <div className={styles.awardScore}>
                  <span className={styles.scoreLabel}>{t.about.education.gpaLabel}</span>
                  <span className={styles.scoreValue}>
                    <strong>{gpa}</strong>
                    <span>/ {maximumGpa}</span>
                  </span>
                  <a
                    href="/certificates/penghargaan-lulusan-terbaik-2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.achievementCertificateButton}
                    aria-label={t.about.education.viewCertificateAria}
                  >
                    <FileCheck2 size={14} aria-hidden="true" />
                    {t.about.education.viewCertificate}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          </div>

          <div className={styles.interestTagsSection}>
            <div className={styles.interestTagsHeading}>
              <Layers3 size={16} aria-hidden="true" />
              <h3>{t.about.education.areasOfInterest}</h3>
            </div>
            <ul className={styles.interestTags}>
              {interestAreas.map(({ label, icon: InterestIcon }) => (
                <li key={label}>
                  <InterestIcon size={14} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type TechnicalStackCarouselProps = {
  activeIndex?: number;
  autoAdvancePaused?: boolean;
  onActiveIndexChange?: (index: number) => void;
  showSkillList?: boolean;
};

export function TechnicalStackCarousel({
  activeIndex: controlledActiveIndex,
  autoAdvancePaused = false,
  onActiveIndexChange,
  showSkillList = true,
}: TechnicalStackCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const [localActiveIndex, setLocalActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeIndex = controlledActiveIndex ?? localActiveIndex;

  const setActiveIndex = useCallback(
    (nextIndex: number) => {
      if (controlledActiveIndex === undefined) {
        setLocalActiveIndex(nextIndex);
      }
      onActiveIndexChange?.(nextIndex);
    },
    [controlledActiveIndex, onActiveIndexChange],
  );

  useEffect(() => {
    if (isPaused || autoAdvancePaused || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((activeIndex + 1) % technicalSkillGroups.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [
    activeIndex,
    autoAdvancePaused,
    isPaused,
    onActiveIndexChange,
    prefersReducedMotion,
    setActiveIndex,
  ]);

  const move = (direction: -1 | 1) => {
    setActiveIndex(
      (activeIndex + direction + technicalSkillGroups.length) %
        technicalSkillGroups.length,
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl space-y-10"
      >
        <div className="space-y-3">
          <span className="text-[10px] font-semibold tracking-[0.22em] text-[var(--theme-accent-foreground)] uppercase">
            {t.about.technicalStackCarousel.eyebrow}
          </span>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--theme-text)] sm:text-3xl">
            {t.about.technicalStackCarousel.heading}
          </h2>
        </div>

        <div
          className={styles.aboutStack}
          role="region"
          aria-label={t.about.technicalStackCarousel.carouselAria(
            technicalSkillGroups.length,
          )}
          aria-roledescription="carousel"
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
          <div className={styles.aboutStackStage}>
            {technicalSkillGroups.map((group, index) => {
              const Icon = group.icon;
              const position =
                (index - activeIndex + technicalSkillGroups.length) %
                technicalSkillGroups.length;
              const positionClass = [
                styles.aboutStackCardActive,
                styles.aboutStackCardRight,
                styles.aboutStackCardFarRight,
                styles.aboutStackCardFarLeft,
                styles.aboutStackCardLeft,
              ][position];
              const featured = index === activeIndex;

              return (
                <button
                  type="button"
                  key={group.title}
                  className={`${styles.aboutStackCard} ${positionClass}`}
                  aria-label={`${group.title}${
                    featured
                      ? t.about.technicalStackCarousel.activeCardSuffix
                      : t.about.technicalStackCarousel.inactiveCardSuffix
                  }`}
                  aria-pressed={featured}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.aboutStackCardHeading}>
                    <Icon aria-hidden="true" />
                    <span>{group.title}</span>
                  </span>
                  <span className={styles.aboutStackCardDivider} aria-hidden="true" />
                  <span className={styles.aboutStackCardSkills}>
                    {showSkillList ? (
                      group.skills.map((skill) => (
                        <span className={styles.aboutStackSkill} key={skill.title}>
                          {skill.title}
                        </span>
                      ))
                    ) : (
                      <span className={styles.aboutStackSkill}>
                        {t.about.technicalStackCarousel.skillsCount(
                          group.skills.length,
                        )}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.aboutControls}>
            <span className={styles.aboutCounter} aria-live="polite">
              {(activeIndex % technicalSkillGroups.length) + 1} /{" "}
              {technicalSkillGroups.length}
            </span>
            <div className={styles.aboutButtons}>
              <button
                type="button"
                aria-label={t.about.technicalStackCarousel.prevCategoryAria}
                onClick={() => move(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label={t.about.technicalStackCarousel.nextCategoryAria}
                onClick={() => move(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function TechnicalStack() {
  return (
    <section className="relative border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-20 sm:py-24">
      <TechnicalStackCarousel />
    </section>
  );
}
