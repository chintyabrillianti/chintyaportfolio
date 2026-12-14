"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers3 } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { projectsData } from "../data/portfolioData";
import { useLanguage } from "../hooks/useLanguage";

const orbitProject = (index: number) => projectsData[index % projectsData.length];

type OrbitPreviewProps = {
  project: (typeof projectsData)[number];
  phase: number;
  radiusX: number;
  radiusY: number;
  radiusFactor: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  clock: MotionValue<number>;
};

function OrbitPreview({
  project,
  phase,
  radiusX,
  radiusY,
  radiusFactor,
  pointerX,
  pointerY,
  clock,
}: OrbitPreviewProps) {
  const angle = useTransform(clock, (time) => phase + time * 0.00012);
  const x = useTransform([angle, pointerX], (values) => {
    const [angleValue, pointerValue] = values as [number, number];
    return (
      Math.sin(angleValue) * radiusX * radiusFactor +
      pointerValue * radiusX * 0.035
    );
  });
  const y = useTransform([angle, pointerY, clock], (values) => {
    const [angleValue, pointerValue, time] = values as [number, number, number];
    return (
      Math.cos(angleValue) * radiusY * radiusFactor +
      Math.sin(angleValue * 1.7 + phase) * 13 +
      Math.sin(time * 0.00065 + phase) * 9 +
      pointerValue * radiusY * 0.035
    );
  });
  const depth = useTransform(angle, (value) => Math.cos(value));
  const z = useTransform(depth, (value) => value * 170);
  const scale = useTransform(depth, (value) => 0.59 + ((value + 1) / 2) * 0.18);
  const rotateX = useTransform([angle, pointerY], (values) => {
    const [angleValue, pointerValue] = values as [number, number];
    return Math.cos(angleValue) * 12 - pointerValue * 4;
  });
  const rotateY = useTransform([angle, pointerX], (values) => {
    const [angleValue, pointerValue] = values as [number, number];
    return -Math.sin(angleValue) * 20 + pointerValue * 6;
  });
  const rotateZ = useTransform(angle, (value) => Math.sin(value * 1.5) * 6);
  const opacity = useTransform(depth, (value) => 0.43 + ((value + 1) / 2) * 0.44);
  const filter = useTransform(
    depth,
    (value) => `blur(${((1 - value) / 2) * 1.15}px)`,
  );
  const zIndex = useTransform(depth, (value) => Math.round(5 + (value + 1) * 5));

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(35vw,15rem)] min-w-[8rem] overflow-hidden rounded-xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] p-1.5 shadow-[0_16px_38px_var(--theme-shadow)] sm:w-[min(29vw,17rem)] sm:rounded-2xl sm:p-2"
      style={{
        x,
        y,
        z,
        scale,
        rotateX,
        rotateY,
        rotateZ,
        opacity,
        filter,
        zIndex,
        transformStyle: "preserve-3d",
        transformPerspective: 1100,
      }}
    >
      <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-[var(--theme-soft-surface)] sm:rounded-xl">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 640px) 32vw, 270px"
          className="object-contain"
        />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [view, setView] = useState<"spiral" | "list">("spiral");
  const [stageWidth, setStageWidth] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const clock = useMotionValue(0);
  const activeProject = projectsData[activeIndex];
  const orbitCount = stageWidth > 960 ? 8 : stageWidth > 600 ? 6 : 4;
  const radiusX = stageWidth * (stageWidth > 960 ? 0.37 : stageWidth > 600 ? 0.35 : 0.32);
  const radiusY = stageWidth > 960 ? 150 : stageWidth > 600 ? 125 : 98;

  useEffect(() => {
    const updateStageWidth = () => setStageWidth(window.innerWidth);
    updateStageWidth();
    window.addEventListener("resize", updateStageWidth);
    return () => window.removeEventListener("resize", updateStageWidth);
  }, []);

  useAnimationFrame((time) => {
    if (!prefersReducedMotion) clock.set(time);
  });

  const moveProject = (direction: -1 | 1) => {
    setActiveIndex(
      (index) => (index + direction + projectsData.length) % projectsData.length,
    );
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[var(--theme-border)] bg-[var(--theme-background)] py-16 sm:py-20"
    >
      <span
        id="project"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px"
      />
      <div className="mx-auto max-w-7xl space-y-8 px-6 sm:px-8">
        <div className="space-y-2">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--theme-accent-foreground)] uppercase">
            {t.projects.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--theme-text)] sm:text-3xl">
            {t.projects.heading}
          </h2>
        </div>
      </div>

      <div className="relative left-1/2 mt-7 w-screen -translate-x-1/2">
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          className="relative h-[clamp(25rem,68svh,42rem)] overflow-hidden border-y border-[var(--theme-border)] bg-[var(--theme-background)]"
          style={{
            perspective: "1100px",
            backgroundImage:
              "linear-gradient(color-mix(in srgb, var(--theme-border) 28%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--theme-border) 28%, transparent) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            backgroundPosition: "center center",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--theme-accent-soft)_44%,transparent),transparent_68%)]" />

          <div className="absolute left-1/2 top-4 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)]/90 p-1 shadow-sm backdrop-blur">
            <button
              type="button"
              onClick={() => setView("spiral")}
              aria-pressed={view === "spiral"}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-[10px] font-semibold tracking-[0.12em] transition-colors ${
                view === "spiral"
                  ? "bg-[var(--theme-accent)] text-[var(--theme-on-accent)]"
                  : "text-[var(--theme-muted)] hover:text-[var(--theme-text)]"
              }`}
            >
              {t.projects.spiralLabel}
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-[10px] font-semibold tracking-[0.12em] transition-colors ${
                view === "list"
                  ? "bg-[var(--theme-accent)] text-[var(--theme-on-accent)]"
                  : "text-[var(--theme-muted)] hover:text-[var(--theme-text)]"
              }`}
            >
              <Layers3 size={13} aria-hidden="true" />
              {t.projects.listLabel}
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {view === "spiral" ? (
              <motion.div
                key="spiral"
                className="absolute inset-0"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {Array.from({ length: orbitCount }, (_, slot) => {
                  const projectIndex =
                    (activeIndex + slot + 1) % projectsData.length;
                  return (
                    <OrbitPreview
                      key={`${slot}-${projectIndex}`}
                      project={orbitProject(projectIndex)}
                      phase={(slot / orbitCount) * Math.PI * 2}
                      radiusX={radiusX}
                      radiusY={radiusY}
                      radiusFactor={0.7 + (slot / orbitCount) * 0.3}
                      pointerX={pointerX}
                      pointerY={pointerY}
                      clock={clock}
                    />
                  );
                })}

                <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-[min(72vw,30rem)] -translate-x-1/2 -translate-y-1/2 sm:w-[min(48vw,34rem)]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.figure
                      key={activeProject.id}
                      className="relative aspect-[2/1] overflow-hidden rounded-xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] p-1.5 shadow-[0_24px_70px_var(--theme-shadow)] sm:rounded-2xl sm:p-2"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.94, rotateX: 5 }
                      }
                      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, scale: 1.04, rotateX: -4 }
                      }
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        transformPerspective: 1100,
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-lg bg-[var(--theme-soft-surface)] transition-transform duration-700 ease-out hover:scale-[1.025] sm:rounded-xl">
                        <Image
                          src={activeProject.image}
                          alt={t.projects.previewAlt(
                            activeProject.id.toUpperCase(),
                          )}
                          fill
                          priority
                          sizes="(max-width: 640px) 72vw, 550px"
                          className="object-contain"
                        />
                      </div>
                    </motion.figure>
                  </AnimatePresence>
                  <motion.span
                    key={`name-${activeProject.id}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.08 }}
                    className="absolute -bottom-9 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-[0.24em] text-[var(--theme-text)] drop-shadow"
                  >
                    {activeProject.id.toUpperCase()}
                  </motion.span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto px-6 pb-5 pt-20 sm:px-10"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid w-full max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
                  {projectsData.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`group overflow-hidden rounded-2xl border bg-[var(--theme-surface)] p-2 text-left shadow-[0_14px_38px_var(--theme-shadow)] transition duration-300 hover:-translate-y-1 ${
                        activeIndex === index
                          ? "border-[var(--theme-accent)]"
                          : "border-[var(--theme-border)] hover:border-[var(--theme-accent)]"
                      }`}
                    >
                      <span className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-[var(--theme-soft-surface)]">
                        <Image
                          src={project.image}
                          alt={t.projects.previewAlt(project.id.toUpperCase())}
                          fill
                          sizes="(max-width: 768px) 90vw, 45vw"
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                      </span>
                      <span className="flex items-center justify-between gap-3 px-2 py-3">
                        <span className="text-xs font-semibold tracking-[0.18em] text-[var(--theme-text)]">
                          {project.id.toUpperCase()}
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-[var(--theme-accent-foreground)]"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center justify-center gap-4 px-6 sm:flex-row sm:gap-6 sm:px-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => moveProject(-1)}
            aria-label={t.projects.prevAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] text-[var(--theme-text)] transition hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => moveProject(1)}
            aria-label={t.projects.nextAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] text-[var(--theme-text)] transition hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>

        <Link
          href={`/projects/${activeProject.id}`}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--theme-accent)] bg-[var(--theme-accent)] px-5 text-xs font-semibold tracking-[0.12em] text-[var(--theme-on-accent)] shadow-[0_8px_24px_var(--theme-shadow)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--theme-pink)] hover:bg-[var(--theme-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
        >
          {activeProject.id.toUpperCase()}
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">{t.projects.openDetailSr}</span>
        </Link>
      </div>
    </section>
  );
}
