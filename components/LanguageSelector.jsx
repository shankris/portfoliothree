"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Languages, Check } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "./LanguageSelector.module.css";

const languages = [
  // Europe
  { code: "en", name: "English", region: "Europe", flag: "/flags/en.gif", showInDropdown: true },
  { code: "de", name: "Deutsch", region: "Europe", flag: "/flags/de.gif", showInDropdown: true },
  { code: "es", name: "español", region: "Europe", flag: "/flags/es.gif", showInDropdown: true },
  { code: "fr", name: "français", region: "Europe", flag: "/flags/fr.gif", showInDropdown: true },
  { code: "it", name: "italiano", region: "Europe", flag: "/flags/it.gif", showInDropdown: true },
  { code: "nl", name: "nederlands", region: "Europe", flag: "/flags/nl.gif", showInDropdown: true },
  { code: "pt", name: "português", region: "Europe", flag: "/flags/pt.gif", showInDropdown: true },

  { code: "dk", name: "Dansk", region: "Europe", flag: "/flags/dk.svg" },
  { code: "gr", name: "Ελληνικά", region: "Europe", flag: "/flags/gr.svg" },
  { code: "fi", name: "Suomi", region: "Europe", flag: "/flags/fi.svg" },
  { code: "pl", name: "Polski", region: "Europe", flag: "/flags/pl.svg" },
  { code: "ru", name: "Русский", region: "Europe", flag: "/flags/ru.svg" },
  { code: "sv", name: "Svenska", region: "Europe", flag: "/flags/se.svg" },
  { code: "tr", name: "Türkçe", region: "Europe", flag: "/flags/tr.svg" },

  // Asia
  // { code: "ar", name: "العربية", region: "Asia", flag: "/flags/sa.svg" },
  // { code: "he", name: "עברית", region: "Asia", flag: "/flags/il.svg" },
  { code: "ja", name: "日本語", region: "Asia", flag: "/flags/jp.svg" },
  { code: "ko", name: "한국어", region: "Asia", flag: "/flags/kr.svg" },
  { code: "zh", name: "中文", region: "Asia", flag: "/flags/cn.svg" },
  { code: "th", name: "ไทย", region: "Asia", flag: "/flags/th.svg" },
  { code: "id", name: "Bahasa Indonesia", region: "Asia", flag: "/flags/id.svg" },
  { code: "vi", name: "Tiếng Việt", region: "Asia", flag: "/flags/vn.svg" },

  // India
  { code: "hi", name: "हिन्दी", region: "India", flag: "/flags/in.gif", showInDropdown: true },
  { code: "kn", name: "ಕನ್ನಡ", region: "India", flag: "/flags/in.gif" },
  { code: "bn", name: "বাংলা", region: "India", flag: "/flags/in.gif" },
  { code: "mr", name: "मराठी", region: "India", flag: "/flags/in.gif" },
  { code: "ta", name: "தமிழ்", region: "India", flag: "/flags/in.gif" },
  { code: "te", name: "తెలుగు", region: "India", flag: "/flags/in.gif" },
];

const dropdownLanguages = languages.filter((language) => language.showInDropdown);

const languageGroups = ["Europe", "Asia", "India"].map((region) => ({
  region,
  languages: languages.filter((language) => language.region === region),
}));

