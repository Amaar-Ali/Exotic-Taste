import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { range, useScrubProgress } from "./useScrubProgress";
import { useFinePointer } from "./usePointer";

const words = [
  { w: "Good", accent: false },
  { w: "food", accent: false },
  { w: "for", accent: false },
  { w: "ordinary", accent: true },
  { w: "days.", accent: false },
];

/**
 * Large typographic statement. Words drift into alignment at slightly
 * different speeds; selected words pick up accent colour as they settle.
 */
export function BrandIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const p = useScrubProgress(ref, !reduced);
  const settle = range(p, 0.1, 0.65);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const shift = (i: number) => {
    const base = reduced ? 0 : (1 - settle) * (i % 2 === 0 ? -70 : 60);
    const hover = fine && hoverIdx === i ? (i % 2 === 0 ? -6 : 8) : 0;
    return base + hover;
  };
  const fade = (i: number) =>
    reduced ? 1 : Math.min(1, 0.25 + range(p, 0.06 + i * 0.05, 0.42 + i * 0.06));

  return (
    <section ref={ref} className="relative -mt-[18vh] h-[200vh] bg-ivory pt-[18vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
          <div className="flex items-start justify-between gap-6">
            <p className="annotation text-brass">No occasion required</p>
            <p className="annotation hidden text-taupe md:block">02 — Why we cook</p>
          </div>

          <h2 className="font-display mt-10 text-[14vw] leading-[0.9] tracking-[-0.02em] md:mt-14 md:text-[9vw]">
            <span className="flex flex-wrap gap-x-[0.28em] gap-y-2">
              {words.map((item, i) => (
                <span
                  key={item.w}
                  className={`inline-block cursor-default ${
                    item.accent ? "italic text-brass" : ""
                  } ${i === 3 ? "md:ml-[8%]" : ""} ${i === 2 ? "md:ml-[4%]" : ""}`}
                  onPointerEnter={() => setHoverIdx(i)}
                  onPointerLeave={() => setHoverIdx(null)}
                  style={{
                    transform: `translate3d(${shift(i)}px, ${i === 2 ? (1 - settle) * 24 : 0}px, 0)`,
                    opacity: fade(i),
                    transition: reduced
                      ? undefined
                      : "opacity 200ms linear, transform 400ms cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  {item.w}
                </span>
              ))}
            </span>
          </h2>

          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div
                className="h-px w-full origin-left bg-charcoal/40"
                style={{ transform: `scaleX(${reduced ? 1 : range(p, 0.3, 0.8)})` }}
              />
            </div>
            <p className="text-sm text-muted-foreground md:col-span-5 md:col-start-8">
              Dal that has been given time. Parathas off the tawa. Paneer finished to
              order. Ordinary days deserve the good version.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
