"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar/Sidebar";
import styles from "./layout.module.css";

export default function PortfolioLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const toggleSidebar = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={styles.layout}>
      <Sidebar isOpen={isOpen} />

      {/* Animated Menu Button */}
      <motion.button
        className={styles.menuButton}
        onClick={toggleSidebar}
        aria-label='Toggle sidebar'
        animate={{
          left: isOpen ? 146 : 15, // 👈 position change
          top: 60,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
      >
        ☰
      </motion.button>

      {/* Main content shifts when sidebar opens */}
      <motion.main
        className={styles.main}
        animate={{
          marginLeft: !isMobile && isOpen ? "200px" : "0px",
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {children}
      </motion.main>
    </div>
  );
}
