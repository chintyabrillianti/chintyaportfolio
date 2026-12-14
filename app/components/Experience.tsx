"use client";

import { useRef } from "react";
import { experiencesData } from "../data/portfolioData";
import { Calendar } from "lucide-react";
import { useHasHydrated } from "../hooks/useHasHydrated";
import { useLanguage } from "../hooks/useLanguage";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const hasHydrated = useHasHydrated();
  const { t } = useLanguage();
  const useStaticMotion = hasHydrated && prefersReducedMotion === true;
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 45%"],
  });
  const timelineProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-20 sm:py-24"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="space-y-12">
          <div className="space-y-3">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--theme-accent-foreground)] uppercase">
              {t.experience.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--theme-text)] sm:text-4xl">
              {t.experience.heading}
            </h2>
          </div>

          <div
            ref={timelineRef}
            className="relative ml-2 space-y-6 pl-8 sm:ml-4 sm:space-y-8 sm:pl-10"
          >
            <div
              className="pointer-events-none absolute bottom-3 left-[5px] top-3 w-0.5 overflow-hidden rounded-full bg-[var(--theme-border-strong)]"
              aria-hidden="true"
            >
              {!useStaticMotion && (
                <motion.div
                  className="h-full origin-top rounded-full bg-[var(--theme-accent)]"
                  style={{ scaleY: timelineProgress }}
                />
              )}
            </div>
            {experiencesData.map((exp, idx) => {
              const localizedExp = t.experience.items[idx];
              return (
              <motion.article
                key={`${exp.company}-${exp.period}`}
                initial={useStaticMotion ? false : { opacity: 0, y: 16 }}
                whileInView={useStaticMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: useStaticMotion ? 0 : idx * 0.1 }}
                whileHover={useStaticMotion ? undefined : { y: -3 }}
                className="relative grid gap-4 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 shadow-[0_12px_34px_var(--theme-shadow)] transition-colors hover:border-[var(--theme-accent)] sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8 sm:p-6"
              >
                <span
                  className="absolute -left-8 top-6 h-3 w-3 rounded-full border-[3px] border-[var(--theme-accent)] bg-[var(--theme-background)] shadow-[0_0_0_4px_var(--theme-accent-soft)] sm:-left-10"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs tracking-wide text-[var(--theme-muted)]">
                    <Calendar size={14} className="text-[var(--theme-accent-foreground)]" aria-hidden="true" />
                    {localizedExp?.period ?? exp.period}
                  </div>
                  <h3 className="pt-1 text-lg font-semibold leading-snug text-[var(--theme-text)] sm:text-xl">
                    {exp.position}
                  </h3>
                  <p className="text-sm font-medium text-[var(--theme-accent-foreground)]">{exp.company}</p>
                </div>
                <p className="text-sm leading-[1.85] text-[var(--theme-muted)] sm:border-l sm:border-[var(--theme-border)] sm:pl-6">
                  {localizedExp?.description ?? exp.description}
                </p>
              </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
