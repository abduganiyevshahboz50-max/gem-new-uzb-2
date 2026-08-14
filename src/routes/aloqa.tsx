import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/aloqa")({
  head: () => ({
    meta: [
      { title: "Aloqa — Yangi O'zbekiston" },
      {
        name: "description",
        content:
          "Yangi O'zbekiston loyihasi axborot markazi bilan bog'laning: manzil, telefon, elektron pochta va murojaat shakli.",
      },
      { property: "og:title", content: "Aloqa — Yangi O'zbekiston" },
      { property: "og:description", content: "Savollaringiz bo'yicha biz bilan bog'laning." },
    ],
  }),
  component: Contact,
});

const faq = [
  {
    q: "Obyektlarni qanday sotib olish mumkin?",
    a: "Har bir obyekt sahifasidagi so'rov shakli orqali murojaat qoldiring — menejer 24 soat ichida bog'lanadi.",
  },
  {
    q: "Bo'lib to'lash imkoniyati bormi?",
    a: "Ha, 12 oydan 24 oygacha muddatga foizsiz bo'lib to'lash dasturlari amal qiladi.",
  },
  {
    q: "Chet el fuqarolari sotib ola oladimi?",
    a: "Ha, amaldagi qonunchilik doirasida chet el fuqarolari uchun ham imkoniyat mavjud.",
  },
];

function Contact() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="container-x pb-16 pt-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.24em] text-gold">Aloqa</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Biz bilan bog'laning</h1>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Murojaatingiz yuborildi. Rahmat!");
              (e.target as HTMLFormElement).reset();
            }}
            className="surface-card space-y-4 rounded-3xl p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Ismingiz"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/60"
              />
              <input
                required
                placeholder="Telefon raqamingiz"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/60"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/60"
            />
            <textarea
              required
              rows={6}
              placeholder="Xabaringiz"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/60"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-gold px-6 py-3 font-semibold text-gold-foreground transition-transform hover:scale-[1.02]"
            >
              Xabar yuborish
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface-card space-y-5 rounded-3xl p-7 text-sm">
            {[
              { icon: MapPin, label: "Manzil", value: "Yangi O'zbekiston, Markaziy mahalla, 1" },
              { icon: Phone, label: "Telefon", value: "+998 71 200 00 00" },
              { icon: Mail, label: "Email", value: "info@yangiozbekiston.uz" },
              { icon: Clock, label: "Ish vaqti", value: "Dush–Shan, 09:00–18:00" },
            ].map((c) => (
              <div key={c.label} className="flex gap-3">
                <c.icon className="mt-0.5 size-4 shrink-0 text-gold" />
                <div>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  <p className="font-medium">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <section className="mt-16">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold">Ko'p beriladigan savollar</h2>
        </Reveal>
        <div className="mt-6 space-y-3">
          {faq.map((f, i) => (
            <div key={f.q} className="surface-card overflow-hidden rounded-2xl">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-medium"
              >
                {f.q}
                <span className="text-gold">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <p className="px-6 pb-5 text-sm text-muted-foreground">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
