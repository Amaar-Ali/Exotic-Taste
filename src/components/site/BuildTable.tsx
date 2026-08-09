import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { menu, ORDER_URL, type MenuItem } from "@/data/menu";
import { ArrowCTA } from "./ArrowCTA";

type Slot = "main" | "carb" | "side" | "drink";

const slots: { id: Slot; label: string; hint: string }[] = [
  { id: "main", label: "Main", hint: "The reason you opened the app" },
  { id: "carb", label: "Bread / Rice", hint: "Something to scoop with" },
  { id: "side", label: "Side", hint: "Optional, but never regretted" },
  { id: "drink", label: "Drink", hint: "Cold finish" },
];

function picks(slot: Slot): MenuItem[] {
  switch (slot) {
    case "main":
      return [
        ...(menu.find((c) => c.id === "paneer")?.items ?? []).slice(0, 5),
        ...(menu.find((c) => c.id === "thalis")?.items ?? []).slice(0, 2),
      ];
    case "carb":
      return (menu.find((c) => c.id === "breads")?.items ?? []).slice(0, 6);
    case "side":
      return [
        ...(menu.find((c) => c.id === "starters")?.items ?? []).filter((i) =>
          /chaat|cutlet|pakoda/i.test(i.name),
        ).slice(0, 4),
        ...(menu.find((c) => c.id === "macaroni")?.items ?? []).slice(0, 2),
      ];
    case "drink":
      return (menu.find((c) => c.id === "beverages")?.items ?? []).slice(0, 5);
  }
}

/**
 * Playful discovery — compose a meal visually. Not a cart.
 * Final CTA sends the user to Zomato.
 */
export function BuildTable() {
  const [picked, setPicked] = useState<Partial<Record<Slot, MenuItem>>>({});
  const [open, setOpen] = useState<Slot | null>("main");
  const reduced = useReducedMotion();

  const total = useMemo(
    () => Object.values(picked).reduce((sum, i) => sum + (i?.price ?? 0), 0),
    [picked],
  );
  const count = Object.keys(picked).length;

  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="annotation text-brass">Optional · Discovery</p>
            <h2 className="font-display mt-4 text-4xl md:text-6xl">
              Build your
              <span className="text-brass italic"> table</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground md:col-span-4 md:col-start-9">
            Pick a main, something to scoop with, a side and a drink. We total the
            prices — ordering still happens on Zomato.
          </p>
        </div>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          {/* Slot chooser */}
          <div className="md:col-span-5">
            <div className="flex flex-col gap-2">
              {slots.map((s) => {
                const active = open === s.id;
                const item = picked[s.id];
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setOpen(active ? null : s.id)}
                    className="group border-b border-border py-5 text-left transition-colors duration-300"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={[
                          "font-display transition-all duration-400",
                          active ? "text-3xl text-charcoal" : "text-2xl text-muted-foreground",
                        ].join(" ")}
                      >
                        {s.label}
                      </span>
                      {item && (
                        <span className="annotation text-brass">₹{item.price}</span>
                      )}
                    </div>
                    <p className="mt-1 text-xs italic text-muted-foreground">
                      {item ? item.name : s.hint}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Options + composition */}
          <div className="md:col-span-6 md:col-start-7">
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.ul
                  key={open}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? {} : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-1"
                >
                  {picks(open).map((item) => {
                    const on = picked[open]?.name === item.name;
                    return (
                      <li key={`${item.name}-${item.portion ?? ""}`}>
                        <button
                          type="button"
                          onClick={() => {
                            setPicked((prev) => ({ ...prev, [open]: item }));
                            const next = slots.findIndex((s) => s.id === open);
                            const following = slots[next + 1];
                            if (following) setOpen(following.id);
                          }}
                          className={[
                            "flex w-full items-baseline justify-between gap-4 px-3 py-3 text-left transition-all duration-300",
                            on
                              ? "bg-charcoal text-ivory"
                              : "hover:bg-muted/60",
                          ].join(" ")}
                        >
                          <span className="font-display text-xl md:text-2xl">
                            {item.name}
                          </span>
                          <span className="text-sm tabular-nums opacity-70">
                            ₹{item.price}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              ) : (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-display text-2xl text-muted-foreground"
                >
                  Choose a slot to start composing.
                </motion.p>
              )}
            </AnimatePresence>

            {/* Visual table composition */}
            <div className="mt-12 border border-border bg-muted/30 p-6 md:p-8">
              <p className="annotation text-brass">Your table</p>
              <AnimatePresence mode="popLayout">
                {count === 0 ? (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-display mt-6 text-2xl text-muted-foreground"
                  >
                    Empty plate. Fix that.
                  </motion.p>
                ) : (
                  <motion.ul key="filled" className="mt-6 space-y-3">
                    {slots.map((s) => {
                      const item = picked[s.id];
                      if (!item) return null;
                      return (
                        <motion.li
                          key={s.id}
                          layout
                          initial={reduced ? false : { opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-3"
                        >
                          <div>
                            <p className="annotation text-taupe">{s.label}</p>
                            <p className="font-display text-2xl">{item.name}</p>
                          </div>
                          <span className="text-sm tabular-nums">₹{item.price}</span>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>

              {count > 0 && (
                <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="annotation text-taupe">Estimated</p>
                    <p className="font-display text-4xl tabular-nums">₹{total}</p>
                  </div>
                  <ArrowCTA
                    label="Order this"
                    hoverLabel="Let's eat"
                    href={ORDER_URL}
                    variant="dark"
                    orderTransition
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
