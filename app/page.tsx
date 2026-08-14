import { Hero } from "@/components/home/hero";
import { StatsCounter } from "@/components/home/stats-counter";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { ConstructionProgress } from "@/components/home/construction-progress";
import { NewsSection } from "@/components/home/news-section";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { InvestorSection } from "@/components/home/investor-section";
import { Timeline } from "@/components/home/timeline";
import { Testimonials } from "@/components/home/testimonials";
import { Partners } from "@/components/home/partners";
import { ContactCTA } from "@/components/home/contact-cta";
import {
  getProjects,
  getNews,
  getPartners,
  getTestimonials,
  getAllGalleryImages,
} from "@/lib/data";

export const revalidate = 3600;

export default async function Home() {
  const [featured, news, partners, testimonials, galleryImages] = await Promise.all([
    getProjects({ featured: true, limit: 6 }),
    getNews({ limit: 3 }),
    getPartners(),
    getTestimonials(),
    getAllGalleryImages(),
  ]);

  const progressProjects = await getProjects({ limit: 20 });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Yangi O'zbekiston",
    alternateName: "New Uzbekistan",
    description:
      "A visionary urban development showcasing premium architecture, infrastructure and lifestyle across the new district.",
    url: "https://yangi-uzbekistan.uz",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <StatsCounter />
      <FeaturedProjects projects={featured} />
      <ConstructionProgress projects={progressProjects} />
      <NewsSection news={news} />
      <GalleryPreview images={galleryImages} />
      <InvestorSection />
      <Timeline />
      <Testimonials testimonials={testimonials} />
      <Partners partners={partners} />
      <ContactCTA />
    </>
  );
}
