"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { getProjectDetail } from "../data/projectDetails";

type ProjectFaqs = NonNullable<ReturnType<typeof getProjectDetail>>["faqs"];

export default function ProjectFaq({ faqs }: { faqs: ProjectFaqs }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl divide-y divide-[var(--theme-border)] overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `project-faq-${index}`;

        return (
          <div
            key={faq.question}
            className={`transition-colors duration-200 ${
              isOpen ? "bg-[var(--theme-accent-soft)]/35" : ""
            }`}
          >
            <h3>
              <button
                type="button"
                id={`${panelId}-button`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-14 w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--theme-accent-soft)]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--theme-accent)] sm:items-center sm:px-6 sm:py-5"
              >
                <span className="flex min-w-0 items-baseline gap-3.5 sm:gap-4">
                  <span className="shrink-0 text-xs font-medium tabular-nums tracking-[0.14em] text-[var(--theme-accent-foreground)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-[var(--theme-text)] sm:text-base">
                    {faq.question}
                  </span>
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 text-[var(--theme-accent-foreground)] transition-transform duration-300 sm:mt-0 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={`${panelId}-button`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl px-5 pb-5 pt-0.5 text-sm leading-7 text-[var(--theme-muted)] sm:pb-6 sm:pl-[3.6rem] sm:pr-10 sm:text-[0.9375rem] sm:leading-7">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
