"use client";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import styles from "./Header.module.css";
import navLinks from "./navLinks.json";

export default function NavLinks() {
  const t = useTranslations("Navigation");
  const locale = useLocale();

  return (
    <nav
      className={styles.nav}
      aria-label='Main navigation'
    >
      {navLinks.map((link) => (
        <Link
          key={link.id}
          href={`/${locale}${link.href}`} // e.g. /de/about
          className={`${styles.navLink} ripple`}
          aria-label={t(link.labelKey)}
        >
          {t(link.labelKey)}
        </Link>
      ))}
    </nav>
  );
}
