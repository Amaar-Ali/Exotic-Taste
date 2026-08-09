import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

import { useFinePointer } from "./usePointer";

/**
 * Contextual cursor. Only activates while the pointer is inside an element
 * marked with `data-cursor="LABEL"` (and its subtree), so the native cursor
 * is preserved everywhere else. Disabled on touch and reduced motion.
 */
export function ContextualCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const active = fine && !reduced;

  const [label, setLabel] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!active) return;

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = (e.target as HTMLElement | null)?.closest?.("[data-cursor]");
      setLabel(el ? (el as HTMLElement).dataset["cursor"] || null : null);
    };
    const onLeave = () => setLabel(null);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] will-change-transform"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        opacity: label ? 1 : 0,
        transition: "opacity 260ms ease",
      }}
    >
      <div
        className="annotation -translate-x-1/2 -translate-y-1/2 bg-ivory px-3 py-2 text-charcoal shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
        style={{
          transform: `translate(-50%, -50%) scale(${label ? 1 : 0.7})`,
          transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {label}
      </div>
    </div>
  );
}
