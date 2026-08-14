import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/obyektlar", label: "Obyektlar" },
  { to: "/xarita", label: "Xarita" },
  { to: "/galereya", label: "Galereya" },
  { to: "/yangiliklar", label: "Yangiliklar" },
  { to: "/investitsiya", label: "Investitsiya" },
  { to: "/aloqa", label: "Aloqa" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`container-x flex items-center justify-between rounded-2xl transition-all duration-500 ${
          scrolled ? "glass shadow-elegant py-2.5" : "border border-transparent py-4"
        }`}
      >
        <Link to="/" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center overflow-hidden rounded-xl bg-gradient-royal shadow-glow">
            <img
              src="/new-uzb-logo.jpg"
              alt="Yangi O'zbekiston icon"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-semibold tracking-tight">
              Yangi O'zbekiston
            </span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Kelajak shahri
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-gold" }}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/investitsiya"
            className="hidden rounded-xl bg-gradient-gold px-4 py-2 text-sm font-semibold text-gold-foreground transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            Investor bo'lish
          </Link>
          <button
            aria-label="Menyu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-xl border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="container-x mt-2 lg:hidden">
          <nav className="glass flex flex-col rounded-2xl p-2">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-gold" }}
                className="rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
