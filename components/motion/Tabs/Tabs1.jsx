"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import useMeasure from "react-use-measure";
import * as Icons from "lucide-react";

import styles from "./Tabs1.module.css";
import data from "./Tabs1.json";

export default function Tabs1() {
  const [activeBlock, setActiveBlock] = useState(0);

  // measure a single block (we'll attach this ref to the first .block)
  const [blockRef, bounds] = useMeasure();
  const [menuHeight, setMenuHeight] = useState(200);

  useEffect(() => {
    // If useMeasure returns a height, use that (measured in px).
    if (bounds.height && bounds.height > 0) {
      setMenuHeight(bounds.height);
      return;
    }

    // Fallback: read CSS var --widget-2-menu-height (e.g. "200px")
    if (typeof window !== "undefined") {
      const cssVal = getComputedStyle(document.documentElement).getPropertyValue("--widget-2-menu-height");
      const parsed = parseFloat(cssVal);
      if (!Number.isNaN(parsed) && parsed > 0) setMenuHeight(parsed);
    }
  }, [bounds.height]);

  const itemCount = data.length;

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <div className={styles.buttons}>
          {data.map((item, index) => {
            const Icon = Icons[item.icon] || Icons.Circle;
            // apply active class only when selected
            const btnClass = index === activeBlock ? styles.active : undefined;
            return (
              <button
                key={item.name}
                className={index === activeBlock ? "active" : ""}
                onClick={() => setActiveBlock(index)}
                type='button'
              >
                <Icon size={16} />
                {item.name}
              </button>
            );
          })}
        </div>

        <div className={styles.wrapper}>
          {/* content: animate vertical position and total height */}
          <motion.div
            className={styles.content}
            animate={{
              y: -menuHeight * activeBlock,
              height: menuHeight * itemCount,
            }}
            transition={{ duration: 0.15, ease: "linear" }}
          >
            {data.map((item, index) => (
              // attach measure ref only to the first block so we measure one block's height
              <div
                key={item.name}
                className={styles.block}
                ref={index === 0 ? blockRef : undefined}
              >
                <h2>{item.name}</h2>
                <p>{item.content}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
