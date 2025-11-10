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

  // sidebar animation duration — keep it in sync
  const sidebarTransition = { type: "spring", stiffness: 80, damping: 20, duration: 0.4 };

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? 0 : "-100%" }}
        transition={sidebarTransition}
        className={styles.sidebarWrapper}
      >
        <Sidebar isOpen={isOpen} />
      </motion.div>

      {/* Animated menu button */}
      <motion.button
        className={styles.menuButton}
        onClick={toggleSidebar}
        aria-label='Toggle sidebar'
        animate={{
          left: isOpen ? 146 : 15,
          top: 60,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 15,
          duration: 0.6, // 🕐 slow down the overall motion
          // ✅ add opposite delays for open vs close
          delay: isOpen ? 1.2 : 1.0,
        }}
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
