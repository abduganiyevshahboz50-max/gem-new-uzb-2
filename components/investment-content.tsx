"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Shield,
  Building2,
  Percent,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function InvestmentContent({ projects }: { projects: Project[] }) {
  const { locale, t } = useLanguage();

  const investable = projects.filter((p) => p.price_from).slice(0, 6);

  const features = [
    {
      icon: TrendingUp,
      title: t("investment.roi"),
      desc: "15-25% annual returns on premium properties in the new district",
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
      title: t("investment.installments"),
      desc: "Flexible installment plans from 12 to 60 months available",
    },
  ];

  return (
    <>
      {/* Why invest */}
      <section className="section-padding">
        <div className="container-lux">
          <SectionHeading
            title={t("investment.whyInvest")}
            subtitle={t("investment.subtitle")}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-lux p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-royal/10 to-emerald/10">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="section-padding bg-muted/30">
        <div className="container-lux">
          <SectionHeading
            title={t("investment.opportunities")}
            subtitle="Available investment properties"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {investable.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="card-lux overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.cover_image || ""}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold text-navy">
                    {p.completion_percent}% complete
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold">
                    {localizedField(
                      p as unknown as Record<string, unknown>,
                      "title",
                      locale,
                    )}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {p.district}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {t("project.price")}
                      </p>
                      <p className="font-display text-xl font-bold gradient-gold">
                        ${p.price_from?.toLocaleString("en-US")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {t("investment.roi")}
                      </p>
                      <p className="font-display text-xl font-bold text-emerald">
                        ~20%
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisor contact */}
      <AdvisorContact />
    </>
  );
}

function AdvisorContact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          subject: "Investment Advisor Request",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-royal/20" />
      <div className="relative container-lux">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            {t("investment.contactAdvisor")}
          </h2>
          <p className="text-white/70 mb-8">
            Speak with our investment advisors to explore opportunities tailored
            to your goals.
          </p>

          {status === "success" ? (
            <div className="glass rounded-2xl p-8">
              <CheckCircle2 className="h-12 w-12 text-emerald mx-auto mb-4" />
              <p className="font-semibold">{t("contact.success")}</p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="glass rounded-2xl p-6 space-y-4 text-left"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder={t("contact.name")}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  maxLength={200}
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <input
                  type="email"
                  placeholder={t("contact.email")}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <input
                type="tel"
                placeholder={t("contact.phone")}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <textarea
                placeholder={t("contact.message")}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                maxLength={5000}
                rows={4}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-gold resize-none"
              />
              {status === "error" && (
                <p className="text-sm text-red-300">{t("contact.error")}</p>
              )}
              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full"
                size="lg"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />{" "}
                    {t("contact.sending")}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />{" "}
                    {t("investment.contactAdvisor")}
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
