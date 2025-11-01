"use client";
import { useTranslations } from "next-intl";
import React from "react";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <div className='main'>
      <h1>{t("title")}</h1>
      <p>{t("subHead")}</p>
      <div>{t("txt1")}</div>
      <div>{t("txt2")}</div>
      <div>{t("txt3")}</div>
      <div>{t("txt4")}</div>
    </div>
  );
}
