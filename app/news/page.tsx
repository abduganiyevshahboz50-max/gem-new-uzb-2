import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { NewsGrid } from "@/components/news-grid";
import { getNews, getNewsCategories } from "@/lib/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "News",
  description:
    "Latest news and updates from Yangi O'zbekiston — construction progress, investment news, events and more.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const [news, categories] = await Promise.all([getNews({ limit: 50 }), getNewsCategories()]);

  return (
    <>
      <PageHero
        badge="News"
        title="News & Updates"
        subtitle="Stay informed about the latest developments"
        backgroundImage="https://images.pexels.com/photos/5504388/pexels-photo-5504388.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <section className="section-padding">
        <div className="container-lux">
          <NewsGrid news={news} categories={categories} />
        </div>
      </section>
    </>
  );
}
