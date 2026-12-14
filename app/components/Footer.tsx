"use client";

import { personalData } from "../data/portfolioData";
import { useLanguage } from "../hooks/useLanguage";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[var(--theme-text)]">{personalData.name}</p>
          <p className="text-[10px] tracking-[0.16em] text-[var(--theme-muted)] uppercase">
            {personalData.title}
          </p>
        </div>

        <div className="text-xs text-[var(--theme-muted)]">
          <p>
            &copy; {currentYear} {personalData.name}. {t.footer.rightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
