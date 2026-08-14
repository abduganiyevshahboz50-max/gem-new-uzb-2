"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye, Heart } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { NewsArticle } from "@/lib/types";

export function NewsCard({ article }: { article: NewsArticle }) {
  const { locale } = useLanguage();
  return (
    <Link href={`/news/${article.slug}`} className="group block h-full">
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
              {new Date(article.published_at).toLocaleDateString("en-US")}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
