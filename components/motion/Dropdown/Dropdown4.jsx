"use client";

import { useRef, useState } from "react";
import styles from "./Dropdown4.module.css";
import items from "./Dropdown4.json";

// lucide-react icons (Toolbox removed)
import {
  UserCircle,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  Folder,
  FileText,
  BookOpen,
  HardDrive,
  MousePointer,
  Keyboard,
  Headphones,
  LogOut,
  Wrench, // ← REPLACEMENT ICON (exists)
} from "lucide-react";

// updated icon map
const iconMap = {
  build: <Wrench size={18} />, // ✅ replaced Toolbox → Tool
  description: <FileText size={18} />,
  folder: <Folder size={18} />,
  article: <BookOpen size={18} />,
  devices: <HardDrive size={18} />,
  storage: <HardDrive size={18} />,
  mouse: <MousePointer size={18} />,
  keyboard: <Keyboard size={18} />,
  headphones: <Headphones size={18} />,
  logout: <LogOut size={18} />,
};

const MenuButton = ({ name, icon, index, hasSubItems, subMenuHeight, onClick }) => {
  return (
    <button onClick={() => (onClick ? onClick(index, subMenuHeight) : null)}>
      {icon || iconMap[name] || null}
      <span style={{ marginLeft: 8 }}>{name}</span>

      {hasSubItems && (
        <ChevronRight
          size={16}
          className={styles.chevron}
        />
      )}
    </button>
  );
};

const MenuItem = ({ name, index, activeSubMenu, subItems, onClick }) => {
  const subMenuRef = useRef(null);
  const isActive = activeSubMenu === index;

  return (
    <>
      <MenuButton
        onClick={subItems ? onClick : null}
        name={name}
        index={index}
        hasSubItems={Boolean(subItems && subItems.length)}
        icon={iconMap[name]}
        subMenuHeight={subMenuRef.current?.clientHeight}
      />

      {subItems?.length > 0 && (
        <div
          ref={subMenuRef}
          className={`${styles["sub-menu"]} ${isActive ? styles.open : ""}`}
        >
          {/* back button */}
          <MenuButton
            onClick={() => onClick(-1, 168)}
            name={name}
            icon={<ArrowLeft size={16} />}
          />

          {subItems.map((sub) => (
            <MenuButton
              key={sub}
              name={sub}
              icon={iconMap[sub]}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default function Dropdown3() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const [subMenuHeight, setSubMenuHeight] = useState(168);
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  const handleClick = (index, height) => {
    if (index === -1) {
      setActiveSubMenu(undefined);
      setSubMenuHeight(168);
      setIsSubMenuOpen(false);
      return;
    }

    if (typeof index === "number" && index > -1) {
      setActiveSubMenu(index);
      setSubMenuHeight(height ?? 168);
      setIsSubMenuOpen(true);
    }
  };

  return (
    <section>
      <div className={`${styles["dropdown-3"]} ${isOpen ? styles.open : ""}`}>
        <button onClick={() => setIsOpen(!isOpen)}>
          <UserCircle size={20} />
          <span style={{ marginLeft: 8 }}>Kim Wilson</span>
          <ChevronDown
            size={20}
            className={styles.chevron}
          />
        </button>

        <div
          className={styles.menu}
          style={{ height: `${subMenuHeight}px` }}
        >
          <div className={`${styles["menu-inner"]} ${isSubMenuOpen ? styles.open : ""}`}>
            <div className={styles["main-menu"]}>
              {items.map((item, idx) => (
                <MenuItem
                  key={item.name}
                  name={item.name}
                  index={idx}
                  subItems={item.subItems}
                  activeSubMenu={activeSubMenu}
                  onClick={handleClick}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
