"use client";
import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import styles from "./ImageGrid.module.css";
import data from "./data.json";

export default function ImageGrid() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedItem = data.find((item) => item.id === selectedId);

  return (
    <LayoutGroup>
      <div className={styles.grid}>
        {data.map((item) => (
          <motion.div
            layoutId={`card-${item.id}`}
            key={item.id}
            className={styles.card}
            onClick={() => setSelectedId(item.id)}
          >
            <motion.img
              layoutId={`image-${item.id}`}
              src={item.image}
              alt={item.title}
              className={styles.image}
            />
            <motion.h2
              layoutId={`title-${item.id}`}
              className={styles.title}
            >
              {item.title}
            </motion.h2>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            className={styles.overlay}
            onClick={() => setSelectedId(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              layoutId={`card-${selectedId}`}
              className={styles.modal}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                layoutId={`image-${selectedId}`}
                src={selectedItem.image}
                alt={selectedItem.title}
                className={styles.imageLarge}
              />
              <motion.h2
                layoutId={`title-${selectedId}`}
                className={styles.modalTitle}
              >
                {selectedItem.title}
              </motion.h2>
              <motion.p className={styles.description}>{selectedItem.description}</motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
