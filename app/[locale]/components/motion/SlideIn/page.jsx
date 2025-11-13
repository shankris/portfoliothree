"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Drawer from "@components/motion/Drawer/Drawer";
import SlideInPanel from "@components/motion/Drawer/SlideInPanel";
import BottomSheet from "@components/motion/Drawer/BottomSheet";
import Link from "next/link";

import drawerData from "@components/motion/Drawer/drawerData.json";
import styles from "./page.module.css";

export default function SlideInPage() {
  const [isOpen, setIsOpen] = useState(false); // for Drawer
  const [panelOpen, setPanelOpen] = useState(false); // for SlideInPanel
  const [selectedItem, setSelectedItem] = useState(null);
  const [sheetOpen, setSheetOpen] = useState(false); // for BottomSheet

  const handleOpenDrawer = (item) => {
    setSelectedItem(item);
    setIsOpen(true);
  };

  const handleOpenPanel = (item) => {
    setSelectedItem(item);
    setPanelOpen(true);
  };

  // Bottom sheet handlers
  const handleOpenSheet = (item) => {
    setSelectedItem(item);
    setSheetOpen(true);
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
        <p>When the drawer or panel is open, use cursor keys ← ↑ → ↓ to navigate between records.</p>
        <p>Press the 'Escape' key to close the drawer or panel.</p>
        {/* -------- Drawer Section -------- */}
        <h2 className={styles.section}>Drawer One</h2>
        <div className={styles.flexGrid}>
          {drawerData.map((item) => (
            <Link
              key={item.id}
              href='#'
              className={styles.link}
              onClick={(e) => {
                e.preventDefault();
                handleOpenDrawer(item);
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
        {/* -------- SlideInPanel Section -------- */}
        <h2 className={styles.section}>Drawer with Animated Header </h2>
        {/* (SlideInPanel) */}
        <div className={styles.flexGrid}>
          {drawerData.map((item) => (
            <Link
              key={item.id}
              href='#'
              className={styles.link}
              onClick={(e) => {
                e.preventDefault();
                handleOpenPanel(item);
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
        <SlideInPanel
          isOpen={panelOpen}
          onClose={() => setPanelOpen(false)}
          data={selectedItem}
          onPrev={() => handleNavigate("prev")}
          onNext={() => handleNavigate("next")}
          onFirst={() => handleNavigate("first")}
          onLast={() => handleNavigate("last")}
        />

        <h2 className={styles.section}>Bottom Sheet </h2>

        <div className={styles.flexGrid}>
          {drawerData.map((item) => (
            <Link
              key={item.id}
              href='#'
              className={styles.link}
              onClick={(e) => {
                e.preventDefault();
                handleOpenSheet(item);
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

          <AnimatePresence>
            {sheetOpen && selectedItem && (
              <BottomSheet
                isOpen={sheetOpen}
                data={selectedItem}
                onClose={() => setSheetOpen(false)}
                onOpen={() => setSheetOpen(true)}
                onPrev={() => handleNavigate("prev")}
                onNext={() => handleNavigate("next")}
                onFirst={() => handleNavigate("first")}
                onLast={() => handleNavigate("last")}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
