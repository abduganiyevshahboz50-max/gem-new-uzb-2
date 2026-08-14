"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Filter, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { localizedField, statusLabel } from "@/lib/i18n";
import type { Project, Category, Locale } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  planned: "bg-blue-500",
  under_construction: "bg-amber-500",
  completed: "bg-emerald-500",
};

export function LiveMap({ projects, categories }: { projects: Project[]; categories: Category[] }) {
  const { locale, t } = useLanguage();
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeStatus, setActiveStatus] = useState<string>("all");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (!p.latitude || !p.longitude) return false;
      if (activeCategory !== "all") {
        const cat = categories.find((c) => c.slug === activeCategory);
        if (!cat || p.category_id !== cat.id) return false;
      }
      if (activeStatus !== "all" && p.status !== activeStatus) return false;
      return true;
    });
  }, [projects, categories, activeCategory, activeStatus]);

  // Compute map bounds from projects, fallback to a default area
  const bounds = useMemo(() => {
    if (!filtered.length) {
      return { minLat: 41.26, maxLat: 41.34, minLng: 69.19, maxLng: 69.29 };
    }
    const lats = filtered.map((p) => p.latitude!);
    const lngs = filtered.map((p) => p.longitude!);
    const pad = 0.01;
    return {
      minLat: Math.min(...lats) - pad,
      maxLat: Math.max(...lats) + pad,
      minLng: Math.min(...lngs) - pad,
      maxLng: Math.max(...lngs) + pad,
    };
  }, [filtered]);

  const bbox = `${bounds.minLng},${bounds.minLat},${bounds.maxLng},${bounds.maxLat}`;

  // Convert lat/lng to percentage positions on the overlay
  const toXY = (lat: number, lng: number) => {
    const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
    return { x, y };
  };

  return (
    <div className="container-lux py-8">
      {/* Filters */}
      <div className="card-lux p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Filter className="h-4 w-4 text-primary" />
            {t("search.filter")}
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              label={t("search.allTypes")}
            />
            {categories.map((c) => (
              <FilterChip
                key={c.slug}
                active={activeCategory === c.slug}
                onClick={() => setActiveCategory(c.slug)}
                label={localizedField(c as unknown as Record<string, unknown>, "name", locale)}
              />
            ))}
          </div>
          <div className="w-px h-6 bg-border mx-1" />
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={activeStatus === "all"}
              onClick={() => setActiveStatus("all")}
              label={t("search.allStatuses")}
            />
            {["planned", "under_construction", "completed"].map((s) => (
              <FilterChip
                key={s}
                active={activeStatus === s}
                onClick={() => setActiveStatus(s)}
                label={statusLabel(locale, s)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden border border-border">
            <iframe
              title="Interactive map"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`}
              className="w-full h-full border-0"
              loading="lazy"
            />
            {/* Pin overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {filtered.map((p) => {
                const { x, y } = toXY(p.latitude!, p.longitude!);
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className="absolute -translate-x-1/2 -translate-y-full pointer-events-auto"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    aria-label={localizedField(
                      p as unknown as Record<string, unknown>,
                      "title",
                      locale,
                    )}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      whileHover={{ scale: 1.3 }}
                      className="relative"
                    >
                      <MapPin
                        className={cn(
                          "h-8 w-8 drop-shadow-lg",
                          statusColors[p.status],
                          "text-white fill-current",
                        )}
                      />
                      <span className="absolute top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-white" />
                    </motion.div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar list */}
        <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-hide">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            {t("search.results")}
          </p>
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(p)}
              className={cn(
                "card-lux p-4 text-left w-full",
                selected?.id === p.id && "ring-2 ring-primary",
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn("mt-1 h-3 w-3 rounded-full flex-shrink-0", statusColors[p.status])}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">
                    {localizedField(p as unknown as Record<string, unknown>, "title", locale)}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.district}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-xs">
                      {statusLabel(locale, p.status)}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{p.completion_percent}%</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Selected popup */}
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md"
        >
          <div className="card-lux p-5 shadow-2xl">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-lg font-semibold pr-6">
              {localizedField(selected as unknown as Record<string, unknown>, "title", locale)}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {localizedField(
                selected as unknown as Record<string, unknown>,
                "description",
                locale,
              )}
            </p>
            <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
              <span>{selected.district}</span>
              <span>
                {selected.completion_percent}% {t("common.percentage")}
              </span>
            </div>
            <Link
              href={`/projects/${selected.slug}`}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
            >
              {t("project.viewDetails")}→
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground hover:bg-muted/70",
      )}
    >
      {label}
    </button>
  );
}
