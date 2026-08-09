import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowCTA } from "@/components/site/ArrowCTA";
import { ORDER_URL, PROFILE_URL, RESTAURANT } from "@/data/menu";

const title = "Contact & Ordering — Exotic Taste";
const description =
  "Order Exotic Taste on Zomato. Delivery-only cloud kitchen in Sector 49, Noida.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 pb-28 pt-32 sm:px-10 md:pb-36 md:pt-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-brass">Contact</p>
            <h1 className="font-display mt-6 text-[2.6rem] leading-[1.08] md:text-[4.25rem]">
              Delivery only.
              <br />
              Order on Zomato.
            </h1>
            <p className="mt-8 max-w-md text-sm text-muted-foreground">
              Exotic Taste is a cloud kitchen — no dining room. Place your order on
              Zomato, or call the kitchen if you need to check something.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowCTA
                label="Order now"
                hoverLabel="Let's eat"
                href={ORDER_URL}
                variant="dark"
                orderTransition
              />
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark"
              >
                Zomato profile
              </a>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <dl className="space-y-6 border-t border-border pt-8 text-sm">
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Address</dt>
                <dd className="mt-2 text-muted-foreground">{RESTAURANT.address}</dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Phone</dt>
                <dd className="mt-2">
                  <a
                    href={RESTAURANT.phoneHref}
                    className="rule-link text-muted-foreground"
                  >
                    {RESTAURANT.phone}
                  </a>
                </dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Approx. cost</dt>
                <dd className="mt-2 text-muted-foreground">{RESTAURANT.approxCost}</dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Delivery rating</dt>
                <dd className="mt-2 text-muted-foreground">
                  {RESTAURANT.rating} on Zomato
                </dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Cuisines</dt>
                <dd className="mt-2 text-muted-foreground">
                  {RESTAURANT.cuisines.join(" · ")}
                </dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">FSSAI</dt>
                <dd className="mt-2 tabular-nums text-muted-foreground">
                  {RESTAURANT.fssai}
                </dd>
              </div>
            </dl>
            <Link to="/menu" className="btn-outline-dark mt-8">
              Browse the Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
