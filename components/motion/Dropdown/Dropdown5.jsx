"use client";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import * as Icons from "lucide-react";
import styles from "./Dropdown5.module.css";
import data from "./data.json";

export default function Dropdown5() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  const updateMenuPosition = () => {
    if (!dropdownRef.current || !menuRef.current) return;

    const rect = dropdownRef.current.getBoundingClientRect();
    const top = rect.bottom + 8;
    const left = Math.max(rect.x - (menuRef.current?.clientWidth || 240) + 40, 8);

    document.documentElement.style.setProperty("--dropdown5-top", `${top}px`);
    document.documentElement.style.setProperty("--dropdown5-left", `${left}px`);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      updateMenuPosition();
      window.addEventListener("resize", updateMenuPosition);
      window.addEventListener("scroll", updateMenuPosition, true);
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const renderIcon = (iconName) => {
    if (!iconName) return null;
    const IconComponent = Icons[iconName];
    if (!IconComponent) return null;
    return <IconComponent size={16} />;
  };

  const menu = (
    <div
      ref={menuRef}
      className={`${styles.menuPortal} ${isOpen ? styles.open : ""}`}
      role='menu'
      style={{ top: "140px", left: "80px" }}
    >
      <div className={styles.menuInner}>
        {data.items.map((item, idx) => (
          <button
            key={idx}
            className={styles.menuButton}
            type='button'
          >
            <span className={styles.iconWrapper}>{renderIcon(item.icon)}</span>
            <span className={styles.label}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div
      ref={dropdownRef}
      className={styles.dropdown}
    >
      <button
        className={styles.triggerButton}
        type='button'
        aria-haspopup='true'
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
      >
        <Icons.Grid size={16} />
      </button>

      {isOpen && createPortal(menu, document.body)}
    </div>
  );
}
