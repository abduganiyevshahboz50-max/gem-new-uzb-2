import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Building2, Leaf, Users, Sparkles } from "lucide-react";
import heroCity from "@/assets/hero-city.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { ObjectCard } from "@/components/site/ObjectCard";
import { InteractiveMap } from "@/components/site/InteractiveMap";
import { categories, objects, objectImage } from "@/data/objects";
import { news } from "@/data/news";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yangi O'zbekiston — kelajak shahri obyektlari" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston loyihasi: turar joy majmualari, biznes markazlar, maktablar, shifoxonalar, parklar va sport inshootlari bo'yicha to'liq ma'lumot.",
      },
      { property: "og:title", content: "Yangi O'zbekiston — kelajak shahri obyektlari" },
      {
        property: "og:description",
        content:
          "24 ta yirik obyekt, qurilish jarayoni, interaktiv xarita va investitsiya imkoniyatlari.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { label: "Umumiy maydon, gektar", value: 1250, suffix: "" },
  { label: "Yirik obyektlar", value: objects.length, suffix: "" },
  { label: "Yashil hudud, %", value: 42, suffix: "" },
  { label: "Yangi ish o'rinlari", value: 86000, suffix: "" },
];

const timeline = [
  {
    year: "2024",
    title: "Bosh reja tasdiqlandi",
    text: "1250 gektar hudud uchun master-plan qabul qilindi.",
  },
  {
    year: "2025",
    title: "Birinchi navbat",
    text: "Milliy bog', sayr ko'chasi va metro bekati ochildi.",
  },
  {
    year: "2026",
    title: "Faol qurilish",
    text: "18 ta obyekt bir vaqtda quriladi, 74% ish bajarildi.",
  },
  {
    year: "2028",
    title: "To'liq ishga tushish",
    text: "Barcha ijtimoiy va transport infratuzilmasi yakunlanadi.",
  },
];

const testimonials = [
  {
    name: "Dilshod Rahimov",
    role: "Investor, Retail Invest",
    text: "Hududning shaffof rejalashtirilishi va infratuzilma sur'ati investitsiya qarorini osonlashtirdi.",
  },
  {
    name: "Nilufar Karimova",
    role: "Bulvar Residence rezidenti",
    text: "Bolalar maktabgacha 5 daqiqa, park esa uy oldida. Shahar shu tarzda qurilishi kerak edi.",
  },
  {
    name: "Sardor Ubaydullayev",
    role: "Bosh me'mor",
    text: "Har bir kvartal piyodalar uchun mo'ljallangan — bu bizning asosiy tamoyilimiz.",
  },
];

const partners = [
  "Yangi O'zbekiston Development",
  "Smart Systems",
  "Olympic Construction",
  "Retail Invest",
  "MedBuild Group",
  "Infra Uzbekistan",
];

