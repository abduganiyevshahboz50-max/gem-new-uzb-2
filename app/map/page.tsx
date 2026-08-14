import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { LiveMap } from "@/components/live-map";
import { getProjects, getCategories } from "@/lib/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Live Map",
  description:
    "Explore every project in Yangi O'zbekiston on the interactive live map with filters by category and status.",
  alternates: { canonical: "/map" },
};

export default async function MapPage() {
  const [projects, categories] = await Promise.all([getProjects({ limit: 100 }), getCategories()]);

  return (
    <>
      <PageHero
        badge="Live Map"
        title="Interactive Project Map"
        subtitle="Explore every project location across the new district"
        backgroundImage="https://images.pexels.com/photos/15685014/pexels-photo-15685014.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <LiveMap projects={projects} categories={categories} />
    </>
  );
}
