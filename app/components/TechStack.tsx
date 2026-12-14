"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChartColumn,
  CloudUpload,
  Network,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { technicalSkillGroups } from "../data/technicalSkills";
import { useLanguage } from "../hooks/useLanguage";
import styles from "./TechStack.module.css";

const technologyLogos: Record<string, string> = {
  HTML5: "html5/E34F26",
  CSS3: "css/1572B6",
  JavaScript: "javascript/F7DF1E",
  TypeScript: "typescript/3178C6",
  "React.js": "react/61DAFB",
  "Next.js": "nextdotjs/000000",
  "Tailwind CSS": "tailwindcss/06B6D4",
  Bootstrap: "bootstrap/7952B3",
  PHP: "php/777BB4",
  Laravel: "laravel/FF2D20",
  Python: "python/3776AB",
  FastAPI: "fastapi/009688",
  MySQL: "mysql/4479A1",
  PostgreSQL: "postgresql/4169E1",
  "Groq API": "groq/F55036",
  Pandas: "pandas/150458",
  Git: "git/F05032",
  GitHub: "github/30283D",
  Vercel: "vercel/30283D",
  Netlify: "netlify/00C7B7",
  "Node.js": "nodedotjs/5FA04E",
  npm: "npm/CB3837",
  "Visual Studio Code":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  Postman: "postman/FF6C37",
  Figma: "figma/F24E1E",
  "Microsoft Excel":
    "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/microsoftexcel.svg",
};

const fallbackIconsByTitle: Partial<Record<string, LucideIcon>> = {
  "REST API": Network,
  EthioDeploy: CloudUpload,
  "IBM SPSS": ChartColumn,
  Laragon: Server,
  SQLAlchemy: Server,
};

const marqueeTechnologies = Array.from(
  new Map(
    technicalSkillGroups.flatMap((group) =>
      group.skills.map((skill) => {
        const title = skill.title;
        return [
          title,
          {
            title,
            logo: technologyLogos[title],
            fallbackIcon: fallbackIconsByTitle[title] ?? group.icon,
          },
        ] as const;
      }),
    ),
  ).values(),
);

type TechnologyIconProps = {
  logo?: string;
  fallbackIcon: LucideIcon;
};

function TechnologyIcon({ logo, fallbackIcon: Icon }: TechnologyIconProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!logo || imageFailed) {
    return (
      <Icon
        aria-hidden="true"
        className={styles.logo}
        strokeWidth={1.8}
      />
    );
  }

  return (
    <Image
      src={
        logo.startsWith("http")
          ? logo
          : `https://cdn.simpleicons.org/${logo}`
      }
      alt=""
      width={26}
      height={26}
      className={styles.logo}
      onError={() => setImageFailed(true)}
      loading="lazy"
      unoptimized
    />
  );
}

export default function TechStack() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsModalOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isModalOpen]);

  const renderMarqueeList = (hidden: boolean) => (
    <ul className={styles.marqueeGroup} aria-hidden={hidden || undefined}>
      {marqueeTechnologies.map(({ title, logo, fallbackIcon }) => (
        <li className={styles.marqueeItem} key={title}>
          <span className={styles.logoFrame}>
            <TechnologyIcon logo={logo} fallbackIcon={fallbackIcon} />
          </span>
          <span>{title}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="tech-stack"
      className={styles.section}
      aria-labelledby="tech-stack-heading"
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <div className={styles.headingCopy}>
            <span className={styles.eyebrow}>{t.techStack.eyebrow}</span>
            <h2 id="tech-stack-heading">
              {t.techStack.headingPrefix}{" "}
              <span className={styles.headingAccent}>
                {t.techStack.headingAccent}
              </span>
            </h2>
          </div>
          <p className={styles.headingDescription}>{t.techStack.description}</p>
        </div>

        <div
          className={styles.marquee}
          role="region"
          aria-label={t.techStack.marqueeAriaLabel(marqueeTechnologies.length)}
          tabIndex={0}
        >
          <div className={styles.marqueeTrack}>
            {renderMarqueeList(false)}
            {renderMarqueeList(true)}
          </div>
        </div>

        <div className={styles.moreActions}>
          <button
            ref={triggerRef}
            type="button"
            className={styles.moreButton}
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
            onClick={() => setIsModalOpen(true)}
          >
            {t.techStack.moreButton}
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div
          className={styles.modalBackdrop}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div
            ref={modalRef}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tech-stack-modal-title"
            aria-describedby="tech-stack-modal-description"
            tabIndex={-1}
          >
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.eyebrow}>{t.techStack.modal.eyebrow}</p>
                <h2 id="tech-stack-modal-title">{t.techStack.modal.title}</h2>
                <p id="tech-stack-modal-description">
                  {t.techStack.modal.description(marqueeTechnologies.length)}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.modalClose}
                aria-label={t.techStack.modal.closeAria}
                onClick={() => setIsModalOpen(false)}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div
              className={styles.modalContent}
              role="region"
              aria-label={t.techStack.modal.regionAria}
              tabIndex={0}
            >
              {technicalSkillGroups.map((group) => {
                const GroupIcon = group.icon;

                return (
                  <section
                    className={styles.modalCategory}
                    key={group.title}
                    aria-labelledby={`category-${group.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")}`}
                  >
                    <h3
                      id={`category-${group.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}`}
                    >
                      <GroupIcon aria-hidden="true" size={18} />
                      {group.title}
                    </h3>
                    <ul>
                      {group.skills.map((skill) => {
                        return (
                          <li className={styles.modalItem} key={skill.title}>
                            <span className={styles.logoFrame}>
                              <TechnologyIcon
                                logo={technologyLogos[skill.title]}
                                fallbackIcon={group.icon}
                              />
                            </span>
                            <span className={styles.modalSkillCopy}>
                              <span>{skill.title}</span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
