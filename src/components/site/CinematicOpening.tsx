import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import frame01 from "@/assets/frame-01.jpg";
import frame02 from "@/assets/frame-02.jpg";
import frame03 from "@/assets/frame-03.jpg";
import frame04 from "@/assets/frame-04.jpg";
import { ORDER_URL } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";
import { band, range, useScrubProgress } from "./useScrubProgress";
import { usePointerParallax } from "./usePointer";

const frames = [
  { src: frame01, alt: "A brass thali emerging from darkness, lit by a single warm light" },
  { src: frame02, alt: "Dal tadka simmering in a copper handi with tempered spices" },
  { src: frame03, alt: "Close-up of shahi paneer in a dark ceramic bowl" },
  { src: frame04, alt: "An Indian meal spread of parathas, dal, paneer and lassi on dark stone" },
];

/** Editorial annotations timed to the food reveal — not random stickers. */
const annotations = [
  { text: "Paneer", top: "22%", left: "8%", d: 0.0, color: "text-ivory", stage: 1 },
  { text: "Charred", top: "34%", right: "10%", d: 0.08, color: "text-saffron", stage: 2 },
  { text: "Spiced", top: "58%", left: "10%", d: 0.14, color: "text-chilli", stage: 3 },
  { text: "Hand-finished", top: "72%", right: "12%", d: 0.2, color: "text-stone", stage: 4 },
];

const STAGES = 5;

/**
 * Scroll-scrubbed opening sequence. The scene is pinned while a tall
 * container scrolls; scroll progress drives the frame cross-fade,
 * camera drift, annotations and typography stages. Pointer position adds a
 * few pixels of parallax on desktop. Reduced motion shows the final frame.
 */
