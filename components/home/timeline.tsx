"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";

const milestones = [
  {
    year: "2023",
    title: "Vision Launched",
    desc: "Master plan approved for the new district covering 2,000 hectares.",
  },
  {
    year: "2024",
    title: "Groundbreaking",
    desc: "Construction began on the first 8 flagship projects.",
  },
  {
    year: "2025",
    title: "First Completions",
    desc: "Central Park and Emerald Villas opened to the public.",
  },
  {
    year: "2026",
    title: "Major Deliveries",
    desc: "Tashkent Towers, Grand Mosque and Silk Road Mall complete.",
  },
  {
    year: "2028",
    title: "National Stadium",
    desc: "The 45,000-seat stadium opens for international events.",
  },
  {
    year: "2030",
    title: "Future Tech Park",
    desc: "Innovation district welcomes tech companies and startups.",
  },
];

export function Timeline() {
  const { t } = useLanguage();

  return (
    <section className="section-padding">
      <div className="container-lux">
        <SectionHeading title={t("section.timeline")} subtitle={t("section.timelineSub")} />

        <div className="mt-16 relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-royal via-emerald to-gold sm:-translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-center gap-6 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className="hidden sm:block flex-1" />
                <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-royal to-emerald ring-4 ring-background z-10">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </div>
                <div className="flex-1 pl-12 sm:pl-0">
                  <div className="card-lux p-5 inline-block w-full max-w-md">
                    <span className="font-display text-2xl font-bold gradient-gold">{m.year}</span>
                    <h3 className="font-display text-lg font-semibold mt-1">{m.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{m.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
