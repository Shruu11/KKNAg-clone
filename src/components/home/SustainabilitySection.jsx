import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { sustainability } from "@/data/home";
import styles from "./SustainabilitySection.module.css";

export default function SustainabilitySection() {
  return (
    <section className={styles.section} aria-labelledby="sustainability-title">
      <div className={styles.left}>
        <SectionHeading
          id="sustainability-title"
          eyebrow={sustainability.eyebrow}
          title={sustainability.title}
          className={styles.heading}
        />
        <ul className={styles.links}>
          {sustainability.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={styles.link}>
                {link.label}
                <Image src="/icons/arrow-circle-green.webp" alt="Right arrow" width={39} height={39} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ul className={styles.features}>
        {sustainability.features.map((f) => (
          <li key={f.title} className={styles.feature}>
            <Image src={f.icon} alt={f.iconAlt} width={f.iconWidth} height={f.iconHeight} className={styles.icon} />
            <h3 className={styles.featureTitle}>{f.title}</h3>
            <p className={styles.featureText}>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
