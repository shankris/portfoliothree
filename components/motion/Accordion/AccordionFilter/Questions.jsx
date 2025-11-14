"use client";
import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./AccordionFilter.module.css";
import Question from "./Question";

export default function Questions({ selected, questions }) {
  return (
    <div className={styles.questionsWrapper}>
      <AnimatePresence mode='wait'>
        {Object.entries(questions).map(([tab, qList]) =>
          selected === tab ? (
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: "backIn" }}
              className={styles.questionList}
            >
              {qList.map((q, i) => (
                <Question
                  key={i}
                  {...q}
                />
              ))}
            </motion.div>
          ) : null
        )}
      </AnimatePresence>
    </div>
  );
}
