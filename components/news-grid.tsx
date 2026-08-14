"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Heart, TrendingUp, Search } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { NewsArticle, NewsCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

export function NewsGrid({
  news,
  categories,
}: {
  news: NewsArticle[];
  categories: NewsCategory[];
}) {
  const { locale, t } = useLanguage();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let result = [...news];
    if (category !== "all") {
      const cat = categories.find((c) => c.slug === category);
      if (cat) result = result.filter((n) => n.category_id === cat.id);
    }
    if (query) {
      const q = query.toLowerCase();
      result = result.filter((n) =>
        localizedField(n as unknown as Record<string, unknown>, "title", locale)
          .toLowerCase()
          .includes(q),
      );
    }
    return result;
  }, [news, categories, category, query, locale]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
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
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={category === "all"}
            onClick={() => setCategory("all")}
            label={t("news.allCategories")}
          />
          {categories.map((c) => (
            <FilterChip
              key={c.slug}
              active={category === c.slug}
              onClick={() => setCategory(c.slug)}
              label={localizedField(
                c as unknown as Record<string, unknown>,
                "name",
                locale,
              )}
            />
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-20">
          {t("search.noResults")}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            >
              <Link
                href={`/news/${article.slug}`}
                className="group block h-full"
              >
                <div className="card-lux overflow-hidden h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={article.cover_image || "/placeholder.svg"}
                      alt={localizedField(
                        article as unknown as Record<string, unknown>,
                        "title",
                        locale,
                      )}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {article.is_trending && (
                      <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-gold/90 px-2.5 py-1 text-xs font-semibold text-navy">
                        <TrendingUp className="h-3 w-3" />
                        {t("news.trending")}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-primary">
                      {article.category?.name_en}
                    </span>
                    <h3 className="font-display text-lg font-semibold mt-1 group-hover:text-primary transition-colors line-clamp-2">
                      {localizedField(
                        article as unknown as Record<string, unknown>,
                        "title",
                        locale,
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2 flex-1">
                      {localizedField(
                        article as unknown as Record<string, unknown>,
                        "excerpt",
                        locale,
                      )}
                    </p>
                    <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {article.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-3 w-3" /> {article.likes}
                      </span>
                      <span>
                        {new Date(article.published_at).toLocaleDateString(
                          "en-US",
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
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
