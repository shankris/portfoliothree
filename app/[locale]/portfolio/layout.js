"use client";

import Sidebar from "@/components/Sidebar/Sidebar";
import styles from "./layout.module.css";

export default function PortfolioLayout({ children }) {
  return (
    <div className={styles.layout}>
      {/* Sidebar (static) */}
      <div className={styles.sidebarWrapper}>
        <Sidebar />
      </div>

      {/* Main content (with fixed margin for sidebar) */}
      <main className={styles.main}>{children}</main>
    </div>
  );
}
