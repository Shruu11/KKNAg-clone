"use client";

import Image from "next/image";
import { affiliations } from "@/data/home";
import styles from "./AffiliationsSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function AffiliationsSection() {
  const { t } = useI18n();
  return (
    <div className={styles.affiliations}>
      <h2 className={styles.title}>{t("affiliations.title")}</h2>
      <ul className={styles.grid}>
        {affiliations.map((logo) => (
          <li key={logo.src}>
            <Image src={logo.src} alt={logo.alt} width={141} height={60} />
          </li>
        ))}
      </ul>
    </div>
  );
}
