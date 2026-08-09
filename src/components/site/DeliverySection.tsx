import { ORDER_URL, RESTAURANT } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";
import { Reveal } from "./Reveal";

export function DeliverySection() {
  return (
    <section className="relative bg-ivory">
      {/* Continuity from Still Hungry */}
      <div className="pointer-events-none absolute inset-x-0 -top-12 h-12 bg-gradient-to-b from-cocoa/30 to-transparent" />
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 md:py-32">
        <Reveal className="grid gap-12 border-t border-border pt-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-brass">Delivery</p>
            <h2 className="font-display mt-6 text-[2.2rem] leading-[1.12] md:text-[3.25rem]">
              Cooked to order,
              <br />
              sent out warm.
            </h2>
            <p className="mt-6 max-w-md text-sm text-muted-foreground">
              {RESTAURANT.address}
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <dl className="space-y-6 text-sm">
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Phone</dt>
                <dd className="mt-2">
                  <a href={RESTAURANT.phoneHref} className="rule-link text-muted-foreground">
                    {RESTAURANT.phone}
                  </a>
                </dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Approx. cost</dt>
                <dd className="mt-2 text-muted-foreground">{RESTAURANT.approxCost}</dd>
              </div>
              <div className="border-b border-border pb-4">
                <dt className="eyebrow text-taupe">Rating</dt>
                <dd className="mt-2 text-muted-foreground">
                  {RESTAURANT.rating} on Zomato
                </dd>
              </div>
            </dl>
            <div className="mt-8">
              <ArrowCTA
                label="Order now"
                hoverLabel="Let's eat"
                href={ORDER_URL}
                variant="dark"
                orderTransition
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
