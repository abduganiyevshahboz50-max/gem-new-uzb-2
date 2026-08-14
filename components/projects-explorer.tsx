"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { useLanguage } from "@/components/language-provider";
import { localizedField, statusLabel } from "@/lib/i18n";
import type { Project, Category, Locale } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function ProjectsExplorer({
  projects,
  categories,
}: {
  projects: Project[];
  categories: Category[];
}) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...projects];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter((p) => {
        const title = localizedField(
          p as unknown as Record<string, unknown>,
          "title",
          locale,
        ).toLowerCase();
        const desc = localizedField(
          p as unknown as Record<string, unknown>,
          "description",
          locale,
        ).toLowerCase();
        return (
          title.includes(q) || desc.includes(q) || (p.district || "").toLowerCase().includes(q)
        );
      });
    }
    if (category !== "all") {
      const cat = categories.find((c) => c.slug === category);
      if (cat) result = result.filter((p) => p.category_id === cat.id);
    }
    if (status !== "all") {
      result = result.filter((p) => p.status === status);
    }
    switch (sort) {
      case "newest":
        result.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
        break;
      case "popular":
        result.sort((a, b) => b.views - a.views);
        break;
      case "progress":
        result.sort((a, b) => b.completion_percent - a.completion_percent);
        break;
      case "priceLow":
        result.sort((a, b) => (a.price_from || Infinity) - (b.price_from || Infinity));
        break;
      case "priceHigh":
        result.sort((a, b) => (b.price_from || 0) - (a.price_from || 0));
        break;
    }
    return result;
  }, [projects, query, category, status, sort, locale]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setStatus("all");
    setSort("newest");
  };

  const hasFilters = query || category !== "all" || status !== "all" || sort !== "newest";

  return (
    <div>
      <div className="card-lux p-4 mb-8">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t("search.placeholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-3">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={t("search.type")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("search.allTypes")}</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.slug} value={c.slug}>
                    {localizedField(c as unknown as Record<string, unknown>, "name", locale)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={t("search.status")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("search.allStatuses")}</SelectItem>
                <SelectItem value="planned">{statusLabel(locale, "planned")}</SelectItem>
                <SelectItem value="under_construction">
                  {statusLabel(locale, "under_construction")}
                </SelectItem>
                <SelectItem value="completed">{statusLabel(locale, "completed")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={t("search.sort")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">{t("search.sortNewest")}</SelectItem>
                <SelectItem value="popular">{t("search.sortPopular")}</SelectItem>
                <SelectItem value="progress">{t("search.sortProgress")}</SelectItem>
                <SelectItem value="priceLow">{t("search.sortPriceLow")}</SelectItem>
                <SelectItem value="priceHigh">{t("search.sortPriceHigh")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            {t("search.results")}
          </p>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
              <X className="h-3 w-3" />
              {t("search.clear")}
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground">{t("search.noResults")}</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
