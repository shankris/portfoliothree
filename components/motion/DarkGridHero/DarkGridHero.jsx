"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import styles from "./DarkGridHero.module.css";

const GRID_BOX_SIZE = 32;
const BEAM_WIDTH_OFFSET = 1;
const NUM_BEAMS = 25; // 👈 increase this number for more beams

export default function DarkGridHero() {
  return (
    <section className={styles.heroSection}>
      <Beams />
      <GradientGrid />
    </section>
  );
}

// ─── Beams Generator ─────────────────────────────────────────────
const Beams = () => {
  const { width, height } = useWindowSize();
  const numColumns = width ? Math.floor(width / GRID_BOX_SIZE) : 0;
  const numRows = height ? Math.floor(height / GRID_BOX_SIZE) : 0;

  // Generate random beam placements (memoized so it doesn't change every render)
  const placements = useMemo(() => {
    if (!numColumns) return [];

    return Array.from({ length: NUM_BEAMS }, (_, i) => ({
      top: GRID_BOX_SIZE * Math.floor(Math.random() * numRows),
      left: GRID_BOX_SIZE * Math.floor(Math.random() * numColumns),
      transition: {
        duration: 2 + Math.random() * 3, // random duration between 2–5s
        repeatDelay: 2 + Math.random() * 5, // random delay
        delay: Math.random() * 3,
      },
    }));
  }, [numColumns, numRows]);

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

// ─── Individual Beam Animation ───────────────────────────────────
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

// ─── Grid Background Layer ───────────────────────────────────────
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

// ─── Hook for Window Resize ──────────────────────────────────────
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
