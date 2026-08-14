import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Eye, Heart, Calendar } from "lucide-react";
import { getNewsBySlug, getNews } from "@/lib/data";
import { localizedField } from "@/lib/i18n";
import { NewsCard } from "@/components/news-card";

export const revalidate = 3600;

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const article = await getNewsBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };
  const title = localizedField(
    article as unknown as Record<string, unknown>,
    "title",
    "en",
  );
  return {
    title,
    description:
      localizedField(
        article as unknown as Record<string, unknown>,
        "excerpt",
        "en",
      ) || title,
    openGraph: {
      title,
      images: article.cover_image ? [{ url: article.cover_image }] : [],
    },
    alternates: { canonical: `/news/${params.slug}` },
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const article = await getNewsBySlug(params.slug);
  if (!article) notFound();

  const related = (await getNews({ limit: 4 }))
    .filter((n) => n.id !== article.id)
    .slice(0, 3);

  const title = localizedField(
    article as unknown as Record<string, unknown>,
    "title",
    "en",
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    image: article.cover_image,
    datePublished: article.published_at,
    articleBody: localizedField(
      article as unknown as Record<string, unknown>,
      "content",
      "en",
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="pt-20 lg:pt-24">
        <div className="container-lux py-8 max-w-3xl">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to News
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            {article.category && (
              <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                {article.category.name_en}
              </span>
            )}
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {new Date(article.published_at).toLocaleDateString("en-US")}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Eye className="h-3 w-3" /> {article.views}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Heart className="h-3 w-3" /> {article.likes}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-balance mb-6">
            {title}
          </h1>

          {article.cover_image && (
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8">
              <Image
                src={article.cover_image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="prose prose-lg dark:prose-invert max-w-none">
            {(
              localizedField(
                article as unknown as Record<string, unknown>,
                "content",
                "en",
              ) || ""
            )
              .split("\n")
              .filter(Boolean)
              .map((para, i) => (
                <p
                  key={i}
                  className="text-base text-foreground/80 leading-relaxed mb-4"
                >
                  {para}
                </p>
              ))}
          </div>
        </div>

        {related.length > 0 && (
          <section className="section-padding bg-muted/30">
            <div className="container-lux">
              <h2 className="font-display text-2xl font-bold mb-8">
                Related News
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((n) => (
                  <NewsCard key={n.id} article={n} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
