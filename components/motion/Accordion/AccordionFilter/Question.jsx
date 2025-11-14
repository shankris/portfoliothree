"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import useMeasure from "react-use-measure";
import { Plus } from "lucide-react";
import styles from "./AccordionFilter.module.css";

export default function Question({ question, answer }) {
  const [ref, { height }] = useMeasure();
  const [open, setOpen] = useState(false);

  return (
    <motion.div className={`${styles.questionCard} ${open ? styles.questionCardOpen : ""}`}>
      <button
        className={styles.questionButton}
        onClick={() => setOpen(!open)}
      >
        <span className={`${styles.questionTitle} ${open ? styles.openTitle : ""}`}>{question}</span>

        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <Plus className={`${styles.plusIcon} ${open ? styles.iconOpen : ""}`} />
        </motion.span>
      </button>

      {/* Outer animated wrapper controlling height */}
      <motion.div
        initial={false}
        animate={{
          height: open ? height : 0,
        }}
        transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
        className={`
          ${styles.answerWrapper} 
          ${open ? styles.answerWrapperOpen : ""}
        `}
      >
        {/* Measured content */}
        <div
          ref={ref}
          className={styles.answerInner}
        >
          <p className={styles.answerText}>{answer}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
