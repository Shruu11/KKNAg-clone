"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import ButtonLink from "@/components/common/ButtonLink";
import { industries } from "@/data/home";
import styles from "./IndustriesSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Industry tabs. Selecting a tab swaps the section's background photo
 * (on phones the photo opens beneath the selected tab instead).
 */
export default function IndustriesSection() {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState(industries.items[0].id);

  return (
    <section className={styles.section} aria-labelledby="industries-title">
      <div className={styles.backgrounds} aria-hidden="true">
        {industries.items.map((item, i) => (
          <Image
            key={item.id}
            src={item.image}
            alt=""
            fill
            sizes="100vw"
            priority={i === 0}
            className={`${styles.bg} ${item.id === activeId ? styles.bgActive : ""}`}
          />
        ))}
      </div>

      <div className={styles.inner}>
        <SectionHeading
          id="industries-title"
          tone="light"
          eyebrow={t("industries.eyebrow")}
          title={
            <>
              {t("industries.titleLine1")}
              <br />
              {t("industries.titleLine2")}
            </>
          }
          className={styles.heading}
        />
        <ButtonLink href={industries.href} className={styles.cta}>
          {t("industries.cta")}
        </ButtonLink>

        <div className={styles.tabs} role="tablist" aria-label={t("industries.tabsLabel")}>
          {industries.items.map((item) => {
            const isActive = item.id === activeId;
            const label = t(`industries.items.${item.id}.label`);
            return (
              <div key={item.id} className={styles.tabWrap}>
                <button
                  type="button"
                  role="tab"
                  id={`industry-tab-${item.id}`}
                  aria-selected={isActive}
                  className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <Image src={item.icon} alt={t(`industries.items.${item.id}.iconAlt`)} width={35} height={35} className={styles.icon} />
                  <span>{label}</span>
                </button>
                {isActive && (
                  <div className={styles.mobilePanel} role="tabpanel" aria-labelledby={`industry-tab-${item.id}`}>
                    <Image src={item.image} alt={t("industries.imageAlt", { name: label })} fill sizes="(max-width: 640px) 90vw, 1px" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
