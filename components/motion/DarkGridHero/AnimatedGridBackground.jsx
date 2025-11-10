"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import styles from "./AnimatedGridBackground.module.css";

const GRID_BOX_SIZE = 32;
const BEAM_WIDTH_OFFSET = 1;

export default function AnimatedGridBackground({ children, color = "blue", density = 30 }) {
  return (
    <div
      className={styles.wrapper}
      style={{ "--beam-color": `var(--${color}-500)` }}
    >
      <Beams density={density} />
      <GradientGrid />
      <div className={styles.content}>{children}</div>
    </div>
  );
}

const Beams = ({ density }) => {
  const { width, height } = useWindowSize();
  const numColumns = width ? Math.floor(width / GRID_BOX_SIZE) : 0;
  const numRows = height ? Math.floor(height / GRID_BOX_SIZE) : 0;

  const placements = useMemo(() => {
    if (!numColumns || !numRows) return [];
    return Array.from({ length: density }, () => ({
      top: GRID_BOX_SIZE * Math.floor(Math.random() * numRows),
      left: GRID_BOX_SIZE * Math.floor(Math.random() * numColumns),
      transition: {
        duration: 2 + Math.random() * 3,
        repeatDelay: 2 + Math.random() * 5,
        delay: Math.random() * 3,
      },
    }));
  }, [numColumns, numRows, density]);

  return (
    <>
      {placements.map((p, i) => (
        <Beam
          key={i}
          top={p.top}
          left={p.left - BEAM_WIDTH_OFFSET}
          transition={p.transition}
        />
      ))}
    </>
  );
};

const Beam = ({ top, left, transition = {} }) => (
  <motion.div
    initial={{ y: 0, opacity: 0 }}
    animate={{ opacity: [0, 1, 0], y: 32 * 8 }}
    transition={{
      ease: "easeInOut",
      duration: 3,
      repeat: Infinity,
      repeatDelay: 1.5,
      ...transition,
    }}
    style={{ top, left }}
    className={styles.beam}
  />
);

const GradientGrid = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 2.5, ease: "easeInOut" }}
    className={styles.gradientGrid}
  >
    <div className={styles.gridPattern} />
    <div className={styles.gridOverlay} />
  </motion.div>
);

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({ width: undefined, height: undefined });

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};
