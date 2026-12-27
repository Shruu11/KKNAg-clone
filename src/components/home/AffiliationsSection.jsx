import Image from "next/image";
import { affiliations } from "@/data/home";
import styles from "./AffiliationsSection.module.css";

export default function AffiliationsSection() {
  return (
    <div className={styles.affiliations}>
      <h2 className={styles.title}>Our Affiliations</h2>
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
