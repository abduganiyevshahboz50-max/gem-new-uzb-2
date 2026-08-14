import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ObjectCard } from "@/components/site/ObjectCard";
import { Reveal } from "@/components/site/Reveal";
import {
  categories,
  districts,
  objects,
  statuses,
  type CategoryKey,
  type StatusKey,
} from "@/data/objects";

type Search = {
  kategoriya?: CategoryKey | "all";
  holat?: StatusKey | "all";
  tuman?: string;
  saralash?: "yangi" | "mashhur" | "progress" | "narx";
  q?: string;
};

export const Route = createFileRoute("/obyektlar")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    kategoriya: (search.kategoriya as Search["kategoriya"]) || "all",
    holat: (search.holat as Search["holat"]) || "all",
    tuman: (search.tuman as string) || "all",
    saralash: (search.saralash as Search["saralash"]) || "mashhur",
    q: (search.q as string) || "",
  }),
  head: () => ({
    meta: [
      { title: "Obyektlar katalogi — Yangi O'zbekiston" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston hududidagi barcha obyektlar: turar joy, biznes, ta'lim, sport, salomatlik va infratuzilma loyihalarini filtrlab toping.",
      },
      { property: "og:title", content: "Obyektlar katalogi — Yangi O'zbekiston" },
      {
        property: "og:description",
        content: "Kategoriya, holat, tuman va qurilish darajasi bo'yicha kengaytirilgan qidiruv.",
      },
    ],
  }),
  component: Catalog,
});

function Catalog() {
  const params = Route.useSearch();
  const navigate = useNavigate({ from: "/obyektlar" });
  const [minProgress, setMinProgress] = useState(0);

  const set = (patch: Partial<Search>) =>
    navigate({ search: (prev: Search) => ({ ...prev, ...patch }) });

  const list = useMemo(() => {
    const q = (params.q ?? "").trim().toLowerCase();
    let result = objects.filter((o) => {
      if (params.kategoriya !== "all" && o.category !== params.kategoriya) return false;
      if (params.holat !== "all" && o.status !== params.holat) return false;
      if (params.tuman !== "all" && o.district !== params.tuman) return false;
      if (o.progress < minProgress) return false;
      if (q && !(`${o.name} ${o.tagline} ${o.description}`.toLowerCase().includes(q))) return false;
      return true;
    });
    result = [...result].sort((a, b) => {
      switch (params.saralash) {
        case "yangi":
          return b.addedAt.localeCompare(a.addedAt);
        case "progress":
          return b.progress - a.progress;
        case "narx":
          return (b.priceFrom ?? 0) - (a.priceFrom ?? 0);
        default:
          return b.popularity - a.popularity;
      }
    });
    return result;
  }, [params, minProgress]);

  const selectClass =
    "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-gold/60";

  return (
    <div className="container-x pb-16 pt-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Katalog</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Barcha obyektlar</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {objects.length} ta obyekt: turar joy majmualaridan metro bekatlarigacha. Kengaytirilgan
          filtr yordamida kerakli loyihani toping.
        </p>
      </Reveal>

      <div className="surface-card mt-10 rounded-3xl p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={params.q}
            onChange={(e) => set({ q: e.target.value })}
            placeholder="Obyekt nomi yoki tavsifi bo'yicha qidirish..."
            className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none focus:border-gold/60"
          />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <select
            className={selectClass}
            value={params.kategoriya}
            onChange={(e) => set({ kategoriya: e.target.value as Search["kategoriya"] })}
          >
            <option value="all">Barcha yo'nalishlar</option>
            {categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={params.holat}
            onChange={(e) => set({ holat: e.target.value as Search["holat"] })}
          >
            <option value="all">Barcha holatlar</option>
            {statuses.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={params.tuman}
            onChange={(e) => set({ tuman: e.target.value })}
          >
            <option value="all">Barcha mahallalar</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={params.saralash}
            onChange={(e) => set({ saralash: e.target.value as Search["saralash"] })}
          >
            <option value="mashhur">Mashhurligi bo'yicha</option>
            <option value="yangi">Eng yangi</option>
            <option value="progress">Bajarilish darajasi</option>
            <option value="narx">Narx bo'yicha</option>
          </select>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <SlidersHorizontal className="size-4 text-gold" /> Minimal bajarilish: {minProgress}%
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={minProgress}
            onChange={(e) => setMinProgress(Number(e.target.value))}
            className="h-1.5 flex-1 min-w-40 cursor-pointer appearance-none rounded-full bg-muted accent-gold"
          />
          <span className="text-sm text-muted-foreground">{list.length} ta natija</span>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">
          Tanlangan mezonlar bo'yicha obyekt topilmadi.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((o, i) => (
            <ObjectCard key={o.slug} object={o} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
