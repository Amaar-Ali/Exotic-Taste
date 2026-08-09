import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { ORDER_URL } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/story", label: "Our Story" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = !isHome || scrolled;

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid
          ? "border-b border-border bg-ivory/95 text-charcoal backdrop-blur-sm"
          : "text-ivory",
      ].join(" ")}
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:px-10 md:grid-cols-12 md:py-5">
        <Link
          to="/"
          className="logo-mark font-display min-w-0 truncate text-xl tracking-tight md:col-span-4 md:text-[1.35rem]"
        >
          Exotic Taste
        </Link>

        <nav className="hidden items-center justify-center gap-9 md:col-span-4 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="eyebrow rule-link"
              activeProps={{ "data-active": "true" } as never}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden justify-end md:col-span-4 md:flex">
          <ArrowCTA
            label="Order Now"
            hoverLabel="Let's eat"
            href={ORDER_URL}
            variant={solid ? "dark" : "outline-light"}
            className="!py-3"
            orderTransition
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="eyebrow shrink-0 justify-self-end md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-border/40 bg-ivory px-6 pb-8 pt-6 text-charcoal md:hidden"
      >
        <nav className="flex flex-col">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-display border-b border-border py-4 text-2xl"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-dark mt-6 w-full"
        >
          Order Now
        </a>
      </div>
    </header>
  );
}
