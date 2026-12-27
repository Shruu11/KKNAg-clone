"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import ButtonLink from "@/components/common/ButtonLink";
import { businessLines } from "@/data/home";
import useCarousel from "@/lib/useCarousel";
import usePerView from "@/lib/usePerView";
import styles from "./BusinessLinesSection.module.css";

/**
 * Desktop: three panels over one gradient; the hovered/focused panel reveals its product photo.
 * Tablet/mobile: autoplaying photo-card carousel (2 / 1 per view).
 */
export default function BusinessLinesSection() {
  const { items } = businessLines;
  const [active, setActive] = useState(0);
  const perView = usePerView(3, { 640: 1, 1024: 2 });
  const isCarousel = perView < 3;
  const positions = isCarousel ? items.length : 1;
  const { index, pauseHandlers } = useCarousel(positions, { interval: isCarousel ? 3500 : 0 });

  return (
    <section id="products-tab" className={styles.section} aria-labelledby="business-title">
      <div className={styles.headingWrap}>
        <SectionHeading id="business-title" eyebrow={businessLines.eyebrow} title={businessLines.title} />
      </div>

      <div className={styles.viewport} {...pauseHandlers}>
        <ul
          className={styles.track}
          style={isCarousel ? { transform: `translateX(calc(${-index} * (100% + var(--gap)) / ${perView}))` } : undefined}
        >
          {/* On small screens the list wraps around so every card can lead the view. */}
          {(isCarousel ? [...items, ...items] : items).map((item, i) => {
            const realIndex = i % items.length;
            const isActive = !isCarousel && realIndex === active;
            return (
              <li
                key={`${item.title}-${i}`}
                className={`${styles.card} ${isActive ? styles.active : ""}`}
                onMouseEnter={() => setActive(realIndex)}
                onFocus={() => setActive(realIndex)}
                aria-hidden={i >= items.length ? "true" : undefined}
              >
                <Image
                  src={isCarousel && item.mobileImage ? item.mobileImage : item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 458px"
                  className={styles.image}
                />
                <div className={styles.content}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.text}>{item.text}</p>
                  <ButtonLink
                    href={item.href}
                    size="small"
                    className={styles.button}
                    tabIndex={i >= items.length ? -1 : undefined}
                  >
                    Know More
                  </ButtonLink>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
