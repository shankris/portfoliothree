// import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export default async function Home() {
  // const t = useTranslations("HomePage"); // for non-async functions
  const t = await getTranslations("HomePage"); // for async functions

  return (
    <main>
      <h1 className='text-xl font-bold'>{t("title")}</h1>
      <p>{t("content")}</p>
    </main>
  );
}
