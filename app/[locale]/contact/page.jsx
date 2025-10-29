"use client";
import { useTranslations } from "next-intl";
import React from "react";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("content")}</p>
    </main>
  );
}
