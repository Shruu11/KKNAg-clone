import Image from "next/image";
import styles from "./CircleArrowButton.module.css";

/** Navy circular "→" control used by the testimonial, services and updates carousels. */
export default function CircleArrowButton({ label, onClick, className = "", direction = "next" }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`${styles.button} ${direction === "prev" ? styles.prev : ""} ${className}`}
    >
      <Image src="/icons/arrow-circle-navy.webp" alt="" width={46} height={46} />
    </button>
  );
}
