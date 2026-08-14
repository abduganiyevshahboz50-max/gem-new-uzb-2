'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ProjectCard } from '@/components/project-card';
import { SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/components/language-provider';
import type { Project } from '@/lib/types';

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();
  if (!projects.length) return null;

  return (
    <section className="section-padding">
      <div className="container-lux">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            title={t('section.featured')}
            subtitle={t('section.featuredSub')}
            centered={false}
            className="max-w-xl"
          />
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            {t('common.viewAll')}
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
