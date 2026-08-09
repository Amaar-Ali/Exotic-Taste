import { useEffect, useRef, useState } from "react";

/**
 * Smoothed 0→1 progress of an element scrolling through the viewport.
 * Uses rAF + lerp so the scene feels weighted, not snappy.
 */
export function useScrubProgress(ref: React.RefObject<HTMLElement | null>, enabled = true) {
  const [progress, setProgress] = useState(0);
  const target = useRef(0);
  const current = useRef(0);

  useEffect(() => {
    if (!enabled) {
      setProgress(1);
      return;
    }

    let frame = 0;
    let mounted = true;

    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const raw = total > 0 ? -rect.top / total : 0;
      target.current = Math.min(1, Math.max(0, raw));
    };

    const tick = () => {
      if (!mounted) return;
      current.current += (target.current - current.current) * 0.12;
      if (Math.abs(target.current - current.current) < 0.0004) {
        current.current = target.current;
      }
      setProgress((prev) =>
        Math.abs(prev - current.current) > 0.0008 ? current.current : prev,
      );
      frame = requestAnimationFrame(tick);
    };

    measure();
    current.current = target.current;
    setProgress(target.current);
    frame = requestAnimationFrame(tick);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [ref, enabled]);

  return progress;
}

/** Linear ramp of `p` between a and b, clamped 0→1. */
export function range(p: number, a: number, b: number) {
  if (b === a) return p >= b ? 1 : 0;
  return Math.min(1, Math.max(0, (p - a) / (b - a)));
}

/** Fade in then out across four stops. */
export function band(p: number, a: number, b: number, c: number, d: number) {
  return Math.min(range(p, a, b), 1 - range(p, c, d));
}
