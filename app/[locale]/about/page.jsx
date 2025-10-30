import { getTranslations } from "next-intl/server";
import React from "react";

export default async function About() {
  const t = await getTranslations("AboutPage");

  return (
    <main>
      <h1>{t("title")}</h1>
      <h2>{t("subHead")}</h2>

      <section>
        <h3>{t("sweetspot.title")}</h3>
        <p>{t("sweetspot.txt1")}</p>
        <p>{t("sweetspot.txt2")}</p>
        <p>{t("sweetspot.txt3")}</p>
      </section>

      <section>
        <h3>{t("superpower.title")}</h3>
        <p>{t("superpower.txt1")}</p>
        <p>{t("superpower.txt2")}</p>
        <p>{t("superpower.txt3")}</p>
        <p>{t("superpower.txt4")}</p>
      </section>

      <section>
        <h3>{t("htmlCss.title")}</h3>
        <p>{t("htmlCss.txt1")}</p>
        <p>{t("htmlCss.txt2")}</p>
        <p>{t("htmlCss.txt3")}</p>
        <p>{t("htmlCss.txt4")}</p>
      </section>
    </main>
  );
}
