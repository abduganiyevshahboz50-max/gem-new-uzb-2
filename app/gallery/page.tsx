import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GalleryExplorer } from "@/components/gallery-explorer";
import { getAllGalleryImages } from "@/lib/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the full image gallery of Yangi O'zbekiston — photos, drone views and 360° panoramas.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const images = await getAllGalleryImages();

  return (
    <>
      <PageHero
        badge="Gallery"
        title="A Visual Journey"
        subtitle="Explore Yangi O'zbekiston through photos, drone views and 360° panoramas"
        backgroundImage="https://images.pexels.com/photos/13120165/pexels-photo-13120165.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <section className="section-padding">
        <div className="container-lux">
          <GalleryExplorer images={images} />
        </div>
      </section>
    </>
  );
}
