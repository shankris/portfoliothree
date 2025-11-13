import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import styles from "./page.module.css";

export default function PortfolioPage() {
  return (
    <div className='main'>
      <div className='container'>
        <h1 className='heading'>UI Component Showcase</h1>
        <div className='subHead'>Sample project and components</div>
        <PortfolioGrid />
      </div>
    </div>
  );
}
