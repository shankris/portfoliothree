"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./BottomSheet.module.css";

export default function BottomSheet({ isOpen, image, onClose, onNext, onPrev, onFirst, onLast }) {
  // --- Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowRight":
          onNext();
          break;
        case "ArrowLeft":
          onPrev();
          break;
        case "ArrowUp":
          onFirst();
          break;
        case "ArrowDown":
          onLast();
          break;
        case "Escape":
          onClose();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onNext, onPrev, onClose, onFirst, onLast]);

  // --- Framer Motion variants
  const sheetVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 300 } },
    exit: { y: "100%", opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Bottom Sheet */}
          <motion.div
            className={styles.sheet}
            variants={sheetVariants}
            initial='hidden'
            animate='visible'
            exit='exit'
          >
            <div className={styles.content}>
              <img
                src={image.url} // ✅ changed from image.src → image.url
                alt={image.title}
                className={styles.largeImage}
              />
              <h3 className={styles.title}>{image.title}</h3>
              <p className={styles.info}>
                ⭐ {image.rating} / 5 · ❤️ {image.likes} likes · 👁 {image.views} views
              </p>
            </div>

            <button
              className={styles.prev}
              onClick={onPrev}
              aria-label='Previous image'
            >
              ←
            </button>
            <button
              className={styles.next}
              onClick={onNext}
              aria-label='Next image'
            >
              →
            </button>
            <button
              className={styles.close}
              onClick={onClose}
              aria-label='Close bottom sheet'
            >
              ✕
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
