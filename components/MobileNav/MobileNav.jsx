"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./MobileNav.module.css";

import navLinks from "../Header/navLinks.json";
import Ripple from "../Ripple/Ripple";

// Import only the icons you need
import { Home, UserRound, Mail, Palette } from "lucide-react";

// Map string names to icon components
const iconMap = { Home, UserRound, Mail, Palette };

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className={styles.mobileNav}
      aria-label='Mobile navigation'
    >
      <Ripple color='rgba(68, 115, 168, 0.3)' />
      <ul className={styles.navList}>
        {navLinks.map((link) => {
          const Icon = iconMap[link.icon] || Home; // fallback
          return (
            <li
              key={link.id}
              className={`${styles.navItem} ripple`}
            >
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`${styles.navLink} ${pathname === link.href ? styles.active : ""}`}
              >
                <Icon
                  aria-hidden='true'
                  className={styles.icon}
                />
                <span className={styles.label}>{link.labelKey}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
