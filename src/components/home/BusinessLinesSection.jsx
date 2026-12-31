"use client";

import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import ButtonLink from "@/components/common/ButtonLink";
import { businessLines } from "@/data/home";
import useCarousel from "@/lib/useCarousel";
import usePerView from "@/lib/usePerView";
import styles from "./BusinessLinesSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Desktop: three photo panels side by side, each with its copy over the image.
 * Tablet/mobile: autoplaying photo-card carousel (2 / 1 per view).
 */
export default function BusinessLinesSection() {
  const { t } = useI18n();
  const { items } = businessLines;
  const perView = usePerView(3, { 640: 1, 1024: 2 });
  const isCarousel = perView < 3;
  const positions = isCarousel ? items.length : 1;
  const { index, pauseHandlers } = useCarousel(positions, { interval: isCarousel ? 3500 : 0 });

  return (
    <section id="products-tab" className={styles.section} aria-labelledby="business-title">
      <div className={styles.headingWrap}>
        <SectionHeading id="business-title" eyebrow={t("business.eyebrow")} title={t("business.title")} />
      </div>

      <div className={styles.viewport} {...pauseHandlers}>
        <ul
          className={styles.track}
          style={isCarousel ? { transform: `translateX(calc(${-index} * (100% + var(--gap)) / ${perView}))` } : undefined}
        >
          {/* On small screens the list wraps around so every card can lead the view. */}
          {(isCarousel ? [...items, ...items] : items).map((item, i) => {
            return (
              <li
                key={`${item.id}-${i}`}
                className={styles.card}
                aria-hidden={i >= items.length ? "true" : undefined}
              >
                <Image
                  src={isCarousel && item.mobileImage ? item.mobileImage : item.image}
                  alt={t(`business.items.${item.id}.alt`)}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 458px"
                  className={styles.image}
                />
                <div className={styles.content}>
                  <h3 className={styles.title}>{t(`business.items.${item.id}.title`)}</h3>
                  <p className={styles.text}>{t(`business.items.${item.id}.text`)}</p>
                  <ButtonLink
                    href={item.href}
                    size="small"
                    className={styles.button}
                    tabIndex={i >= items.length ? -1 : undefined}
                  >
                    {t("common.knowMore")}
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
