import { Link } from "@tanstack/react-router";
import { MapPin, Layers, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import {
  categoryLabel,
  objectImage,
  statusLabel,
  formatArea,
  type SiteObject,
} from "@/data/objects";

const statusTone: Record<SiteObject["status"], string> = {
  loyiha: "bg-primary/20 text-primary-foreground border-primary/40",
  qurilmoqda: "bg-gold/20 text-gold border-gold/40",
  yakunlangan: "bg-emerald/20 text-emerald border-emerald/40",
};

export function ObjectCard({ object, index = 0 }: { object: SiteObject; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.4) }}
      className="group surface-card relative overflow-hidden rounded-3xl"
    >
      <Link
        to="/obyektlar/$slug"
        params={{ slug: object.slug }}
        className="block focus-visible:outline-none"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={objectImage(object)}
            alt={object.name}
            loading="lazy"
            width={1280}
            height={860}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
          <span
            className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${statusTone[object.status]}`}
          >
            {statusLabel(object.status)}
          </span>
          <span className="glass absolute right-4 top-4 rounded-full px-3 py-1 text-xs text-muted-foreground">
            {categoryLabel(object.category)}
          </span>
        </div>

        <div className="space-y-4 p-6">
          <div>
            <h3 className="text-xl font-semibold transition-colors group-hover:text-gold">
              {object.name}
            </h3>
            <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{object.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {object.district}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="size-3.5" /> {formatArea(object.area)}
            </span>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Qurilish darajasi</span>
              <span className="font-semibold text-gold">{object.progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-gold transition-all duration-700"
                style={{ width: `${object.progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm">
              {object.priceFrom ? (
                <>
                  <span className="text-muted-foreground">narx </span>
                  <span className="font-semibold text-foreground">
                    ${object.priceFrom.toLocaleString("uz-UZ")}
                  </span>
                  <span className="text-muted-foreground">/m²</span>
                </>
              ) : (
                <span className="text-muted-foreground">Ijtimoiy obyekt</span>
              )}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-glow">
              Batafsil <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
