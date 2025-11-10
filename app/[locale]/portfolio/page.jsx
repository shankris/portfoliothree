import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import styles from "./page.module.css";

export default function PortfolioPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>UI Component Showcase</h1>
      <PortfolioGrid />
    </main>
  );
}
