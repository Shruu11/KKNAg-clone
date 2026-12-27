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

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 57);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <div className={`${styles.mainBar} ${stuck ? styles.stuck : ""}`}>
          <Link href="/" className={styles.logo} aria-label="K. K. Nag home">
            <Image src="/images/common/kknag-logo.svg" alt="KK NAG LOGO" width={191} height={41} priority />
          </Link>
          <Navigation />
          <div className={styles.headerActions}>
            <HeaderActions placement="header" />
          </div>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label="Toggle Navigation"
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
