import { getTranslations } from "next-intl/server";
import styles from "./page.module.css";

import MacDock from "@/components/motion/MacDoc/MacDock";
import FeaturesColumn from "@/components/FeaturesColumn/FeaturesColumn";
import Image from "next/image";

export default async function Home() {
  const t = await getTranslations("HomePage");
  const root = await getTranslations(); // 👈 root-level keys

  return (
    <div className='main'>
      <div className='hero'>
        <span
          className={styles.heroBackdropWord}
          aria-hidden='true'
        >
          Game-Changer
        </span>

        <div className='heroContent'>
          <h1 className='heading'>{t("title")}</h1>

          <div className='subHead'>
            <p>{t("content")}</p>
          </div>
        </div>

        <div className='dockContainer'>
          <MacDock />
        </div>
      </div>

      <section className='features'>
        <div className='container'>
          <h2 className='heading'>{t("interfaces.title")}</h2>
          <div className='subHead'>{t("interfaces.txt1")}</div>

          <div className={styles.features}>
            <div className={styles.col1}>
              <FeaturesColumn col={1} />
            </div>
            <div className={styles.col2a}>&nbsp;</div>
            <div className={styles.col3}>
              <FeaturesColumn col={2} />
            </div>
          </div>
        </div>
      </section>

      <section className='section'>
        <div className='container'>
          <h2 className='heading'>{t("uiDesign.title")}</h2>
          <div className='subHead'>{t("uiDesign.txt1")}</div>
          <div className='imageCenterDiv'>
            <Image
              src='/img/phoneStagger.png'
              alt='phone stagger'
              width={800}
              height={600}
              className={styles.phone}
            />
          </div>

          <div className='subHead'>
            <p>{t("uiDesign.txt2")}</p>
          </div>
        </div>
      </section>

      {/* Aesthetic Usability Effect */}
      <section className='section'>
        <div className='container twoColFlex'>
          <div className='left'>
            <h2 className='sectionHead'>{t("aesthetic.title")}</h2>
            <div className='sectionTxt'>{t("aesthetic.txt1")}</div>
            <div className='sectionTxt'>{t("aesthetic.txt2")}</div>
            <div className='sectionTxt'>{t("aesthetic.txt3")}</div>
          </div>
          <div className='right'>
            <Image
              src='/img/TechStack/GSAP_Ani.gif'
              alt='Safari'
              width={450}
              height={405}
            />
          </div>
        </div>
      </section>

      {/* UI Advantage */}
      <section className='section'>
        <div className='container twoColFlex'>
          <div className='left'> Image</div>
          <div className='right'>
            <h2 className='sectionHead'>{t("uiAdvantage.title")}</h2>
            <div className='sectionTxt'>{t("uiAdvantage.txt1")}</div>
            <div className='sectionTxt'>{t("uiAdvantage.txt2")}</div>
            <div className='sectionTxt'>{t("uiAdvantage.txt3")}</div>
          </div>
        </div>
      </section>

      {/* Minimalism */}
      <section className='section'>
        <div className='container twoColFlex'>
          <div className='left'>
            <h2 className='sectionHead'>{t("minimalism.title")}</h2>
            <div className='sectionTxt'>{t("minimalism.txt1")}</div>
            <div className='sectionTxt'>{t("minimalism.txt2")}</div>
            <div className='sectionTxt'>{t("minimalism.txt3")}</div>
            <div className='sectionTxt'>{t("minimalism.txt4")}</div>
          </div>
          <div className='right'>Image</div>
        </div>
      </section>

      {/* chatGPT */}
      <section className='section'>
        <div className='container'>
          <div className='twoColFlex'>
            <div className='left'>Image</div>
            <div className='right'>
              <h2 className='sectionHeading'>{t("wingman.title")}</h2>
              <p className='sectionTxt'>{t("wingman.txt1")}</p>
              <p className='sectionTxt'>{t("wingman.txt2")}</p>
              <p className='sectionTxt'>{t("wingman.txt3")}</p>
              <p className='sectionTxt'>{t("wingman.txt4")}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
