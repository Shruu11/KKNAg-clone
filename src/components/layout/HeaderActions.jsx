"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contactHref, languages } from "@/data/navigation";
import styles from "./HeaderActions.module.css";

const LANGUAGE_CODES = { EN: "en", HI: "hi", MR: "mr", TA: "ta" };

/**
 * Language selector, search and "Get in Touch".
 * The original uses GTranslate; here non-English choices open the page in Google Translate.
 * Search submits to the original site's WordPress search.
 */
export default function HeaderActions({ placement = "header" }) {
  const [lang, setLang] = useState("EN");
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
    setLang(code);
    setLangOpen(false);
    if (code !== "EN") {
      const url = `https://translate.google.com/translate?sl=en&tl=${LANGUAGE_CODES[code]}&u=${encodeURIComponent(window.location.href)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div ref={root} className={`${styles.actions} ${styles[placement]}`}>
      <div className={styles.lang}>
        <button
          type="button"
          className={styles.langButton}
          aria-haspopup="listbox"
          aria-expanded={langOpen}
          aria-label={`Select Language, current ${lang}`}
          onClick={() => {
            setLangOpen((o) => !o);
            setSearchOpen(false);
          }}
        >
          {lang}
          <Image src="/icons/lang-caret.webp" alt="" width={12} height={10} className={langOpen ? styles.caretOpen : ""} />
        </button>
        {langOpen && (
          <ul className={styles.langMenu} role="listbox" aria-label="Select Language">
            {languages.map((code) => (
              <li key={code} role="option" aria-selected={code === lang}>
                <button type="button" onClick={() => chooseLanguage(code)}>
                  {code}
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
          aria-label="Search"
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
              Search
            </label>
            <input ref={searchInput} id={`search-${placement}`} name="s" type="search" placeholder="Search..." required />
            <button type="submit">Search</button>
          </form>
        )}
      </div>

      <a href={contactHref} className={styles.cta}>
        Get in Touch
      </a>
    </div>
  );
}
