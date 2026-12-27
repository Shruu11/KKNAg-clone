"use client";

import { useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import { customerRows } from "@/data/customers";
import LogoMarqueeRow from "./LogoMarqueeRow";
import styles from "./CustomersSection.module.css";

export default function CustomersSection() {
  // Shared step signal so the Previous/Next controls move both rows together.
  const [manualStep, setManualStep] = useState({ id: 0, dir: 0 });
  const step = (dir) => setManualStep((s) => ({ id: s.id + 1, dir }));

  return (
    <section className={styles.customers} aria-labelledby="customers-title">
      <SectionHeading
        id="customers-title"
        eyebrow="Trusted By"
        title="Our Esteemed Customers"
        align="center"
        className={styles.heading}
      />

      <div className={styles.rows}>
        <LogoMarqueeRow items={customerRows[0]} direction="left" manualStep={manualStep} />
        <LogoMarqueeRow items={customerRows[1]} direction="right" manualStep={manualStep} />
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={() => step(-1)}>
          Previous
        </button>
        <button type="button" onClick={() => step(1)}>
          Next
        </button>
      </div>
    </section>
  );
}
