"use client";

import { mainMenu } from "@/data/navigation";
import NavDropdown from "./NavDropdown";
import styles from "./Header.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/** Primary desktop navigation (hidden at ≤1024px, where the hamburger menu takes over). */
export default function Navigation() {
  const { t } = useI18n();
  return (
    <nav aria-label={t("header.mainMenu")} className={styles.mainNav}>
      <ul className={styles.mainList}>
        {mainMenu.map((item) =>
          item.children ? (
            <NavDropdown key={item.key} item={item} variant="main" />
          ) : (
            <li key={item.key} className={styles.mainItem}>
              <a className={styles.mainLink} href={item.href}>
                {t(`nav.${item.key}`)}
              </a>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
