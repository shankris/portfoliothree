"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import useMeasure from "react-use-measure";
import { Home, Lock, Settings } from "lucide-react";
import tabsData from "./Tab2b.json";
import styles from "./Tab2b.module.css";

const ICONS = {
  home: Home,
  lock: Lock,
  settings: Settings,
};

export default function Widget() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = tabsData.tabs;

  const buttonWidth = 64;
  const tabWidth = 300;

  // 🔥 measure only the active tab
  const [ref, { height }] = useMeasure();

  return (
    <article className={styles.widget}>
      <header className={styles.header}>
        {tabs.map((tab, index) => {
          const IconComponent = ICONS[tab.label];
          return (
            <button
              key={tab.label}
              className={activeIndex === index ? styles.active : ""}
              onClick={() => setActiveIndex(index)}
            >
              <IconComponent size={24} />
            </button>
          );
        })}

        <motion.div
          className={styles.underline}
          animate={{ x: activeIndex * buttonWidth }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        />
      </header>

      {/* 🔥 height animates based ONLY on active tab */}
      <motion.div
        className={styles.content}
        initial={false} // 🔥 prevents 0 → height jump
        animate={{ height }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        <motion.div
          className={styles.contentInner}
          animate={{ x: -activeIndex * tabWidth }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
        >
          {tabs.map((tab, index) => (
            <div
              key={tab.label}
              className={styles.tab}
              ref={index === activeIndex ? ref : null} // ☑ measure only active tab
            >
              <div className={styles.h2}>{tab.title}</div>
              <div className={styles.p}>{tab.content}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </article>
  );
}
