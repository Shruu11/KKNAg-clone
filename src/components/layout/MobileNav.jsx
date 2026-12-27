"use client";

import { useState } from "react";
import { mainMenu } from "@/data/navigation";
import { ChevronDown } from "@/components/common/Icons";
import styles from "./MobileNav.module.css";

/** Full-width white vertical menu shown below the header when the hamburger is open. */
export default function MobileNav({ id, onNavigate }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <nav id={id} aria-label="Mobile Menu" className={styles.panel}>
      <ul>
        {mainMenu.map((item) => {
          const isOpen = expanded === item.label;
          return (
            <li key={item.label} className={styles.item}>
              <div className={styles.row}>
                {item.children ? (
                  <button
                    type="button"
                    className={styles.label}
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                  >
                    {item.label}
                  </button>
                ) : (
                  <a className={styles.label} href={item.href} onClick={onNavigate}>
                    {item.label}
                  </a>
                )}
                {item.children && (
                  <button
                    type="button"
                    className={styles.toggle}
                    aria-label={`${isOpen ? "Close" : "Open"} submenu of ${item.label}`}
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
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
                        {child.label}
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
