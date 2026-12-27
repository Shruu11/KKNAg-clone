import { topMenu } from "@/data/navigation";
import NavDropdown from "./NavDropdown";
import styles from "./Header.module.css";

export default function TopBar() {
  return (
    <div className={styles.topBar}>
      <nav aria-label="Top Menu">
        <ul className={styles.topList}>
          {topMenu.map((item) =>
            item.children ? (
              <NavDropdown key={item.label} item={item} variant="top" />
            ) : (
              <li key={item.label} className={styles.topItem}>
                <a className={styles.topLink} href={item.href}>
                  {item.label}
                </a>
              </li>
            )
          )}
        </ul>
      </nav>
    </div>
  );
}
