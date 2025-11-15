"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import MenuItem from "./MenuItem";
import styles from "./RwdSideMenu.module.css";
// Adjust path to your data.json file
import data from "./data.json";

// Constants derived from CSS for calculating the background position
const ITEM_HEIGHT = 70;
const LIST_TOP_PADDING = 5;

const AwwwardsSideMenu = () => {
  // Initialize state to the index of the first item
  const [activeIndex, setActiveIndex] = useState(0);
  const { menuItems, baseTransition } = data;

  // Calculate the 'y' position for the animated background element
  // LIST_TOP_PADDING (5px) + activeIndex * ITEM_HEIGHT (70px)
  const backgroundY = LIST_TOP_PADDING + activeIndex * ITEM_HEIGHT;

  return (
    <div className={styles.menuWrapper}>
      <motion.nav className={styles.nav}>
        {/* Animated Background */}
        <motion.div
          className={styles.menuBackground}
          initial={false}
          animate={{ y: backgroundY }}
          transition={baseTransition}
        />

        {/* Menu List */}
        <motion.ul className={styles.menuList}>
          {menuItems.map((item, index) => (
            <MenuItem
              key={item.id}
              item={item}
              index={index}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          ))}
        </motion.ul>
      </motion.nav>
    </div>
  );
};

export default AwwwardsSideMenu;
