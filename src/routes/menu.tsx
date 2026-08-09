import { createFileRoute } from "@tanstack/react-router";

import { MenuBrowser } from "@/components/site/MenuBrowser";
import { ArrowCTA } from "@/components/site/ArrowCTA";
import { ORDER_URL } from "@/data/menu";

const title = "Menu — Exotic Taste";
const description =
  "The full Exotic Taste menu: starters and chaat, thalis, paneer and main course, parathas, macaroni and maggi, sandwiches and beverages.";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 pb-28 pt-32 sm:px-10 md:pt-40">
        <header className="grid gap-8 pb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-brass">Exotic Taste</p>
            <h1 className="font-display mt-6 text-[3rem] leading-none md:text-[5.5rem]">
              The Menu
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-sm text-muted-foreground">
              Pick a mood. Pick a meal. Pick something completely unnecessary.
            </p>
            <div className="mt-6">
              <ArrowCTA
                label="Order now"
                hoverLabel="Let's eat"
                href={ORDER_URL}
                variant="dark"
                orderTransition
              />
            </div>
          </div>
        </header>

        <MenuBrowser />
      </div>
    </div>
  );
}
