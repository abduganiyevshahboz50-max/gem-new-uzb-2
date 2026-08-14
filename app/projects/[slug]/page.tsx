import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectDetail } from "@/components/project-detail";
import {
  getProjectBySlug,
  getProjectImages,
  getProjectVideos,
  getProjectDocuments,
  getProjectTimeline,
  incrementProjectViews,
} from "@/lib/data";
import { localizedField } from "@/lib/i18n";

export const revalidate = 3600;

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };
  const title = localizedField(project as unknown as Record<string, unknown>, "title", "en");
  const description = localizedField(
    project as unknown as Record<string, unknown>,
    "description",
    "en",
  );
  return {
    title,
    description: description || title,
    openGraph: {
      title,
      description: description || title,
      images: project.cover_image ? [{ url: project.cover_image }] : [],
    },
    alternates: { canonical: `/projects/${params.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  const [images, videos, documents, timeline] = await Promise.all([
    getProjectImages(project.id),
    getProjectVideos(project.id),
    getProjectDocuments(project.id),
    getProjectTimeline(project.id),
  ]);

  incrementProjectViews(params.slug);

  const title = localizedField(project as unknown as Record<string, unknown>, "title", "en");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: title,
    description: localizedField(project as unknown as Record<string, unknown>, "description", "en"),
    image: project.cover_image,
    address: project.address,
    geo:
      project.latitude && project.longitude
        ? {
            "@type": "GeoCoordinates",
            latitude: project.latitude,
            longitude: project.longitude,
          }
        : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-lux pt-6 no-print">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>
      <ProjectDetail
        project={project}
        images={images}
        videos={videos}
        documents={documents}
        timeline={timeline}
      />
    </>
  );
}
