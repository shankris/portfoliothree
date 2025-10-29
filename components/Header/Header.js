"use client";
import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Code } from "lucide-react";

import LanguageSelector from "../LanguageSelector";

import styles from "./Header.module.css";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
// import LanguageSelector from "../LanguageSelector"; // Uncomment when ready

const Header = () => {
  const t = useTranslations("Header"); // Namespace for header-specific translations

  return (
    <header className={styles.header}>
      <div className='containerHead'>
        {/* Logo */}
        <Link
          href='/'
          className={styles.logo}
          aria-label={t("ariaLabel")}
        >
          <Code
            aria-hidden='true'
            className={styles.logoIcon}
          />
          <div className={styles.logoText}>
            <span className={styles.highlight}>Creative</span>Dev
          </div>
        </Link>

        {/* Navigation links */}
        <NavLinks />

        {/* Right-side controls */}
        <div className={styles.controls}>
          <ThemeToggle />
          <LanguageSelector />
          {/* <LanguageSelector /> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
