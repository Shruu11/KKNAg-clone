"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./CustomersSection.module.css";

/**
 * One row of customer logos drifting continuously, as the original's slick
 * marquee does (autoplaySpeed 0, linear easing, no pause on hover). The list
 * is rendered twice so the loop is seamless; "right" rows run in reverse.
 * The visually hidden Previous/Next controls nudge the row by one logo.
 */
export default function LogoMarqueeRow({ items, direction, manualStep }) {
  const n = items.length;
  const sign = direction === "left" ? 1 : -1;
  const [nudge, setNudge] = useState(0);
  const lastManual = useRef(manualStep.id);

  useEffect(() => {
    if (manualStep.id === lastManual.current) return;
    lastManual.current = manualStep.id;
    setNudge((s) => (s + manualStep.dir * sign + n) % n);
  }, [manualStep, sign, n]);

  return (
    <div className={styles.viewport}>
      <div className={styles.nudge} style={{ transform: `translateX(calc(${-nudge} * var(--cell)))` }}>
        <ul
          className={`${styles.track} ${direction === "right" ? styles.reverse : ""}`}
          style={{ "--count": n }}
        >
          {[...items, ...items].map((logo, i) => (
            <li key={`${logo.src}-${i}`} className={styles.cell} aria-hidden={i >= n ? "true" : undefined}>
              <Image src={logo.src} alt={i >= n ? "" : logo.alt} width={368} height={162} sizes="321px" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
