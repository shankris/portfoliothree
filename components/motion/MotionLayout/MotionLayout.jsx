"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./MotionLayout.module.css";

export default function MotionLayout() {
  const [activeElem, setActiveElem] = useState(-1);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [filteredItems, setFilteredItems] = useState([...Array(22).keys()]);

  const items = [...Array(22).keys()];

  const handleFilter = (i) => {
    if (i === 0) return setFilteredItems([...items]);
    setFilteredItems(items.filter((index) => index % i === 0));
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header2}>
        <motion.div
          className={styles.logo}
          whileHover={{ scale: 1.2 }}
        />
        <nav>
          {[0, 1, 2, 3].map((i) => (
            <a
              key={i}
              onClick={() => setActiveElem(i)}
            >
              <AnimatePresence>
                {activeElem === i && (
                  <motion.span
                    layoutId='navlink'
                    animate={{ opacity: 1 }}
                    initial={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    className={styles.navHighlight}
                  />
                )}
              </AnimatePresence>
            </a>
          ))}
        </nav>
      </div>

      {/* Main Section */}
      <main className={styles.main}>
        <div className={styles.sidebar}>
          <motion.button
            initial={{ background: "var(--color-primary)" }}
            whileHover={{ background: "var(--color-active)" }}
            onClick={() => setIsCollapsed(!isCollapsed)}
            title='Toggle'
          >
            {isCollapsed ? ">" : "<"}
          </motion.button>

          <motion.ul
            variants={{
              collapse: { width: 0 },
              expand: { transition: { staggerChildren: 0.2 } },
            }}
            animate={isCollapsed ? "collapse" : "expand"}
          >
            {[...Array(10).keys()].map((i) => (
              <motion.li
                key={i}
                variants={{
                  collapse: { opacity: 0 },
                  expand: { opacity: 1 },
                }}
                onClick={() => handleFilter(i)}
              />
            ))}
          </motion.ul>
        </div>

        <ul className={styles.items}>
          {filteredItems.map((i) => (
            <React.Fragment key={i}>
              <motion.li
                layout
                whileHover={{ y: -5 }}
                className={[5, 17].includes(i) ? styles.highlighted : styles.normalItem}
              >
                {i}
              </motion.li>
              {i === 11 && <li className={styles.promo}></li>}
            </React.Fragment>
          ))}
        </ul>
      </main>
    </div>
  );
}
