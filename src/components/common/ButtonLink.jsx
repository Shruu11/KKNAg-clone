import styles from "./ButtonLink.module.css";

/** Blue CTA button used across the site ("About K. K. Nag", "Know More", ...). */
export default function ButtonLink({ href, children, size = "default", className = "", ...props }) {
  return (
    <a href={href} className={`${styles.button} ${styles[size]} ${className}`} {...props}>
      {children}
    </a>
  );
}
