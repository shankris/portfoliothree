import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import styles from "./page.module.css";

export default function PortfolioPage() {
  return (
    <div className='main'>
      <div className='container'>
        <h1 className='heading'>Plug-and-Play React / Next.js UI Components</h1>
        <div className='subHead'>Data & Configuration Driven by External JSON</div>
        <PortfolioGrid />
      </div>
    </div>
  );
}
