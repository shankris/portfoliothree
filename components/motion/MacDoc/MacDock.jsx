"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

// Import the CSS module
import styles from "./MacDock.module.css";
import dockItems from "./DockItems.json";

// --- AppIcon Component ---

const AppIcon = ({ mouseX, item }) => {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (latestMouseX) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    const center = bounds.x + bounds.width / 2;
    return latestMouseX - center;
  });

  const widthSync = useTransform(distance, [-200, 0, 200], [40, 100, 40]);

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 200,
    damping: 15,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      // ⬅️ Applied scoped CSS class
      className={styles.appIcon}
      initial={{ minWidth: 40, maxWidth: 100 }}
      title={item.name}
    >
      <img
        src={item.image}
        alt={item.name}
        className='w-full h-full object-contain p-1'
        // NOTE: Tailwind class kept here for padding on the image,
        // but can also be moved to the CSS module if needed.
      />
    </motion.div>
  );
};

// --- MacDock Component ---

export const MacDock = () => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className={styles.pageContainer}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        // ⬅️ Applied scoped CSS class
        className={styles.macDockContainer}
      >
        {dockItems.map((item) => (
          <AppIcon
            key={item.id}
            mouseX={mouseX}
            item={item}
          />
        ))}
      </motion.div>
    </div>
  );
};
