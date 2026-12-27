import Image from "next/image";
import { accreditations } from "@/data/home";
import styles from "./AccreditationsSection.module.css";

export default function AccreditationsSection() {
  return (
    <section className={styles.accreditations} aria-labelledby="accreditations-title">
      <h2 id="accreditations-title" className={styles.title}>
        Our Accreditations
      </h2>
      <ul className={styles.grid}>
        {accreditations.map((item) => {
          const img = <Image src={item.src} alt={item.alt} width={160} height={160} sizes="160px" />;
          return (
            <li key={item.src} className={styles.item}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener" aria-label="TISAX certificate (PDF)">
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
