"use client";

import { useState } from "react";
import { mainMenu } from "@/data/navigation";
import { ChevronDown } from "@/components/common/Icons";
import styles from "./MobileNav.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/** Full-width white vertical menu shown below the header when the hamburger is open. */
export default function MobileNav({ id, onNavigate }) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(null);

  return (
    <nav id={id} aria-label={t("header.mobileMenu")} className={styles.panel}>
      <ul>
        {mainMenu.map((item) => {
          const isOpen = expanded === item.key;
          return (
            <li key={item.key} className={styles.item}>
              <div className={styles.row}>
                {item.children ? (
                  <button
                    type="button"
                    className={styles.label}
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.key)}
                  >
                    {t(`nav.${item.key}`)}
                  </button>
                ) : (
                  <a className={styles.label} href={item.href} onClick={onNavigate}>
                    {t(`nav.${item.key}`)}
                  </a>
                )}
                {item.children && (
                  <button
                    type="button"
                    className={styles.toggle}
                    aria-label={t(isOpen ? "header.closeSubmenu" : "header.openSubmenu", { name: t(`nav.${item.key}`) })}
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.key)}
                  >
                    <ChevronDown size={14} className={isOpen ? styles.flipped : ""} />
                  </button>
                )}
              </div>
              {item.children && isOpen && (
                <ul className={styles.submenu}>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <a href={child.href} onClick={onNavigate}>
                        {t(`nav.${child.key}`)}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
