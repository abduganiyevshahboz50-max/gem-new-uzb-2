import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InvestmentContent } from "@/components/investment-content";
import { getProjects } from "@/lib/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Investment",
  description:
    "Investment opportunities in Yangi O'zbekiston — ROI, payment plans, mortgage options and direct contact with advisors.",
  alternates: { canonical: "/investment" },
};

export default async function InvestmentPage() {
  const projects = await getProjects({ limit: 100 });

  return (
    <>
      <PageHero
        badge="Investment"
        title="Investment Opportunities"
        subtitle="Be part of Central Asia's most ambitious urban development"
        backgroundImage="https://images.pexels.com/photos/14075142/pexels-photo-14075142.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />
      <InvestmentContent projects={projects} />
    </>
  );
}
