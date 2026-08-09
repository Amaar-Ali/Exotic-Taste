import { ORDER_URL } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";
import { Reveal } from "./Reveal";

/** Tiny late-night personality beat — Maggi energy, not a joke brand. */
export function StillHungry() {
  return (
    <section className="relative bg-cocoa text-ivory">
      {/* Overlap from previous section */}
      <div className="pointer-events-none absolute inset-x-0 -top-16 h-16 bg-gradient-to-b from-transparent to-cocoa" />
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 md:py-32">
        <Reveal>
          <p className="annotation text-brass">Late hours</p>
          <h2 className="font-display mt-6 max-w-[12ch] text-5xl leading-[1.02] md:text-7xl">
            Still hungry?
          </h2>
          <p className="mt-6 max-w-md text-sm text-stone/75">
            You were supposed to stop scrolling three sections ago.
          </p>
          <div className="mt-10">
            <ArrowCTA
              label="Order something"
              hoverLabel="Let's eat"
              href={ORDER_URL}
              variant="light"
              orderTransition
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
