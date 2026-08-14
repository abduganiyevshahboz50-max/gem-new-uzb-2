"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, CheckCircle2, HardHat, TrendingUp, Trees } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

interface Stat {
  icon: React.ElementType;
  key: string;
  value: number;
  suffix: string;
  prefix?: string;
}

const stats: Stat[] = [
  { icon: Building2, key: "stats.projects", value: 16, suffix: "+" },
  { icon: CheckCircle2, key: "stats.completed", value: 2, suffix: "" },
  { icon: HardHat, key: "stats.underConstruction", value: 12, suffix: "" },
  { icon: TrendingUp, key: "stats.investment", value: 2.4, suffix: "B", prefix: "$" },
  { icon: Trees, key: "stats.hectares", value: 120, suffix: "ha" },
];

export function StatsCounter() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative -mt-20 z-20 section-padding pt-0">
      <div className="container-lux">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-lux p-5 text-center"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-royal/10 to-emerald/10">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold gradient-text">
                {stat.prefix || ""}
                <Counter value={stat.value} inView={inView} />
                {stat.suffix}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-muted-foreground">{t(stat.key)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, inView }: { value: number; inView: boolean }) {
  const [count, setCount] = useState(0);
  const isDecimal = !Number.isInteger(value);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const duration = 1500;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(value * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return <>{isDecimal ? count.toFixed(1) : Math.round(count)}</>;
}
