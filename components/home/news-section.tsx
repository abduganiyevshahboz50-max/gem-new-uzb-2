"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Heart, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { NewsArticle } from "@/lib/types";

export function NewsSection({ news }: { news: NewsArticle[] }) {
  const { locale, t } = useLanguage();
  if (!news.length) return null;
  const [featured, ...rest] = news;

  return (
    <section className="section-padding">
      <div className="container-lux">
        <SectionHeading
          title={t("section.news")}
          subtitle={t("section.newsSub")}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 lg:row-span-2"
            >
              <Link
                href={`/news/${featured.slug}`}
                className="group block h-full"
              >
                <div className="card-lux overflow-hidden h-full">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={featured.cover_image || "/placeholder.svg"}
                      alt={localizedField(
                        featured as unknown as Record<string, unknown>,
                        "title",
                        locale,
                      )}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                    {featured.is_trending && (
                      <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold text-navy">
                        <TrendingUp className="h-3 w-3" />
                        {t("news.trending")}
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <span className="text-xs uppercase tracking-wider text-gold mb-2 block">
                        {featured.category?.name_en}
                      </span>
                      <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-gold transition-colors">
                        {localizedField(
                          featured as unknown as Record<string, unknown>,
                          "title",
                          locale,
                        )}
                      </h3>
                      <p className="text-sm text-white/70 line-clamp-2">
                        {localizedField(
                          featured as unknown as Record<string, unknown>,
                          "excerpt",
                          locale,
                        )}
                      </p>
                      <div className="flex items-center gap-4 mt-3 text-xs text-white/60">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" /> {featured.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" /> {featured.likes}
                        </span>
                        <span>
                          {new Date(featured.published_at).toLocaleDateString(
                            "en-US",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {rest.slice(0, 2).map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i + 1) * 0.1 }}
            >
              <Link
                href={`/news/${article.slug}`}
                className="group block h-full"
              >
                <div className="card-lux overflow-hidden h-full flex flex-col sm:flex-row lg:flex-col">
                  <div className="relative aspect-[16/9] sm:aspect-square lg:aspect-[16/9] overflow-hidden sm:w-1/2 lg:w-full">
                    <Image
                      src={article.cover_image || "/placeholder.svg"}
                      alt={localizedField(
                        article as unknown as Record<string, unknown>,
                        "title",
                        locale,
                      )}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1">
                    <span className="text-xs uppercase tracking-wider text-primary">
                      {article.category?.name_en}
                    </span>
                    <h4 className="font-display text-base font-semibold mt-1 group-hover:text-primary transition-colors line-clamp-2">
                      {localizedField(
                        article as unknown as Record<string, unknown>,
                        "title",
                        locale,
                      )}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                      {localizedField(
                        article as unknown as Record<string, unknown>,
                        "excerpt",
                        locale,
                      )}
                    </p>
                    <span className="text-xs text-muted-foreground mt-3 block">
                      {new Date(article.published_at).toLocaleDateString(
                        "en-US",
                      )}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
