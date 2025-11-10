// app/[locale]/portfolio/page.jsx

"use client";
import { useTranslations } from "next-intl";

// Note: Keeping these imports here, though they are commented out in your original code.
// import ImageGrid from "@/components/motion/ImageGrid/ImageGrid";
// import Modal2 from "@/components/motion/Modal2/Modal2";
// import AnimatedTabs from "@/components/motion/AnimatedTabs/AnimatedTabs";
// import MotionLayout from "@/components/motion/MotionLayout/MotionLayout";

import ImageGrid from "@/components/motion/ImageGrid2/ImageGrid";

import { InfoCard } from "@/components/InfoCard/InfoCard";
import allCardData from "@/components/InfoCard/AllCardData.json";
import DarkGridHero from "@/components/motion/DarkGridHero/DarkGridHero";
import AnimatedGridBackground from "@/components/motion/DarkGridHero/AnimatedGridBackground";

export default function PortfolioPage() {
  const t = useTranslations("PortfolioPage");

  return (
    // Assuming the 'main' class handles padding/margins for the page

    <div
      className='main'
      style={{ padding: "64px", backgroundColor: "#f9fafb", minHeight: "100vh" }}
    >
      <ImageGrid />
      {/* <DarkGridHero /> */}

      <section style={{ height: "100vh", position: "relative" }}>
        <AnimatedGridBackground>
          <div style={{ textAlign: "center", color: "white", paddingTop: "20vh" }}>
            <h1 className='text-5xl font-bold'>Welcome to the Future</h1>
          </div>
        </AnimatedGridBackground>
      </section>

      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "40px", textAlign: "center" }}>{t("title")}</h1>
      <p style={{ fontSize: "18px", marginBottom: "32px", textAlign: "center" }}>{t("content")}</p>
      {/* 🔑 Card Grid Container: This element applies the two-column grid layout */}
      <div
        className='card-grid'
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "32px",
          marginTop: "24px",
        }}
      >
        {/* Map directly over the imported array to render both cards */}
        {allCardData.map((data) => (
          <InfoCard
            key={data.id}
            data={data} // Pass the entire data object
          />
        ))}
      </div>
      {/* Placeholders for commented-out components */}
      {/* <AnimatedTabs /> */}
      {/* <ImageGrid /> */}
      {/* <Modal2 /> */}
      {/* <MotionLayout /> */}
    </div>
  );
}