const LanguageSelector = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const langRef = useRef(null);

  // Initialize selected language
  useEffect(() => {
    try {
      const segments = (pathname || "").split("/");
      const pathLocale = segments[1];

      const fromPath = languages.find((language) => language.code === pathLocale);

      if (fromPath) {
        setSelectedLanguage(fromPath);
        localStorage.setItem("language", fromPath.code);
        return;
      }

      const stored = localStorage.getItem("language");

      if (stored) {
        const lang = languages.find((language) => language.code === stored);

        if (lang) setSelectedLanguage(lang);
      }
    } catch (e) {
      // Ignore storage errors
    }
  }, [pathname]);

  // Persist selected language
  useEffect(() => {
    try {
      localStorage.setItem("language", selectedLanguage.code);
    } catch (e) {
      // Ignore storage errors
    }
  }, [selectedLanguage]);

  // Close dropdown on outside click and handle Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setIsModalOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  // Select language and update URL
  const selectLanguage = (lang) => {
    setSelectedLanguage(lang);
    setIsOpen(false);
    setIsModalOpen(false);

    try {
      const current = pathname || "/";
      const segments = current.split("/");

      const existingLocale = languages.some((language) => language.code === segments[1]);

      if (existingLocale) {
        segments[1] = lang.code;
      } else {
        segments.splice(1, 0, lang.code);
      }

      let newPath = segments.join("/");

      if (!newPath.startsWith("/")) {
        newPath = "/" + newPath;
      }

      const qs = searchParams ? searchParams.toString() : "";

      if (qs) newPath += `?${qs}`;

      router.push(newPath);
    } catch (e) {
      router.push(`/${lang.code}`);
    }
  };

  const openMoreLanguages = () => {
    setIsOpen(false);
    setIsModalOpen(true);
  };

  return (
    <div
      className={styles.languageSelector}
      ref={langRef}
    >
      <button
        type='button'
        className={styles.languageButton}
        onClick={toggleDropdown}
        aria-label='Select language'
        aria-expanded={isOpen}
      >
        <div className={styles.languageSelected}>
          {selectedLanguage.flag && (
            <img
              src={selectedLanguage.flag}
              alt=''
              className={styles.flagBtn}
            />
          )}
          {selectedLanguage.name}
        </div>
      </button>

      {/* Language Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className={styles.languageDropdown}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {dropdownLanguages
              .filter((language) => language.code !== selectedLanguage.code)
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
                  {lang.flag && (
                    <img
                      src={lang.flag}
                      alt=''
                      className={styles.flagSelect}
                    />
                  )}
                  {lang.name}
                </motion.li>
              ))}

            <motion.li
              className={styles.moreLanguages}
              onClick={openMoreLanguages}
              whileHover={{ x: 3 }}
            >
              More Languages
            </motion.li>
          </motion.ul>
        )}
      </AnimatePresence>

      {/* More Languages Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ scale: 0, rotate: 12.5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              role='dialog'
              aria-modal='true'
              aria-labelledby='moreLanguagesTitle'
            >
              <button
                type='button'
                className={styles.modalClose}
                onClick={() => setIsModalOpen(false)}
                aria-label='Close modal'
              >
                <X size={20} />
              </button>

              <div className={styles.modalHeader}>
                <div className={styles.modalIcon}>
                  <Languages size={30} />
                </div>

                <h2 id='moreLanguagesTitle'>Available Languages</h2>

                <p>Choose your preferred language</p>
              </div>

              <div className={styles.languageRegions}>
                {languageGroups.map((group) => (
                  <div
                    key={group.region}
                    className={`${styles.languageRegion} ${group.region === "Europe" ? styles.europeRegion : ""}`}
                  >
                    <h3>{group.region}</h3>

                    <div className={group.region === "Europe" ? styles.europeLanguages : styles.regionLanguages}>
                      {group.languages.map((language) => (
                        <motion.button
                          key={language.code}
                          type='button'
                          className={`${styles.regionLanguage} ${selectedLanguage.code === language.code ? styles.regionLanguageSelected : ""}`}
                          onClick={() => selectLanguage(language)}
                          whileHover={{ x: 3 }}
                        >
                          <span className={styles.languageFlag}>
                            {language.flag ? (
                              <img
                                src={language.flag}
                                alt=''
                              />
                            ) : (
                              <span className={styles.flagPlaceholder}>
                                <Languages size={14} />
                              </span>
                            )}
                          </span>

                          <span className={styles.languageName}>{language.name}</span>

                          {selectedLanguage.code === language.code && (
                            <span className={styles.languageCheck}>
                              <Check size={16} />
                            </span>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type='button'
                className={styles.modalButton}
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;
