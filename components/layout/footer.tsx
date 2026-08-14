"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Mail, Phone, MapPin, Facebook, Instagram, Send, Youtube } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/types";

const navLinks = [
  { key: "nav.home", href: "/" },
  { key: "nav.projects", href: "/projects" },
  { key: "nav.map", href: "/map" },
  { key: "nav.news", href: "/news" },
  { key: "nav.gallery", href: "/gallery" },
  { key: "nav.investment", href: "/investment" },
  { key: "nav.contact", href: "/contact" },
];

export function Footer({ settings }: { settings?: SiteSettings | null }) {
  const { t, locale } = useLanguage();

  const socials = [
    { icon: Facebook, url: settings?.facebook || "#", label: "Facebook" },
    { icon: Instagram, url: settings?.instagram || "#", label: "Instagram" },
    { icon: Send, url: settings?.telegram || "#", label: "Telegram" },
    { icon: Youtube, url: settings?.youtube || "#", label: "YouTube" },
  ];

  return (
    <footer className="relative bg-navy text-white overflow-hidden no-print">
      <div className="absolute inset-0 bg-gradient-to-br from-royal/10 via-transparent to-emerald/10" />
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-royal/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-emerald/20 blur-3xl" />

      <div className="relative container-lux py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-royal to-emerald text-white">
                <img
                  src="/new-uzb-logo.jpg"
                  alt="Yangi O'zbekiston icon"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold">Yangi O&apos;zbekiston</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                  New Uzbekistan
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              {settings
                ? localizedField(
                    settings as unknown as Record<string, unknown>,
                    "tagline",
                    locale,
                  ) ||
                  "A visionary urban development showcasing the finest architecture and infrastructure."
                : "A visionary urban development showcasing the finest architecture and infrastructure."}
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              {settings?.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-gold flex-shrink-0" />
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings?.email && (
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-gold flex-shrink-0" />
                  <span>{settings.email}</span>
                </li>
              )}
              {settings && (
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-gold flex-shrink-0" />
                  <span>
                    {localizedField(
                      settings as unknown as Record<string, unknown>,
                      "address",
                      locale,
                    )}
                  </span>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t("newsletter.title")}
            </h3>
            <p className="text-sm text-white/60 mb-4">{t("newsletter.subtitle")}</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Yangi O&apos;zbekiston. {t("footer.rights")}
          </p>
          <p className="text-xs text-white/40">Designed for a new era of urban development.</p>
        </div>
      </div>
    </footer>
  );
}

function NewsletterForm() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("newsletter.placeholder")}
        className="flex-1 min-w-0 rounded-lg bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-royal"
        required
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-lg bg-gradient-to-r from-royal to-emerald px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {status === "loading" ? "..." : t("newsletter.subscribe")}
      </button>
    </form>
  );
}
