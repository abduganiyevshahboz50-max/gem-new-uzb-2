"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { ProjectImage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function GalleryExplorer({ images }: { images: ProjectImage[] }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"gallery" | "drone" | "360">("gallery");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (tab === "360") return images.filter((i) => i.type === "360");
    if (tab === "drone") return images.filter((i) => i.type === "drone");
    return images.filter((i) => i.type === "gallery" || i.type === "after");
  }, [images, tab]);

  const tabs = [
    { key: "gallery" as const, label: t("gallery.images") },
    { key: "drone" as const, label: t("gallery.drone") },
    { key: "360" as const, label: t("gallery.360") },
  ];

  const close = () => setLightboxIndex(null);
  const next = () => setLightboxIndex((i) => (i === null ? i : (i + 1) % filtered.length));
  const prev = () =>
    setLightboxIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));

  return (
    <div>
      <div className="flex justify-center gap-2 mb-8">
        {tabs.map((tb) => (
          <button
            key={tb.key}
            onClick={() => setTab(tb.key)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-colors",
              tab === tb.key
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/70",
            )}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-20">No images in this category.</p>
      ) : (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightboxIndex(i)}
              className="group relative w-full overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
            >
              <img
                src={img.url}
                alt={img.caption_en || ""}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full glass text-white hover:bg-white/20 z-10"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full glass text-white hover:bg-white/20 z-10"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full glass text-white hover:bg-white/20 z-10"
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[80vh] rounded-2xl overflow-hidden"
            >
              <img
                src={filtered[lightboxIndex].url}
                alt=""
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
