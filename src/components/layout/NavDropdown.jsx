"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "@/components/common/Icons";
import styles from "./Header.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/** Desktop dropdown: opens on hover, on click/tap and on keyboard focus; Escape closes it. */
export default function NavDropdown({ item, variant }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  // A click right after hover-opening (mouse, or a tap's emulated mouseenter) should keep the menu open.
  const openedByHover = useRef(false);
  const menuId = `menu-${variant}-${item.key}`;

  return (
    <li
      className={`${styles.dropdown} ${styles[`${variant}Item`]} ${open ? styles.open : ""}`}
      onMouseEnter={() => {
        openedByHover.current = !open;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={styles[`${variant}Link`]}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((o) => !o);
        }}
      >
        {t(`nav.${item.key}`)}
        <ChevronDown size={variant === "top" ? 12 : 11} className={styles.chevron} />
      </button>
      <ul id={menuId} className={`${styles.submenu} ${styles[`${variant}Submenu`]}`}>
        {item.children.map((child) => (
          <li key={child.href}>
            <a
              href={child.href}
              {...(child.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {t(`nav.${child.key}`)}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
