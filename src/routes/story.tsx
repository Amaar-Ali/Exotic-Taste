import { createFileRoute, Link } from "@tanstack/react-router";

import { StorySection } from "@/components/site/StorySection";
import frame04 from "@/assets/frame-04.jpg";

const title = "Our Story — Exotic Taste";
const description =
  "Exotic Taste is a cloud kitchen cooking familiar Indian comfort food to order — thalis, dal, paneer, chaat and parathas, made for delivery.";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/story" },
    ],
    links: [{ rel: "canonical", href: "/story" }],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 pt-32 sm:px-10 md:pt-40">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow text-brass">Our Story</p>
            <h1 className="font-display mt-6 text-[2.6rem] leading-[1.06] md:text-[4.5rem]">
              Food worth slowing down for.
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pb-3">
            <p className="text-sm text-muted-foreground">
              We are a cloud kitchen — no dining room, no theatre. The work goes into
              the cooking and into the delivery.
            </p>
          </div>
        </div>

        <figure className="img-hover mt-16 md:mt-20">
          <img
            src={frame04}
            alt="An Indian meal spread of parathas, dal, paneer curry and lassi on dark stone"
            width={1600}
            height={1008}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover md:aspect-[16/7]"
          />
        </figure>
      </div>

      <div className="mt-20 md:mt-28">
        <StorySection />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 md:py-32">
        <div className="grid gap-10 border-t border-border pt-10 md:grid-cols-12">
          <h2 className="font-display text-3xl md:col-span-5 md:text-4xl">
            How we cook
          </h2>
          <div className="space-y-5 text-sm text-muted-foreground md:col-span-6 md:col-start-7">
            <p>
              Dal is given time rather than shortcuts. Parathas are rolled and cooked
              when the order comes in. Paneer gravies are finished, not reheated.
            </p>
            <p>
              The menu is deliberately short enough that we can make all of it
              properly, and wide enough to cover a weekday lunch, a fast-day meal or a
              late craving.
            </p>
            <Link to="/menu" className="btn-outline-dark mt-2">
              See the Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
