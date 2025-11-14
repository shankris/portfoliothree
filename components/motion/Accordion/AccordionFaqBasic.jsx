"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import useMeasure from "react-use-measure";
import styles from "./AccordionFaqBasic.module.css";

export default function BasicFAQ() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        <h3 className={styles.heading}>Frequently Asked Questions</h3>

        <Question
          title='Why is the sky blue?'
          defaultOpen
        >
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque laboriosam neque reprehenderit saepe eius dolorum vel consequuntur perspiciatis ad vero.</p>
        </Question>

        <Question title='Why did the chicken cross the road?'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque laboriosam neque reprehenderit saepe eius dolorum vel consequuntur perspiciatis ad vero.</p>
        </Question>

        <Question title='How many licks does it take to get to the center of a tootsie pop?'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque laboriosam neque reprehenderit saepe eius dolorum vel consequuntur perspiciatis ad vero.</p>
        </Question>

        <Question title="Where's Waldo?">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque laboriosam neque reprehenderit saepe eius dolorum vel consequuntur perspiciatis ad vero.</p>
        </Question>
      </div>
    </div>
  );
}

const Question = ({ title, children, defaultOpen = false }) => {
  const [ref, { height }] = useMeasure();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div
      animate={open ? "open" : "closed"}
      className={styles.questionWrapper}
    >
      <button
        className={styles.questionButton}
        onClick={() => setOpen((v) => !v)}
      >
        <motion.span
          variants={{
            open: { color: "rgba(3,6,23,0)" },
            closed: { color: "rgba(3,6,23,1)" },
          }}
          className={styles.title}
        >
          {title}
        </motion.span>

        <motion.span
          variants={{
            open: { rotate: "180deg", color: "rgb(124 58 237)" },
            closed: { rotate: "0deg", color: "#030617" },
          }}
          className={styles.icon}
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>

      <motion.div
        initial={false}
        animate={{
          height: open ? height : "0px",
          marginBottom: open ? "24px" : "0px",
        }}
        className={styles.answerWrapper}
      >
        <p ref={ref}>{children}</p>
      </motion.div>
    </motion.div>
  );
};
