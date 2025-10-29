"use client";
import { useTranslations } from "next-intl";
import React from "react";

export default function PortfolioPage() {
  const t = useTranslations("PortfolioPage");

  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("content")}</p>
    </main>
  );
}
