import { getTranslations } from "next-intl/server";
import Link from "next/link";
import React from "react";
import styles from "./page.module.css";
import Image from "next/image";

export default async function About() {
  const t = await getTranslations("AboutPage");

  return (
    <div className='main'>
      <div className='hero'>
        <h1 className='heading'>{t("title")}</h1>
        <div className='subHead'>{t("subHead")}</div>

        <div className='container'>
          {/* <Image
            src='/img/About_Temp.jpg' // Directly reference the file path from the public folder
            alt='Description of the Image'
            width={800} // ALWAYS required for optimization
            height={800} // ALWAYS required for optimization
            priority // Use 'priority' for LCP images (above-the-fold)
            className={styles.aboutHeroImage}
          /> */}
        </div>
      </div>

      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='left'>
              <h2 className='sectionHeading'>{t("AboutMe.title")}</h2>
              <div className='sectionTxt'>{t("AboutMe.txt1")}</div>
              <div className='sectionTxt'>{t("AboutMe.txt2")}</div>
              <div className='sectionTxt'>{t("AboutMe.txt3")}</div>

              <div className={styles.linkedIn}>
                <Link
                  href='https://www.linkedin.com/in/shankris/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className={styles.linkedinButton}
                >
                  <div className={styles.logoContainer}>
                    <Image
                      src='/img/logo/logoLinkedIn.svg'
                      alt='LinkedIn Logo'
                      width={50}
                      height={50}
                      className={styles.logo}
                    />
                  </div>
                  <div className={styles.textContainer}>
                    <div>
                      <div>My LinkedIn Profile</div>
                      <span className='sectionTxt'>{t("AboutMe.txt3")}</span>
                    </div>
                  </div>
                </Link>
              </div>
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
              <h2 className='sectionHeading'>{t("sweetspot.title")}</h2>
              <p className='sectionTxt'>{t("sweetspot.txt1")}</p>
              <p className='sectionTxt'>{t("sweetspot.txt2")}</p>
              <p className='sectionTxt'>{t("sweetspot.txt3")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='leftt'>
              <h2 className='sectionHeading'>{t("superpower.title")}</h2>
              <p className='sectionTxt'>{t("superpower.txt1")}</p>
              <p className='sectionTxt'>{t("superpower.txt2")}</p>
              <p className='sectionTxt'>{t("superpower.txt3")}</p>
            </div>
            <div className='left'>Image</div>
          </div>
        </div>
      </section>

      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='left'>Image</div>
            <div className='right'>
              <h2 className='sectionHeading'>{t("htmlCss.title")}</h2>
              <p className='sectionTxt'>{t("htmlCss.txt1")}</p>
              <p className='sectionTxt'>{t("htmlCss.txt2")}</p>
              <p className='sectionTxt'>{t("htmlCss.txt3")}</p>
              <p className='sectionTxt'>{t("htmlCss.txt4")}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
