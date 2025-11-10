"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import styles from "./Sidebar.module.css";
import sidebarLinks from "./sidebarLinks.json";

export default function Sidebar({ isOpen }) {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.aside
      className={styles.sidebar}
      initial={{ x: "-100%" }}
      animate={{ x: isOpen ? 0 : "-100%" }}
      transition={{ type: "spring", stiffness: 80, damping: 20 }}
    >
      <nav className={styles.nav}>
        {sidebarLinks.map((item) => {
          const Icon = LucideIcons[item.icon] || LucideIcons.Circle;
          const hasChildren = Array.isArray(item.children);

          return (
            <div
              key={item.id}
              className={styles.section}
            >
              <button
                className={styles.sectionButton}
                onClick={() => hasChildren && toggleSection(item.id)}
              >
                <Icon
                  className={styles.icon}
                  size={18}
                />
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
                {hasChildren && (
                  <LucideIcons.ChevronDown
                    className={`${styles.chevron} ${openSections[item.id] ? styles.chevronOpen : ""}`}
                    size={16}
                  />
                )}
              </button>

              <AnimatePresence initial={false}>
                {hasChildren && openSections[item.id] && (
                  <motion.div
                    className={styles.submenu}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {item.children.map((sub) => (
                      <Link
                        key={sub.id}
                        href={sub.href}
                        className={styles.subLink}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>
    </motion.aside>
  );
}
