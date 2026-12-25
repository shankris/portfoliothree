"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
    document.body.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = (event) => {
    const newTheme = theme === "dark" ? "light" : "dark";

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);

    const updateTheme = () => {
      document.documentElement.dataset.theme = newTheme;
      document.body.classList.toggle("dark", newTheme === "dark");
    };

    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const transition = document.startViewTransition(updateTheme);

      transition.finished.then(() => {
        document.documentElement.style.removeProperty("--vt-x");
        document.documentElement.style.removeProperty("--vt-y");
      });
    } else {
      updateTheme();
    }

    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  };

  return (
    <button
      type='button'
      onClick={toggleTheme}
      className={styles.toggleBtn}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "dark"}
    >
      <Sun
        size={20}
        className={theme === "light" ? styles.active : styles.inactive}
        aria-hidden='true'
      />

      <Moon
        size={20}
        className={theme === "dark" ? styles.active : styles.inactive}
        aria-hidden='true'
      />
    </button>
  );
}
