"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { useLanguage } from "@/components/language-provider";
import type { ProjectImage } from "@/lib/types";

export function GalleryPreview({ images }: { images: ProjectImage[] }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<ProjectImage | null>(null);
  const display = images.slice(0, 8);
  if (!display.length) return null;

  return (
    <section className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="container-lux">
        <SectionHeading title={t("section.gallery")} subtitle={t("section.gallerySub")} />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {display.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
              onClick={() => setSelected(img)}
            >
              <Image
                src={img.url}
                alt={img.caption_en || "Gallery image"}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-colors flex items-center justify-center">
                <ZoomIn className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox image={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Lightbox({ image, onClose }: { image: ProjectImage | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-navy/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full glass text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full aspect-[4/3] rounded-2xl overflow-hidden"
          >
            <Image
              src={image.url}
              alt={image.caption_en || ""}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
