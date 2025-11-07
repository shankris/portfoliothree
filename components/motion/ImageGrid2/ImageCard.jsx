"use client";
import { motion } from "framer-motion";
import styles from "./ImageCard.module.css";

export default function ImageCard({ item, onClick }) {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.05 }}
      className={styles.card}
      onClick={onClick}
    >
      <img
        src={item.url}
        alt={item.title}
        className={styles.image}
      />
      <div className={styles.title}>{item.title}</div>

      <motion.div
        className={styles.overlay}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <p>⭐ {item.rating}</p>
        <p>❤️ {item.likes}</p>
      </motion.div>
    </motion.div>
  );
}
