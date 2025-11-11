"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import styles from "./SlideInPanel.module.css";

export default function SlideInPanel({ isOpen, onClose, data }) {
  useEffect(() => {
    const handleKeyDown = (e) => e.key === "Escape" && onClose?.();

    if (isOpen) {
      document.body.classList.add("panelOpen");
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.classList.remove("panelOpen");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !data) return null;

  const handleOverlayClick = (e) => e.target === e.currentTarget && onClose?.();

  return (
    <motion.div
      className={styles.overlay}
      onClick={handleOverlayClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className={styles.panel}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <button
          className={styles.closeButton}
          onClick={onClose}
        >
          <X size={22} />
        </button>

        <div className={styles.content}>
          <h2>{data.title}</h2>
          <h4>{data.subtitle}</h4>
          <p>{data.content}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
