"use client";
import { useTranslations } from "next-intl";
import React from "react";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <div className='main'>
      <div className='hero'>
        <h1 className='heading'>{t("title")}</h1>
        <div className='subHead'>{t("subHead")}</div>

        <section className='features'>
          <div className='container'>
            <div className='twoColFlex'>
              <div className='left'>
                <div>{t("txt1")}</div>
                <div>{t("txt2")}</div>
                <div>{t("txt3")}</div>
                <div>{t("txt4")}</div>
              </div>
              <div className='right'>Image</div>
            </div>
          </div>
        </section>

        <section className='section'>
          <div className='container'>
            <div className='twoColFlex'>
              <div className='left'>Left</div>
              <div className='right'>
                <h2 className='sectionHeading'>{t("uxCase.title")}</h2>
                <ul>
                  <li>{t("uxCase.txt1")}</li>
                  <li>{t("uxCase.txt2")}</li>
                  <li>{t("uxCase.txt3")}</li>
                  <li>{t("uxCase.txt4")}</li>
                  <li>{t("uxCase.txt5")}</li>
                  <li>{t("uxCase.txt6")}</li>
                  <li>{t("uxCase.txt7")}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
