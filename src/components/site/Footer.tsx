import { Link } from "@tanstack/react-router";

import { ORDER_URL, PROFILE_URL, RESTAURANT } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="logo-mark font-display text-3xl">Exotic Taste</p>
            <p className="eyebrow mt-3 text-taupe">Cloud Kitchen · Delivery only</p>
            <p className="mt-6 max-w-sm text-sm text-stone/75">{RESTAURANT.address}</p>
          </div>

          <nav className="md:col-span-3">
            <p className="eyebrow text-taupe">Browse</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/menu" className="rule-link">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/story" className="rule-link">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="rule-link">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rule-link"
                >
                  Zomato
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-taupe">Order</p>
            <p className="mt-4 max-w-xs text-sm text-stone/80">
              Approx. {RESTAURANT.approxCost}. Rated {RESTAURANT.rating} on Zomato.
            </p>
            <p className="mt-3 text-sm text-stone/80">
              <a href={RESTAURANT.phoneHref} className="rule-link">
                {RESTAURANT.phone}
              </a>
            </p>
            <div className="mt-6">
              <ArrowCTA
                label="Order now"
                hoverLabel="Let's eat"
                href={ORDER_URL}
                variant="outline-light"
                orderTransition
              />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-ivory/15 pt-6 text-xs text-taupe sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Exotic Taste · FSSAI {RESTAURANT.fssai}</p>
          <p>Prices in INR. Menu subject to daily availability.</p>
        </div>
      </div>
    </footer>
  );
}
