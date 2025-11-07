"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./InfoCard.module.css";

// --- FRAMER MOTION VARIANTS ---
const animationVariants = {
  container: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0, transition: { delay: 0.05 } },
    transition: { delay: 0.5 },
  },
  content: {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 100, opacity: 0 },
    transition: { delay: 0.5, bounce: 0 },
  },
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

// --- DETAIL CONTAINER ---
const DetailContainer = ({ tintColor, content }) => (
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

// --- TOGGLE BUTTON ---
const ToggleButton = ({ tintColor, ...props }) => (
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

// --- CARD CHILDREN ---
const CardChildren = ({ type, showDetail, hasDetail, tintColor, detailContent, onToggle, showButton }) => {
  return (
    <div className={styles.childrenArea}>
      <div className={styles.imageMockup}>
        {type === "image" ? <div className={styles.imagePlaceholder}>[Image of App Mockup]</div> : <p className={styles.textLarge}>The fastest way to jot down a brilliant idea.</p>}

        <AnimatePresence>
          {showDetail && hasDetail && (
            <DetailContainer
              tintColor={tintColor}
              content={detailContent}
              key='detail'
            />
          )}
        </AnimatePresence>

        {showButton && (
          <ToggleButton
            tintColor={tintColor}
            onClick={onToggle}
          />
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
export const InfoCard = ({ data, ...motionProps }) => {
  const [showDetail, setShowDetail] = useState(false);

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

      {/* ✅ Toggle button now INSIDE the image/text area */}
      <CardChildren
        type={childrenType}
        showDetail={showDetail}
        hasDetail={hasDetail}
        tintColor={tintColor}
        detailContent={detailContent}
        onToggle={() => setShowDetail(!showDetail)}
        showButton={hasDetail}
      />
    </motion.div>
  );
};
