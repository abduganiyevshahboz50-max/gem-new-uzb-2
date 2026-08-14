"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";
import { localizedField, statusLabel } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  planned: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  under_construction: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

export function ConstructionProgress({ projects }: { projects: Project[] }) {
  const { locale, t } = useLanguage();
  const active = projects.filter((p) => p.status !== "completed").slice(0, 6);
  if (!active.length) return null;

  return (
    <section className="section-padding bg-gradient-to-b from-muted/30 to-background">
      <div className="container-lux">
        <SectionHeading
          title={t("section.progress")}
          subtitle={t("section.progressSub")}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {active.map((project, i) => {
            const title = localizedField(
              project as unknown as Record<string, unknown>,
              "title",
              locale,
            );
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="card-lux p-5"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-display text-base font-semibold">
                      {title}
                    </h3>
                    {project.construction_company && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {project.construction_company}
                      </p>
                    )}
                  </div>
                  <Badge className={cn("border", statusColors[project.status])}>
                    {statusLabel(locale, project.status)}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {t("project.progress")}
                    </span>
                    <span className="font-bold text-foreground">
                      {project.completion_percent}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.completion_percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-royal via-accent to-emerald"
                    />
                  </div>
                  {project.completion_date && (
                    <p className="text-xs text-muted-foreground">
                      {t("project.completion")}:{" "}
                      {new Date(project.completion_date).toLocaleDateString(
                        "en-US",
                      )}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
