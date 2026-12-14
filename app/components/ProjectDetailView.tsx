"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import ProjectFaq from "./ProjectFaq";
import CydicsFaq from "./CydicsFaq";
import BeneFaq from "./BeneFaq";
import PicaiFaq from "./PicaiFaq";
import ProjectPreviewGallery from "./ProjectPreviewGallery";
import { GithubIcon } from "./Icons";
import type { getProjectDetail, ProjectPreviewSlide } from "../data/projectDetails";
import { useLanguage } from "../hooks/useLanguage";

type ProjectDetail = NonNullable<ReturnType<typeof getProjectDetail>>;

type ProjectDetailViewProps = {
  project: ProjectDetail;
  availablePreviewSlides: ProjectPreviewSlide[];
  previousProjectId: string;
  nextProjectId: string;
};

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-7 space-y-2">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--theme-accent-foreground)] uppercase">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--theme-text)] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default function ProjectDetailView({
  project,
  availablePreviewSlides,
  previousProjectId,
  nextProjectId,
}: ProjectDetailViewProps) {
  const { t } = useLanguage();
  const isCydics = project.id === "cydics";
  const isBene = project.id === "bene";
  const isPicai = project.id === "picai";
  const showProjectLinks =
    !isPicai && Boolean(project.liveDemo || project.github);
  const showOverview = project.showOverviewSection !== false;
  const showFeatures = project.showFeaturesSection !== false;
  const showContributions = project.showContributionSection !== false;
  const showFaq = project.showFaqSection !== false;

  const localizedProject =
    project.id === "cydics" ||
    project.id === "bene" ||
    project.id === "picai" ||
    project.id === "leekuanyewai"
      ? t.projectDetail.projects[project.id]
      : null;

  const category = localizedProject?.category ?? project.category;
  const overview = localizedProject?.overview ?? project.overview;
  const disclaimer = localizedProject?.disclaimer ?? project.disclaimer;
  const description = localizedProject?.description ?? project.description;
  const goal = localizedProject?.goal ?? project.goal;
  const challenge = localizedProject?.challenge ?? project.challenge;
  const solution = localizedProject?.solution ?? project.solution;
  const features = localizedProject?.features ?? project.features;
  const contributions = localizedProject?.contributions ?? project.contributions;
  const faqs = localizedProject?.faqs ?? project.faqs;

  const localizedSlides = availablePreviewSlides.map((slide) => {
    const match = localizedProject?.previewGallery?.find(
      (item) => item.src === slide.src,
    );
    return match ?? slide;
  });

  const sectionLinks: [string, string][] = [
    ...(showOverview
      ? ([[t.projectDetail.navItems.overview, "#overview"]] as [
          string,
          string,
        ][])
      : []),
    [t.projectDetail.navItems.preview, "#preview"],
    ...(showFeatures
      ? ([[t.projectDetail.navItems.features, "#features"]] as [
          string,
          string,
        ][])
      : []),
    [t.projectDetail.navItems.technology, "#technology"],
    ...(showContributions
      ? ([[t.projectDetail.navItems.contribution, "#contribution"]] as [
          string,
          string,
        ][])
      : []),
    ...(showFaq
      ? ([[t.projectDetail.navItems.faq, "#faq"]] as [string, string][])
      : []),
  ];

  return (
    <article className="relative overflow-hidden pb-20 pt-28 sm:pt-36">
      <div
        className="pointer-events-none absolute inset-x-0 top-16 -z-0 h-[34rem] bg-[radial-gradient(ellipse_at_50%_0%,var(--theme-accent-soft),transparent_68%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/#projects"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 text-xs font-medium text-[var(--theme-text)] transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {t.projectDetail.backToProjects}
        </Link>

        <header className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[var(--theme-accent-foreground)] uppercase">
              {category}
            </p>
            <h1 className="text-5xl font-semibold tracking-[-0.065em] text-[var(--theme-text)] sm:text-7xl">
              {project.shortTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--theme-muted)] sm:text-lg sm:leading-8">
              {overview}
            </p>
            {disclaimer && (
              <p className="mt-4 max-w-2xl rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-2.5 text-xs leading-relaxed text-[var(--theme-muted)]">
                {disclaimer}
              </p>
            )}
          </div>

          {showProjectLinks && (
            <div className="flex flex-wrap gap-3">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--theme-accent)] px-5 text-sm font-semibold text-[var(--theme-on-accent)] shadow-[0_8px_24px_var(--theme-shadow)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[var(--theme-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  {t.projectDetail.liveDemo}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] px-5 text-sm font-medium text-[var(--theme-text)] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
                >
                  <GithubIcon size={15} aria-hidden="true" />
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>

        <nav
          aria-label={t.projectDetail.navLabel}
          className="mb-14 flex gap-2 overflow-x-auto border-y border-[var(--theme-border)] py-3"
        >
          {sectionLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 rounded-full px-3 py-2 text-xs font-medium text-[var(--theme-muted)] transition-colors hover:bg-[var(--theme-accent-soft)] hover:text-[var(--theme-text)]"
            >
              {label}
            </a>
          ))}
        </nav>

        {showOverview && (
          <section
            id="overview"
            className="scroll-mt-28 border-b border-[var(--theme-border)] pb-14"
          >
            <SectionHeading
              eyebrow={t.projectDetail.overviewEyebrow}
              title={t.projectDetail.overviewTitle(project.shortTitle)}
            />
            <p className="max-w-4xl text-sm leading-7 text-[var(--theme-muted)] sm:text-base sm:leading-8">
              {description}
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { title: t.projectDetail.goalTitle, text: goal },
                { title: t.projectDetail.challengeTitle, text: challenge },
                { title: t.projectDetail.solutionTitle, text: solution },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 sm:p-6"
                >
                  <h3 className="text-sm font-semibold text-[var(--theme-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--theme-muted)]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section
          id="preview"
          className={`scroll-mt-28 border-b border-[var(--theme-border)] ${
            showOverview ? "py-14" : "pb-14"
          }`}
        >
          <SectionHeading
            eyebrow={t.projectDetail.previewEyebrow}
            title={t.projectDetail.previewTitle}
          />
          {localizedSlides.length > 0 ? (
            <ProjectPreviewGallery
              slides={localizedSlides}
              projectTitle={project.shortTitle}
            />
          ) : (
            <figure className="overflow-hidden rounded-3xl border border-[var(--theme-border)] bg-[#0b0b10] p-2 shadow-[0_24px_70px_var(--theme-shadow)] sm:p-3">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#0b0b10]">
                <Image
                  src={project.image}
                  alt={t.projectDetail.previewAlt(project.shortTitle)}
                  fill
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="object-contain"
                />
              </div>
              <figcaption className="px-3 py-3 text-xs text-[var(--theme-muted)] sm:px-4">
                {t.projectDetail.previewCaption(project.shortTitle)}
              </figcaption>
            </figure>
          )}
        </section>

        {showFeatures && (
          <section
            id="features"
            className="scroll-mt-28 border-b border-[var(--theme-border)] py-14"
          >
            <SectionHeading
              eyebrow={t.projectDetail.featuresEyebrow}
              title={t.projectDetail.featuresTitle}
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--theme-accent)] sm:p-6"
                >
                  <p className="text-xs font-medium tabular-nums tracking-[0.16em] text-[var(--theme-accent-foreground)]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-base font-semibold text-[var(--theme-text)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--theme-muted)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section
          id="technology"
          className={`scroll-mt-28 ${
            showContributions || showFaq
              ? "border-b border-[var(--theme-border)] "
              : ""
          }py-14`}
        >
          <SectionHeading
            eyebrow={t.projectDetail.techEyebrow}
            title={t.projectDetail.techTitle}
          />
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-accent-soft)] px-4 py-2 text-sm font-medium text-[var(--theme-text)]"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>

        {showContributions && (
          <section
            id="contribution"
            className="scroll-mt-28 border-b border-[var(--theme-border)] py-14"
          >
            <SectionHeading
              eyebrow={t.projectDetail.contributionEyebrow}
              title={t.projectDetail.contributionTitle}
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {contributions.map((contribution) => (
                <li
                  key={contribution}
                  className="flex gap-3 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 text-sm leading-6 text-[var(--theme-muted)]"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--theme-accent)]"
                    aria-hidden="true"
                  />
                  {contribution}
                </li>
              ))}
            </ul>
          </section>
        )}

        {showFaq && (
          <section id="faq" className="scroll-mt-28 py-14">
            <SectionHeading
              eyebrow={t.projectDetail.faqEyebrow}
              title={t.projectDetail.faqTitle}
            />
            {isCydics ? (
              <CydicsFaq faqs={faqs} />
            ) : isBene ? (
              <BeneFaq faqs={faqs} />
            ) : isPicai ? (
              <PicaiFaq faqs={faqs} />
            ) : (
              <ProjectFaq faqs={faqs} />
            )}
          </section>
        )}

        <nav
          aria-label={t.projectDetail.otherProjectsNavLabel}
          className="grid gap-3 border-t border-[var(--theme-border)] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${previousProjectId}`}
            className="group flex min-h-20 items-center gap-4 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)]"
          >
            <ArrowLeft
              size={18}
              aria-hidden="true"
              className="text-[var(--theme-accent-foreground)] transition-transform group-hover:-translate-x-1"
            />
            <span>
              <span className="block text-[10px] font-medium tracking-wide text-[var(--theme-muted)] uppercase">
                {t.projectDetail.previousProject}
              </span>
              <span className="mt-1 block text-sm font-semibold text-[var(--theme-text)]">
                {previousProjectId.toUpperCase()}
              </span>
            </span>
          </Link>
          <Link
            href={`/projects/${nextProjectId}`}
            className="group flex min-h-20 items-center justify-end gap-4 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 text-right transition-colors hover:border-[var(--theme-accent)] hover:bg-[var(--theme-accent-soft)]"
          >
            <span>
              <span className="block text-[10px] font-medium tracking-wide text-[var(--theme-muted)] uppercase">
                {t.projectDetail.nextProject}
              </span>
              <span className="mt-1 block text-sm font-semibold text-[var(--theme-text)]">
                {nextProjectId.toUpperCase()}
              </span>
            </span>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="text-[var(--theme-accent-foreground)] transition-transform group-hover:translate-x-1"
            />
          </Link>
        </nav>
      </div>
    </article>
  );
}
