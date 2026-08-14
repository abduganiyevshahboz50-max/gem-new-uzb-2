import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Download,
  Heart,
  MapPin,
  Ruler,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";
import { ObjectCard } from "@/components/site/ObjectCard";
import {
  categoryLabel,
  formatArea,
  getObject,
  objects,
  objectImage,
  statusLabel,
  type SiteObject,
} from "@/data/objects";

export const Route = createFileRoute("/obyektlar/$slug")({
  loader: ({ params }) => {
    const object = getObject(params.slug);
    if (!object) throw notFound();
    return { object };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Obyekt topilmadi" }, { name: "robots", content: "noindex" }] };
    }
    const o = loaderData.object;
    return {
      meta: [
        { title: `${o.name} — Yangi O'zbekiston` },
        { name: "description", content: o.tagline + ". " + o.description.slice(0, 120) },
        { property: "og:title", content: `${o.name} — Yangi O'zbekiston` },
        { property: "og:description", content: o.tagline },
      ],
    };
  },
  component: ObjectDetail,
});

function ObjectDetail() {
  const { object } = Route.useLoaderData() as { object: SiteObject };
  const [fav, setFav] = useState(false);
  const image = objectImage(object);
  const related = objects
    .filter((o) => o.category === object.category && o.slug !== object.slug)
    .slice(0, 3);

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) await navigator.share({ title: object.name, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Havola nusxalandi");
      }
    } catch {
      toast.error("Ulashib bo'lmadi");
    }
  };

  const facts = [
    { icon: MapPin, label: "Joylashuv", value: object.district },
    { icon: Ruler, label: "Maydon", value: formatArea(object.area) },
    { icon: Building2, label: "Qavatlar", value: object.floors ? `${object.floors} qavat` : "—" },
    { icon: CalendarDays, label: "Topshirish", value: object.completion },
  ];

  return (
    <div className="pb-16">
      <section className="relative h-[70svh] min-h-[26rem] overflow-hidden">
        <img
          src={image}
          alt={object.name}
          width={1280}
          height={860}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="container-x relative flex h-full flex-col justify-end pb-12">
          <Link
            to="/obyektlar"
            className="mb-6 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-gold"
          >
            <ArrowLeft className="size-4" /> Katalogga qaytish
          </Link>
          <div className="flex flex-wrap gap-2">
            <span className="glass rounded-full px-3 py-1 text-xs text-gold">
              {categoryLabel(object.category)}
            </span>
            <span className="glass rounded-full px-3 py-1 text-xs text-emerald">
              {statusLabel(object.status)}
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">{object.name}</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">{object.tagline}</p>
        </div>
      </section>

      <div className="container-x mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-10">
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="surface-card rounded-2xl p-5">
                <f.icon className="size-4 text-gold" />
                <p className="mt-3 text-xs text-muted-foreground">{f.label}</p>
                <p className="mt-1 text-sm font-semibold">{f.value}</p>
              </div>
            ))}
          </Reveal>

          <Reveal>
            <div className="surface-card rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">Qurilish jarayoni</h2>
                <span className="font-display text-3xl font-bold text-gradient-gold">
                  {object.progress}%
                </span>
              </div>
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-gold"
                  style={{ width: `${object.progress}%` }}
                />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Buyurtmachi: {object.developer} · Rejalashtirilgan topshirish: {object.completion}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Obyekt haqida</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{object.description}</p>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Qulayliklar</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {object.facilities.map((f) => (
                <li key={f} className="surface-card rounded-xl px-4 py-3 text-sm">
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Galereya</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <img
                  key={i}
                  src={image}
                  alt={`${object.name} surati ${i + 1}`}
                  loading="lazy"
                  width={1280}
                  height={860}
                  className={`w-full rounded-2xl border border-border object-cover ${
                    i === 0 ? "aspect-[4/5] sm:col-span-2 sm:aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                />
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Joylashuv</h2>
            <div className="surface-card relative mt-4 h-72 overflow-hidden rounded-3xl">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <span
                className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center"
                style={{ left: `${object.coords.x}%`, top: `${object.coords.y}%` }}
              >
                <span className="absolute size-10 animate-ping rounded-full bg-gold/30" />
                <span className="relative size-4 rounded-full border-2 border-background bg-gold" />
              </span>
              <span className="glass absolute bottom-4 left-4 rounded-xl px-4 py-2 text-sm">
                {object.district}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {object.nearby.map((n) => (
                <span
                  key={n}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {n}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="surface-card rounded-3xl p-6">
            {object.priceFrom ? (
              <>
                <p className="text-xs text-muted-foreground">Narx</p>
                <p className="font-display text-3xl font-bold text-gradient-gold">
                  ${object.priceFrom.toLocaleString("uz-UZ")}
                  <span className="text-base font-medium text-muted-foreground">/m²</span>
                </p>
              </>
            ) : (
              <p className="font-display text-xl font-semibold">Ijtimoiy obyekt</p>
            )}

            <div className="mt-5 space-y-3">
              <input
                placeholder="Ismingiz"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-gold/60"
              />
              <input
                placeholder="Telefon raqamingiz"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-gold/60"
              />
              <textarea
                rows={3}
                placeholder="Savolingiz"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-gold/60"
              />
              <button
                onClick={() => toast.success("So'rovingiz qabul qilindi. Tez orada bog'lanamiz.")}
                className="w-full rounded-xl bg-gradient-gold px-4 py-3 font-semibold text-gold-foreground"
              >
                So'rov yuborish
              </button>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setFav((v) => !v)}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                  fav
                    ? "border-gold/50 bg-gold/10 text-gold"
                    : "border-border text-muted-foreground"
                }`}
              >
                <Heart className={`size-4 ${fav ? "fill-current" : ""}`} /> Saqlash
              </button>
              <button
                onClick={share}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground"
              >
                <Share2 className="size-4" /> Ulashish
              </button>
            </div>

            <button
              onClick={() => toast.info("Hujjatlar to'plami tayyorlanmoqda")}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <Download className="size-4" /> Buklet va hujjatlar
            </button>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x mt-20">
          <h2 className="font-display text-2xl font-semibold">O'xshash obyektlar</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((o, i) => (
              <ObjectCard key={o.slug} object={o} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
