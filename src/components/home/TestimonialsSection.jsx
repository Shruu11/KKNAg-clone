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
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Quote carousel with a customer-logo strip as its pager.
 * Rendered on the paper-texture background shared with the affiliations strip (children).
 */
export default function TestimonialsSection({ children }) {
  const { t } = useI18n();
  const { items } = testimonials;
  const { index, goTo, pauseHandlers } = useCarousel(items.length);
  const [expanded, setExpanded] = useState(null);
  const logosPerView = usePerView(5, { 639: 4 });
  const item = items[index];
  const isExpanded = expanded === index && item.hasFull;
  const nameOf = (entry) => entry.name ?? t("testimonials.companyRepresentative");
  const itemKey = `testimonials.items.${item.id}`;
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
            eyebrow={t("testimonials.eyebrow")}
            title={t("testimonials.title")}
            className={styles.heading}
          />
          <ButtonLink href={testimonials.href} className={styles.cta}>
            {t("testimonials.cta")}
          </ButtonLink>
        </div>

        <div className={styles.slider}>
          <figure key={index} className={styles.quote} aria-live="polite">
            <blockquote className={styles.text}>{t(`${itemKey}.${isExpanded ? "full" : "excerpt"}`)}</blockquote>
            {item.hasFull && (
              <button
                type="button"
                className={styles.readMore}
                aria-expanded={Boolean(isExpanded)}
                onClick={() => setExpanded(isExpanded ? null : index)}
              >
                {t(isExpanded ? "common.readLess" : "common.readMore")}
              </button>
            )}
            <figcaption className={styles.author}>
              <span className={styles.name}>{nameOf(item)}</span>
              {item.name && <span className={styles.role}>{t(`${itemKey}.role`)}</span>}
            </figcaption>
          </figure>

          <CircleArrowButton label={t("testimonials.next")} onClick={() => select(index + 1)} className={styles.next} />

          <div className={styles.pager}>
            <button type="button" className={styles.pagerPrev} aria-label={t("common.previous")} onClick={() => select(index - 1 + items.length)}>
              <ArrowLeftSmall />
            </button>
            <div className={styles.pagerViewport}>
              <ul
                className={styles.pagerTrack}
                style={{ transform: `translateX(calc(${-logoOffset} * 100% / ${logosPerView}))` }}
              >
                {items.map((entry, i) => (
                  <li key={entry.id} className={styles.pagerItem} style={{ flexBasis: `calc(100% / ${logosPerView})` }}>
                    <button
                      type="button"
                      className={`${styles.logo} ${i === index ? styles.logoActive : ""}`}
                      aria-label={t("testimonials.showFrom", { name: nameOf(entry) })}
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => select(i)}
                    >
                      <Image src={entry.logo.src} alt={entry.logo.alt} width={104} height={53} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" className={styles.pagerNext} aria-label={t("common.next")} onClick={() => select(index + 1)}>
              <ArrowRightSmall />
            </button>
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
