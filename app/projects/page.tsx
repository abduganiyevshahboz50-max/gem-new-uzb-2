import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { ProjectsExplorer } from '@/components/projects-explorer';
import { getProjects, getCategories } from '@/lib/data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse all projects in Yangi O\'zbekiston — residential buildings, luxury villas, hotels, business centers, parks, mosques, stadiums and more.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([getProjects({ limit: 100 }), getCategories()]);

  return (
    <>
      <PageHero
        badge="Projects"
        title="Explore Every Project"
        subtitle="From residential towers to grand mosques, discover the full vision of Yangi O'zbekiston"
        backgroundImage="https://images.pexels.com/photos/936721/pexels-photo-936721.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <section className="section-padding">
        <div className="container-lux">
          <ProjectsExplorer projects={projects} categories={categories} />
        </div>
      </section>
    </>
  );
}
