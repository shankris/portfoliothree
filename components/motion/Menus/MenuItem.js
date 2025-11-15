"use client";

import React from "react";
import * as Lucide from "lucide-react";
import styles from "./RwdSideMenu.module.css";

const MenuItem = ({ item, index, activeIndex, setActiveIndex }) => {
  // Dynamically load the Lucide icon component
  const IconComponent = Lucide[item.icon] || Lucide.Circle;
  const isActive = index === activeIndex;

  const handleClick = (e) => {
    e.preventDefault();
    setActiveIndex(index);
  };

  return (
    <li
      className={`${styles.menuItem} ${isActive ? styles.active : ""}`}
      onClick={handleClick}
    >
      <a
        href='#'
        className={styles.menuLink}
      >
        <span className={styles.icon}>
          <IconComponent size={24} />
        </span>
        <span className={styles.text}>{item.text}</span>
      </a>
    </li>
  );
};

export default MenuItem;
