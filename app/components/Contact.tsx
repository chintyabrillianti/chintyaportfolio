"use client";

import { personalData } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import { Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

export default function Contact() {
  const { t } = useLanguage();
  const contactCards = [
    {
      name: "Email",
      value: personalData.socials.email,
      icon: <Mail size={24} />,
      link: `mailto:${personalData.socials.email}`,
      actionText: t.contact.actions.sendEmail
    },
    {
      name: "LinkedIn",
      value: "chintyaayubrillianti",
      icon: <LinkedinIcon size={24} />,
      link: personalData.socials.linkedin,
      actionText: t.contact.actions.connect
    },
    {
      name: "GitHub",
      value: "chintyabrillianti",
      icon: <GithubIcon size={24} />,
      link: personalData.socials.github,
      actionText: t.contact.actions.follow
    },
    {
      name: "Instagram",
      value: "chintyabrilliant",
      icon: <InstagramIcon size={24} />,
      link: personalData.socials.instagram,
      actionText: t.contact.actions.follow
    }
  ];

  return (
    <section
      id="contact"
      className="relative min-h-[calc(100svh-5rem)] border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:items-start lg:gap-16 xl:gap-20">
        <div className="flex min-w-0 flex-col justify-between gap-8">
          <div className="space-y-5">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--theme-accent)] uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="max-w-2xl text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.045em] text-[var(--theme-text)] text-balance sm:text-5xl sm:leading-[1.06] lg:text-[3.125rem] lg:leading-[1.05] xl:text-[3.75rem]">
              <span className="block">{t.contact.headingLine1}</span>
              <span className="block font-normal text-[var(--theme-muted)]">
                {t.contact.headingLine2}
              </span>
            </h2>
            <p className="max-w-lg pt-1 text-base leading-[1.8] text-[var(--theme-muted)]">
              {t.contact.description}
            </p>
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]">
          {contactCards.map((card, idx) => (
            <a
              key={card.name}
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-20 items-center gap-4 border-b border-[var(--theme-border)] px-4 py-5 transition-colors last:border-b-0 hover:bg-[var(--theme-soft-surface)] sm:gap-6 sm:px-6 sm:py-6"
            >
              <span className="w-7 text-[10px] tabular-nums text-[var(--theme-muted)]">
                0{idx + 1}
              </span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center text-[var(--theme-accent)] transition-transform group-hover:-translate-y-0.5">
                {card.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-[var(--theme-text)]">
                  {card.name}
                </span>
                <span className="mt-1 block break-all text-xs text-[var(--theme-muted)]">
                  {card.value}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-[var(--theme-muted)] transition-colors group-hover:text-[var(--theme-text)]">
                <span className="hidden sm:inline">{card.actionText}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
