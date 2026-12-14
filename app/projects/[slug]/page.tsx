import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailView from "../../components/ProjectDetailView";
import { getProjectDetail, projectSlugs } from "../../data/projectDetails";
import { projectsData } from "../../data/portfolioData";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectDetail(slug);

  if (!project) {
    return { title: "Project tidak ditemukan | Chintya" };
  }

  return {
    title: `${project.shortTitle} | Chintya Ayu Brillianti`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectDetail(slug);

  if (!project) notFound();

  const availablePreviewSlides = project.previewGallery
    ? project.previewGallery.filter((slide) =>
        existsSync(
          path.join(process.cwd(), "public", slide.src.replace(/^\/+/, "")),
        ),
      )
    : [];

  const currentIndex = projectsData.findIndex((item) => item.id === project.id);
  const previousProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <ProjectDetailView
      project={project}
      availablePreviewSlides={availablePreviewSlides}
      previousProjectId={previousProject.id}
      nextProjectId={nextProject.id}
    />
  );
}
