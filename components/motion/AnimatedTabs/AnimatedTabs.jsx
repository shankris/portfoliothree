// components/motion/AnimatedTabs/AnimatedTabs.jsx
"use client"; // REQUIRED: This component uses client-side hooks

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
// REMOVED: import cn from "classnames";
import styles from "./AnimatedTabs.module.css";
import { tabsData } from "./tabsData";

// --- Framer Motion Variants (Unchanged) ---
const tabVariant = {
  active: {
    width: "55%",
    transition: { type: "tween", duration: 0.4 },
  },
  inactive: {
    width: "15%",
    transition: { type: "tween", duration: 0.4 },
  },
};
const tabTextVariant = {
  active: {
    opacity: 1,
    x: 0,
    display: "block",
    transition: { type: "tween", duration: 0.3, delay: 0.3 },
  },
  inactive: {
    opacity: 0,
    x: -30,
    transition: { type: "tween", duration: 0.3, delay: 0.1 },
    transitionEnd: { display: "none" },
  },
};

// --- Custom Classnames Replacement ---
/**
 * Simple function to return the correct class string, replacing the need for 'classnames'.
 * @param {boolean} isActive - Whether the current tab is active.
 * @returns {string} The final CSS class string.
 */
const getTabClasses = (isActive) => {
  // Use template literals to conditionally include the active class
  return `${styles.tab} ${isActive ? styles.active : ""}`.trim();
};

const AnimatedTabs = ({ defaultIndex = 0 }) => {
  const [activeTabIndex, setActiveTabIndex] = useState(defaultIndex);

  const onTabClick = (index) => {
    setActiveTabIndex(index);
  };

  // 1. Initial URL Hash Check
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const tabFromHash = tabsData.findIndex((tab) => `#${tab.id}` === window.location.hash);
      if (tabFromHash !== -1) {
        setActiveTabIndex(tabFromHash);
      }
    }
  }, []);

  // 2. Dynamic CSS Variable Update
  useEffect(() => {
    const activeColor = tabsData[activeTabIndex].color;
    document.documentElement.style.setProperty("--active-color", activeColor);
  }, [activeTabIndex]);

  return (
    <div className={styles.tabsComponent}>
      <ul
        className={styles.tabLinks}
        role='tablist'
      >
        {tabsData.map((tab, index) => (
          <motion.li
            key={tab.id}
            // 🔑 UPDATED: Using the custom helper function instead of cn()
            className={getTabClasses(activeTabIndex === index)}
            role='presentation'
            variants={tabVariant}
            animate={activeTabIndex === index ? "active" : "inactive"}
          >
            <a
              href={`#${tab.id}`}
              onClick={(e) => {
                e.preventDefault();
                onTabClick(index);
              }}
            >
              <span style={{ fontSize: "30px", minWidth: "30px" }}>{tab.icon}</span>
              <motion.span variants={tabTextVariant}>{tab.title}</motion.span>
            </a>
          </motion.li>
        ))}
      </ul>

      <div className={styles.tabContentContainer}>
        {tabsData.map((tab, index) => {
          const TabContentComponent = tab.content;

          return (
            <TabContentComponent
              key={tab.id}
              id={`${tab.id}-content`}
              active={activeTabIndex === index}
            />
          );
        })}
      </div>
    </div>
  );
};

export default AnimatedTabs;
