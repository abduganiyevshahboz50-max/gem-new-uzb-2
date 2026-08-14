"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Maximize, Building, Heart, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-provider";
import { localizedField, statusLabel } from "@/lib/i18n";
import type { Project, Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  planned: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  under_construction: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const { locale, t } = useLanguage();
  const title = localizedField(
    project as unknown as Record<string, unknown>,
    "title",
    locale,
  );
  const description = localizedField(
    project as unknown as Record<string, unknown>,
    "description",
    locale,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="card-lux overflow-hidden h-full flex flex-col">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={project.cover_image || "/placeholder.svg"}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge className={cn("border", statusColors[project.status])}>
                {statusLabel(locale, project.status)}
              </Badge>
              {project.featured && (
                <Badge className="bg-gold/20 text-gold border-gold/30 border">
                  {t("section.featured")}
                </Badge>
              )}
            </div>
            <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full glass px-2.5 py-1 text-xs text-white">
              <Eye className="h-3 w-3" />
              {project.views}
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-lg font-semibold leading-tight mb-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
              {description}
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
              {project.district && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {project.district}
                </span>
              )}
              {project.area && (
                <span className="flex items-center gap-1">
                  <Maximize className="h-3.5 w-3.5 text-primary" />
                  {project.area.toLocaleString()} {t("common.sqm")}
                </span>
              )}
              {project.floors && (
                <span className="flex items-center gap-1">
                  <Building className="h-3.5 w-3.5 text-primary" />
                  {project.floors} {t("project.floors")}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {t("project.progress")}
                </span>
                <span className="font-semibold text-foreground">
                  {project.completion_percent}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-royal to-emerald transition-all duration-700"
                  style={{ width: `${project.completion_percent}%` }}
                />
              </div>
            </div>

            {project.price_from && (
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {t("project.price")}
                </span>
                <span className="font-display text-lg font-bold gradient-gold">
                  ${project.price_from.toLocaleString("en-US")}
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
