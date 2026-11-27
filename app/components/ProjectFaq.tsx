"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { getProjectDetail } from "../data/projectDetails";

type ProjectFaqs = NonNullable<ReturnType<typeof getProjectDetail>>["faqs"];

export default function ProjectFaq({ faqs }: { faqs: ProjectFaqs }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--theme-border)] overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `project-faq-${index}`;

        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                id={`${panelId}-button`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-16 w-full items-center justify-between gap-5 px-5 py-4 text-left text-sm font-medium text-[var(--theme-text)] transition-colors hover:bg-[var(--theme-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--theme-accent)] sm:px-6 sm:text-base"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`shrink-0 text-[var(--theme-accent-foreground)] transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={`${panelId}-button`}
              hidden={!isOpen}
              className="px-5 pb-5 text-sm leading-7 text-[var(--theme-muted)] sm:px-6"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
