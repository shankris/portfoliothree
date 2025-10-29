import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("HomePage");
  const root = await getTranslations(); // 👈 no namespace = root level keys

  return (
    <main>
      <h1 className='text-xl font-bold'>{t("title")}</h1>
      <p>{t("content")}</p>
      <p>{t("content2")}</p>
      <p>{root("language")}</p> {/* 👈 Root key */}
      <section>
        <h2>Beautiful Interfaces Are Born Here</h2>
        <div className='subhead'>Discover the smart way to design and build applications</div>

        <div className='features'>
          <div className='col1'>
            <div className='feature'>
              <div className='icon'></div>
              <div className='heading'></div>
              <div className='text'></div>
            </div>

            <div className='feature'>
              <div className='icon'></div>
              <div className='heading'></div>
              <div className='text'></div>
            </div>

            <div className='feature'>
              <div className='icon'></div>
              <div className='heading'></div>
              <div className='text'></div>
            </div>
          </div>

          <div className='col2'>Phone Image</div>

          <div className='col3'>
            <div className='feature'>
              <div className='icon'></div>
              <div className='heading'></div>
              <div className='text'></div>
            </div>

            <div className='feature'>
              <div className='icon'></div>
              <div className='heading'></div>
              <div className='text'></div>
            </div>

            <div className='feature'>
              <div className='icon'></div>
              <div className='heading'></div>
              <div className='text'></div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className='left'>
          <h2 className='sectionHead'></h2>
          <div className='SectionTxt'></div>
        </div>

        <div className='right'>Image</div>
      </section>
      <section>
        <div className='left'>Image</div>

        <div className='right'>
          <h2 className='sectionHead'></h2>
          <div className='SectionTxt'></div>
        </div>
      </section>
      <section>
        <div className='left'>
          <h2 className='sectionHead'></h2>
          <div className='SectionTxt'></div>
        </div>

        <div className='right'>Image</div>
      </section>
    </main>
  );
}
