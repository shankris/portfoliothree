"use client"; // Required for client-side interactivity in App Router
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./LanguageSelector.module.css";

const languages = [
  { code: "en", name: "English", flag: "/flags/en.gif" },
  { code: "de", name: "Deutsch", flag: "/flags/de.gif" },
  { code: "es", name: "español", flag: "/flags/es.gif" },
  { code: "fr", name: "français", flag: "/flags/fr.gif" },
  { code: "ja", name: "日本語", flag: "/flags/ja.gif" },
  { code: "it", name: "italiano", flag: "/flags/it.gif" },
  { code: "pt", name: "português", flag: "/flags/pt.gif" },
  { code: "nl", name: "nederlands", flag: "/flags/nl.gif" },
  { code: "hi", name: "हिन्दी", flag: "/flags/in.gif" },
];

const LanguageSelector = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [isOpen, setIsOpen] = useState(false);
  const langRef = useRef(null);

  // Initialize from localStorage
  useEffect(() => {
    // Prefer locale from the current pathname (e.g. /de/...), fall back to localStorage.
    try {
      const segments = (pathname || "").split("/");
      const pathLocale = segments[1];
      const fromPath = languages.find((l) => l.code === pathLocale);
      if (fromPath) {
        setSelectedLanguage(fromPath);
        localStorage.setItem("language", fromPath.code);
        return;
      }

      const stored = localStorage.getItem("language");
      if (stored) {
        const lang = languages.find((l) => l.code === stored);
        if (lang) setSelectedLanguage(lang);
      }
    } catch (e) {
      // ignore (e.g., during SSR)
    }
  }, []);

  // Persist selected language locally. Navigation to localized route happens in selectLanguage().
  useEffect(() => {
    try {
      localStorage.setItem("language", selectedLanguage.code);
    } catch (e) {
      /* ignore */
    }
  }, [selectedLanguage]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setIsOpen(false);
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const toggleDropdown = () => setIsOpen((prev) => !prev);
  const selectLanguage = (lang) => {
    setSelectedLanguage(lang);
    setIsOpen(false);

    // Compute new pathname with selected locale as first segment.
    try {
      const current = pathname || "/";
      const segments = current.split("/");
      // If first segment is a locale code, replace it, otherwise insert it.
      const existingLocale = languages.some((l) => l.code === segments[1]);
      if (existingLocale) {
        segments[1] = lang.code;
      } else {
        // ensure leading empty string for join
        segments.splice(1, 0, lang.code);
      }
      let newPath = segments.join("/");
      if (!newPath.startsWith("/")) newPath = "/" + newPath;

      const qs = searchParams ? searchParams.toString() : "";
      if (qs) newPath += `?${qs}`;

      router.push(newPath);
    } catch (e) {
      // fallback: navigate to root of selected locale
      router.push(`/${lang.code}`);
    }
  };

  return (
    <div
      className={styles.languageSelector}
      ref={langRef}
    >
      <button
        className={styles.languageButton}
        onClick={toggleDropdown}
        aria-label='Select language'
        aria-expanded={isOpen}
      >
        <div className={styles.languageSelected}>
          <img
            src={selectedLanguage.flag}
            alt={selectedLanguage.name}
            className={styles.flagBtn}
          />
          {selectedLanguage.name}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className={styles.languageDropdown}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {languages
              .filter((l) => l.code !== selectedLanguage.code)
              .map((lang, index) => (
                <motion.li
                  key={lang.code}
                  className={styles.languageItem}
                  onClick={() => selectLanguage(lang)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <img
                    src={lang.flag}
                    alt={lang.name}
                    className={styles.flagSelect}
                  />
                  {lang.name}
                </motion.li>
              ))}
            <motion.li
              key='more-languages'
              className={styles.moreLanguages}
              onClick={() => alert("Show more languages")}
            >
              More Languages
            </motion.li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;
