"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import useMeasure from "react-use-measure";
import * as LucideIcons from "lucide-react";

import styles from "./SideBar1.module.css";
import menuItems from "./SideBar1Data.json";

// Render Lucide Icon dynamically
const Icon = ({ icon }) => {
  const LucideIcon = LucideIcons[icon];
  return LucideIcon ? <LucideIcon size={22} /> : null;
};

// Header
const NavHeader = () => (
  <header className={styles["sidebar-header"]}>
    <button type='button'>
      <Icon icon='Menu' />
    </button>
    <span>Admin</span>
  </header>
);

// Nav Button
const NavButton = ({ onClick, name, icon, isActive, hasSubNav, className }) => (
  <div
    onClick={() => onClick(name)}
    className={`${styles.navButton} ${isActive ? styles.active : ""} ${className || ""}`}
  >
    <span className={styles.menuTxt}>
      {icon && <Icon icon={icon} />}
      <span className={styles.buttonTxt}>{name}</span>
    </span>
    {hasSubNav && (
      <Icon
        icon='ChevronDown'
        className={styles["dropdown-icon"]}
      />
    )}
  </div>
);

// Submenu
const SubMenu = ({ item, activeItem, handleClick }) => {
  const [ref, { height }] = useMeasure();

  const isSubNavOpen = (itemName, items) => items?.includes(activeItem) || itemName === activeItem;

  return (
    <motion.div
      className={styles["sub-nav"]}
      animate={{ height: isSubNavOpen(item.name, item.items) ? height : 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        ref={ref}
        className={styles["sub-nav-inner"]}
      >
        {item.items?.map((subItem) => (
          <NavButton
            key={subItem}
            onClick={handleClick}
            name={subItem}
            isActive={activeItem === subItem}
            className={styles.subMenuItem} // <-- add this
          />
        ))}
      </div>
    </motion.div>
  );
};

// Sidebar Component
export default function SideBar1() {
  const [activeItem, setActiveItem] = useState("");

  const handleClick = (item) => {
    setActiveItem(item !== activeItem ? item : "");
  };

  return (
    <aside className={styles.sidebar}>
      <NavHeader />
      {menuItems.map((item) => (
        <div key={item.name}>
          <NavButton
            onClick={handleClick}
            name={item.name}
            icon={item.icon}
            isActive={activeItem === item.name}
            hasSubNav={!!item.items}
          />
          {item.items && (
            <SubMenu
              activeItem={activeItem}
              handleClick={handleClick}
              item={item}
            />
          )}
        </div>
      ))}
    </aside>
  );
}
