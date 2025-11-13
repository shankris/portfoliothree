import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import styles from "./BottomSheet.module.css";

const BottomSheet = ({ isOpen, data, onClose, onOpen, onPrev, onNext, onFirst, onLast }) => {
  const [sheetHeight, setSheetHeight] = useState("50vh");

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          if (onPrev) onPrev();
          break;
        case "ArrowRight":
          if (onNext) onNext();
          break;
        case "ArrowUp":
          if (onFirst) onFirst();
          break;
        case "ArrowDown":
          if (onLast) onLast();
          break;
      }
    };

    if (isOpen) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext, onFirst, onLast]);

  const handleDragEnd = (event, info) => {
    const offset = info.offset.y;
    const velocity = info.velocity.y;

    if (offset > 100 || velocity > 500) {
      onClose(); // Close
    } else if (offset < -50) {
      setSheetHeight("100vh"); // Expand
    } else {
      setSheetHeight("50vh"); // Default
    }
  };

  return (
    <>
      {/* Always-visible draggable tab */}
      {!isOpen && (
        <div
          className={styles.handleTab}
          onClick={onOpen}
        >
          <div className={styles.handle} />
        </div>
      )}

      {isOpen && (
        <motion.div
          className={styles.overlay}
          onClick={handleOverlayClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className={styles.sheet}
            style={{ height: sheetHeight }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            drag='y'
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.handle} />
            <button
              className={styles.close}
              onClick={onClose}
            >
              <X size={20} />
            </button>
            <div className='container'>
              <div className={styles.content}>
                <h2>{data?.title}</h2>
                <h4>{data?.subtitle}</h4>
                <p>{data?.content}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default BottomSheet;
