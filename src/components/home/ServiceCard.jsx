import Image from "next/image";
import styles from "./ServicesSection.module.css";

/** White numbered card linking to a service page, with the navy arrow badge. */
export default function ServiceCard({ item, hidden = false }) {
  return (
    <a href={item.href} className={styles.card} tabIndex={hidden ? -1 : undefined}>
      <span className={styles.number}>{item.number}</span>
      <h3 className={styles.cardTitle}>{item.title}</h3>
      <div className={styles.cardBody}>
        <p className={styles.cardText}>{item.text}</p>
        <Image src="/icons/arrow-circle-navy.webp" alt="" width={46} height={46} className={styles.arrow} />
      </div>
    </a>
  );
}
