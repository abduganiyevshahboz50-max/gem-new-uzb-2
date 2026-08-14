"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={cn("max-w-2xl", centered && "mx-auto text-center", className)}
    >
      <div className={cn("inline-flex items-center gap-2 mb-3", centered && "justify-center")}>
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{title}</span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold" />
      </div>
      {subtitle && (
        <p className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-balance leading-tight">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
