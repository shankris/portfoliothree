import { getTranslations } from "next-intl/server";
import React from "react";

export default async function About() {
  const t = await getTranslations("AboutPage");

  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("content")}</p>
    </main>
  );
}
