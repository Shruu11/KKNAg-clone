"use client";

import Image from "next/image";
import ButtonLink from "@/components/common/ButtonLink";
import { welcome } from "@/data/home";
import styles from "./WelcomeSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Desktop: navy text panel floating over a full-bleed factory photo.
 * Tablet/mobile: the panel spans the width and the photo follows below it.
 */
export default function WelcomeSection() {
  const { t } = useI18n();
  return (
    <section className={styles.welcome} aria-labelledby="welcome-title">
      <div className={styles.background}>
        <Image src={welcome.image} alt={t("welcome.imageAlt")} fill sizes="100vw" loading="eager" className={styles.bgImage} />
      </div>

      <div className={styles.panel}>
        <p className={styles.eyebrow}>{t("welcome.eyebrow")}</p>
        <h2 id="welcome-title" className={styles.title}>
          {t("welcome.title")}
        </h2>
        <p className={styles.body}>{t("welcome.body")}</p>
        <ButtonLink href={welcome.href} className={styles.cta}>
          {t("welcome.cta")}
        </ButtonLink>
      </div>

      <div className={styles.mobileImage}>
        <Image src={welcome.mobileImage} alt="" width={1024} height={583} sizes="100vw" />
      </div>
    </section>
  );
}
