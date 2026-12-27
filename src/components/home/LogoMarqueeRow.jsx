"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./CustomersSection.module.css";

const INTERVAL = 2500;

/**
 * One auto-advancing row of customer logos. The list is rendered twice so the
 * track can loop seamlessly; "right" rows travel in the opposite direction.
 */
export default function LogoMarqueeRow({ items, direction, manualStep }) {
  const n = items.length;
  const sign = direction === "left" ? 1 : -1;
  const [offset, setOffset] = useState(direction === "left" ? 0 : n);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const lastManual = useRef(manualStep.id);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setAnimate(true);
      setOffset((o) => o + sign);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, sign]);

  useEffect(() => {
    if (manualStep.id === lastManual.current) return;
    lastManual.current = manualStep.id;
    setAnimate(true);
    setOffset((o) => o + manualStep.dir * sign);
  }, [manualStep, sign]);

  // After sliding past either copy of the list, jump back without animation.
  const onTransitionEnd = () => {
    if (offset >= n || offset <= 0) {
      setAnimate(false);
      setOffset((o) => (o >= n ? o - n : o + n));
    }
  };

  useEffect(() => {
    if (animate) return undefined;
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  return (
    <div
      className={styles.viewport}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul
        className={styles.track}
        style={{
          transform: `translateX(calc(${-offset} * 100% / var(--per-view)))`,
          transition: animate ? undefined : "none",
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {[...items, ...items].map((logo, i) => (
          <li key={`${logo.src}-${i}`} className={styles.cell} aria-hidden={i >= n ? "true" : undefined}>
            <Image src={logo.src} alt={i >= n ? "" : logo.alt} width={241} height={106} sizes="241px" />
          </li>
        ))}
      </ul>
    </div>
  );
}
