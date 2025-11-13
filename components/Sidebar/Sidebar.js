"use client";

import Link from "next/link";
import styles from "./Sidebar.module.css";
import sidebarLinks from "./sidebarLinks.json";

export default function Sidebar({ isOpen }) {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {sidebarLinks.map((item) => {
          const hasChildren = Array.isArray(item.children);

          return (
            <div
              key={item.id}
              className={styles.section}
            >
              <div className={styles.sectionButton}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className={styles.link}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={styles.label}>{item.label}</span>
                )}
              </div>

              {hasChildren && (
                <div className={styles.submenu}>
                  {item.children.map((sub) => (
                    <Link
                      key={sub.id}
                      href={sub.href}
                      className={styles.subLink}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
