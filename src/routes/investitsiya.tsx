import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/investitsiya")({
  head: () => ({
    meta: [
      { title: "Investitsiya imkoniyatlari — Yangi O'zbekiston" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston loyihasiga investitsiya: daromadlilik ko'rsatkichlari, to'lov rejalari, ipoteka va bo'lib to'lash shartlari.",
      },
      { property: "og:title", content: "Investitsiya imkoniyatlari — Yangi O'zbekiston" },
      {
        property: "og:description",
        content: "ROI, to'lov rejalari va investitsiya maslahatchisi bilan bog'lanish.",
      },
    ],
  }),
  component: Investment,
});

const plans = [
  {
    name: "Boshlang'ich",
    down: "30%",
    period: "12 oy",
    roi: "11%",
    perks: ["Turar joy maydonlari", "Oylik teng to'lov", "Bepul yuridik xizmat"],
  },
  {
    name: "Optimal",
    down: "50%",
    period: "24 oy",
    roi: "15%",
    perks: ["Savdo va ofis maydonlari", "Ijaraga topshirish xizmati", "Shaxsiy menejer"],
    featured: true,
  },
  {
    name: "Premium",
    down: "100%",
    period: "To'liq to'lov",
    roi: "18%",
    perks: ["Villa va penthouse", "Maksimal chegirma", "Prioritet tanlov"],
  },
];

function Investment() {
  const [amount, setAmount] = useState(100000);
  const [years, setYears] = useState(5);
  const roi = 0.15;
  const future = Math.round(amount * Math.pow(1 + roi, years));

  return (
    <div className="container-x pb-16 pt-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Investorlar uchun</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Investitsiya imkoniyatlari</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Yangi O'zbekiston hududidagi turar joy, savdo va ofis maydonlariga kapital kiritish
          shartlari, to'lov rejalari va kutilayotgan daromadlilik.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.07}>
            <div
              className={`surface-card h-full rounded-3xl p-7 ${
                p.featured ? "border-gold/50 shadow-glow" : ""
              }`}
            >
              {p.featured && (
                <span className="rounded-full bg-gradient-gold px-3 py-1 text-[11px] font-semibold text-gold-foreground">
                  Eng ommabop
                </span>
              )}
              <h2 className="mt-3 font-display text-2xl font-semibold">{p.name}</h2>
              <p className="mt-4 font-display text-4xl font-bold text-gradient-gold">{p.roi}</p>
              <p className="text-xs text-muted-foreground">yillik kutilayotgan daromadlilik</p>
              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Boshlang'ich to'lov</dt>
                  <dd className="font-medium">{p.down}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Muddat</dt>
                  <dd className="font-medium">{p.period}</dd>
                </div>
              </dl>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                {p.perks.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="surface-card mt-14 grid gap-8 rounded-3xl p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <h2 className="font-display text-2xl font-semibold">Daromad kalkulyatori</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Yillik 15% o'rtacha daromadlilik asosida taxminiy hisob-kitob.
            </p>

            <label className="mt-8 block text-sm text-muted-foreground">
              Investitsiya summasi: ${amount.toLocaleString("uz-UZ")}
            </label>
            <input
              type="range"
              min={20000}
              max={1000000}
              step={10000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-gold"
            />

            <label className="mt-6 block text-sm text-muted-foreground">Muddat: {years} yil</label>
            <input
              type="range"
              min={1}
              max={15}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-gold"
            />
          </div>

          <div className="glass grid place-items-center rounded-3xl p-8 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Taxminiy yakuniy qiymat</p>
              <p className="mt-3 font-display text-5xl font-bold text-gradient-gold">
                ${future.toLocaleString("uz-UZ")}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Sof foyda: ${(future - amount).toLocaleString("uz-UZ")}
              </p>
              <button
                onClick={() => toast.success("Maslahatchi tez orada siz bilan bog'lanadi")}
                className="mt-8 rounded-xl bg-gradient-gold px-6 py-3 font-semibold text-gold-foreground"
              >
                Maslahatchi bilan bog'lanish
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
