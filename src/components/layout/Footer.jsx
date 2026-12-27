import { footerColumns, socialLinks } from "@/data/navigation";
import { SocialIcon } from "@/components/common/Icons";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.hashtag}>#KKraftingPolymerPossibilities</p>

        <div className={styles.columns}>
          {footerColumns.map((col) => (
            <nav key={col.title} className={styles.column} aria-label={col.title}>
              <h2 className={styles.title}>{col.title}</h2>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} {...(link.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener" } : {})}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            Copyrights © 2026 K. K. Nag Private Limited <span className={styles.sep}>|</span>{" "}
            <span className={styles.rights}>All Rights Reserved</span>
          </p>
          <ul className={styles.social}>
            {socialLinks.map((s) => (
              <li key={s.network}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <SocialIcon network={s.network} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
