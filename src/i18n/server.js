import { cookies } from "next/headers";
import { defaultLocale, isLocale, LOCALE_COOKIE } from "./config";

// Only the active language is loaded and sent to the browser.
const loaders = {
  en: () => import("@/messages/en.json"),
  mr: () => import("@/messages/mr.json"),
  hi: () => import("@/messages/hi.json"),
  ta: () => import("@/messages/ta.json"),
};

/** The visitor's saved language and its messages; English when nothing valid is saved. */
export async function getI18n() {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale = isLocale(saved) ? saved : defaultLocale;
  const messages = (await loaders[locale]()).default;
  return { locale, messages };
}