export function CinematicOpening() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const p = useScrubProgress(containerRef, !reduced);
  const pointer = usePointerParallax(!reduced);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Frame opacities: overlapping cross-fades across the scroll.
  const opacities = [
    1 - range(p, 0.16, 0.3),
    band(p, 0.16, 0.3, 0.42, 0.56),
    band(p, 0.42, 0.56, 0.68, 0.8),
    range(p, 0.68, 0.8),
  ];

  // Scene lighting: opens nearly black, gradually reveals.
  const veil = 0.94 - 0.72 * range(p, 0.05, 0.62);
  const drift = -6 * p;
  const scale = 1.14 - 0.14 * range(p, 0, 0.9);

  const wordmark = 1 - range(p, 0.12, 0.24);
  const statement = band(p, 0.3, 0.44, 0.56, 0.66);
  const notes = band(p, 0.58, 0.68, 0.84, 0.92);
  const hero = range(p, 0.78, 0.9);
  const pullAway = range(p, 0.92, 1);

  // Story beat: 01 dark → 05 hero
  const stage =
    p < 0.18 ? 1 : p < 0.38 ? 2 : p < 0.58 ? 3 : p < 0.78 ? 4 : 5;

  const px = reduced ? 0 : pointer.x;
  const py = reduced ? 0 : pointer.y;

  return (
    <section
      ref={containerRef}
      aria-label="Exotic Taste opening sequence"
      className="relative h-[340vh] bg-charcoal md:h-[460vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layer 1 — food / camera */}
        <div
          className="absolute inset-0 cursor-zone"
          data-cursor="Explore"
          style={{
            transform: reduced
              ? undefined
              : `translate3d(0, ${-4 * pullAway}vh, 0) scale(${1 - 0.04 * pullAway})`,
          }}
        >
          {frames.map((f, i) => (
            <img
              key={f.src}
              src={f.src}
              alt={f.alt}
              width={1600}
              height={1008}
              fetchPriority={i === 0 ? "high" : "low"}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
              style={{
                opacity: reduced ? (i === 3 ? 1 : 0) : opacities[i],
                transform: reduced
                  ? undefined
                  : `translate3d(${px * 8}px, ${drift}% , 0) scale(${scale})`,
              }}
            />
          ))}
          <div
            className="absolute inset-0 bg-charcoal"
            style={{ opacity: reduced ? 0.35 : veil }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-charcoal/60" />
          {/* Layer 4 — environmental light following the pointer */}
          {!reduced && (
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: `radial-gradient(38rem 38rem at ${50 + px * 14}% ${48 + py * 14}%, color-mix(in oklab, var(--brass) 22%, transparent), transparent 70%)`,
              }}
            />
          )}
        </div>

        {/* Scroll progress — story beats */}
        <div
          className="pointer-events-none absolute left-6 top-1/2 z-30 hidden -translate-y-1/2 md:left-10 md:block"
          aria-hidden
        >
          <p className="annotation text-taupe">Exotic Taste</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-display text-2xl tabular-nums text-ivory">
              {String(stage).padStart(2, "0")}
            </span>
            <span className="relative h-px w-16 bg-ivory/20">
              <span
                className="absolute inset-y-0 left-0 bg-brass"
                style={{
                  width: `${(stage / STAGES) * 100}%`,
                  transition: "width 400ms ease",
                }}
              />
            </span>
            <span className="annotation text-taupe">
              {String(STAGES).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Stage 01 — wordmark in the dark */}
        <div
          className="absolute inset-0 flex items-center justify-center px-6"
          style={{
            opacity: reduced ? 0 : wordmark,
            pointerEvents: "none",
            visibility: reduced ? "hidden" : "visible",
          }}
        >
          <div
            className="text-center transition-all duration-1000"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready
                ? `translate3d(${px * -6}px, ${py * -6}px, 0)`
                : "translateY(14px)",
            }}
          >
            <p className="eyebrow text-brass">Cloud Kitchen</p>
            <h1 className="font-display mt-5 text-5xl text-ivory sm:text-6xl md:text-7xl">
              Exotic Taste
            </h1>
            <p className="annotation mt-8 text-taupe">Scroll ↓</p>
          </div>
        </div>

        {/* Stage 02 — brand statement */}
        <div
          className="absolute inset-0 flex items-end px-6 pb-24 sm:px-10 md:items-center md:px-16 md:pb-0"
          style={{ opacity: reduced ? 0 : statement, pointerEvents: "none" }}
        >
          <p
            className="font-display max-w-[16ch] text-4xl leading-[1.05] text-ivory sm:text-5xl md:max-w-[18ch] md:text-7xl"
            style={{
              transform: reduced
                ? undefined
                : `translate3d(${(1 - statement) * -40 + px * -10}px, 0, 0)`,
            }}
          >
            Food worth slowing&nbsp;down
            <span className="text-brass italic"> for.</span>
          </p>
        </div>

        {/* Layer 3 — editorial annotations */}
        {!reduced && (
          <div className="absolute inset-0" aria-hidden style={{ opacity: notes }}>
            {annotations.map((a) => {
              const local = Math.min(1, Math.max(0, (notes - a.d) / 0.45));
              return (
                <span
                  key={a.text}
                  className={`annotation absolute ${a.color}`}
                  style={{
                    top: a.top,
                    left: a.left,
                    right: a.right,
                    opacity: local,
                    transform: `translate3d(${px * 16 + (1 - local) * 14}px, ${py * 10}px, 0)`,
                  }}
                >
                  <span className="mr-2 opacity-60">—</span>
                  {a.text}
                </span>
              );
            })}
          </div>
        )}

        {/* Stage 04 — final hero composition */}
        <div
          className="absolute inset-0 flex items-end px-6 pb-14 sm:px-10 md:px-16 md:pb-20"
          style={{
            opacity: reduced ? 1 : hero,
            pointerEvents: reduced || hero > 0.6 ? "auto" : "none",
          }}
        >
          <div className="grid w-full gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="annotation text-brass">Exotic Taste — Cloud Kitchen</p>
              <p
                className="font-display mt-5 text-4xl leading-[1.05] text-ivory sm:text-5xl md:text-6xl"
                style={{
                  transform: reduced ? undefined : `translate3d(${px * -6}px, 0, 0)`,
                }}
              >
                Familiar Indian cooking,
                <br />
                made with care and
                <br />
                delivered <span className="italic text-stone">warm.</span>
              </p>
            </div>
            <div className="md:col-span-5 md:pb-3">
              <p className="max-w-sm text-sm text-stone/80">
                Thalis, parathas, paneer, chaat and cold coffee — prepared to order in
                our kitchen and sent straight to your door.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ArrowCTA
                  label="Order Now"
                  hoverLabel="Let's eat"
                  href={ORDER_URL}
                  variant="light"
                  orderTransition
                />
                <ArrowCTA label="View Menu" to="/menu" variant="outline-light" />
              </div>
            </div>
          </div>
        </div>

        {/* Scene dissolves into ivory below */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] bg-gradient-to-t from-ivory to-transparent"
          style={{ opacity: reduced ? 0 : pullAway }}
        />
      </div>
    </section>
  );
}
