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

  return (
    <div className='main'>
      <div className='container'>
        <h1>Sliding Panels</h1>
        <p>Click on a user card to view details</p>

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
        </div>

        <AnimatePresence>
          {isOpen && selectedItem && (
            <Drawer
              isOpen={isOpen}
              data={selectedItem}
              onClose={() => setIsOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
