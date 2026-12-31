/** Supported languages, in the order the header selector lists them. */
export const locales = [
  { code: "en", short: "EN", name: "English" },
  { code: "mr", short: "MR", name: "मराठी" },
  { code: "hi", short: "HI", name: "हिंदी" },
  { code: "ta", short: "TA", name: "தமிழ்" },
];

export const defaultLocale = "en";
export const LOCALE_COOKIE = "kknag-locale";

export const isLocale = (code) => locales.some((l) => l.code === code);
