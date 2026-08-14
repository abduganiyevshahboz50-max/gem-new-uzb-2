"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function ContactContent({ settings }: { settings: SiteSettings | null }) {
  const { locale, t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const contactInfo = [
    settings?.phone && { icon: Phone, label: t("footer.contact"), value: settings.phone },
    settings?.email && { icon: Mail, label: "Email", value: settings.email },
    settings && {
      icon: MapPin,
      label: "Address",
      value: localizedField(settings as unknown as Record<string, unknown>, "address", locale),
    },
    settings?.working_hours && {
      icon: Clock,
      label: "Working Hours",
      value: settings.working_hours,
    },
  ].filter(Boolean) as { icon: React.ElementType; label: string; value: string }[];

  return (
    <section className="section-padding">
      <div className="container-lux">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="font-display text-3xl font-bold mb-6">Contact Information</h2>
            <p className="text-muted-foreground mb-8">
              Reach out to us through any of the channels below, or fill out the form and we&apos;ll
              get back to you within 24 hours.
            </p>
            <div className="space-y-5">
              {contactInfo.map((info) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-royal/10 to-emerald/10 flex-shrink-0">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {info.label}
                    </p>
                    <p className="font-medium mt-0.5">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-8 aspect-[4/3] rounded-2xl overflow-hidden border border-border">
              <iframe
                title="Office location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=69.22,41.28,69.28,41.34&layer=mapnik"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <div className="card-lux p-6 lg:p-8">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 className="h-14 w-14 text-emerald mb-4" />
                <h3 className="font-display text-xl font-semibold mb-2">{t("contact.success")}</h3>
                <Button variant="outline" onClick={() => setStatus("idle")} className="mt-4">
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <h2 className="font-display text-2xl font-bold mb-2">Send a Message</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t("contact.name")}</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      maxLength={200}
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t("contact.email")}</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t("contact.phone")}</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      {t("contact.subject")}
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      maxLength={200}
                      className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">{t("contact.message")}</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    maxLength={5000}
                    rows={5}
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>
                {status === "error" && (
                  <p className="text-sm text-destructive">{t("contact.error")}</p>
                )}
                <Button type="submit" disabled={status === "loading"} size="lg" className="w-full">
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> {t("contact.sending")}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> {t("contact.send")}
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
