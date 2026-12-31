"use client";

import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { sustainability } from "@/data/home";
import styles from "./SustainabilitySection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function SustainabilitySection() {
  const { t } = useI18n();
  return (
    <section className={styles.section} aria-labelledby="sustainability-title">
      <div className={styles.left}>
        <SectionHeading
          id="sustainability-title"
          eyebrow={t("sustainability.eyebrow")}
          title={t("sustainability.title")}
          className={styles.heading}
        />
        <ul className={styles.links}>
          {sustainability.links.map((link) => (
            <li key={link.key}>
              <a href={link.href} className={styles.link}>
                {t(`nav.${link.key}`)}
                <Image src="/icons/arrow-circle-green.webp" alt={t("sustainability.arrowAlt")} width={39} height={39} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ul className={styles.features}>
        {sustainability.features.map((f) => (
          <li key={f.id} className={styles.feature}>
            <Image src={f.icon} alt={t(`sustainability.features.${f.id}.iconAlt`)} width={f.iconWidth} height={f.iconHeight} className={styles.icon} />
            <h3 className={styles.featureTitle}>{t(`sustainability.features.${f.id}.title`)}</h3>
            <p className={styles.featureText}>{t(`sustainability.features.${f.id}.text`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
