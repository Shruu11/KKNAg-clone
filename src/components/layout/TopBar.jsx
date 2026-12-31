"use client";

import { topMenu } from "@/data/navigation";
import NavDropdown from "./NavDropdown";
import styles from "./Header.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function TopBar() {
  const { t } = useI18n();
  return (
    <div className={styles.topBar}>
      <nav aria-label={t("header.topMenu")}>
        <ul className={styles.topList}>
          {topMenu.map((item) =>
            item.children ? (
              <NavDropdown key={item.key} item={item} variant="top" />
            ) : (
              <li key={item.key} className={styles.topItem}>
                <a className={styles.topLink} href={item.href}>
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            )
          )}
        </ul>
      </nav>
    </div>
  );
}
