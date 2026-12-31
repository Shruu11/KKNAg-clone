"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contactHref } from "@/data/navigation";
import { locales } from "@/i18n/config";
import styles from "./HeaderActions.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Language selector, search and "Get in Touch".
 * Choosing a language switches the whole site and is remembered for later visits.
 * Search submits to the original site's WordPress search.
 */
export default function HeaderActions({ placement = "header" }) {
  const { locale, t, setLocale } = useI18n();
  const current = locales.find((l) => l.code === locale);
  const [langOpen, setLangOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef(null);
  const root = useRef(null);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!root.current?.contains(e.target)) {
        setLangOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const chooseLanguage = (code) => {
    setLangOpen(false);
    setLocale(code);
  };

  return (
    <div ref={root} className={`${styles.actions} ${styles[placement]}`}>
      <div className={styles.lang}>
        <button
          type="button"
          className={styles.langButton}
          aria-haspopup="listbox"
          aria-expanded={langOpen}
          aria-label={t("header.currentLanguage", { name: current.name })}
          onClick={() => {
            setLangOpen((o) => !o);
            setSearchOpen(false);
          }}
        >
          {current.short}
          <Image src="/icons/lang-caret.webp" alt="" width={12} height={10} className={langOpen ? styles.caretOpen : ""} />
        </button>
        {langOpen && (
          <ul className={styles.langMenu} role="listbox" aria-label={t("header.selectLanguage")}>
            <li className={styles.langLabel} role="presentation">
              {t("header.selectLanguage")}
            </li>
            {locales.map(({ code, name }) => (
              <li key={code} role="option" aria-selected={code === locale}>
                <button type="button" lang={code} onClick={() => chooseLanguage(code)}>
                  {name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.search}>
        <button
          type="button"
          className={styles.searchButton}
          aria-label={t("header.search")}
          aria-expanded={searchOpen}
          onClick={() => {
            setSearchOpen((o) => !o);
            setLangOpen(false);
          }}
        >
          <Image src="/icons/search.webp" alt="" width={20} height={20} />
        </button>
        {searchOpen && (
          <form className={styles.searchForm} action="https://kknag.com/" method="get" role="search">
            <label htmlFor={`search-${placement}`} className="visually-hidden">
              {t("header.search")}
            </label>
            <input ref={searchInput} id={`search-${placement}`} name="s" type="search" placeholder={t("header.searchPlaceholder")} required />
            <button type="submit">{t("header.search")}</button>
          </form>
        )}
      </div>

      <a href={contactHref} className={styles.cta}>
        {t("common.getInTouch")}
      </a>
    </div>
  );
}
