import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border bg-card/40">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center overflow-hidden rounded-xl bg-gradient-royal">
              <img
                src="/new-uzb-logo.jpg"
                alt="Yangi O'zbekiston icon"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-display text-lg font-semibold">Yangi O'zbekiston</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Yangi O'zbekiston — zamonaviy turar joy, ta'lim, sog'liqni saqlash, sport va biznes
            obyektlarini yagona aqlli shahar konsepsiyasida birlashtirgan yirik shaharsozlik
            loyihasi.
          </p>
          <div className="mt-6 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-gold" /> Yangi O'zbekiston, Markaziy mahalla, 1
            </p>
            <p className="flex items-center gap-2">
              <Phone className="size-4 text-gold" /> +998 71 200 00 00
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4 text-gold" /> info@yangiozbekiston.uz
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Bo'limlar
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/obyektlar", label: "Barcha obyektlar" },
              { to: "/xarita", label: "Interaktiv xarita" },
              { to: "/galereya", label: "Galereya" },
              { to: "/yangiliklar", label: "Yangiliklar" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Hamkorlik
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/investitsiya", label: "Investitsiya" },
              { to: "/aloqa", label: "Bog'lanish" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Yangi O'zbekiston. Barcha huquqlar himoyalangan.</p>
        <p>Kelajak bugundan quriladi</p>
      </div>
    </footer>
  );
}
