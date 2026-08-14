import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, Play, Rotate3d, Images } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { categories, objects, objectImage } from "@/data/objects";

const tabs = [
  { key: "foto", label: "Fotogalereya", icon: Images },
  { key: "dron", label: "Dron suratlari", icon: Camera },
  { key: "video", label: "Videolar", icon: Play },
  { key: "360", label: "360° ko'rinish", icon: Rotate3d },
] as const;

export const Route = createFileRoute("/galereya")({
  head: () => ({
    meta: [
      { title: "Galereya — Yangi O'zbekiston" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston obyektlarining fotosuratlari, dron kadrlari, videolari va 360 daraja ko'rinishlari.",
      },
      { property: "og:title", content: "Galereya — Yangi O'zbekiston" },
      {
        property: "og:description",
        content: "Hudud obyektlarining foto, dron, video va 360° materiallari.",
      },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("foto");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items = objects.slice(0, tab === "video" ? 8 : objects.length);

  return (
    <div className="container-x pb-16 pt-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Vizual materiallar</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Galereya</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Obyektlarning eng so'nggi suratlari, havodan olingan kadrlar va panorama ko'rinishlari.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
              tab === t.key
                ? "border-gold/50 bg-gold/15 text-gold"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            <t.icon className="size-4" /> {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((o, i) => (
          <Reveal key={o.slug} delay={Math.min(i * 0.04, 0.3)}>
            <button
              onClick={() => setLightbox(objectImage(o))}
              className={`group relative block w-full overflow-hidden rounded-2xl border border-border ${
                i % 5 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}
            >
              <img
                src={objectImage(o)}
                alt={`${o.name} — ${tab}`}
                loading="lazy"
                width={1280}
                height={860}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              {tab === "video" && (
                <span className="glass absolute inset-0 m-auto grid size-14 place-items-center rounded-full">
                  <Play className="size-5 text-gold" />
                </span>
              )}
              {tab === "360" && (
                <span className="glass absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] text-gold">
                  360°
                </span>
              )}
              <span className="absolute inset-x-4 bottom-4 text-left text-sm font-medium">
                {o.name}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-4">
        {categories.slice(0, 4).map((c) => (
          <div key={c.key} className="surface-card rounded-2xl p-5 text-sm text-muted-foreground">
            {c.label} bo'yicha{" "}
            <span className="font-semibold text-foreground">
              {objects.filter((o) => o.category === c.key).length * 12}
            </span>{" "}
            material
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[60] grid place-items-center bg-background/90 p-6 backdrop-blur-xl"
        >
          <img
            src={lightbox}
            alt="Kattalashtirilgan surat"
            className="max-h-[80vh] w-auto rounded-2xl border border-border object-contain"
          />
        </div>
      )}
    </div>
  );
}
