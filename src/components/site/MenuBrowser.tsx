import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import dishChole from "@/assets/dish-chole.jpg";
import dishParatha from "@/assets/dish-paratha.jpg";
import dishChaat from "@/assets/dish-chaat.jpg";
import dishLassi from "@/assets/dish-lassi.jpg";
import frame03 from "@/assets/frame-03.jpg";
import frame02 from "@/assets/frame-02.jpg";
import { menu, ORDER_URL, type MenuCategory, type MenuItem } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";
import { useFinePointer } from "./usePointer";

type Selected = (MenuItem & { category: string }) | null;

const categoryPreview: Record<string, string> = {
  starters: dishChaat,
  thalis: dishChole,
  paneer: frame03,
  meals: dishChole,
  breads: dishParatha,
  macaroni: dishParatha,
  sandwiches: dishChaat,
  rice: frame02,
  beverages: dishLassi,
};

/**
 * "The Table" — living menu. Categories get distinct layouts; rows expand on
 * hover with a follow-cursor food preview; dishes open in a cookbook panel.
 */
export function MenuBrowser() {
  const [active, setActive] = useState(menu[0]!.id);
  const [selected, setSelected] = useState<Selected>(null);
  const [previewHover, setPreviewHover] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const category = menu.find((c) => c.id === active) ?? menu[0]!;

  const open = (item: MenuItem) => setSelected({ ...item, category: category.title });

  return (
    <div>
      {/* Category strip — editorial labels */}
      <div className="sticky top-[68px] z-30 -mx-6 border-y border-border bg-ivory/95 px-6 backdrop-blur-sm sm:-mx-10 sm:px-10">
        <div
          className="flex items-baseline gap-8 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {menu.map((c, i) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(c.id)}
                onPointerEnter={() => setPreviewHover(c.id)}
                onPointerLeave={() => setPreviewHover(null)}
                className={[
                  "group relative shrink-0 whitespace-nowrap transition-all duration-500",
                  on ? "text-charcoal" : "text-muted-foreground hover:text-charcoal",
                ].join(" ")}
              >
                <span className="annotation mr-2 text-taupe">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={[
                    "rule-link",
                    on ? "font-display text-2xl md:text-3xl" : "eyebrow",
                  ].join(" ")}
                  data-active={on ? "true" : undefined}
                >
                  {c.title}
                </span>
                {c.kicker && (
                  <span className="annotation ml-3 hidden text-brass opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:inline">
                    {c.kicker}
                  </span>
                )}
                {/* Tiny dish preview on category hover */}
                <AnimatePresence>
                  {previewHover === c.id && categoryPreview[c.id] && !on && (
                    <motion.img
                      src={categoryPreview[c.id]}
                      alt=""
                      aria-hidden
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.35 }}
                      className="pointer-events-none absolute left-1/2 top-full z-10 mt-3 hidden h-20 w-16 -translate-x-1/2 object-cover shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)] md:block"
                      style={{ rotate: "-4deg" }}
                    />
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={category.id}
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={reduced ? {} : { opacity: 1, y: 0 }}
          exit={reduced ? {} : { opacity: 0, y: -10 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pt-14 md:pt-20"
        >
          {/* Divider draws in */}
          <motion.div
            className="mb-10 h-px origin-left bg-border"
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <CategoryView
            category={category}
            onOpen={open}
            {...(categoryPreview[category.id]
              ? { previewSrc: categoryPreview[category.id] }
              : {})}
          />
        </motion.div>
      </AnimatePresence>

      <DishPanel item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

/* ── Shared pieces ─────────────────────────────────────────────────────── */

function CategoryHeading({ category }: { category: MenuCategory }) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
      <h2 className="font-display text-4xl md:text-5xl">{category.title}</h2>
      {category.kicker && <p className="annotation text-brass">{category.kicker}</p>}
    </div>
  );
}

function Sensory({ item }: { item: MenuItem }) {
  if (!item.sensory?.length) return null;
  return (
    <p className="mt-1 text-xs italic text-muted-foreground">
      {item.sensory.join(" · ")}
    </p>
  );
}

/** Follow-cursor food preview — desktop only, restrained travel. */
function FollowPreview({
  src,
  visible,
}: {
  src?: string | undefined;
  visible: boolean;
}) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!fine || reduced || !visible) return;
    const onMove = (e: PointerEvent) => {
      // Cap travel ~30px from pointer for subtlety
      setPos({
        x: e.clientX + 28,
        y: e.clientY - 20,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduced, visible]);

  if (!fine || reduced || !src) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-40 hidden md:block"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(-6deg)`,
        opacity: visible ? 1 : 0,
        transition: "opacity 280ms ease",
      }}
    >
      <img
        src={src}
        alt=""
        className="h-36 w-28 object-cover shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)]"
      />
    </div>
  );
}