function Home() {
  const featured = [...objects].sort((a, b) => b.popularity - a.popularity).slice(0, 6);
  const construction = objects
    .filter((o) => o.status === "qurilmoqda")
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <img
          src={heroCity}
          alt="Yangi O'zbekiston shahri panoramasi"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="pointer-events-none absolute inset-0">
          {[...Array(18)].map((_, i) => (
            <span
              key={i}
              className="absolute size-1 rounded-full bg-gold/60 animate-float"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 90}%`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>

        <div className="container-x relative pb-20 pt-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-gold"
          >
            <Sparkles className="size-3.5" /> Kelajak shahri
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Yangi <span className="text-gradient-gold">O'zbekiston</span> — bugun quriladigan
            kelajak
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            1250 gektarlik aqlli shahar: turar joy majmualari, biznes markazlar, universitetlar,
            shifoxonalar, parklar va sport inshootlari — barchasi bir hududda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link
              to="/obyektlar"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-gold px-6 py-3.5 font-semibold text-gold-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              Obyektlarni ko'rish <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/xarita"
              className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-medium transition-colors hover:text-gold"
            >
              Interaktiv xarita
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-x -mt-16 relative z-10">
        <div className="surface-card grid grid-cols-2 gap-6 rounded-3xl p-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-gradient-gold sm:text-4xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Yo'nalishlar</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold">Shaharning barcha qatlamlari</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.key} delay={i * 0.05}>
              <Link
                to="/obyektlar"
                search={{ kategoriya: c.key }}
                className="group relative block h-52 overflow-hidden rounded-3xl border border-border"
              >
                <img
                  src={c.image}
                  alt={c.label}
                  loading="lazy"
                  width={1280}
                  height={860}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                  <span className="font-display font-semibold">{c.label}</span>
                  <ArrowUpRight className="size-4 text-gold opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MAP */}
      <section className="container-x py-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Interaktiv xarita</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold">Obyektlarni xaritada toping</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Kategoriya bo'yicha filtrlang va belgini bosib obyekt sahifasiga o'ting.
          </p>
        </Reveal>
        <div className="mt-8">
          <InteractiveMap />
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-x py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-gold">Mashhur obyektlar</p>
            <h2 className="mt-3 text-4xl font-bold">Eng ko'p qiziqish uyg'otgan loyihalar</h2>
          </div>
          <Link
            to="/obyektlar"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-glow hover:text-gold"
          >
            Barchasi <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((o, i) => (
            <ObjectCard key={o.slug} object={o} index={i} />
          ))}
        </div>
      </section>

      {/* CONSTRUCTION PROGRESS */}
      <section className="border-y border-border bg-card/30 py-24">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.24em] text-gold">Qurilish jarayoni</p>
            <h2 className="mt-3 text-4xl font-bold">Real vaqtdagi bajarilish darajasi</h2>
          </Reveal>
          <div className="mt-10 space-y-5">
            {construction.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.05}>
                <Link
                  to="/obyektlar/$slug"
                  params={{ slug: o.slug }}
                  className="surface-card flex flex-col gap-4 rounded-2xl p-6 transition-colors hover:border-gold/40 sm:flex-row sm:items-center"
                >
                  <img
                    src={objectImage(o)}
                    alt={o.name}
                    loading="lazy"
                    width={1280}
                    height={860}
                    className="h-20 w-full rounded-xl object-cover sm:w-32"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{o.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {o.completion} · {o.developer}
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-royal"
                        style={{ width: `${o.progress}%` }}
                      />
                    </div>
                  </div>
                  <span className="font-display text-2xl font-bold text-gradient-gold">
                    {o.progress}%
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="container-x py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Vaqt chizig'i</p>
          <h2 className="mt-3 text-4xl font-bold">Loyiha bosqichlari</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.08}>
              <div className="relative surface-card h-full rounded-2xl p-6">
                <span className="font-display text-3xl font-bold text-gradient-royal">
                  {t.year}
                </span>
                <h3 className="mt-3 font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section className="container-x py-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-gold">Yangiliklar</p>
            <h2 className="mt-3 text-4xl font-bold">Hudud hayotidan</h2>
          </div>
          <Link
            to="/yangiliklar"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-glow hover:text-gold"
          >
            Barcha yangiliklar <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {news.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i * 0.06}>
              <article className="surface-card h-full rounded-2xl p-6">
                <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] text-gold">
                  {n.category}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{n.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{n.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {n.date} · {n.views.toLocaleString("uz-UZ")} ko'rish
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INVESTOR */}
      <section className="container-x py-24">
        <Reveal>
          <div className="surface-card relative overflow-hidden rounded-3xl p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-gold/20 blur-[100px]" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-gold">Investorlar uchun</p>
                <h2 className="mt-3 text-4xl font-bold">Yiliga 18% gacha daromadlilik</h2>
                <p className="mt-4 text-muted-foreground">
                  Turar joy, savdo va ofis maydonlariga investitsiya kiritish, bo'lib to'lash va
                  ipoteka dasturlari mavjud.
                </p>
                <Link
                  to="/investitsiya"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-gold px-6 py-3.5 font-semibold text-gold-foreground transition-transform hover:scale-[1.03]"
                >
                  Investitsiya shartlari <ArrowRight className="size-4" />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Building2, label: "Obyektlar", value: "24" },
                  { icon: Users, label: "Aholi", value: "180k" },
                  { icon: Leaf, label: "Yashil", value: "42%" },
                ].map((c) => (
                  <div key={c.label} className="glass rounded-2xl p-5 text-center">
                    <c.icon className="mx-auto size-5 text-gold" />
                    <p className="mt-3 font-display text-2xl font-bold">{c.value}</p>
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x pb-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Fikrlar</p>
          <h2 className="mt-3 text-4xl font-bold">Rezidentlar va hamkorlar</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <figure className="surface-card h-full rounded-2xl p-6">
                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-5">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-xs text-muted-foreground">{t.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PARTNERS */}
      <section className="container-x py-16">
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 rounded-3xl border border-border px-8 py-10">
            {partners.map((p) => (
              <span
                key={p}
                className="font-display text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
