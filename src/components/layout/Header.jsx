"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Close, Hamburger } from "@/components/common/Icons";
import TopBar from "./TopBar";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";
import MobileNav from "./MobileNav";
import styles from "./Header.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function Header() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  // Close the mobile menu when the viewport grows back to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1025px)");
    const onChange = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className={styles.header}>
        <TopBar />
        <div className={styles.mainBar}>
          <Link href="/" className={styles.logo} aria-label={t("header.home")}>
            <Image src="/images/common/kknag-logo.svg" alt={t("header.logoAlt")} width={191} height={41} priority />
          </Link>
          <Navigation />
          <div className={styles.headerActions}>
            <HeaderActions placement="header" />
          </div>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={t("header.toggleNavigation")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <Close /> : <Hamburger />}
          </button>
          {menuOpen && <MobileNav id="mobile-menu" onNavigate={() => setMenuOpen(false)} />}
        </div>
      </header>
      <div className={styles.mobileActionBar}>
        <HeaderActions placement="bar" />
      </div>
    </>
  );
}
