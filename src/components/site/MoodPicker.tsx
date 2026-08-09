import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import dishChole from "@/assets/dish-chole.jpg";
import dishParatha from "@/assets/dish-paratha.jpg";
import dishChaat from "@/assets/dish-chaat.jpg";
import dishLassi from "@/assets/dish-lassi.jpg";
import { itemsByMood, moods, ORDER_URL, type Mood } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";

const moodVisual: Record<Mood, { src: string; alt: string; tilt: number }> = {
  crispy: {
    src: dishChaat,
    alt: "Crispy chaat with chutneys and sev",
    tilt: -3,
  },
  comforting: {
    src: dishParatha,
    alt: "Buttered stuffed paratha",
    tilt: 2,
  },
  spicy: {
    src: dishChole,
    alt: "Spiced chole bhature",
    tilt: -2,
  },
  rich: {
    src: dishChole,
    alt: "Rich North Indian plate",
    tilt: 3,
  },
  light: {
    src: dishChaat,
    alt: "Light chaat bowl",
    tilt: -1,
  },
  cold: {
    src: dishLassi,
    alt: "Cold lassi and coffee",
    tilt: 2,
  },
};

/**
 * Playful discovery: pick a mood, the panel transforms into matching dishes.
 * Not a form — a feeling → food reveal.
 */
export function MoodPicker() {
  const [mood, setMood] = useState<Mood | null>(null);
  const reduced = useReducedMotion();
  const selected = moods.find((m) => m.id === mood);
  const items = mood ? itemsByMood(mood).slice(0, 6) : [];
  const visual = mood ? moodVisual[mood] : null;

  return (
    <section
      className="relative overflow-hidden bg-charcoal py-24 text-ivory md:py-32"
      style={
        selected
          ? {
              backgroundImage: `radial-gradient(60rem 40rem at 85% 20%, color-mix(in oklab, ${selected.accent} 22%, transparent), transparent 70%)`,
            }
          : undefined
      }
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-4xl md:text-6xl">
            What are you
            <span className="text-brass italic"> feeling?</span>
          </h2>
          <p className="annotation text-taupe">Discover</p>
        </div>

        {/* Large editorial mood words — not pill buttons */}
        <div className="mt-12 flex flex-wrap items-end gap-x-8 gap-y-4 md:mt-16 md:gap-x-12">
          {moods.map((m) => {
            const active = m.id === mood;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(active ? null : m.id)}
                aria-pressed={active}
                className="group text-left transition-all duration-500"
                style={{
                  color: active
                    ? m.accent
                    : "color-mix(in oklab, var(--ivory) 45%, transparent)",
                  transform: active ? "translateY(-4px)" : undefined,
                }}
              >
                <span
                  className={[
                    "font-display leading-none transition-all duration-500",
                    active ? "text-5xl md:text-7xl" : "text-3xl md:text-4xl",
                  ].join(" ")}
                >
                  {m.label}
                </span>
                <span
                  className="mt-2 block h-px origin-left bg-current transition-transform duration-500"
                  style={{
                    transform: `scaleX(${active ? 1 : 0})`,
                    opacity: active ? 1 : 0,
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className="relative mt-14 min-h-[20rem] border-t border-ivory/15 pt-10 md:mt-16">
          <AnimatePresence mode="wait" initial={false}>
            {selected && visual ? (
              <motion.div
                key={selected.id}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? {} : { opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-10 md:grid-cols-12 md:items-start"
              >
                {/* Food object enters from the side */}
                <motion.figure
                  className="relative md:col-span-5"
                  initial={reduced ? false : { opacity: 0, x: 48, rotate: visual.tilt + 4 }}
                  animate={{ opacity: 1, x: 0, rotate: visual.tilt }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={visual.src}
                    alt={visual.alt}
                    width={912}
                    height={1140}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full max-w-md object-cover md:max-w-none"
                    data-cursor="Taste this"
                  />
                  <figcaption className="annotation absolute -bottom-3 left-4 bg-charcoal px-3 py-1 text-stone">
                    {selected.line}
                  </figcaption>
                  {/* Sensory labels */}
                  <div className="absolute -right-2 top-8 flex flex-col gap-3 md:-right-6">
                    {items[0]?.sensory?.slice(0, 3).map((s, i) => (
                      <motion.span
                        key={s}
                        className="annotation text-stone/80"
                        initial={reduced ? false : { opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                        style={{ color: i === 0 ? selected.accent : undefined }}
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </motion.figure>

                <div className="md:col-span-6 md:col-start-7">
                  <p className="annotation" style={{ color: selected.accent }}>
                    Matches your mood
                  </p>
                  <ul className="mt-8 space-y-0">
                    {items.map((i, n) => (
                      <motion.li
                        key={`${i.name}-${i.portion ?? n}`}
                        initial={reduced ? false : { opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 * n, duration: 0.45 }}
                        className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-b border-ivory/10 py-4"
                      >
                        <div>
                          <h3 className="font-display text-2xl transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">
                            {i.name}
                          </h3>
                          <p className="mt-1 text-xs italic text-stone/70">
                            {i.sensory?.join(" · ") ?? i.category}
                          </p>
                        </div>
                        <span className="text-sm tabular-nums text-stone transition-colors duration-300 group-hover:text-brass">
                          ₹{i.price}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ArrowCTA
                      label="Order now"
                      hoverLabel="Let's eat"
                      href={ORDER_URL}
                      variant="outline-light"
                      orderTransition
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.p
                key="empty"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-display max-w-xl text-2xl text-stone/60 md:text-3xl"
              >
                Tap a feeling. We&apos;ll set the table accordingly.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
