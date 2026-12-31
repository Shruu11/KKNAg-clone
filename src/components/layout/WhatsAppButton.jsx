"use client";

import Image from "next/image";
import { whatsappHref } from "@/data/navigation";
import { defaultLocale } from "@/i18n/config";
import styles from "./WhatsAppButton.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/** Floating "Have a Question? Chat on WhatsApp" link (original artwork from kknag.com). */
export default function WhatsAppButton() {
  const { locale, t } = useI18n();
  return (
    <a href={whatsappHref} className={styles.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t("whatsapp.label")}>
      <Image src="/icons/whatsapp-chat.svg" alt="" width={138} height={109} />
      {/* The artwork has the English text drawn in; other languages cover it with their own. */}
      {locale !== defaultLocale && (
        <span className={styles.bubble} aria-hidden="true">
          <span>{t("whatsapp.question")}</span>
          <span>{t("whatsapp.chat")}</span>
        </span>
      )}
    </a>
  );
}
