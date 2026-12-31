"use client";

import { useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import { customerRows } from "@/data/customers";
import LogoMarqueeRow from "./LogoMarqueeRow";
import styles from "./CustomersSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function CustomersSection() {
  const { t } = useI18n();
  // Shared step signal so the Previous/Next controls move both rows together.
  const [manualStep, setManualStep] = useState({ id: 0, dir: 0 });
  const step = (dir) => setManualStep((s) => ({ id: s.id + 1, dir }));

  return (
    <section className={styles.customers} aria-labelledby="customers-title">
      <SectionHeading
        id="customers-title"
        eyebrow={t("customers.eyebrow")}
        title={t("customers.title")}
        align="center"
        className={styles.heading}
      />

      <div className={styles.rows}>
        <LogoMarqueeRow items={customerRows[0]} direction="left" manualStep={manualStep} />
        <LogoMarqueeRow items={customerRows[1]} direction="right" manualStep={manualStep} />
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={() => step(-1)}>
          {t("common.previous")}
        </button>
        <button type="button" onClick={() => step(1)}>
          {t("common.next")}
        </button>
      </div>
    </section>
  );
}
