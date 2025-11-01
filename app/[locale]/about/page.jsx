import { getTranslations } from "next-intl/server";
import React from "react";
import styles from "./page.module.css";

export default async function About() {
  const t = await getTranslations("AboutPage");

  return (
    <div className='main'>
      <div className='hero'>
        <h1 className='heading'>{t("title")}</h1>
        <div className='subHead'>{t("subHead")}</div>
      </div>
      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='left'>
              <h2 className='sectionHeading'>{t("sweetspot.title")}</h2>
              <p className='sectionTxt'>{t("sweetspot.txt1")}</p>
              <p className='sectionTxt'>{t("sweetspot.txt2")}</p>
              <p className='sectionTxt'>{t("sweetspot.txt3")}</p>
              {/* <div className='txt'>{t("uiDesign.txt2")}</div> */}
            </div>
            <div className='right'>Image</div>
          </div>
        </div>
      </section>
      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='left'>Image</div>
            <div className='right'>
              <h2 className='sectionHeading'>{t("superpower.title")}</h2>
              <p className='sectionTxt'>{t("superpower.txt1")}</p>
              <p className='sectionTxt'>{t("superpower.txt2")}</p>
              <p className='sectionTxt'>{t("superpower.txt3")}</p>
            </div>
          </div>
        </div>
      </section>
      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='left'>
              <h2 className='sectionHeading'>{t("htmlCss.title")}</h2>
              <p className='sectionTxt'>{t("htmlCss.txt1")}</p>
              <p className='sectionTxt'>{t("htmlCss.txt2")}</p>
              <p className='sectionTxt'>{t("htmlCss.txt3")}</p>
              <p className='sectionTxt'>{t("htmlCss.txt4")}</p>
            </div>
            <div className='right'>Image</div>
          </div>
        </div>
      </section>
    </div>
  );
}
