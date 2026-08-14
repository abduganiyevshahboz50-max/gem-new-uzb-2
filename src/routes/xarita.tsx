import { createFileRoute } from "@tanstack/react-router";
import { InteractiveMap } from "@/components/site/InteractiveMap";
import { Reveal } from "@/components/site/Reveal";
import { categories, objects } from "@/data/objects";

export const Route = createFileRoute("/xarita")({
  head: () => ({
    meta: [
      { title: "Interaktiv xarita — Yangi O'zbekiston" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston bosh rejasi interaktiv xaritada: obyektlarni kategoriya bo'yicha filtrlang va belgini bosib batafsil ma'lumot oling.",
      },
      { property: "og:title", content: "Interaktiv xarita — Yangi O'zbekiston" },
      {
        property: "og:description",
        content: "Hudud bosh rejasi va barcha obyektlar joylashuvi.",
      },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  return (
    <div className="container-x pb-16 pt-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Bosh reja</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Interaktiv xarita</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Hududdagi {objects.length} ta obyekt {categories.length} yo'nalish bo'yicha guruhlangan.
          Belgini bosib obyekt sahifasiga o'ting.
        </p>
      </Reveal>

      <div className="mt-10">
        <InteractiveMap height="h-[40rem]" />
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const count = objects.filter((o) => o.category === c.key).length;
          return (
            <div key={c.key} className="surface-card rounded-2xl p-5">
              <p className="font-display text-2xl font-bold text-gradient-gold">{count}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
