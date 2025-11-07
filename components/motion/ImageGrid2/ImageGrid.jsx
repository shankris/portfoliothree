"use client";
import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import styles from "./ImageGrid.module.css";
import ImageCard from "./ImageCard";
import BottomSheet from "./BottomSheet";
import data from "./images.json";

export default function ImageGrid() {
  const [sortType, setSortType] = useState("topRated");
  const [selectedIndex, setSelectedIndex] = useState(null); // 👈 renamed for clarity

  const sortedData = [...data].sort((a, b) => {
    return sortType === "topRated" ? b.rating - a.rating : b.views - a.views;
  });

  const selectedImage = selectedIndex !== null ? sortedData[selectedIndex] : null;

  // Handlers for navigation
  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev === sortedData.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev === 0 ? sortedData.length - 1 : prev - 1));
  };

  const handleFirst = () => setSelectedIndex(0);
  const handleLast = () => setSelectedIndex(sortedData.length - 1);

  const handleClose = () => setSelectedIndex(null);

  return (
    <div className={styles.container}>
      {/* Sorting buttons */}
      <div className={styles.buttons}>
        <button
          className={sortType === "topRated" ? styles.active : ""}
          onClick={() => setSortType("topRated")}
        >
          Top Rated
        </button>
        <button
          className={sortType === "mostViewed" ? styles.active : ""}
          onClick={() => setSortType("mostViewed")}
        >
          Most Viewed
        </button>
      </div>

      {/* Image grid with Framer Motion layout animation */}
      <LayoutGroup>
        <motion.div
          layout
          className={styles.grid}
        >
          <AnimatePresence>
            {sortedData.map((item, index) => (
              <ImageCard
                key={item.id}
                item={item}
                onClick={() => setSelectedIndex(index)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {/* Bottom Sheet */}
      <BottomSheet
        isOpen={selectedIndex !== null}
        image={selectedImage}
        onClose={handleClose}
        onNext={handleNext}
        onPrev={handlePrev}
        onFirst={handleFirst}
        onLast={handleLast}
      />
    </div>
  );
}
