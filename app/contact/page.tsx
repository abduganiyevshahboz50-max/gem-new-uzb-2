import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactContent } from "@/components/contact-content";
import { getSiteSettings } from "@/lib/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Yangi O'zbekiston team for inquiries, investments and partnerships.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        badge="Contact"
        title="Get in Touch"
        subtitle="We'd love to hear from you"
        backgroundImage="https://images.pexels.com/photos/572420/pexels-photo-572420.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <ContactContent settings={settings} />
    </>
  );
}
