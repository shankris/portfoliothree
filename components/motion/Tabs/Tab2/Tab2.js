"use client";

import { useState } from "react";
import { Home, Lock, Settings } from "lucide-react";
import tabsData from "./Tab2.json";
import styles from "./Tab2.module.css";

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

  return (
    <article className={styles.widget}>
      <header>
        {tabs.map((tab, index) => {
          const IconComponent = ICONS[tab.label];
          return (
            <button
              key={tab.label}
              className={activeIndex === index ? "active" : ""}
              onClick={() => setActiveIndex(index)}
            >
              <IconComponent size={24} />
            </button>
          );
        })}

        <div
          className={styles.underline}
          style={{
            translate: `${activeIndex ? activeIndex * buttonWidth : 0}px 0`,
          }}
        ></div>
      </header>

      <div className={styles.content}>
        <div
          className={styles.contentInner}
          style={{
            translate: `-${activeIndex ? activeIndex * tabWidth : 0}px 0`,
          }}
        >
          {tabs.map((tab) => (
            <div key={tab.label}>
              <div className={styles.h2}>{tab.title}</div>
              <div className={styles.p}>{tab.content}</div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
