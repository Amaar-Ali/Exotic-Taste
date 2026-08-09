import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import dishChole from "@/assets/dish-chole.jpg";
import dishParatha from "@/assets/dish-paratha.jpg";
import dishChaat from "@/assets/dish-chaat.jpg";
import dishLassi from "@/assets/dish-lassi.jpg";
import { ORDER_URL } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";
import { range, useScrubProgress } from "./useScrubProgress";

type Dish = {
  n: string;
  name: string;
  category: string;
  sensory: string[];
  ingredients: string[];
  price: number;
  src: string;
  alt: string;
};

const dishes: Dish[] = [
  {
    n: "01",
    name: "Exotic Chole Bhature",
    category: "Starters & Chaat",
    sensory: ["puffed", "spiced", "generous"],
    ingredients: ["Chole", "Maida", "Onion", "Lime"],
    price: 229,
    src: dishChole,
    alt: "Exotic chole bhature with spiced chickpeas, pickled onion and lime",
  },
  {
    n: "02",
    name: "Stuffed Aloo Paratha",
    category: "Parathas & Breads",
    sensory: ["flaky", "buttered", "hot"],
    ingredients: ["Atta", "Aloo", "Butter", "Dahi"],
    price: 109,
    src: dishParatha,
    alt: "Stuffed aloo paratha torn open on a brass plate with melting butter",
  },
  {
    n: "03",
    name: "Street Style Chole Chaat",
    category: "Starters & Chaat",
    sensory: ["sharp", "cold", "sweet"],
    ingredients: ["Chole", "Chutney", "Sev", "Lime"],
    price: 159,
    src: dishChaat,
    alt: "Street style chole chaat with chutneys, sev and lime on dark slate",
  },
  {
    n: "04",
    name: "Dryfruit Meethi Lassi",
    category: "Beverages",
    sensory: ["thick", "nutty", "cold"],
    ingredients: ["Dahi", "Dryfruit", "Sugar"],
    price: 149,
    src: dishLassi,
    alt: "Dryfruit meethi lassi beside a glass of cold coffee",
  },
];

/**
 * A gallery you walk through rather than a card grid. Vertical scroll moves the
 * table sideways; the dish nearest the centre becomes dominant and reveals its
 * ingredients. Reduced motion falls back to a plain stacked gallery.
 */
export function SignatureDishes() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const p = useScrubProgress(ref, !reduced);
  const [hovered, setHovered] = useState<number | null>(null);

  // Continuous index across the dishes, then the dominant one.
  const idx = range(p, 0.08, 0.94) * (dishes.length - 1);
  const activeIndex = hovered ?? Math.round(idx);

  if (reduced) {
    return (
      <section id="signature" className="scroll-mt-24 bg-cocoa py-24 text-ivory">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <h2 className="font-display text-5xl">Signature</h2>
          <div className="mt-14 grid gap-14 md:grid-cols-2">
            {dishes.map((d) => (
              <article key={d.name}>
                <img
                  src={d.src}
                  alt={d.alt}
                  width={912}
                  height={1140}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <p className="annotation mt-5 text-brass">{d.category}</p>
                <h3 className="font-display mt-3 text-3xl">{d.name}</h3>
                <p className="mt-2 text-sm text-stone/80">{d.sensory.join(" / ")}</p>
                <p className="mt-2 text-sm text-stone">₹{d.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="signature"
      ref={ref}
      aria-label="Signature dishes"
      className="relative h-[420vh] scroll-mt-24 bg-cocoa text-ivory"
    >
      <div className="cursor-zone sticky top-0 h-screen overflow-hidden">
        {/* Header + vertical label */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between px-6 pt-24 sm:px-10">
          <div>
            <p className="annotation text-brass">Signature</p>
            <p className="font-display mt-2 text-2xl text-ivory/90 md:text-3xl">
              Four plates that explain us.
            </p>
          </div>
          <p className="vertical-label hidden text-taupe md:block">The table</p>
        </div>

        {/* The moving table */}
        <div className="absolute inset-0 flex items-center">
          <div
            className="flex items-center gap-[6vw] pl-[12vw] will-change-transform"
            style={{
              transform: `translate3d(calc(${-idx * 42}vw), 0, 0)`,
              transition: "transform 120ms linear",
            }}
          >
            {dishes.map((d, i) => {
              const distance = Math.abs(i - (hovered ?? idx));
              const near = Math.max(0, 1 - distance);
              const width = 30 + 26 * near; // vw
              return (
                <figure
                  key={d.name}
                  data-cursor="Taste this"
                  onPointerEnter={() => setHovered(i)}
                  onPointerLeave={() => setHovered(null)}
                  className="relative shrink-0"
                  style={{
                    width: `${width}vw`,
                    opacity: 0.35 + 0.65 * near,
                    transition: "width 500ms cubic-bezier(0.22,1,0.36,1), opacity 500ms ease",
                  }}
                >
                  <img
                    src={d.src}
                    alt={d.alt}
                    width={912}
                    height={1140}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                    style={{
                      transform: `scale(${1 + 0.035 * near}) rotate(${(i % 2 ? 1 : -1) * (1 - near) * 2}deg)`,
                      transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                  <span
                    className="font-display absolute -top-10 left-0 text-5xl text-brass/70 md:text-6xl"
                    aria-hidden
                    style={{
                      transform: `translateY(${(1 - near) * 8}px)`,
                      transition: "transform 500ms ease",
                    }}
                  >
                    {d.n}
                  </span>
                  <span
                    className="annotation absolute bottom-4 left-4 bg-charcoal/70 px-3 py-2 text-ivory"
                    style={{
                      opacity: near > 0.85 ? 1 : 0,
                      transform: `translateY(${near > 0.85 ? 0 : 6}px)`,
                      transition: "opacity 400ms ease, transform 400ms ease",
                    }}
                  >
                    Taste this
                  </span>

                  {/* Ingredient annotations settle in as the dish becomes dominant */}
                  <div
                    className="absolute right-[-2vw] top-6 hidden flex-col gap-2 text-right md:flex"
                    style={{ opacity: near }}
                  >
                    {d.ingredients.map((ing, j) => (
                      <span
                        key={ing}
                        className="annotation text-stone/80"
                        style={{
                          transform: `translateX(${(1 - near) * (10 + j * 6)}px)`,
                          transition: "transform 500ms ease",
                        }}
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  <figcaption
                    className="mt-5"
                    style={{ opacity: near, transition: "opacity 400ms ease" }}
                  >
                    <p className="annotation text-brass">{d.category}</p>
                    <h3 className="font-display mt-2 text-3xl leading-tight md:text-5xl">
                      {d.name}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                      <p className="text-sm italic text-stone/75">
                        {d.sensory.join(" / ")}
                      </p>
                      <p className="text-sm tabular-nums text-stone">₹{d.price}</p>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Progress rule + CTA */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 px-6 pb-10 sm:px-10">
          <div className="w-40 md:w-64">
            <div className="h-px w-full bg-ivory/25">
              <div
                className="h-px origin-left bg-brass"
                style={{ transform: `scaleX(${idx / (dishes.length - 1) || 0})` }}
              />
            </div>
            <p className="annotation mt-3 text-taupe">
              {dishes[activeIndex]?.n} / 04
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ArrowCTA
              label="Order this"
              hoverLabel="Let's eat"
              href={ORDER_URL}
              variant="light"
              orderTransition
            />
            <ArrowCTA
              label="View Menu"
              to="/menu"
              variant="outline-light"
              cursor="Explore"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
