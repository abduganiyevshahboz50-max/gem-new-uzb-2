"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";
import { localizedField } from "@/lib/i18n";
import type { Testimonial } from "@/lib/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const { locale, t } = useLanguage();
  if (!testimonials.length) return null;

  return (
    <section className="section-padding bg-gradient-to-b from-muted/30 to-background">
      <div className="container-lux">
        <SectionHeading title={t("section.testimonials")} subtitle={t("section.testimonialsSub")} />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="card-lux p-6 flex flex-col"
            >
              <Quote className="h-8 w-8 text-primary/20 mb-4" />
              <p className="text-sm text-foreground/80 leading-relaxed flex-1">
                &ldquo;{localizedField(item as unknown as Record<string, unknown>, "quote", locale)}
                &rdquo;
              </p>
              <div className="flex items-center gap-1 mt-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${s < item.rating ? "fill-gold text-gold" : "text-muted"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-royal to-emerald text-white font-semibold text-sm">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {localizedField(item as unknown as Record<string, unknown>, "role", locale)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
