"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import ButtonLink from "@/components/common/ButtonLink";
import CircleArrowButton from "@/components/common/CircleArrowButton";
import { ArrowLeftSmall, ArrowRightSmall } from "@/components/common/Icons";
import { testimonials } from "@/data/home";
import useCarousel from "@/lib/useCarousel";
import usePerView from "@/lib/usePerView";
import styles from "./TestimonialsSection.module.css";

/**
 * Quote carousel with a customer-logo strip as its pager.
 * Rendered on the paper-texture background shared with the affiliations strip (children).
 */
export default function TestimonialsSection({ children }) {
  const { items } = testimonials;
  const { index, goTo, pauseHandlers } = useCarousel(items.length, { interval: 7000 });
  const [expanded, setExpanded] = useState(null);
  const logosPerView = usePerView(6, { 640: 4.5, 1024: 6 });
  const item = items[index];
  const isExpanded = expanded === index && item.full;
  const logoOffset = Math.max(0, Math.min(index - Math.floor(logosPerView) + 1, items.length - logosPerView));

  const select = (i) => {
    setExpanded(null);
    goTo(i);
  };

  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.testimonials} {...pauseHandlers}>
        <div className={styles.intro}>
          <SectionHeading
            id="testimonials-title"
            eyebrow={testimonials.eyebrow}
            title={testimonials.title}
            className={styles.heading}
          />
          <ButtonLink href={testimonials.cta.href} className={styles.cta}>
            {testimonials.cta.label}
          </ButtonLink>
        </div>

        <div className={styles.slider}>
          <figure key={index} className={styles.quote} aria-live="polite">
            <blockquote className={styles.text}>{isExpanded ? item.full : item.excerpt}</blockquote>
            {item.full && (
              <button
                type="button"
                className={styles.readMore}
                aria-expanded={Boolean(isExpanded)}
                onClick={() => setExpanded(isExpanded ? null : index)}
              >
                {isExpanded ? "Read Less" : "Read More"}
              </button>
            )}
            <figcaption className={styles.author}>
              <span className={styles.name}>{item.name}</span>
              {item.role && <span className={styles.role}>{item.role}</span>}
            </figcaption>
          </figure>

          <CircleArrowButton label="Next testimonial" onClick={() => select(index + 1)} className={styles.next} />

          <div className={styles.pager}>
            <button type="button" className={styles.pagerPrev} aria-label="Previous" onClick={() => select(index - 1 + items.length)}>
              <ArrowLeftSmall />
            </button>
            <div className={styles.pagerViewport}>
              <ul
                className={styles.pagerTrack}
                style={{ transform: `translateX(calc(${-logoOffset} * 100% / ${logosPerView}))` }}
              >
                {items.map((t, i) => (
                  <li key={t.name} className={styles.pagerItem} style={{ flexBasis: `calc(100% / ${logosPerView})` }}>
                    <button
                      type="button"
                      className={`${styles.logo} ${i === index ? styles.logoActive : ""}`}
                      aria-label={`Show testimonial from ${t.name}`}
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => select(i)}
                    >
                      <Image src={t.logo.src} alt={t.logo.alt} width={104} height={53} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" className={styles.pagerNext} aria-label="Next" onClick={() => select(index + 1)}>
              <ArrowRightSmall />
            </button>
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
