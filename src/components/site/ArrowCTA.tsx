import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { useFinePointer } from "./usePointer";

type Variant = "light" | "dark" | "outline-light" | "outline-dark";

const classes: Record<Variant, string> = {
  light: "btn-light",
  dark: "btn-dark",
  "outline-light": "btn-outline-light",
  "outline-dark": "btn-outline-dark",
};

type Props = {
  label: string;
  /** Optional second label revealed on hover, e.g. "Let's eat" */
  hoverLabel?: string;
  href?: string;
  to?: string;
  variant?: Variant;
  className?: string;
  cursor?: string;
  /** External order links get a tiny acknowledge beat before leaving. */
  orderTransition?: boolean;
};

/**
 * Magnetic CTA: the button drifts a few pixels toward the pointer, the arrow
 * travels forward, and the label can swap to a warmer piece of microcopy.
 */
export function ArrowCTA({
  label,
  hoverLabel,
  href,
  to,
  variant = "dark",
  className = "",
  cursor,
  orderTransition = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const magnetic = fine && !reduced;
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setOffset({
      x: ((e.clientX - (r.left + r.width / 2)) / r.width) * 10,
      y: ((e.clientY - (r.top + r.height / 2)) / r.height) * 8,
    });
  };

  const text = leaving
    ? "Let's eat"
    : hover && hoverLabel
      ? hoverLabel
      : label;

  const goExternal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!orderTransition || !href || reduced) return;
    e.preventDefault();
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      window.open(href, "_blank", "noopener,noreferrer");
      setLeaving(false);
    }, 420);
  };

  const inner = (
    <>
      <span className="relative overflow-hidden">
        <span
          key={text}
          className="inline-block"
          style={reduced ? undefined : { animation: "fade-in 320ms ease-out" }}
        >
          {text}
        </span>
      </span>
      <span className="arrow" aria-hidden>
        →
      </span>
    </>
  );

  const cls = `${classes[variant]} arrow-btn ${className}`;
  const cursorLabel = cursor ?? (to ? "Explore" : "Order");

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setOffset({ x: 0, y: 0 });
      }}
      className="inline-block will-change-transform"
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${leaving ? 0.96 : 1})`,
        transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      data-cursor={cursorLabel}
    >
      {to ? (
        <Link to={to} className={cls}>
          {inner}
        </Link>
      ) : (
        <a
          href={href}
          className={cls}
          target={href?.startsWith("http") ? "_blank" : undefined}
          rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={goExternal}
        >
          {inner}
        </a>
      )}
    </span>
  );
}
