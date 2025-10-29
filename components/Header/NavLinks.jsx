import React from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import navLinks from "./navLinks.json"; // import JSON

const NavLinks = () => {
  return (
    <nav
      className={styles.nav}
      aria-label='Main navigation'
    >
      {navLinks.map((link) => (
        <Link
          key={link.id}
          href={link.href}
          className={`${styles.navLink} ripple`}
          aria-label={link.label}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default NavLinks;
