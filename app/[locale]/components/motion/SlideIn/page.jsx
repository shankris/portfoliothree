"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Drawer from "@components/motion/Drawer/Drawer";
import Link from "next/link";

import drawerData from "@components/motion/Drawer/drawerData.json";

import styles from "./page.module.css";

export default function SlideInPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleOpen = (item) => {
    setSelectedItem(item);
    setIsOpen(true);
  };

  const handleNavigate = (direction) => {
    if (!selectedItem) return;
    const currentIndex = drawerData.findIndex((d) => d.id === selectedItem.id);

    let newIndex = currentIndex;

    switch (direction) {
      case "prev":
        newIndex = Math.max(0, currentIndex - 1);
        break;
      case "next":
        newIndex = Math.min(drawerData.length - 1, currentIndex + 1);
        break;
      case "first":
        newIndex = 0;
        break;
      case "last":
        newIndex = drawerData.length - 1;
        break;
    }

    setSelectedItem(drawerData[newIndex]);
  };

  return (
    <div className='main'>
      <div className='container'>
        <h1>Sliding Panels</h1>

        <p>When the drawer is open, use cursor keys ← ↑ → ↓ - to see next, previous, first and last records</p>
        <p>Press 'escape' to close drawer</p>
        <div className={styles.flexGrid}>
          {drawerData.map((item) => (
            <Link
              key={item.id}
              href='#'
              className={styles.link}
              onClick={(e) => {
                e.preventDefault();
                handleOpen(item);
              }}
            >
              <img
                src={item.image}
                alt={`${item.firstName} ${item.lastName}`}
                className={styles.avatar}
              />
              <div className={styles.textContent}>
                <div className={styles.name}>
                  {item.firstName} <span className={styles.lastName}>{item.lastName}</span>
                </div>
                <div className={styles.subtitle}>{item.subtitle}</div>
              </div>
            </Link>
          ))}

          <p>Click on a user card to view details</p>
        </div>

        <AnimatePresence>
          {isOpen && selectedItem && (
            <Drawer
              isOpen={isOpen}
              data={selectedItem}
              onClose={() => setIsOpen(false)}
              onNavigate={handleNavigate}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
