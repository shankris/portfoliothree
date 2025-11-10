"use client";

import { useState } from "react";
import data from "./componentsData.json";
import styles from "./PortfolioGrid.module.css";
import PortfolioCard from "./PortfolioCard";

export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = selectedCategory === "all" ? data.flatMap((cat) => cat.components) : data.find((cat) => cat.slug === selectedCategory)?.components || [];

  return (
    <section className={styles.wrapper}>
      <div className={styles.filterBar}>
        <button
          onClick={() => setSelectedCategory("all")}
          className={`${styles.filterButton} ${selectedCategory === "all" ? styles.active : ""}`}
        >
          All
        </button>
        {data.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`${styles.filterButton} ${selectedCategory === cat.slug ? styles.active : ""}`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((comp, index) => (
          <PortfolioCard
            key={index}
            comp={comp}
          />
        ))}
      </div>
    </section>
  );
}
