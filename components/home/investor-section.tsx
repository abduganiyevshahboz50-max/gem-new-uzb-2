"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Shield, Building2, Percent } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";

const features = [
  {
    icon: TrendingUp,
    title: "High ROI",
    desc: "Expected returns of 15-25% annually on premium properties",
  },
  {
    icon: Shield,
    title: "Secure Investment",
    desc: "Government-backed development with transparent legal framework",
  },
  {
    icon: Building2,
    title: "Premium Assets",
    desc: "World-class architecture and infrastructure standards",
  },
  {
    icon: Percent,
    title: "Flexible Payment",
    desc: "Installment plans and mortgage options available",
  },
];

export function InvestorSection() {
  const { t } = useLanguage();

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-royal/20" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-royal/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald/20 blur-3xl" />

      <div className="relative container-lux">
        <div className="text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("section.investor")}
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold" />
          </motion.div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
            {t("section.investorSub")}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-white hover:bg-white/10 transition-colors"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold/20 to-royal/20">
                <f.icon className="h-6 w-6 text-gold" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-white/70">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/investment"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-gold-light px-8 py-4 text-base font-semibold text-navy shadow-xl shadow-gold/20 hover:scale-105 transition-transform"
          >
            {t("investment.contactAdvisor")}
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
