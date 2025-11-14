"use client";
import React, { useState } from "react";
import styles from "./AccordionFilter.module.css";
import Heading from "./Heading";
import Tabs from "./Tabs";
import Questions from "./Questions";
import data from "./data.json";

export default function AccordionFilter() {
  const [selected, setSelected] = useState(data.tabs[0]);

  return (
    <section className={styles.section}>
      <Heading />
      <Tabs
        selected={selected}
        setSelected={setSelected}
        tabs={data.tabs}
      />
      <Questions
        selected={selected}
        questions={data.questions}
      />
    </section>
  );
}
