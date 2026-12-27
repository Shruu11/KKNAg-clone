import { mainMenu } from "@/data/navigation";
import NavDropdown from "./NavDropdown";
import styles from "./Header.module.css";

/** Primary desktop navigation (hidden at ≤1024px, where the hamburger menu takes over). */
export default function Navigation() {
  return (
    <nav aria-label="Main Menu" className={styles.mainNav}>
      <ul className={styles.mainList}>
        {mainMenu.map((item) =>
          item.children ? (
            <NavDropdown key={item.label} item={item} variant="main" />
          ) : (
            <li key={item.label} className={styles.mainItem}>
              <a className={styles.mainLink} href={item.href}>
                {item.label}
              </a>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
