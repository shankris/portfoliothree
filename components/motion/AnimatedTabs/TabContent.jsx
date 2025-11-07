// components/motion/AnimatedTabs/TabContent.jsx
import React from "react";
import { motion } from "framer-motion";
import styles from "./AnimatedTabs.module.css";
import { cardsData } from "./tabsData";

// Variants for the content area (staggers the children's animation)
const tabContentVariant = {
  active: {
    display: "block",
    transition: { staggerChildren: 0.2 },
  },
  inactive: {
    display: "none", // Framer Motion handles hiding when animation is complete
  },
};

// Variants for the individual cards animation (fade-in and move up)
const cardVariant = {
  active: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
  inactive: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.5 },
  },
};

const TabContent = ({ id, active }) => (
  <motion.div
    role='tabpanel'
    id={id}
    variants={tabContentVariant}
    animate={active ? "active" : "inactive"}
    initial='inactive'
  >
    <div className={styles.cards}>
      {cardsData.map((item, index) => (
        <motion.div
          key={index}
          className={styles.contentCard}
          variants={cardVariant}
        >
          {/* Use a placeholder image or add a real image here */}
          <img
            src='https://via.placeholder.com/350x200?text=Card+Image'
            alt={`View of ${item}`}
          />
          <div className={styles.info}>
            <h3>{`${item}`} - From $800</h3>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default TabContent;
