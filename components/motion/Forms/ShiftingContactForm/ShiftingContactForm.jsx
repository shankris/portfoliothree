"use client";

import { useState } from "react";
import Form from "./Form";
import Images from "./Images";
import styles from "./ShiftingContactForm.module.css";

const ShiftingContactForm = () => {
  const [selected, setSelected] = useState("individual");

  return (
    <section className={styles.section}>
      <div className={styles.formContainer}>
        <Form
          selected={selected}
          setSelected={setSelected}
        />
        <Images selected={selected} />
      </div>
    </section>
  );
};

export default ShiftingContactForm;
