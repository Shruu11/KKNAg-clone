"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import ButtonLink from "@/components/common/ButtonLink";
import { industries } from "@/data/home";
import styles from "./IndustriesSection.module.css";

/**
 * Industry tabs. Selecting a tab swaps the section's background photo
 * (on phones the photo opens beneath the selected tab instead).
 */
export default function IndustriesSection() {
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
          eyebrow={industries.eyebrow}
          title={
            <>
              {industries.title[0]}
              <br />
              {industries.title[1]}
            </>
          }
          className={styles.heading}
        />
        <ButtonLink href={industries.cta.href} className={styles.cta}>
          {industries.cta.label}
        </ButtonLink>

        <div className={styles.tabs} role="tablist" aria-label="Industries">
          {industries.items.map((item) => {
            const isActive = item.id === activeId;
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
                  <Image src={item.icon} alt={item.iconAlt} width={35} height={35} className={styles.icon} />
                  <span>{item.label}</span>
                </button>
                {isActive && (
                  <div className={styles.mobilePanel} role="tabpanel" aria-labelledby={`industry-tab-${item.id}`}>
                    <Image src={item.image} alt={`${item.label} Image`} fill sizes="(max-width: 640px) 90vw, 1px" />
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
