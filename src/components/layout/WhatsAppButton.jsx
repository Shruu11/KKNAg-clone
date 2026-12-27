import Image from "next/image";
import { whatsappHref } from "@/data/navigation";
import styles from "./WhatsAppButton.module.css";

/** Floating "Have a Question? Chat on WhatsApp" link (original artwork from kknag.com). */
export default function WhatsAppButton() {
  return (
    <a href={whatsappHref} className={styles.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <Image src="/icons/whatsapp-chat.svg" alt="" width={138} height={109} />
    </a>
  );
}
