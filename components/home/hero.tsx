"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] overflow-hidden"
    >
      {/* Background */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/4385247/pexels-photo-4385247.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Yangi O'zbekiston aerial view"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </motion.div>

      {/* Particles */}
      <Particles />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative h-full flex items-center justify-center text-center text-white z-10"
      >
        <div className="container-lux">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6"
          >
            <Sparkles className="h-4 w-4 text-gold" />
            <span className="text-sm font-medium">{t("hero.badge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-balance"
          >
            <span className="block">Yangi O&apos;zbekiston</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-lg sm:text-xl text-white/80 max-w-3xl mx-auto text-balance leading-relaxed"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-royal to-emerald px-8 py-4 text-base font-semibold text-white shadow-xl shadow-royal/30 hover:shadow-2xl hover:shadow-royal/40 hover:scale-105 transition-all"
            >
              {t("hero.explore")}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/map"
              className="group inline-flex items-center gap-2 rounded-xl glass px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all"
            >
              <Play className="h-5 w-5 text-gold" />
              {t("hero.map")}
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
          <div className="h-10 w-6 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-2 w-1 rounded-full bg-gold"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Particles() {
  const [particles, setParticles] = useState<
    {
      id: number;
      left: string;
      size: string;
      duration: string;
      delay: string;
    }[]
  >([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${2 + Math.random() * 4}px`,
        duration: `${10 + Math.random() * 20}s`,
        delay: `${Math.random() * 10}s`,
      })),
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle bg-gold/40"
          style={{
            left: p.left,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
