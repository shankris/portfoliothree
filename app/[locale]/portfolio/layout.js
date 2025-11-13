"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar/Sidebar";
import styles from "./layout.module.css";

export default function PortfolioLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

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
