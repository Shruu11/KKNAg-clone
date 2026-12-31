"use client";

import { createContext, useContext, useMemo } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE } from "./config";
import { createTranslator } from "./translate";

const I18nContext = createContext(null);

const ONE_YEAR = 60 * 60 * 24 * 365;

function saveLocale(code) {
  document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

export function I18nProvider({ locale, messages, children }) {
  const router = useRouter();

  const value = useMemo(
    () => ({
      locale,
      t: createTranslator(messages),
      // The server re-renders with the new messages; scroll position and component state are kept.
      setLocale: (code) => {
        saveLocale(code);
        router.refresh();
      },
    }),
    [locale, messages, router]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** { locale, t, setLocale } for any client component. */
export function useI18n() {
  return useContext(I18nContext);
}
