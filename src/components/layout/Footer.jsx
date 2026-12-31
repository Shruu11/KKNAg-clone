"use client";

import Image from "next/image";
import { footerColumns, socialLinks } from "@/data/navigation";
import { SocialIcon } from "@/components/common/Icons";
import styles from "./Footer.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.hashtag}>
            <em>#KKraftingPolymerPossibilities</em>
          </p>
          <div className={styles.badge}>
            <Image
              src="/images/common/footer-logo.png"
              alt={t("footer.badgeAlt")}
              width={119}
              height={165}
            />
          </div>
        </div>

        <div className={styles.columns}>
          {footerColumns.map((col) => (
            <nav key={col.key} className={styles.column} aria-label={t(`nav.${col.key}`)}>
              <h2 className={styles.title}>{t(`nav.${col.key}`)}</h2>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={link.key}>
                    <a href={link.href} {...(link.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener" } : {})}>
                      {t(`nav.${link.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            {t("footer.copyright")} <span className={styles.sep}>|</span>{" "}
            <span className={styles.rights}>{t("footer.rights")}</span>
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
