// components/InfoCard/InfoCard.jsx

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./InfoCard.module.css";

// --- FRAMER MOTION VARIANTS ---
const animationVariants = {
  // Container for the detailed content (Fade In/Out)
  container: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0, transition: { delay: 0.05 } },
    transition: { delay: 0.5 },
  },
  // Inner content (Slide Up/Down)
  content: {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 100, opacity: 0 },
    transition: { delay: 0.5, bounce: 0 },
  },
  // Button (Rotate and Color Change)
  toggleButton: {
    main: (tintColor) => ({
      rotate: 0,
      backgroundColor: "rgb(0,0,0)",
      stroke: "rgb(255,255,255)",
      transition: { bounce: 0 },
    }),
    detail: (tintColor) => ({
      rotate: 45,
      backgroundColor: "rgb(255,255,255)",
      stroke: tintColor,
      transition: { bounce: 0 },
    }),
  },
  // H2 Title (Color Change)
  h2Title: {
    main: (tintColor) => ({
      color: tintColor,
      transition: { delay: 0.5 },
    }),
    detail: {
      color: "rgb(255,255,255)",
    },
  },
};

// --- HELPER COMPONENTS ---

// Renders the specific children content based on type (image or text block)
const CardChildren = ({ type }) => {
  switch (type) {
    case "image":
      return <div className={styles.imageMockup}>[Image of App Mockup]</div>;
    case "text":
      return (
        <div className={styles.textBlock}>
          <p className={styles.textLarge}>The fastest way to jot down a brilliant idea.</p>
        </div>
      );
    default:
      return null;
  }
};

const ToggleButton = ({ tintColor, ...props }) => {
  return (
    <motion.button
      {...props}
      className={styles.toggleButton}
      variants={animationVariants.toggleButton}
      custom={tintColor}
    >
      <svg
        width='15'
        height='15'
        viewBox='0 0 15 15'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M7.5 0V15M0 7.5H15'
          strokeWidth='1.5'
          strokeLinecap='round'
        />
      </svg>
    </motion.button>
  );
};

const DetailContainer = ({ tintColor, content }) => {
  return (
    <motion.div
      className={styles.detailContainer}
      style={{ backgroundColor: tintColor }}
      variants={animationVariants.container}
      initial='initial'
      animate='animate'
      exit='exit'
    >
      <motion.p
        className={styles.detailContent}
        style={{ color: "white" }}
        variants={animationVariants.content}
      >
        {content}
      </motion.p>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
export const InfoCard = ({ data, ...motionProps }) => {
  const [showDetail, setShowDetail] = useState(false);

  // Destructure all required fields from the single 'data' prop
  const { tintColor, title, description, detailContent, childrenType } = data;

  const hasDetail = detailContent && detailContent.length > 0;
  const animateState = showDetail ? "detail" : "main";

  return (
    <motion.div
      {...motionProps}
      className={styles.card}
      initial={false}
      animate={animateState}
    >
      <motion.h2
        className={styles.title}
        variants={animationVariants.h2Title}
        custom={tintColor}
      >
        {title}
      </motion.h2>

      {description && (
        <p
          className={styles.description}
          style={{ color: tintColor }}
        >
          {description}
        </p>
      )}

      <div className={styles.childrenArea}>
        {/* Render the appropriate child component */}
        <CardChildren type={childrenType} />
      </div>

      <AnimatePresence>
        {showDetail && hasDetail && (
          <DetailContainer
            tintColor={tintColor}
            content={detailContent}
            key='detail'
          />
        )}
      </AnimatePresence>

      {hasDetail && (
        <ToggleButton
          tintColor={tintColor}
          onClick={() => setShowDetail(!showDetail)}
        />
      )}
    </motion.div>
  );
};
