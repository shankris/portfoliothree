"use client";

import { useEffect } from "react";
import styles from "./page.module.css";
import schema from "./formSchema.json";
import { buildForm } from "./formBuilder";

const Page = () => {
  useEffect(() => {
    const form = document.getElementById("dynamicForm");

    // Prevent duplicate builds during HMR
    if (form && form.childElementCount === 0) {
      buildForm(schema);
    }

    // Optional cleanup (future-proof)
    return () => {
      if (form) form.innerHTML = "";
    };
  }, []);

  return (
    <div className='main'>
      <div className='container'>
        <h1>Long Multi-step Form</h1>

        <div className={styles.pageContainer}>
          <aside className={styles.sideBar}>Sidebar (250px)</aside>

          <main className={styles.mainContent}>
            <div className={styles.mainTop}>
              <span className={styles.formTitle}>Loan Application</span>
            </div>

            <div className={styles.mainBody}>
              <form id='dynamicForm' />
            </div>

            <div className={styles.mainBottom}>Bottom (50px)</div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Page;
