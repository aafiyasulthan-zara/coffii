import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import heroCartoon from "@/assets/hero-coffee-cartoon.png.asset.json";
import specialCartoon from "@/assets/special-coffee-sandwich-cartoon.png.asset.json";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import {
  FILTERS,
  FIRST_FILTER,
  MENU_ITEMS,
  filterMenu,
  isMenuFilter,
  type MenuFilter,
} from "@/lib/menu";

const TITLE = "Kaapi Corner | Fresh filter coffee, warm conversations";
const DESCRIPTION =
  "Kaapi Corner café: see our menu, today's special and opening hours. Open every day, 7 AM to 10 PM.";

export const Route = createFileRoute("/")({
  validateSearch: (search): { filter?: MenuFilter } => {
    const filter = search["filter"];
    return isMenuFilter(filter) && filter !== FIRST_FILTER ? { filter } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#special", label: "Today's Special" },
  { href: "#menu", label: "Menu" },
  { href: "#hours", label: "Hours" },
  { href: "#contact", label: "Contact" },
];

function Index() {
  useReveal();
  const navigate = Route.useNavigate();
  const { filter = FIRST_FILTER } = Route.useSearch();
  const [navOpen, setNavOpen] = useState(false);
  const items = filterMenu(MENU_ITEMS, filter);

  const setFilter = (value: MenuFilter) => {
    void navigate({
      to: ".",
      search: value === FIRST_FILTER ? {} : { filter: value },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="font-heading text-2xl font-bold">
            <span aria-hidden="true">☕ </span>Kaapi Corner
          </a>
          <Button
            variant="outline"
            size="sm"
            className="md:hidden"
            aria-expanded={navOpen}
            aria-controls="site-nav"
            onClick={() => setNavOpen((open) => !open)}
          >
            {navOpen ? "Close" : "Menu ☰"}
          </Button>
          <nav
            id="site-nav"
            aria-label="Main"
            className={`${navOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-border bg-background p-4 md:static md:flex md:flex-row md:gap-2 md:border-0 md:p-0`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setNavOpen(false)}
                className="rounded-md px-3 py-2 font-semibold transition-colors hover:bg-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-24">
            <div className="text-center md:text-left">
              <p className="mb-4 inline-block rounded-full border border-border bg-secondary px-4 py-1 text-sm font-semibold">
                Open every day · 7 AM to 10 PM
              </p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Fresh filter coffee, warm conversations
              </h1>
              <p className="mx-auto mt-5 max-w-md text-lg md:mx-0">
                Welcome to Kaapi Corner, a café for students, families and office workers.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 h-12 rounded-full px-8 text-base font-bold shadow-[var(--shadow-glow)]"
              >
                <a href="#menu">See Our Menu</a>
              </Button>
            </div>
            <img
              src={heroCartoon.url}
              alt="Cartoon of a smiling filter coffee tumbler with dancing coffee beans"
              width={1254}
              height={1254}
              fetchPriority="high"
              className="bob mx-auto w-full max-w-sm mix-blend-lighten md:max-w-md"
            />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="reveal mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-5xl" aria-hidden="true">
            🫘☕🫘
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">About Us</h2>
          <p className="mt-5 text-lg">
            Kaapi Corner is a friendly café where students, families and office workers come
            for fresh filter coffee and warm conversations.
          </p>
          <p className="mt-3 text-lg">Add details here.</p>
        </section>

        {/* TODAY'S SPECIAL SECTION */}
        <section id="special" className="reveal px-4 py-8">
          <div
            className="mx-auto grid max-w-5xl items-center gap-6 rounded-3xl border border-border p-6 sm:p-10 md:grid-cols-2"
            style={{ backgroundImage: "var(--gradient-band)" }}
          >
            <img
              src={specialCartoon.url}
              alt="Cartoon of a filter coffee and a veg sandwich giving a high five"
              width={1254}
              height={1254}
              loading="lazy"
              className="mx-auto w-full max-w-xs rounded-2xl"
            />
            <div className="text-center md:text-left">
              <p className="text-sm font-bold uppercase tracking-widest">⭐ Today's Special</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Filter Coffee with Veg Sandwich
              </h2>
              <p className="mt-4 font-heading text-5xl font-bold">Rs. 100</p>
            </div>
          </div>
        </section>

        {/* MENU SECTION */}
        <section id="menu" className="reveal mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Our Menu</h2>
          <div
            role="group"
            aria-label="Filter menu"
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            {FILTERS.map((option) => (
              <Button
                key={option.value}
                variant={filter === option.value ? "default" : "outline"}
                aria-pressed={filter === option.value}
                onClick={() => setFilter(option.value)}
                className="h-11 rounded-full px-6 text-base font-bold"
              >
                {option.label}
              </Button>
            ))}
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li
                key={item.name}
                className="lift rounded-2xl border border-border bg-card p-6 text-center text-card-foreground"
              >
                <p className="text-6xl" aria-hidden="true">
                  {item.emoji}
                </p>
                <h3 className="mt-4 text-2xl font-semibold">{item.name}</h3>
                <p className="mt-2 font-heading text-3xl font-bold">Rs. {item.price}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm font-semibold">
                  <span
                    aria-hidden="true"
                    className={`size-2.5 rounded-full ${item.type === "veg" ? "bg-veg" : "bg-nonveg"}`}
                  />
                  {item.type === "veg" ? "Veg" : "Non-veg"}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* OPENING HOURS SECTION */}
        <section id="hours" className="reveal px-4 py-8">
          <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
            <p className="text-5xl" aria-hidden="true">
              ⏰
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Opening Hours</h2>
            <p className="mt-5 text-xl font-semibold">Open every day</p>
            <p className="mt-1 font-heading text-4xl font-bold">7 AM to 10 PM</p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="reveal mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Contact</h2>
          <p className="mt-4 text-center text-lg">Come and say hello. We would love to see you.</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { emoji: "📍", label: "Address" },
              { emoji: "📞", label: "Phone" },
              { emoji: "✉️", label: "Email" },
            ].map((detail) => (
              <div
                key={detail.label}
                className="lift rounded-2xl border border-border bg-card p-6 text-center"
              >
                <p className="text-4xl" aria-hidden="true">
                  {detail.emoji}
                </p>
                <dt className="mt-3 font-heading text-xl font-semibold">{detail.label}</dt>
                <dd className="mt-1">Add details here</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border px-4 py-8 text-center">
        <p className="font-heading text-xl font-bold">
          <span aria-hidden="true">☕ </span>Kaapi Corner
        </p>
        <p className="mt-2 text-sm">Fresh filter coffee, warm conversations.</p>
      </footer>
    </div>
  );
}
