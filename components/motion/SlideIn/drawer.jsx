import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import styles from "./drawer.module.css";

const Drawer = ({ isOpen, data, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    if (isOpen) {
      document.body.classList.add("drawerOpen");
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.classList.remove("drawerOpen");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!data) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };

  return (
    <motion.div className={styles.overlay} onClick={handleOverlayClick} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <motion.div className={styles.drawer} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose} aria-label='Close'>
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
};

export default Drawer;
