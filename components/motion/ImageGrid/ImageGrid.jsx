"use client";
import { useState } from "react";
import { LayoutGroup, AnimatePresence, motion } from "framer-motion";
import styles from "./ImageGrid.module.css";
import { items } from "./data";

// ─── Item (expanded view) ────────────────────────────────────────────
function Item({ id, onClose }) {
  const { category, title } = items.find((item) => item.id === id) || {};
  const imageHasLoaded = true;

  return (
    <AnimatePresence>
      {id && imageHasLoaded && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2, delay: 0.15 }}
            className={styles.overlay}
            onClick={onClose}
          />

          {/* Expanded card */}
          <div
            className={`${styles.cardContentContainer} ${styles.open}`}
            onClick={onClose}
          >
            <motion.div
              className={styles.cardContent}
              layoutId={`card-container-${id}`}
            >
              <motion.div
                className={styles.cardImageContainer}
                layoutId={`card-image-container-${id}`}
              >
                <img
                  className={styles.cardImage}
                  src={`/img/layout/${id}.jpg`}
                  alt={title}
                />
              </motion.div>

              <motion.div
                className={styles.titleContainer}
                layoutId={`title-container-${id}`}
              >
                <span className={styles.category}>{category}</span>
                <h2>{title}</h2>
              </motion.div>

              <motion.div
                className={styles.contentContainer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ut vehicula nisi. Nulla facilisi. Cras varius facilisis lorem, et accumsan neque viverra nec. Praesent laoreet urna id arcu elementum, nec consequat sapien posuere.</p>
              </motion.div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Card (thumbnail) ────────────────────────────────────────────────
function Card({ id, title, category, theme, onClick }) {
  return (
    <li
      className={`${styles.card} ${styles[theme]}`}
      onClick={() => onClick(id)}
    >
      <div className={styles.cardContentContainer}>
        <motion.div
          className={styles.cardContent}
          layoutId={`card-container-${id}`}
        >
          <motion.div
            className={styles.cardImageContainer}
            layoutId={`card-image-container-${id}`}
          >
            <img
              className={styles.cardImage}
              // src={`/images/${id}.jpg`}
              src={`/img/layout/${id}.jpg`}
              alt={title}
            />
          </motion.div>
          <motion.div
            className={styles.titleContainer}
            layoutId={`title-container-${id}`}
          >
            <span className={styles.category}>{category}</span>
            <h2>{title}</h2>
          </motion.div>
        </motion.div>
      </div>
    </li>
  );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function ImageGrid() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className={styles.container}>
      <LayoutGroup>
        <ul className={styles.cardList}>
          {items.map((card) => (
            <Card
              key={card.id}
              {...card}
              onClick={setSelectedId}
              isSelected={card.id === selectedId}
            />
          ))}
        </ul>

        <Item
          id={selectedId}
          onClose={() => setSelectedId(null)}
        />
      </LayoutGroup>
    </div>
  );
}
