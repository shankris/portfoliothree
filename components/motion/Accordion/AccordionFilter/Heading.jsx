import React from "react";
import styles from "./AccordionFilter.module.css";

export default function Heading() {
  return (
    <>
      <div className={styles.headingWrapper}>
        <span className={styles.headingTagline}>Let's answer some questions</span>
        <span className={styles.headingTitle}>FAQs</span>
      </div>

      <span className={styles.headingGlow} />
    </>
  );
}
