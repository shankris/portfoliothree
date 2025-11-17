"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./MenuOne.module.css";
import menuData from "./data.json";

/* --------------------------
   Menu container animation
--------------------------- */
const menuVariants = {
  open: {
    width: "400px",
    height: "550px",
    top: "-25px",
    right: "-25px",
    transition: { duration: 0.75, type: "tween", ease: [0.76, 0, 0.24, 1] },
  },
  closed: {
    width: "100px",
    height: "40px",
    top: "0px",
    right: "0px",
    transition: {
      duration: 0.75,
      delay: 0.35,
      type: "tween",
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

/* --------------------------
   Perspective animation
--------------------------- */
const perspective = {
  initial: {
    opacity: 0,
    rotateX: 90,
    translateY: 80,
    translateX: -20,
  },
  enter: (i) => ({
    opacity: 1,
    rotateX: 0,
    translateY: 0,
    translateX: 0,
    transition: {
      duration: 0.65,
      delay: 0.5 + i * 0.1,
      ease: [0.215, 0.61, 0.355, 1],
      opacity: { duration: 0.35 },
    },
  }),
  exit: {
    opacity: 0,
    transition: {
      duration: 0.5,
      type: "linear",
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

/* --------------------------
   Footer slide-in animation
--------------------------- */
const slideIn = {
  initial: { opacity: 0, y: 20 },
  enter: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.75 + i * 0.1,
      ease: [0.215, 0.61, 0.355, 1],
    },
  }),
  exit: {
    opacity: 0,
    transition: {
      duration: 0.5,
      type: "tween",
      ease: "easeInOut",
    },
  },
};

/* --------------------------
   Button perspective text
--------------------------- */
function PerspectiveText({ label }) {
  return (
    <div className={styles.perspectiveText}>
      <p>{label}</p>
      <p>{label}</p>
    </div>
  );
}

/* --------------------------
   Button Component
--------------------------- */
function MenuButton({ isActive, toggleMenu }) {
  return (
    <div className={styles.button}>
      <motion.div
        className={styles.slider}
        animate={{ top: isActive ? "-100%" : "0%" }}
        transition={{
          duration: 0.5,
          type: "tween",
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <div
          onClick={toggleMenu}
          className={styles.el}
        >
          <PerspectiveText label='Menu' />
        </div>

        <div
          onClick={toggleMenu}
          className={styles.el}
        >
          <PerspectiveText label='Close' />
        </div>
      </motion.div>
    </div>
  );
}

/* --------------------------
   Navigation inside menu
--------------------------- */
function Nav() {
  return (
    <div className={styles.nav}>
      <div className={styles.body}>
        {menuData.links.map((link, i) => (
          <div
            key={`link_${i}`}
            className={styles.linkContainer}
          >
            <motion.div
              custom={i}
              variants={perspective}
              initial='initial'
              animate='enter'
              exit='exit'
            >
              <a href={link.href}>{link.title}</a>
            </motion.div>
          </div>
        ))}
      </div>

      <motion.div className={styles.footer}>
        {menuData.footerLinks.map((link, i) => (
          <motion.a
            key={`footer_${i}`}
            href={link.href}
            variants={slideIn}
            custom={i}
            initial='initial'
            animate='enter'
            exit='exit'
          >
            {link.title}
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}

/* --------------------------
   MAIN SINGLE FILE COMPONENT
--------------------------- */
export default function MenuOne() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={styles.header}>
      <motion.div
        className={styles.menu}
        variants={menuVariants}
        animate={isActive ? "open" : "closed"}
        initial='closed'
      >
        <AnimatePresence>{isActive && <Nav />}</AnimatePresence>
      </motion.div>

      <MenuButton
        isActive={isActive}
        toggleMenu={() => setIsActive(!isActive)}
      />
    </div>
  );
}
