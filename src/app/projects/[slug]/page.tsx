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

  const path = `/projects/${slug}`;
  const image = [{ url: project.image, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}${path}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.title,
      images: image,
    },
    twitter: { card: "summary_large_image", title, description, images: [project.image] },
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
