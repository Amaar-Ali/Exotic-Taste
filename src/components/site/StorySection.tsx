import kitchen from "@/assets/kitchen.jpg";
import { Reveal } from "./Reveal";

export function StorySection() {
  return (
    <section className="relative bg-cocoa text-ivory">
      {/* Image bleeds upward into previous ivory section */}
      <div className="pointer-events-none absolute inset-x-0 -top-20 h-20 bg-gradient-to-b from-ivory to-cocoa" />
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 md:py-36">
        <div className="grid gap-14 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-6">
            <p className="eyebrow text-brass">Our Story</p>
            <h2 className="font-display mt-7 text-[2.4rem] leading-[1.1] md:text-[3.5rem]">
              A kitchen built around
              <br />
              food people{" "}
              <span className="italic text-brass">trust.</span>
            </h2>
            <div className="mt-8 max-w-md space-y-5 text-sm text-stone/80">
              <p>
                Exotic Taste is a cloud kitchen. There is no dining room — the whole
                effort goes into the cooking and into getting it to you while it is
                still worth eating.
              </p>
              <p>
                The menu stays close to familiar Indian comfort food: thalis, dal,
                paneer, chaat, parathas, and a short list of things we simply enjoy
                making well. Everything is cooked to order.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="img-hover relative md:col-span-5 md:col-start-8 md:-mt-16">
            <img
              src={kitchen}
              alt="A cook tempering spices in a kadhai in the Exotic Taste kitchen"
              width={1600}
              height={1008}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
              style={{ rotate: "1.5deg" }}
              data-cursor="Taste this"
            />
            <span className="annotation absolute -left-4 bottom-10 hidden text-brass md:block">
              — cooked to order
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
