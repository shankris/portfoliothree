import { getTranslations } from "next-intl/server";
import styles from "./page.module.css";

import FeaturesColumn from "@/components/FeaturesColumn/FeaturesColumn";

export default async function Home() {
  const t = await getTranslations("HomePage");
  const root = await getTranslations(); // 👈 root-level keys

  return (
    <div className='main'>
      <div className={styles.hero}>
        <div className={styles.heading}>
          <h1 className={styles.heading}>{t("title")}</h1>
          <div className={styles.subHead}>
            {t("content")}
            <br />
            {t("content2")}
          </div>
          {/* {root("language")} 👈 Root key */}
        </div>
      </div>

      <section className={styles.section}>
        <div className='container'>
          <h2 className={styles.heading}>{t("interfaces.title")}</h2>
          <div className={styles.subHead}>{t("interfaces.txt1")}</div>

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

      <section className={styles.section}>
        <div className='container'>
          <h2 className={styles.heading}>{t("uiDesign.title")}</h2>
          <div className={styles.subHead}>{t("uiDesign.txt1")}</div>
          Image
          <div className={styles.txt}>{t("uiDesign.txt2")}</div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.twoColFlex}`}>
          <div className={styles.left}>
            <h2 className={styles.sectionHead}>{t("aesthetic.title")}</h2>
            <div className={styles.sectionTxt}>{t("aesthetic.txt1")}</div>
            <div className={styles.sectionTxt}>{t("aesthetic.txt2")}</div>
            <div className={styles.sectionTxt}>{t("aesthetic.txt3")}</div>
          </div>
          <div className={styles.right}>Image</div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.twoColFlex}`}>
          <div className={styles.left}> Image</div>
          <div className={styles.right}>
            <h2 className={styles.sectionHead}>{t("uiAdvantage.title")}</h2>
            <div className={styles.sectionTxt}>{t("uiAdvantage.txt1")}</div>
            <div className={styles.sectionTxt}>{t("uiAdvantage.txt2")}</div>
            <div className={styles.sectionTxt}>{t("uiAdvantage.txt3")}</div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.twoColFlex}`}>
          <div className={styles.left}>
            <h2 className={styles.sectionHead}>{t("minimalism.title")}</h2>
            <div className={styles.sectionTxt}>{t("minimalism.txt1")}</div>
            <div className={styles.sectionTxt}>{t("minimalism.txt2")}</div>
            <div className={styles.sectionTxt}>{t("minimalism.txt3")}</div>
            <div className={styles.sectionTxt}>{t("minimalism.txt4")}</div>
          </div>
          <div className={styles.right}>Image</div>
        </div>
      </section>
    </div>
  );
}
