"use client";
import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./AccordionFilter.module.css";

export default function Tabs({ selected, setSelected, tabs }) {
  return (
    <div className={styles.tabsWrapper}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setSelected(tab)}
          className={`${styles.tabButton} ${selected === tab ? styles.tabButtonActive : ""}`}
        >
          <span className={styles.tabLabel}>{tab}</span>

          <AnimatePresence>
            {selected === tab && (
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.5, ease: "backIn" }}
                className={styles.tabHighlight}
              />
            )}
          </AnimatePresence>
        </button>
      ))}
    </div>
  );
}
