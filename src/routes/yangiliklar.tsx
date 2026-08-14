import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Eye, Flame, Search } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { news } from "@/data/news";

const cats = ["Barchasi", "Qurilish", "Investitsiya", "Infratuzilma", "Tadbir"] as const;

export const Route = createFileRoute("/yangiliklar")({
  head: () => ({
    meta: [
      { title: "Yangiliklar — Yangi O'zbekiston" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston hududidagi qurilish, investitsiya, infratuzilma va madaniy tadbirlar bo'yicha so'nggi yangiliklar.",
      },
      { property: "og:title", content: "Yangiliklar — Yangi O'zbekiston" },
      {
        property: "og:description",
        content: "Loyiha bo'yicha so'nggi yangiliklar va e'lonlar.",
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("Barchasi");
  const [q, setQ] = useState("");

  const list = useMemo(
    () =>
      news.filter(
        (n) =>
          (cat === "Barchasi" || n.category === cat) &&
          (q.trim() === "" || `${n.title} ${n.excerpt}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [cat, q],
  );

  const trending = news.filter((n) => n.trending);

  return (
    <div className="container-x pb-16 pt-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Matbuot xizmati</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Yangiliklar</h1>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Yangiliklardan qidirish..."
                className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none focus:border-gold/60"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                  cat === c
                    ? "border-gold/50 bg-gold/15 text-gold"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-5">
            {list.map((n, i) => (
              <Reveal key={n.slug} delay={i * 0.05}>
                <article className="surface-card rounded-2xl p-6 transition-colors hover:border-gold/40">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-gold">
                      {n.category}
                    </span>
                    <span>{n.date}</span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="size-3.5" /> {n.views.toLocaleString("uz-UZ")}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold">{n.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{n.excerpt}</p>
                </article>
              </Reveal>
            ))}
            {list.length === 0 && (
              <p className="text-center text-muted-foreground">Yangilik topilmadi.</p>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <h3 className="inline-flex items-center gap-2 font-display font-semibold">
              <Flame className="size-4 text-gold" /> Ommabop
            </h3>
            <ul className="mt-4 space-y-4">
              {trending.map((n) => (
                <li key={n.slug} className="text-sm">
                  <p className="font-medium leading-snug">{n.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {n.views.toLocaleString("uz-UZ")} ko'rish
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <h3 className="font-display font-semibold">Yangiliklarga obuna</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Har hafta loyiha bo'yicha eng muhim yangiliklarni oling.
            </p>
            <input
              placeholder="Email manzilingiz"
              className="mt-4 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-gold/60"
            />
            <button className="mt-3 w-full rounded-xl bg-gradient-gold px-4 py-2.5 text-sm font-semibold text-gold-foreground">
              Obuna bo'lish
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
