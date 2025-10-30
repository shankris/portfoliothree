"use client";

import { useTranslations } from "next-intl";
import features from "./features.json";
import * as LucideIcons from "lucide-react";
import styles from "./FeaturesColumn.module.css";

export default function FeaturesColumn({ col }) {
  const t = useTranslations("Features"); // <-- Features namespace
  const filtered = features.filter((f) => f.col === col);

  return (
    <div className={styles.column}>
      {filtered.map((feature) => {
        const Icon = LucideIcons[feature.icon] || LucideIcons.Circle;
        return (
          <div
            key={feature.id}
            className={styles.feature}
          >
            <div className={styles.iconWrapper}>
              <Icon
                size={28}
                className={styles.icon}
              />
            </div>

            <div className={styles.text}>
              <h3 className={styles.title}>{t(feature.titleKey)}</h3>
              <p className={styles.description}>{t(feature.descriptionKey)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
