import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BackButton from "@/components/common/BackButton";
import { projects } from "@/config/Projects";
import { siteConfig } from "@/config/Meta";
import CaseStudyView from "@/components/Projects/CaseStudyView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug && p.caseStudy);
}

export async function generateStaticParams() {
  return projects.filter((p) => p.slug && p.caseStudy).map((p) => ({ slug: p.slug! }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.name} — case study — ${siteConfig.name}`;
  const description = project.caseStudy?.tagline ?? project.description;

  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || !project.caseStudy) notFound();

  return (
    <div className="mx-auto w-full max-w-[900px] px-5 py-12 sm:px-8">
      <BackButton href="/projects" />
      <CaseStudyView project={project} />
    </div>
  );
}
