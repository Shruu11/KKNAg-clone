import styles from "./SectionHeading.module.css";

/**
 * Two-line section heading: a light eyebrow ("Trusted By") over a medium-weight title.
 * tone: "dark" (black title, violet eyebrow) or "light" (white text on dark backgrounds).
 */
export default function SectionHeading({
  eyebrow,
  title,
  tone = "dark",
  align = "left",
  as: Tag = "h2",
  id,
  className = "",
}) {
  return (
    <Tag id={id} className={`${styles.heading} ${styles[tone]} ${styles[align]} ${className}`}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <span className={styles.title}>{title}</span>
    </Tag>
  );
}
