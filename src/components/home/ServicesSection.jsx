"use client";

import SectionHeading from "@/components/common/SectionHeading";
import { services } from "@/data/home";
import useCarousel from "@/lib/useCarousel";
import usePerView from "@/lib/usePerView";
import ServiceCard from "./ServiceCard";
import styles from "./ServicesSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function ServicesSection() {
  const { t } = useI18n();
  const perView = usePerView(3, { 640: 1, 1024: 2 });
  const isCarousel = perView < 3;
  const { index, pauseHandlers } = useCarousel(isCarousel ? services.items.length : 1, {
    interval: isCarousel ? 3000 : 0,
  });
  const cards = isCarousel ? [...services.items, ...services.items] : services.items;

  return (
    <section className={styles.section} aria-labelledby="services-title">
      <div className={styles.headingWrap}>
        <SectionHeading id="services-title" tone="light" eyebrow={t("services.eyebrow")} title={t("services.title")} className={styles.heading} />
      </div>

      <div className={styles.media}>
        <video className={styles.videoDesktop} src={services.video} autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          {t("services.videoFallback")}
        </video>
        <video className={styles.videoMobile} src={services.mobileVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          {t("services.videoFallback")}
        </video>

        <div className={styles.viewport} {...pauseHandlers}>
          <ul
            className={styles.track}
            style={isCarousel ? { transform: `translateX(calc(${-index} * (100% + var(--gap)) / ${perView}))` } : undefined}
          >
            {cards.map((item, i) => (
              <li key={`${item.number}-${i}`} className={styles.slide} aria-hidden={i >= services.items.length ? "true" : undefined}>
                <ServiceCard item={item} hidden={i >= services.items.length} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
