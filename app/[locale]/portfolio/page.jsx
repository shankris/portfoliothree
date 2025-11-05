"use client";
import { useTranslations } from "next-intl";

import ImageGrid from "@/components/motion/ImageGrid/ImageGrid";

export default function PortfolioPage() {
  const t = useTranslations("PortfolioPage");

  return (
    <div className='main'>
      <h1>{t("title")}</h1>
      <p>{t("content")}</p>

      <ImageGrid />
    </div>
  );
}
