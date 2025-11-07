"use client";
import { useState, useCallback } from "react";
import { motion, MotionConfig, AnimatePresence } from "framer-motion";
import styles from "./Modal2.module.css";

const CONFIG = ["Rabbit", "Eagle", "Racoon", "Giraffe"];

const VARIANTS = {
  shown: { opacity: 1 },
  hidden: { opacity: 0 },
};

// 🟢 Card Component
const Card = ({ order, title, isListItem = false, onClick }) => {
  return (
    <motion.article
      initial={false}
      layoutId={`card-${order}`}
      className={`${styles.card} ${isListItem ? styles.listItem : ""}`}
      onClick={onClick}
    >
      <motion.div
        layoutId={`avatar-${order}`}
        className={styles.avatar}
      >
        #{order}
      </motion.div>
      <motion.div className={styles.content}>
        <motion.div
          layoutId={`title-${order}`}
          className={styles.title}
        >
          {title} Card
        </motion.div>
      </motion.div>
    </motion.article>
  );
};

// 🟢 Modal Component
const Modal = ({ onClose, ...props }) => {
  const SKELETON_ROW_COUNT = 3 + props.order;

  return (
    <>
      <motion.div
        className={styles.overlay}
        onClick={onClose}
        variants={VARIANTS}
        initial='hidden'
        animate='shown'
        exit='hidden'
      />
      <motion.div
        className={styles.modal}
        variants={VARIANTS}
        initial='hidden'
        animate='shown'
        exit='hidden'
      >
        <Card {...props} />
        <div className={styles.modalContent}>
          {Array.from({ length: SKELETON_ROW_COUNT }).map((_, index) => (
            <div
              key={index}
              className={styles.skeleton}
              style={{
                width: index === SKELETON_ROW_COUNT - 1 ? "70%" : "100%",
              }}
            />
          ))}
        </div>
      </motion.div>
    </>
  );
};

// 🟢 Main Component
export default function Modal2() {
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = useCallback(
    ({ title, order }) =>
      () =>
        setActiveCard({ title, order }),
    []
  );

  const handleModalClose = useCallback(() => setActiveCard(null), []);

  return (
    <MotionConfig transition={{ duration: 0.3, ease: "easeInOut" }}>
      <div className={styles.list}>
        {CONFIG.map((title, index) => {
          const order = index + 1;
          return (
            <Card
              key={index}
              isListItem
              title={title}
              order={order}
              onClick={handleCardClick({ title, order })}
            />
          );
        })}
      </div>

      <AnimatePresence>
        {activeCard && (
          <Modal
            {...activeCard}
            onClose={handleModalClose}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
