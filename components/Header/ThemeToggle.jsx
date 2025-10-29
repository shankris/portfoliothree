"use client"; // if using Next.js 13+ app directory
import React, { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import styles from "./ThemeToggle.module.css";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Initialize theme based on body class or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const body = document.body;

    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
      if (savedTheme === "dark") body.classList.add("dark");
      else body.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDarkMode(prefersDark);
      if (prefersDark) body.classList.add("dark");
      else body.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const body = document.body;
    const newTheme = darkMode ? "light" : "dark";

    setDarkMode(!darkMode);

    if (newTheme === "dark") body.classList.add("dark");
    else body.classList.remove("dark");

    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className={styles.themeToggle}
      aria-label='Toggle dark or light mode'
      aria-pressed={darkMode}
    >
      {darkMode ? <Sun aria-hidden='true' /> : <Moon aria-hidden='true' />}
    </button>
  );
};

export default ThemeToggle;
