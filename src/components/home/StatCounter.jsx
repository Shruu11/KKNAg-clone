"use client";

import { useEffect, useState } from "react";
import useInView from "@/lib/useInView";

const format = (n) => n.toLocaleString("en-US");

/** Counts up from 0 to `value` once visible, like the original "00+" counters. */
export default function StatCounter({ value, suffix = "", duration = 2000, className }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    // With reduced motion the count finishes on the first frame.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduced ? 1 : duration;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / total, 1);
      setCurrent(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${format(value)}${suffix}`}>
      <span aria-hidden="true">
        {current === 0 ? "00" : format(current)}
        {suffix}
      </span>
    </span>
  );
}
