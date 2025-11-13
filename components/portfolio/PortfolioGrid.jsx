"use client";

import data from "./componentsData.json";
import styles from "./PortfolioGrid.module.css";
import PortfolioCard from "./PortfolioCard";

export default function PortfolioGrid() {
  const allComponents = data.flatMap((cat) => cat.components);

  return (
    <section className={styles.wrapper}>
      <div className={styles.grid}>
        {allComponents.map((comp, index) => (
          <PortfolioCard
            key={index}
            comp={comp}
          />
        ))}
      </div>
    </section>
  );
}