function InteractiveList({
  items,
  onOpen,
  previewSrc,
  dense,
  dark,
}: {
  items: MenuItem[];
  onOpen: (i: MenuItem) => void;
  previewSrc?: string | undefined;
  dense?: boolean;
  dark?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const fine = useFinePointer();

  return (
    <>
      <FollowPreview
        {...(previewSrc ? { src: previewSrc } : {})}
        visible={hover !== null && !!fine}
      />
      <ul
        className={dark ? "text-ivory" : ""}
        onPointerLeave={() => setHover(null)}
      >
        {items.map((item, i) => {
          const on = hover === i;
          const dim = hover !== null && !on;
          return (
            <li key={`${item.name}-${item.portion ?? i}`}>
              <button
                onClick={() => onOpen(item)}
                onPointerEnter={() => setHover(i)}
                data-cursor="View"
                className={[
                  "group grid w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-b text-left transition-all duration-500",
                  dark ? "border-ivory/15" : "border-border",
                  dense ? "py-4" : "py-5 md:py-6",
                  on ? "pl-3" : "",
                ].join(" ")}
                style={{
                  opacity: dim ? 0.28 : 1,
                  transform: on ? "scale(1.015)" : "scale(1)",
                  transformOrigin: "left center",
                }}
              >
                <div className="min-w-0">
                  <h3
                    className={[
                      "font-display leading-snug transition-transform duration-500",
                      on ? "translate-x-1" : "",
                      dense
                        ? "text-xl md:text-2xl"
                        : "text-2xl md:text-3xl",
                    ].join(" ")}
                  >
                    {item.name}
                    {item.portion ? (
                      <span className="annotation ml-3 align-middle text-taupe">
                        {" "}
                        {item.portion}
                      </span>
                    ) : null}
                  </h3>
                  <Sensory item={item} />
                  <p
                    className={[
                      "annotation mt-2 overflow-hidden transition-all duration-500",
                      dark ? "text-stone/70" : "text-taupe",
                      on ? "max-h-8 opacity-100" : "max-h-0 opacity-0",
                    ].join(" ")}
                  >
                    {item.ingredients?.join("  ·  ")}
                  </p>
                </div>
                <span
                  className={[
                    "text-sm tabular-nums transition-all duration-500",
                    on
                      ? dark
                        ? "translate-x-[-4px] text-brass"
                        : "translate-x-[-4px] text-chilli"
                      : dark
                        ? "text-stone/70"
                        : "text-muted-foreground",
                  ].join(" ")}
                >
                  ₹{item.price}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function CategoryView({
  category,
  onOpen,
  previewSrc,
}: {
  category: MenuCategory;
  onOpen: (i: MenuItem) => void;
  previewSrc?: string | undefined;
}) {
  if (!category.items.length) {
    return (
      <div className="-mx-6 bg-charcoal px-6 py-16 text-ivory sm:-mx-10 sm:px-10 md:py-24">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="font-display text-4xl md:col-span-4 md:text-5xl">
            {category.title}
          </h2>
          <div className="md:col-span-6 md:col-start-6">
            <p className="annotation text-brass">{category.kicker ?? "In progress"}</p>
            <p className="mt-4 max-w-md text-sm text-stone/75">{category.note}</p>
            {previewSrc && (
              <img
                src={previewSrc}
                alt=""
                className="mt-10 aspect-[16/10] w-full max-w-md object-cover opacity-80"
                style={{ rotate: "-2deg" }}
                loading="lazy"
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // Rice gets dark treatment even with items
  if (category.id === "rice") {
    return (
      <div className="-mx-6 bg-charcoal px-6 py-14 text-ivory sm:-mx-10 sm:px-10 md:py-20">
        <CategoryHeading category={category} />
        <div className="grid gap-10 md:grid-cols-12">
          {previewSrc && (
            <figure className="md:col-span-5">
              <img
                src={previewSrc}
                alt=""
                className="aspect-[4/5] w-full object-cover"
                style={{ rotate: "2deg" }}
                loading="lazy"
              />
            </figure>
          )}
          <div className="md:col-span-6 md:col-start-7">
            <InteractiveList
              items={category.items}
              onOpen={onOpen}
              previewSrc={previewSrc}
              dark
            />
          </div>
        </div>
      </div>
    );
  }

  if (category.id === "beverages") {
    return (
      <div>
        <CategoryHeading category={category} />
        <div className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {category.items.map((item, i) => (
            <button
              key={`${item.name}-${item.portion ?? i}`}
              onClick={() => onOpen(item)}
              data-cursor="View"
              className="group relative min-w-[14rem] flex-1 border-b border-border pb-8 text-left transition-transform duration-500 hover:-translate-y-1 md:min-w-0"
              style={{ marginTop: i % 3 === 1 ? "2.5rem" : i % 3 === 2 ? "5rem" : 0 }}
            >
              {previewSrc && i === 0 && (
                <img
                  src={previewSrc}
                  alt=""
                  className="mb-6 aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ rotate: "-3deg" }}
                  loading="lazy"
                />
              )}
              <span className="annotation text-brass">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-3xl leading-tight">{item.name}</h3>
              {item.portion && (
                <p className="annotation mt-2 text-taupe">{item.portion}</p>
              )}
              <Sensory item={item} />
              <p className="mt-4 text-sm tabular-nums transition-colors duration-300 group-hover:text-chilli">
                ₹{item.price}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  switch (category.layout) {
    case "cards":
      return (
        <div>
          <CategoryHeading category={category} />
          <div className="grid gap-6 md:grid-cols-2">
            {category.items.map((item, i) => (
              <button
                key={`${item.name}-${i}`}
                onClick={() => onOpen(item)}
                data-cursor="View"
                className="group relative flex min-h-[13rem] flex-col justify-between overflow-hidden border border-border bg-muted/40 p-7 text-left transition-colors duration-500 hover:bg-charcoal hover:text-ivory"
              >
                {previewSrc && i === 0 && (
                  <img
                    src={previewSrc}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute -right-8 -top-6 h-40 w-32 object-cover opacity-0 transition-all duration-700 group-hover:opacity-40"
                    style={{ rotate: "8deg" }}
                  />
                )}
                <div className="relative">
                  <span className="annotation text-brass">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-4 text-3xl md:text-4xl">{item.name}</h3>
                  <p className="mt-2 text-xs italic opacity-70">
                    {item.sensory?.join(" · ")}
                  </p>
                </div>
                <div className="relative mt-8 flex items-end justify-between">
                  <p className="annotation opacity-60">
                    {item.ingredients?.slice(0, 3).join(" · ")}
                  </p>
                  <span className="font-display text-2xl tabular-nums">₹{item.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      );

    case "type":
      return (
        <div>
          <CategoryHeading category={category} />
          <div className="grid gap-10 md:grid-cols-12">
            {previewSrc && (
              <figure className="hidden md:col-span-4 md:block">
                <img
                  src={previewSrc}
                  alt=""
                  className="sticky top-36 aspect-[4/5] w-full object-cover"
                  style={{ rotate: "-2deg" }}
                  loading="lazy"
                />
              </figure>
            )}
            <div className="md:col-span-7 md:col-start-6">
              <InteractiveList
                items={category.items}
                onOpen={onOpen}
                previewSrc={previewSrc}
              />
            </div>
          </div>
        </div>
      );

    case "stack":
      return (
        <div>
          <CategoryHeading category={category} />
          <div className="mx-auto max-w-3xl">
            {category.items.map((item, i) => (
              <button
                key={`${item.name}-${i}`}
                onClick={() => onOpen(item)}
                data-cursor="View"
                className="group -mt-px flex w-full items-baseline justify-between gap-6 border border-border bg-ivory px-6 py-5 text-left transition-all duration-500 hover:z-10 hover:-translate-y-1 hover:bg-muted/60"
                style={{ marginLeft: `${(i % 3) * 10}px` }}
              >
                <div>
                  <h3 className="font-display text-2xl transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">
                    {item.name}
                    {item.portion && (
                      <span className="annotation ml-3 align-middle text-taupe">
                        {item.portion}
                      </span>
                    )}
                  </h3>
                  <Sensory item={item} />
                  <p className="annotation mt-2 max-h-0 overflow-hidden text-taupe opacity-0 transition-all duration-500 group-hover:max-h-6 group-hover:opacity-100">
                    {item.ingredients?.join("  ·  ")}
                  </p>
                </div>
                <span className="text-sm tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-chilli">
                  ₹{item.price}
                </span>
              </button>
            ))}
          </div>
        </div>
      );

    case "casual":
      return (
        <div>
          <CategoryHeading category={category} />
          <div className="flex flex-wrap gap-4">
            {category.items.map((item, i) => (
              <button
                key={`${item.name}-${i}`}
                onClick={() => onOpen(item)}
                data-cursor="View"
                className="group max-w-[22rem] flex-1 border border-border px-6 py-6 text-left transition-transform duration-500 hover:-rotate-[0.6deg] hover:border-charcoal"
                style={{ transform: `rotate(${i % 2 ? 0.5 : -0.5}deg)` }}
              >
                <h3 className="font-display text-2xl leading-snug">{item.name}</h3>
                <Sensory item={item} />
                <div className="mt-5 flex items-center justify-between">
                  <span
                    className="annotation"
                    style={{ color: i % 2 ? "var(--turmeric)" : "var(--coriander)" }}
                  >
                    {item.ingredients?.[0]}
                  </span>
                  <span className="text-sm tabular-nums transition-colors duration-300 group-hover:text-chilli">
                    ₹{item.price}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      );

    case "gallery":
      return (
        <div>
          <CategoryHeading category={category} />
          <InteractiveList items={category.items} onOpen={onOpen} previewSrc={previewSrc} />
        </div>
      );

    default:
      // Starters — dense editorial list
      return (
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="font-display text-3xl md:sticky md:top-40 md:text-4xl">
              {category.title}
            </h2>
            {category.kicker && (
              <p className="annotation mt-3 text-brass md:sticky md:top-56">
                {category.kicker}
              </p>
            )}
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <InteractiveList
              items={category.items}
              onOpen={onOpen}
              previewSrc={previewSrc}
              dense
            />
          </div>
        </div>
      );
  }
}

/* ── Detail panel — cookbook page, not a modal ─────────────────────────── */

function DishPanel({ item, onClose }: { item: Selected; onClose: () => void }) {
  const reduced = useReducedMotion();
  const preview: string =
    (item &&
      categoryPreview[menu.find((c) => c.title === item.category)?.id ?? ""]) ||
    dishChole;

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-charcoal/45"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={item.name}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col overflow-y-auto bg-charcoal text-ivory"
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? {} : { x: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
          >
            <div className="relative">
              <img
                src={preview}
                alt=""
                className="aspect-[16/11] w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="eyebrow absolute right-5 top-5 bg-charcoal/70 px-3 py-2 text-ivory hover:bg-charcoal"
              >
                Close
              </button>
            </div>

            <div className="flex flex-1 flex-col px-7 py-10 sm:px-10">
              <p className="annotation text-brass">{item.category}</p>
              <h3 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
                {item.name}
              </h3>
              {item.portion && (
                <p className="annotation mt-3 text-taupe">{item.portion}</p>
              )}
              {item.sensory && (
                <p className="mt-4 text-lg italic text-stone/80">
                  {item.sensory.join(" / ")}
                </p>
              )}

              {item.ingredients && (
                <ul className="mt-10 space-y-3 border-t border-ivory/15 pt-6">
                  {item.ingredients.map((ing, i) => (
                    <motion.li
                      key={ing}
                      className="flex items-center gap-3"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + i * 0.07 }}
                    >
                      <span className="annotation text-brass">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="annotation text-stone/80">{ing}</span>
                      {i < item.ingredients!.length - 1 && (
                        <span className="text-taupe/50" aria-hidden>
                          ↓
                        </span>
                      )}
                    </motion.li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-10">
                <p className="font-display text-4xl tabular-nums">₹{item.price}</p>
                <ArrowCTA
                  label="Order this"
                  hoverLabel="Let's eat"
                  href={ORDER_URL}
                  variant="light"
                  className="mt-6 w-full"
                  orderTransition
                />
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
