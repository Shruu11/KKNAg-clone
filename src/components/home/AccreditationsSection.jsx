"use client";

import Image from "next/image";
import { accreditations } from "@/data/home";
import styles from "./AccreditationsSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function AccreditationsSection() {
  const { t } = useI18n();
  return (
    <section className={styles.accreditations} aria-labelledby="accreditations-title">
      <h2 id="accreditations-title" className={styles.title}>
        {t("accreditations.title")}
      </h2>
      <ul className={styles.grid}>
        {accreditations.map((item) => {
          const img = <Image src={item.src} alt={item.alt} width={160} height={160} sizes="160px" />;
          return (
            <li key={item.src} className={styles.item}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener" aria-label={t("accreditations.tisaxLink")}>
                  {img}
                </a>
              ) : (
                img
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
