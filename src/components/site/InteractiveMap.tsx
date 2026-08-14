import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categories, categoryLabel, objects, statusLabel, type CategoryKey } from "@/data/objects";

export function InteractiveMap({ height = "h-[34rem]" }: { height?: string }) {
  const [active, setActive] = useState<CategoryKey | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);

  const visible = objects.filter((o) => active === "all" || o.category === active);
  const current = visible.find((o) => o.slug === selected) ?? null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActive("all")}
          className={`rounded-full border px-4 py-2 text-xs transition-colors ${
            active === "all"
              ? "border-gold/50 bg-gold/15 text-gold"
              : "border-border text-muted-foreground hover:text-foreground"
          }`}
        >
          Barchasi ({objects.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setActive(c.key)}
            className={`rounded-full border px-4 py-2 text-xs transition-colors ${
              active === c.key
                ? "border-gold/50 bg-gold/15 text-gold"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div
        className={`surface-card relative ${height} overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--primary)_25%,transparent),transparent_60%)]`}
      >
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute left-[52%] top-[8%] size-64 rounded-[45%] bg-primary/25 blur-2xl" />
        <div className="absolute left-[38%] top-[30%] h-40 w-72 rounded-[40%] bg-emerald/20 blur-2xl" />

        {visible.map((o) => (
          <button
            key={o.slug}
            onClick={() => setSelected(o.slug)}
            aria-label={o.name}
            style={{ left: `${o.coords.x}%`, top: `${o.coords.y}%` }}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className="relative grid place-items-center">
              <span
                className={`absolute size-8 rounded-full ${
                  selected === o.slug ? "bg-gold/40" : "bg-primary/30"
                } animate-ping`}
              />
              <span
                className={`relative size-3.5 rounded-full border-2 border-background transition-all group-hover:scale-150 ${
                  selected === o.slug ? "bg-gold" : "bg-primary-glow"
                }`}
              />
            </span>
            <span className="pointer-events-none absolute left-1/2 top-5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-2 py-1 text-[11px] text-popover-foreground group-hover:block">
              {o.name}
            </span>
          </button>
        ))}

        {current && (
          <div className="glass absolute bottom-4 left-4 right-4 rounded-2xl p-5 sm:right-auto sm:w-80">
            <p className="text-[11px] uppercase tracking-widest text-gold">
              {categoryLabel(current.category)}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold">{current.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {current.district} · {statusLabel(current.status)} · {current.progress}%
            </p>
            <Link
              to="/obyektlar/$slug"
              params={{ slug: current.slug }}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-glow hover:text-gold"
            >
              Obyektni ochish <ArrowUpRight className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
