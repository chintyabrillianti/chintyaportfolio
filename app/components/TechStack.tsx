"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Accessibility,
  ChartColumn,
  CloudUpload,
  MonitorSmartphone,
  Network,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { technicalSkillGroups } from "./About";
import styles from "./TechStack.module.css";

type Technology = {
  title: string;
  logo: string;
  colorFilter?: string;
  isApi?: boolean;
};

const technologies: Technology[] = [
  { title: "HTML5", logo: "html5/E34F26" },
  { title: "CSS3", logo: "css/1572B6" },
  { title: "JavaScript", logo: "javascript/F7DF1E" },
  { title: "TypeScript", logo: "typescript/3178C6" },
  { title: "React", logo: "react/61DAFB" },
  { title: "Next.js", logo: "nextdotjs/000000" },
  { title: "Tailwind CSS", logo: "tailwindcss/06B6D4" },
  { title: "Bootstrap 5", logo: "bootstrap/7952B3" },
  { title: "PHP", logo: "php/777BB4" },
  { title: "Laravel", logo: "laravel/FF2D20" },
  { title: "MySQL", logo: "mysql/4479A1" },
  { title: "PostgreSQL", logo: "postgresql/4169E1" },
  { title: "Git", logo: "git/F05032" },
  { title: "GitHub", logo: "github/30283D" },
  { title: "Vercel", logo: "vercel/30283D" },
  { title: "Netlify", logo: "netlify/00C7B7" },
  { title: "Node.js", logo: "nodedotjs/5FA04E" },
  { title: "npm", logo: "npm/CB3837" },
  { title: "Vite", logo: "vite/646CFF" },
  {
    title: "Visual Studio Code",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  },
  { title: "Postman", logo: "postman/FF6C37" },
  { title: "Figma", logo: "figma/F24E1E" },
  {
    title: "Microsoft Excel",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/microsoftexcel.svg",
  },
  { title: "REST API", logo: "", isApi: true },
];

const technologyByTitle = new Map(
  technologies.map((technology) => [technology.title, technology]),
);

const fallbackIconsByTitle: Partial<Record<string, LucideIcon>> = {
  "API Integration": Network,
  EthioDeploy: CloudUpload,
  "IBM SPSS": ChartColumn,
  Laragon: Server,
  "Reduced Motion Support": Accessibility,
  "Responsive Web Design": MonitorSmartphone,
};

function getMarqueeLabel(skill: string) {
  if (skill === "React.js") return "React";
  if (skill === "Bootstrap") return "Bootstrap 5";
  return skill;
}

const marqueeTechnologies = Array.from(
  new Map(
    technicalSkillGroups.flatMap((group) =>
      group.skills.map((skill) => {
        const title = getMarqueeLabel(skill);
        return [
          title,
          {
            title,
            logo: technologyByTitle.get(title),
            fallbackIcon: fallbackIconsByTitle[title] ?? group.icon,
          },
        ] as const;
      }),
    ),
  ).values(),
);

type TechnologyIconProps = {
  logo?: Technology;
  fallbackIcon: LucideIcon;
};

function TechnologyIcon({ logo, fallbackIcon: Icon }: TechnologyIconProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!logo?.logo || imageFailed) {
    const FallbackIcon = logo?.isApi ? Network : Icon;
    return (
      <FallbackIcon
        aria-hidden="true"
        className={styles.logo}
        strokeWidth={1.8}
      />
    );
  }

  return (
    <Image
      src={
        logo.logo.startsWith("http")
          ? logo.logo
          : `https://cdn.simpleicons.org/${logo.logo}`
      }
      alt=""
      width={26}
      height={26}
      className={styles.logo}
      style={logo.colorFilter ? { filter: logo.colorFilter } : undefined}
      onError={() => setImageFailed(true)}
      loading="lazy"
      unoptimized
    />
  );
}

export default function TechStack() {
  const [isModalOpen, setIsModalOpen] = useState(false);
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
            <span className={styles.eyebrow}>WHAT I WORK WITH</span>
            <h2 id="tech-stack-heading">
              Tech <span className={styles.headingAccent}>Stack</span>
            </h2>
          </div>
          <p className={styles.headingDescription}>
            Teknologi yang biasa saya pakai.
          </p>
        </div>

        <div
          className={styles.marquee}
          role="region"
          aria-label={`Technology stack, ${marqueeTechnologies.length} technologies`}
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
            Selengkapnya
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
                <p className={styles.eyebrow}>TECHNOLOGY &amp; TOOLS</p>
                <h2 id="tech-stack-modal-title">Keahlian Teknis &amp; Tools</h2>
                <p id="tech-stack-modal-description">
                  {technicalSkillGroups.reduce(
                    (total, group) => total + group.skills.length,
                    0,
                  )}{" "}
                  teknologi dan praktik yang digunakan.
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.modalClose}
                aria-label="Tutup daftar keahlian"
                onClick={() => setIsModalOpen(false)}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div
              className={styles.modalContent}
              role="region"
              aria-label="Daftar teknologi dan tools"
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
                        const title = getMarqueeLabel(skill);
                        const logo = technologyByTitle.get(title);

                        return (
                          <li className={styles.modalItem} key={skill}>
                            <span className={styles.logoFrame}>
                              <TechnologyIcon
                                logo={logo}
                                fallbackIcon={group.icon}
                              />
                            </span>
                            <span>{skill}</span>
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
